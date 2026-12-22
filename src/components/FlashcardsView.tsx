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
import { isCardDue, isCardMastered, previewNextIntervalLabel } from '../services/srs';
import { generateAIFlashcardsBatch } from '../services/gemini';
import { shuffle } from '../services/drillUtils';
import type { DeckId, Flashcard, SRSRating } from '../types';
import { FocusShell } from './FocusShell';
import { German } from './German';

interface Props {
  onOpenSettings: () => void;
}

export function FlashcardsView({ onOpenSettings }: Props) {
  const { state, allCards, speak, reviewCard, addCustomCards, showToast } = useAppStore();
  const [selectedDeck, setSelectedDeck] = useState<DeckId | null>(null);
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
      (c) => c.deckId === selectedDeck && (levelFilter === 'ALL' || c.level === levelFilter)
    );
  }, [allCards, selectedDeck, levelFilter]);

  const queue = useMemo(() => {
    if (practiceIds) {
      return practiceIds.flatMap((id) => deckCards.find((c) => c.id === id) || []);
    }
    const now = Date.now();
    return deckCards.filter((c) => isCardDue(state.srsStates[c.id], now));
  }, [deckCards, state.srsStates, practiceIds]);

  const activeCard: Flashcard | undefined = queue[0];
  const activeDeckMeta = DECKS.find((d) => d.id === selectedDeck);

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

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDeck || !newFront.trim() || !newBack.trim()) return;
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

  if (selectedDeck && activeDeckMeta) {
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
                    {[activeCard.frontHint, activeCard.level, activeCard.isAI ? 'creada con IA' : null].filter(Boolean).join(', ')}
                  </p>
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
                </div>
              )}
            </div>
          ) : (
            <div className="py-10 space-y-5">
              <h1 className="text-3xl font-bold">Mazo al día</h1>
              <p>No te quedan tarjetas pendientes en «{activeDeckMeta.title}» por hoy.</p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => {
                    setDoneCount(0);
                    setPracticeIds(shuffle(deckCards.map((c) => c.id)));
                  }}
                  className="h-[56px] px-6 rounded-xl bg-brand-600 text-white font-bold"
                >
                  Repasar igualmente
                </button>
                <button onClick={exit} className="h-[56px] px-6 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold">
                  Volver a los mazos
                </button>
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-slate-500">
            <span>
              {activeDeckMeta.title}, {masteredInDeck} de {deckCards.length} dominadas
            </span>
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

  return (
    <div className="space-y-7 animate-fade-up">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Tarjetas</h1>
        <p className="text-slate-500">Las que fallas vuelven pronto; las que sabes, cada vez más tarde.</p>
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
          const cards = allCards.filter(
            (c) => c.deckId === deck.id && (levelFilter === 'ALL' || c.level === levelFilter)
          );
          const due = cards.filter((c) => isCardDue(state.srsStates[c.id])).length;
          const mastered = cards.filter((c) => isCardMastered(state.srsStates[c.id])).length;
          const pct = cards.length ? Math.round((mastered / cards.length) * 100) : 0;

          return (
            <button
              key={deck.id}
              onClick={() => {
                setSelectedDeck(deck.id);
                setDoneCount(0);
                setRevealed(false);
                setPracticeIds(null);
              }}
              className="group text-left py-5 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5"
            >
              <span className="flex items-baseline justify-between gap-4">
                <strong className="text-lg group-hover:underline underline-offset-4">{deck.title}</strong>
                <span className={`shrink-0 px-2 font-semibold ${due > 0 ? 'bg-sign text-ink' : 'text-slate-500'}`}>
                  {due > 0 ? `${due} hoy` : 'Al día'}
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
