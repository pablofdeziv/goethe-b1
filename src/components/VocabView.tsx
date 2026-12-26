import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ChevronLeft,
  Volume2,
  Plus,
  Sparkles,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  Flag,
  HelpCircle,
  Trash2
} from 'lucide-react';
import { German } from './German';
import { VOCAB_TOPICS } from '../data/vocabTopics';
import { useAppStore } from '../store/useAppStore';
import { hasVocabCard } from '../services/newCards';
import { generateAIVocabBatch } from '../services/gemini';
import { shuffle } from '../services/drillUtils';
import type { VocabEntry } from '../types';

/** Palabras que se muestran de una vez y las que se añaden juntas a las tarjetas. */
const PAGE_SIZE = 30;
const CARDS_BATCH = 10;

interface Props {
  onOpenSettings: () => void;
}

export function VocabView({ onOpenSettings }: Props) {
  const {
    state,
    speak,
    markVocabReviewed,
    recordVocabQuizScore,
    recordPractice,
    addAIVocabEntries,
    deleteAIVocabEntry,
    addVocabToFlashcards,
    showToast
  } = useAppStore();

  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'A1' | 'A2' | 'B1'>('ALL');
  const [showEs, setShowEs] = useState<Record<string, boolean>>({});
  // Preguntas del mini-quiz abierto, con las opciones ya mezcladas (null = cerrado)
  const [quiz, setQuiz] = useState<{ entry: VocabEntry; options: string[] }[] | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizDone, setQuizDone] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allEntriesForTopic = (topicId: string): VocabEntry[] => {
    const base = VOCAB_TOPICS.find((t) => t.id === topicId)?.entries || [];
    const ai = (state.aiVocabEntries || []).filter((e) => e.topicId === topicId);
    return [...ai, ...base];
  };

  const selectedTopic = VOCAB_TOPICS.find((t) => t.id === selectedTopicId);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    const results: VocabEntry[] = [];
    for (const topic of VOCAB_TOPICS) {
      for (const e of allEntriesForTopic(topic.id)) {
        if (
          (levelFilter === 'ALL' || e.level === levelFilter) &&
          (e.word.toLowerCase().includes(q) ||
            e.meaning.toLowerCase().includes(q) ||
            e.examples.some((ex) => ex.de.toLowerCase().includes(q) || ex.es.toLowerCase().includes(q)))
        ) {
          results.push(e);
        }
      }
    }
    return results.slice(0, 40);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, levelFilter, state.aiVocabEntries]);

  const handleGenerateAI = async (topicId: string, topicTitle: string) => {
    if (!state.settings.geminiApiKey) {
      showToast('Configura tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    setAiBusy(true);
    try {
      const batch = await generateAIVocabBatch({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        topicId,
        topicTitle,
        level: levelFilter === 'ALL' ? 'mixed' : levelFilter
      });
      addAIVocabEntries(batch);
      showToast(`${batch.length} entradas IA añadidas al Banco Propio`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error generando vocabulario IA');
    } finally {
      setAiBusy(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedTopicId]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedTopicId, levelFilter]);

  const renderEntryCard = (entry: VocabEntry) => {
    const reviewed = Boolean(state.vocabTopicProgress?.[entry.topicId]?.reviewedIds?.includes(entry.id));
    return (
      <div
        key={entry.id}
        className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border space-y-2.5 transition ${
          reviewed ? 'border-emerald-200 dark:border-emerald-900/60' : 'border-slate-200 dark:border-slate-800'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {entry.level}
              </span>
              <span className="text-xs font-bold uppercase px-1.5 py-0.5 rounded bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300">
                {entry.kind === 'noun' ? 'Sust.' : entry.kind === 'verb' ? 'Verbo' : entry.kind === 'adj' ? 'Adj.' : entry.kind === 'abbr' ? 'Abrev.' : 'Expr.'}
              </span>
              {entry.isAI && (
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                  IA
                </span>
              )}
            </div>
            <h3 lang="de" className="text-xl font-bold pt-1">{entry.word}</h3>
            <p className="text-slate-500">{entry.meaning}</p>
            {entry.verbForms && (
              <p className="text-xs font-semibold">{entry.verbForms}</p>
            )}
            {entry.collocationOrAntonym && (
              <p className="text-xs text-slate-500">{entry.collocationOrAntonym}</p>
            )}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => {
                markVocabReviewed(entry.topicId, entry.id);
                speak(entry.word);
              }}
              className="w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
              title="Escuchar"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                addVocabToFlashcards([entry]);
                markVocabReviewed(entry.topicId, entry.id);
              }}
              className="w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
              title="Añadir a mis tarjetas"
            >
              <Plus className="w-4 h-4" />
            </button>
            {entry.isAI && (
              <button
                onClick={() => deleteAIVocabEntry(entry.id)}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500"
                title="Eliminar"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {state.settings.swissNotesVisible && entry.regionNote && (
          <p className="text-xs font-semibold text-swiss-600 dark:text-red-300 bg-swiss-50 dark:bg-red-950/30 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
            <Flag className="w-4 h-4 shrink-0" />
            {entry.regionNote}
          </p>
        )}

        {/* Real examples with hideable Spanish translation */}
        <div className="space-y-1.5">
          {entry.examples.map((ex, i) => {
            const key = `${entry.id}-${i}`;
            const visible = Boolean(showEs[key]);
            return (
              <div key={key} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-lg font-semibold">
                    <German>{ex.de}</German>
                  </p>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => setShowEs((p) => ({ ...p, [key]: !p[key] }))}
                      className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-brand-600"
                      title={visible ? 'Ocultar traducción' : 'Ver traducción'}
                    >
                      {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => speak(ex.de)}
                      className="w-11 h-11 flex items-center justify-center text-brand-600"
                      title="Escuchar frase"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {visible && <p className="text-slate-500 animate-fade-up">{ex.es}</p>}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (selectedTopic) {
    const entries = allEntriesForTopic(selectedTopic.id).filter(
      (e) => levelFilter === 'ALL' || e.level === levelFilter
    );
    const quizPool = entries.filter((e) => e.quizTarget && e.examples[0]?.de.includes(e.quizTarget));

    const withoutCard = entries.filter((e) => !hasVocabCard(state, e.id));
    const nextBatch = withoutCard.slice(0, CARDS_BATCH);

    const openQuiz = () => {
      setQuiz(
        shuffle(quizPool)
          .slice(0, 5)
          .map((entry) => {
            const others = shuffle(quizPool).filter((o) => o.quizTarget !== entry.quizTarget);
            // Primero distractores del mismo tipo (sustantivo, verbo…), que obligan a pensar más.
            const targets = [...others.filter((o) => o.kind === entry.kind), ...others].map((o) => o.quizTarget!);
            const distractors = Array.from(new Set(targets)).slice(0, 3);
            return { entry, options: shuffle([entry.quizTarget!, ...distractors]) };
          })
      );
    };

    const handleFinishQuiz = () => {
      if (!quiz) return;
      const correct = quiz.filter(({ entry }) => quizAnswers[entry.id] === entry.quizTarget).length;
      const pct = Math.round((correct / quiz.length) * 100);
      setQuizDone(true);
      recordVocabQuizScore(selectedTopic.id, pct);
      recordPractice('vocab');
      showToast(`Mini-quiz completado: ${correct}/${quiz.length} (${pct}%)`);
    };

    return (
      <div className="space-y-4 animate-fade-up">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setSelectedTopicId(null);
              setQuiz(null);
              setQuizDone(false);
              setQuizAnswers({});
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300"
          >
            <ChevronLeft className="w-5 h-5 shrink-0" />
            <span>
              Todos<span className="hidden sm:inline"> los temas</span>
            </span>
          </button>
          <div className="flex items-center gap-2">
            {quizPool.length >= 2 && (
              <button
                onClick={() => {
                  if (quiz) setQuiz(null);
                  else openQuiz();
                  setQuizDone(false);
                  setQuizAnswers({});
                }}
                className="inline-flex items-center gap-1 px-4 min-h-[44px] rounded-xl bg-brand-600 text-white font-semibold"
              >
                <HelpCircle className="w-4 h-4" />
                {quiz ? 'Ver lista' : 'Test'}
              </button>
            )}
            <button
              onClick={() => handleGenerateAI(selectedTopic.id, selectedTopic.title)}
              disabled={aiBusy}
              className="inline-flex items-center gap-1 px-4 min-h-[44px] rounded-xl border-2 border-slate-900 dark:border-slate-300 bg-transparent text-slate-900 dark:text-white text-xs font-bold disabled:opacity-60"
            >
              {aiBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>
                15 más<span className="hidden sm:inline"> con IA</span>
              </span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{selectedTopic.title}</h1>
          <p className="text-slate-500">{selectedTopic.description}</p>
        </div>

        {quiz ? (
          <div className="space-y-3">
            {quiz.map(({ entry: q, options: opts }) => {
              const target = q.quizTarget!;
              const sentence = q.examples[0].de.replace(target, '_____');
              return (
                <div key={q.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <p className="text-xs font-bold text-slate-500">{q.meaning}</p>
                  <p lang="de" className="text-lg font-semibold">{sentence}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {opts.map((opt) => {
                      const chosen = quizAnswers[q.id] === opt;
                      const right = quizDone && opt === target;
                      const wrong = quizDone && chosen && opt !== target;
                      return (
                        <button
                          key={opt}
                          onClick={() => !quizDone && setQuizAnswers((p) => ({ ...p, [q.id]: opt }))}
                          className={`min-h-[48px] px-4 rounded-xl font-semibold border-2 transition ${
                            right ? 'bg-emerald-600 text-white border-emerald-600' :
                            wrong ? 'bg-rose-600 text-white border-rose-600' :
                            chosen ? 'bg-brand-600 text-white border-brand-600' :
                            'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizDone && <p className="text-xs text-slate-500">{q.examples[0].de}</p>}
                </div>
              );
            })}
            {!quizDone && (
              <button
                onClick={handleFinishQuiz}
                className="w-full sm:w-auto sm:px-8 h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg"
              >
                Corregir el test
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {nextBatch.length > 0 && (
              <div className="space-y-2">
                <button
                  onClick={() => addVocabToFlashcards(nextBatch)}
                  className="min-h-[52px] px-5 inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold"
                >
                  <Plus className="w-5 h-5" />
                  {nextBatch.length === 1 ? 'Añadir 1 palabra a mis tarjetas' : `Añadir ${nextBatch.length} palabras a mis tarjetas`}
                </button>
                <p className="text-sm text-slate-500">
                  Ya tienes {entries.length - withoutCard.length} de {entries.length} en tus tarjetas. Las demás irán saliendo
                  solas; las que añadas saldrán antes.
                </p>
              </div>
            )}
            {entries.slice(0, visibleCount).map(renderEntryCard)}
            {entries.length > visibleCount && (
              <button
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className="w-full min-h-[52px] rounded-xl bg-brand-600 text-white font-bold"
              >
                Ver más ({entries.length - visibleCount})
              </button>
            )}
            <button
              onClick={() => handleGenerateAI(selectedTopic.id, selectedTopic.title)}
              disabled={aiBusy}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-slate-900 dark:border-slate-300 bg-transparent text-slate-900 dark:text-white font-bold text-xs disabled:opacity-60"
            >
              {aiBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {aiBusy ? 'Generando 15 entradas con ejemplos…' : 'Generar 15 palabras nuevas con IA (Banco Propio)'}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-up">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold">Vocabulario por temas</h1>
        <p className="text-slate-500">
          Los {VOCAB_TOPICS.length} temas del Goethe B1, con frases reales y audio.
        </p>
      </div>

      {/* Global Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar en alemán o español"
          className="w-full pl-10 pr-4 min-h-[52px] rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700"
        />
      </div>

      {/* Level Filter */}
      <div role="group" aria-label="Nivel" className="flex flex-wrap gap-2">
        {(['ALL', 'A1', 'A2', 'B1'] as const).map((lv) => (
          <button
            key={lv}
            onClick={() => setLevelFilter(lv)}
            aria-pressed={levelFilter === lv}
            className={`min-h-[44px] px-4 rounded-xl border-2 font-semibold ${
              levelFilter === lv ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            {lv === 'ALL' ? 'Todos' : lv}
          </button>
        ))}
      </div>

      {search.trim() ? (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500">{searchResults.length} resultados</p>
          {searchResults.map(renderEntryCard)}
        </div>
      ) : (
        <div className="grid gap-x-12 sm:grid-cols-2 border-b border-slate-200 dark:border-slate-800">
          {VOCAB_TOPICS.map((topic) => {
            const entries = allEntriesForTopic(topic.id);
            const prog = state.vocabTopicProgress?.[topic.id];
            const revCount = prog?.reviewedIds?.length || 0;
            return (
              <div
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedTopicId(topic.id)}
                className="group cursor-pointer py-5 border-t border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                      {topic.number}
                    </span>
                    {topic.badge && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                        {topic.badge}
                      </span>
                    )}
                    {topic.swissFocus && (
                      <span className="text-xs font-bold px-1.5 py-0.5 rounded-lg bg-swiss-50 text-swiss-600 dark:bg-red-950/40 dark:text-red-300">
                        CH
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-slate-500">{entries.length} entradas</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold group-hover:underline underline-offset-4">{topic.title}</h2>
                  <p className="text-sm text-slate-500 mt-0.5">{topic.description}</p>
                </div>
                <div className="flex items-center justify-between pt-1 text-xs font-semibold text-slate-500">
                  <span>Vistas: {Math.min(revCount, entries.length)}/{entries.length}</span>
                  {prog?.quizBestPct ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" /> Quiz {prog.quizBestPct}%
                    </span>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
