import React, { useMemo, useState } from 'react';
import {
  Volume2,
  Plus,
  Sparkles,
  Loader2,
  CheckCircle2,
  X,
  Flag
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { DECKS } from '../data/flashcards';
import {
  buildCardQueue,
  isCardMastered,
  previewNextIntervalLabel
} from '../services/srs';
import { todayISODate } from '../services/sync';
import { generateAIFlashcardsBatch } from '../services/gemini';
import { shuffle } from '../services/drillUtils';
import type { DeckId, Flashcard, SRSRating } from '../types';
import type { NewCardPace } from '../services/newCards';
import { FocusShell } from './FocusShell';
import { German } from './German';

/** Tope de nuevas al día; con 0 se calcula. */
const NEW_PER_DAY_OPTIONS = [0, 3, 5, 10, 15];

interface Props {
  onOpenSettings: () => void;
}

export function FlashcardsView({ onOpenSettings }: Props) {
  const { state, allCards, newCards, newPace, speak, reviewCard, markCardKnown, addCustomCards, updateSettings, showToast } = useAppStore();
  const [selectedDeck, setSelectedDeck] = useState<DeckId | 'all' | null>(null);
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'A1-A2' | 'B1'>('ALL');
  const [revealed, setRevealed] = useState(false);
  // Ids que quedan en un repaso voluntario (cuando no hay tarjetas pendientes)
  const [practiceIds, setPracticeIds] = useState<string[] | null>(null);
  /** Tarjetas ya valoradas en esta sesión, para la barra de progreso. */
  const [doneCount, setDoneCount] = useState(0);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);

  // Add card form
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newLevel, setNewLevel] = useState<'A1-A2' | 'B1'>('B1');

  const deckCards = useMemo(() => {
    if (!selectedDeck) return [];
    return allCards.filter(
      (c) => (selectedDeck === 'all' || c.deckId === selectedDeck) && (levelFilter === 'ALL' || c.level === levelFilter)
    );
  }, [allCards, selectedDeck, levelFilter]);

  const today = todayISODate();
  const newLeft = newPace.leftToday;
  const deckNewCards = useMemo(
    () =>
      newCards.filter(
        (c) => (selectedDeck === 'all' || c.deckId === selectedDeck) && (levelFilter === 'ALL' || c.level === levelFilter)
      ),
    [newCards, selectedDeck, levelFilter]
  );

  const queue = useMemo(() => {
    if (practiceIds) {
      return practiceIds.flatMap((id) => deckCards.find((c) => c.id === id) || []);
    }
    return buildCardQueue(deckCards, deckNewCards, state.srsStates, newLeft);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckCards, deckNewCards, state.srsStates, practiceIds, newLeft, today]);

  const activeCard: Flashcard | undefined = queue[0];
  const activeTitle = selectedDeck === 'all' ? 'Todos los mazos' : DECKS.find((d) => d.id === selectedDeck)?.title;

  const handleRate = (rating: SRSRating) => {
    if (!activeCard) return;
    reviewCard(activeCard.id, rating);
    if (rating !== 'again') setDoneCount((n) => n + 1);
    setPracticeIds((ids) => {
      if (!ids) return null;
      const rest = ids.filter((id) => id !== activeCard.id);
      if (rating === 'again') rest.push(activeCard.id);
      return rest.length > 0 ? rest : null;
    });
    setRevealed(false);
  };

  const handleKnown = () => {
    if (!activeCard) return;
    markCardKnown(activeCard.id);
    setRevealed(false);
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDeck || selectedDeck === 'all' || !newFront.trim() || !newBack.trim()) return;
    addCustomCards([
      {
        id: `custom-${Date.now()}`,
        deckId: selectedDeck,
        level: newLevel,
        front: newFront.trim(),
        back: newBack.trim(),
        audioText: newBack.trim(),
        grammarNote: newNote.trim() || undefined,
        isCustom: true,
        createdAt: Date.now()
      }
    ]);
    setNewFront('');
    setNewBack('');
    setNewNote('');
    setAddModalOpen(false);
    showToast('Tarjeta añadida y sincronizada');
  };

  const handleGenerate20AI = async (deckId: DeckId) => {
    if (!state.settings.geminiApiKey) {
      showToast('Pega tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    const meta = DECKS.find((d) => d.id === deckId);
    if (!meta) return;
    setAiBusy(true);
    try {
      const cards = await generateAIFlashcardsBatch({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        deckId,
        deckTitle: meta.title,
        level: levelFilter === 'ALL' ? 'B1' : levelFilter
      });
      addCustomCards(cards);
      showToast(`${cards.length} flashcards IA añadidas al mazo`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error generando flashcards');
    } finally {
      setAiBusy(false);
    }
  };

  const openDeck = (id: DeckId | 'all') => {
    setSelectedDeck(id);
    setDoneCount(0);
    setRevealed(false);
    setPracticeIds(null);
  };

  if (selectedDeck && activeTitle) {
    const seenIds = deckCards.filter((c) => state.srsStates[c.id]).map((c) => c.id);
    const unseen = deckNewCards.length;
    const masteredInDeck = deckCards.filter((c) => isCardMastered(state.srsStates[c.id])).length;
    const prevSrs = activeCard ? state.srsStates[activeCard.id] : undefined;

    const progress = Math.round((doneCount / Math.max(doneCount + queue.length, 1)) * 100);
    const exit = () => {
      setSelectedDeck(null);
      setRevealed(false);
      setPracticeIds(null);
      setAddModalOpen(false);
    };

    return (
      <>
        <FocusShell
          exitLabel="Volver a los mazos"
          onExit={exit}
          header={
            <>
              <div role="img" aria-label={`Progreso: ${progress}%`} className="flex-1 h-2.5 bg-slate-200 dark:bg-slate-800">
                <div className="h-full bg-emerald-600" style={{ width: `${progress}%` }} />
              </div>
              <span className="shrink-0 font-bold">Quedan {queue.length}</span>
            </>
          }
        >
          {activeCard ? (
            <div className="flex-1 sm:flex-none flex flex-col gap-4">
              <section className="flex-1 sm:min-h-[380px] p-6 sm:p-11 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-bold">{activeCard.front}</h1>
                  <p className="text-slate-500">
                    {[prevSrs ? null : 'nueva', activeCard.frontHint, activeCard.level, activeCard.isAI ? 'creada con IA' : null].filter(Boolean).join(', ')}
                  </p>
                  {activeCard.contextHint && <p className="pt-2 text-lg text-slate-700 dark:text-slate-200">{activeCard.contextHint}</p>}
                </div>

                {revealed && (
                  <div aria-live="polite" className="pt-6 border-t-2 border-slate-900 dark:border-slate-300 space-y-4 animate-fade-up">
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => speak(activeCard.audioText || activeCard.back)}
                        className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
                        aria-label="Escuchar"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                      <CardBack text={activeCard.back} />
                    </div>
                    {activeCard.grammarNote && <p className="text-slate-600 dark:text-slate-300">{activeCard.grammarNote}</p>}
                    {state.settings.swissNotesVisible && activeCard.swissNote && (
                      <p className="flex items-start gap-2 text-swiss-600 dark:text-red-300">
                        <Flag className="w-5 h-5 shrink-0 mt-1" />
                        <span>{activeCard.swissNote}</span>
                      </p>
                    )}
                  </div>
                )}
              </section>

              {!revealed ? (
                <button
                  onClick={() => setRevealed(true)}
                  className="w-full h-[72px] rounded-xl bg-brand-600 text-white font-bold text-lg"
                >
                  Ver la respuesta
                </button>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  {(
                    [
                      ['again', 'Otra vez'],
                      ['hard', 'Difícil'],
                      ['good', 'Bien'],
                      ['easy', 'Fácil']
                    ] as const
                  ).map(([rating, label]) => (
                    <button
                      key={rating}
                      onClick={() => handleRate(rating)}
                      className="h-[72px] px-1 rounded-xl border-2 border-slate-900 dark:border-slate-300 bg-white dark:bg-slate-900 hover:bg-sign hover:text-ink flex flex-col items-center justify-center"
                    >
                      <strong className="text-sm sm:text-base">{label}</strong>
                      <span className="text-xs">{previewNextIntervalLabel(prevSrs, rating)}</span>
                    </button>
                  ))}
                  {!prevSrs && (
                    <button
                      onClick={handleKnown}
                      className="col-span-4 min-h-[52px] rounded-xl font-semibold underline underline-offset-4"
                    >
                      Ya la sabía: que salga otra
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="py-10 space-y-5">
              <h1 className="text-3xl font-bold">{selectedDeck === 'all' ? 'Tarjetas al día' : 'Mazo al día'}</h1>
              <p>
                {unseen > 0
                  ? 'No te quedan repasos ni nuevas para hoy. El próximo día salen más.'
                  : `No te quedan tarjetas pendientes en «${activeTitle}» por hoy.`}
              </p>
              {seenIds.length > 0 && <p className="text-slate-500">Si repasas igualmente, las que aciertes conservan su fecha.</p>}
              <div className="flex flex-col sm:flex-row gap-2.5">
                {seenIds.length > 0 && (
                  <button
                    onClick={() => {
                      setDoneCount(0);
                      setPracticeIds(shuffle(seenIds));
                    }}
                    className="h-[56px] px-6 rounded-xl bg-brand-600 text-white font-bold"
                  >
                    Repasar igualmente
                  </button>
                )}
                <button onClick={exit} className="h-[56px] px-6 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold">
                  Volver a los mazos
                </button>
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-slate-500">
            <span>
              {activeTitle}, {masteredInDeck} de {deckCards.length} dominadas
            </span>
            {selectedDeck !== 'all' && (
            <span className="flex gap-5">
              <button
                onClick={() => setAddModalOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
              >
                <Plus className="w-4 h-4" /> Añadir
              </button>
              <button
                onClick={() => handleGenerate20AI(selectedDeck)}
                disabled={aiBusy}
                className="min-h-[44px] inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline disabled:opacity-60"
              >
                {aiBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                20 más con IA
              </button>
            </span>
            )}
          </div>
        </FocusShell>

        {/* Add Custom Card Modal */}
        {addModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
            <form
              onSubmit={handleAddCard}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-5 space-y-3.5 border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">Añadir tarjeta propia</h3>
                <button type="button" onClick={() => setAddModalOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <input
                required
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="Anverso (intención en español o hueco)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <textarea
                required
                rows={3}
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                placeholder="Reverso (bloque en alemán)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <input
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Nota gramatical opcional"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <div className="flex gap-2">
                {(['A1-A2', 'B1'] as const).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setNewLevel(lv)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      newLevel === lv
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {lv}
                  </button>
                ))}
              </div>
              <button type="submit" className="w-full py-3 rounded-2xl bg-brand-600 text-white font-bold text-sm">
                Guardar tarjeta
              </button>
            </form>
          </div>
        )}
      </>
    );
  }

  const levelCards = allCards.filter((c) => levelFilter === 'ALL' || c.level === levelFilter);
  const levelNewCards = newCards.filter((c) => levelFilter === 'ALL' || c.level === levelFilter);
  const todayQueue = buildCardQueue(levelCards, levelNewCards, state.srsStates, newLeft);
  const newToday = todayQueue.filter((c) => !state.srsStates[c.id]).length;
  const chosen = newPace.automatic ? 0 : newPace.perDay;

  return (
    <div className="space-y-7 animate-fade-up">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Tarjetas</h1>
        <p className="text-slate-500">Las que fallas vuelven pronto; las que sabes, cada vez más tarde.</p>
      </div>

      {todayQueue.length > 0 ? (
        <button onClick={() => openDeck('all')} className="w-full sm:w-auto min-h-[60px] px-8 py-2 rounded-xl bg-brand-600 text-white">
          <strong className="block text-lg">Repasar lo de hoy</strong>
          <span className="text-sm">{describeQueue(todayQueue.length - newToday, newToday)}, de todos los mazos</span>
        </button>
      ) : (
        <p className="font-semibold">Ya has hecho las tarjetas de hoy.</p>
      )}

      <div className="space-y-2">
        <h2 id="new-per-day" className="font-bold">Tarjetas nuevas al día</h2>
        <div role="group" aria-labelledby="new-per-day" className="flex flex-wrap gap-2">
          {NEW_PER_DAY_OPTIONS.map((value) => (
            <button
              key={value}
              onClick={() => updateSettings({ newCardsPerDay: value })}
              aria-pressed={chosen === value}
              className={`min-h-[44px] min-w-[52px] px-4 rounded-xl border-2 font-semibold ${
                chosen === value ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
              }`}
            >
              {value || 'Automático'}
            </button>
          ))}
        </div>
        <PaceNote pace={newPace} />
      </div>

      <div role="group" aria-label="Nivel" className="flex flex-wrap gap-2">
        {(
          [
            ['ALL', 'Todas'],
            ['A1-A2', 'A1 y A2'],
            ['B1', 'B1']
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setLevelFilter(id)}
            aria-pressed={levelFilter === id}
            className={`min-h-[44px] px-4 rounded-xl border-2 font-semibold ${
              levelFilter === id ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-x-12 border-b border-slate-200 dark:border-slate-800">
        {DECKS.map((deck) => {
          const cards = levelCards.filter((c) => c.deckId === deck.id);
          const deckQueue = buildCardQueue(cards, levelNewCards.filter((c) => c.deckId === deck.id), state.srsStates, newLeft);
          const fresh = deckQueue.filter((c) => !state.srsStates[c.id]).length;
          const due = deckQueue.length;
          const mastered = cards.filter((c) => isCardMastered(state.srsStates[c.id])).length;
          const pct = cards.length ? Math.round((mastered / cards.length) * 100) : 0;

          return (
            <button
              key={deck.id}
              onClick={() => openDeck(deck.id)}
              className="group text-left py-5 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5"
            >
              <span className="flex items-baseline justify-between gap-4">
                <strong className="text-lg group-hover:underline underline-offset-4">{deck.title}</strong>
                <span className={`shrink-0 px-2 font-semibold ${due > 0 ? 'bg-sign text-ink' : 'text-slate-500'}`}>
                  {due > 0 ? describeQueue(due - fresh, fresh) : 'Al día'}
                </span>
              </span>
              <span className="text-sm text-slate-500">{deck.description}</span>
              <span className="mt-auto flex items-center gap-3 text-sm">
                <span className="flex-1 h-2.5 bg-slate-200 dark:bg-slate-800">
                  <span className="block h-full bg-emerald-600" style={{ width: `${pct}%` }} />
                </span>
                {mastered} de {cards.length} dominadas
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Explica de dónde sale el número de nuevas y avisa si no da tiempo a verlas todas. */
function PaceNote({ pace }: { pace: NewCardPace }) {
  const { automatic, perDay, load, busyToday, goal } = pace;
  if (!goal) {
    return (
      <p className="text-sm text-slate-500">
        {automatic
          ? `Salen ${perDay} al día. Elige la fecha de tu examen en Inicio para calcularlas según tu tiempo.`
          : `Con el tiempo serán unas ${load} tarjetas por sesión.`}
      </p>
    );
  }
  if (automatic && goal.finalStretch) {
    return <p className="text-sm text-slate-500">Faltan tres semanas o menos para el examen: solo repasos, sin tarjetas nuevas.</p>;
  }
  return (
    <div className="space-y-2 text-sm">
      <p className="text-slate-500">
        {perDay} {perDay === 1 ? 'nueva' : 'nuevas'} cada día de estudio, primero las palabras más frecuentes. Cerca del examen harás
        unas {load} tarjetas por sesión.
      </p>
      {busyToday && <p className="font-semibold">Hoy salen menos nuevas, porque los repasos ya ocupan tu tiempo de tarjetas.</p>}
      {goal.fits < goal.remaining && (
        <p className="p-3 rounded-xl bg-sign text-ink">
          <strong>No da tiempo a verlas todas:</strong> llegarás a unas {goal.fits} de {goal.remaining} antes del examen. Para verlas
          todas harían falta unos {goal.minutesForAll} minutos de tarjetas por sesión. Marca «Ya la sabía» en las que conozcas y la
          cuenta bajará.
        </p>
      )}
    </div>
  );
}

function describeQueue(reviews: number, fresh: number): string {
  return [
    reviews > 0 && `${reviews} ${reviews === 1 ? 'repaso' : 'repasos'}`,
    fresh > 0 && `${fresh} ${fresh === 1 ? 'nueva' : 'nuevas'}`
  ]
    .filter(Boolean)
    .join(' y ');
}

/** «obwohl → Obwohl es regnet…» se muestra como palabra grande y ejemplo debajo. */
function CardBack({ text }: { text: string }) {
  const arrow = text.indexOf(' → ');
  const word = arrow > 0 && !text.slice(0, arrow).includes('\n') ? text.slice(0, arrow) : null;
  return (
    <div className="space-y-2.5">
      {word && (
        <p lang="de" className="text-3xl font-bold">
          {word}
        </p>
      )}
      <p className="text-lg sm:text-xl font-medium whitespace-pre-line">
        <German>{word ? text.slice(arrow + 3) : text}</German>
      </p>
    </div>
  );
}
