import React, { useMemo, useState } from 'react';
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
import { VOCAB_TOPICS } from '../data/vocabTopics';
import { useAppStore } from '../store/useAppStore';
import { generateAIVocabBatch } from '../services/gemini';
import { shuffle } from '../services/drillUtils';
import type { VocabEntry } from '../types';

interface Props {
  onOpenSettings: () => void;
}

export function VocabView({ onOpenSettings }: Props) {
  const {
    state,
    speak,
    markVocabReviewed,
    recordVocabQuizScore,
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
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {entry.level}
              </span>
              <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300">
                {entry.kind === 'noun' ? 'Sust.' : entry.kind === 'verb' ? 'Verbo' : entry.kind === 'adj' ? 'Adj.' : entry.kind === 'abbr' ? 'Abrev.' : 'Expr.'}
              </span>
              {entry.isAI && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                  IA
                </span>
              )}
            </div>
            <h3 className="text-base font-extrabold leading-snug pt-0.5">{entry.word}</h3>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{entry.meaning}</p>
            {entry.verbForms && (
              <p className="text-[11px] font-mono text-brand-700 dark:text-brand-300">{entry.verbForms}</p>
            )}
            {entry.collocationOrAntonym && (
              <p className="text-[11px] text-slate-500">{entry.collocationOrAntonym}</p>
            )}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => {
                markVocabReviewed(entry.topicId, entry.id);
                speak(entry.word);
              }}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-600"
              title="Escuchar"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                addVocabToFlashcards(entry);
                markVocabReviewed(entry.topicId, entry.id);
              }}
              className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300"
              title="Añadir a Flashcards SRS"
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
          <p className="text-[11px] font-semibold text-swiss-600 dark:text-red-300 bg-swiss-50 dark:bg-red-950/30 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
            <Flag className="w-3 h-3 shrink-0" />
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
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{ex.de}</p>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => setShowEs((p) => ({ ...p, [key]: !p[key] }))}
                      className="p-1 text-slate-500 hover:text-brand-600"
                      title={visible ? 'Ocultar traducción' : 'Ver traducción'}
                    >
                      {visible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => speak(ex.de)}
                      className="p-1 text-brand-600"
                      title="Escuchar frase"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {visible && <p className="text-[11px] text-slate-600 dark:text-slate-400 animate-fade-up">{ex.es}</p>}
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
            <ChevronLeft className="w-4 h-4" />
            17 Tópicos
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
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {quiz ? 'Ver lista' : 'Mini-quiz'}
              </button>
            )}
            <button
              onClick={() => handleGenerateAI(selectedTopic.id, selectedTopic.title)}
              disabled={aiBusy}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-violet-600 text-white text-xs font-bold disabled:opacity-60"
            >
              {aiBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              +15 IA
            </button>
          </div>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[11px] font-extrabold text-brand-600">Tópico {selectedTopic.number} / 17</span>
          <h1 className="text-xl font-extrabold">{selectedTopic.title}</h1>
          <p className="text-xs text-slate-500">{selectedTopic.description}</p>
        </div>

        {quiz ? (
          <div className="space-y-3">
            {quiz.map(({ entry: q, options: opts }) => {
              const target = q.quizTarget!;
              const sentence = q.examples[0].de.replace(target, '_____');
              return (
                <div key={q.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <p className="text-xs font-bold text-slate-500">{q.meaning}</p>
                  <p className="text-sm font-semibold">{sentence}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {opts.map((opt) => {
                      const chosen = quizAnswers[q.id] === opt;
                      const right = quizDone && opt === target;
                      const wrong = quizDone && chosen && opt !== target;
                      return (
                        <button
                          key={opt}
                          onClick={() => !quizDone && setQuizAnswers((p) => ({ ...p, [q.id]: opt }))}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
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
                  {quizDone && <p className="text-[11px] text-slate-500">{q.examples[0].de}</p>}
                </div>
              );
            })}
            {!quizDone && (
              <button
                onClick={handleFinishQuiz}
                className="w-full py-3.5 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm"
              >
                Corregir mini-quiz
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map(renderEntryCard)}
            <button
              onClick={() => handleGenerateAI(selectedTopic.id, selectedTopic.title)}
              disabled={aiBusy}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs disabled:opacity-60"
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
        <h1 className="text-2xl font-extrabold tracking-tight">Vocabulario por Tópicos</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Los 17 bloques oficiales Goethe B1 con contexto real, audio y envío 1-toque a Flashcards SRS.
        </p>
      </div>

      {/* Global Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar en los 17 tópicos (alemán o español)…"
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm"
        />
      </div>

      {/* Level Filter */}
      <div className="flex gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
        {(['ALL', 'A1', 'A2', 'B1'] as const).map((lv) => (
          <button
            key={lv}
            onClick={() => setLevelFilter(lv)}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition ${
              levelFilter === lv
                ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-slate-500'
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
        <div className="grid gap-3 sm:grid-cols-2">
          {VOCAB_TOPICS.map((topic) => {
            const entries = allEntriesForTopic(topic.id);
            const prog = state.vocabTopicProgress?.[topic.id];
            const revCount = prog?.reviewedIds?.length || 0;
            return (
              <div
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                className="cursor-pointer p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-brand-400 transition shadow-sm space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                      {topic.number}
                    </span>
                    {topic.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                        {topic.badge}
                      </span>
                    )}
                    {topic.swissFocus && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-swiss-50 text-swiss-600 dark:bg-red-950/40 dark:text-red-300">
                        CH
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-slate-500">{entries.length} entradas</span>
                </div>
                <div>
                  <h2 className="text-sm font-extrabold leading-snug">{topic.title}</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{topic.description}</p>
                </div>
                <div className="flex items-center justify-between pt-1 text-[11px] font-semibold text-slate-500">
                  <span>Vistas: {Math.min(revCount, entries.length)}/{entries.length}</span>
                  {prog?.quizBestPct ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Quiz {prog.quizBestPct}%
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
