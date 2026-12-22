import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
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

    return (
      <div className="space-y-4 animate-fade-up">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setSelectedDeck(null);
              setRevealed(false);
              setPracticeIds(null);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300"
          >
            <ChevronLeft className="w-4 h-4" />
            Mazos
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" /> Añadir
            </button>
            <button
              onClick={() => handleGenerate20AI(selectedDeck)}
              disabled={aiBusy}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-violet-600 text-white text-xs font-bold disabled:opacity-60"
            >
              {aiBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              +20 IA
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold">{activeDeckMeta.title}</h1>
            <p className="text-xs text-slate-500">
              Pendientes: <strong>{queue.length}</strong> · Dominadas: <strong>{masteredInDeck}/{deckCards.length}</strong>
            </p>
          </div>
        </div>

        {/* Flashcard body */}
        {activeCard ? (
          <div className="space-y-4">
            <div
              onClick={() => !revealed && setRevealed(true)}
              className={`min-h-[290px] p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition ${
                !revealed ? 'cursor-pointer active:scale-[0.99]' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {activeCard.level}
                    </span>
                    {activeCard.frontHint && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300">
                        {activeCard.frontHint}
                      </span>
                    )}
                    {activeCard.isAI && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300">
                        IA
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speak(activeCard.audioText || activeCard.back);
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400"
                    aria-label="Escuchar"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xl sm:text-2xl font-extrabold leading-snug pt-2">
                  {activeCard.front}
                </p>
              </div>

              {revealed ? (
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-2.5 animate-fade-up">
                  <p className="text-lg font-bold text-brand-700 dark:text-brand-300 whitespace-pre-line leading-relaxed">
                    {activeCard.back}
                  </p>
                  {activeCard.grammarNote && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl">
                      {activeCard.grammarNote}
                    </p>
                  )}
                  {state.settings.swissNotesVisible && activeCard.swissNote && (
                    <p className="text-xs text-swiss-600 dark:text-red-300 bg-swiss-50 dark:bg-red-950/30 p-2.5 rounded-xl flex items-start gap-1.5">
                      <Flag className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{activeCard.swissNote}</span>
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center pt-8">
                  Toca la tarjeta para ver la respuesta
                </p>
              )}
            </div>

            {!revealed ? (
              <button
                onClick={() => setRevealed(true)}
                className="w-full py-4 rounded-2xl bg-brand-600 text-white font-extrabold text-base shadow-sm active:scale-[0.99] transition"
              >
                Mostrar respuesta
              </button>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {(
                  [
                    ['again', 'Otra vez', 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'],
                    ['hard', 'Difícil', 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'],
                    ['good', 'Bien', 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'],
                    ['easy', 'Fácil', 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300']
                  ] as const
                ).map(([rating, label, cls]) => (
                  <button
                    key={rating}
                    onClick={() => handleRate(rating)}
                    className={`py-3.5 px-1 rounded-2xl font-bold text-xs flex flex-col items-center gap-0.5 active:scale-95 transition ${cls}`}
                  >
                    <span>{label}</span>
                    <span className="opacity-75 font-semibold">
                      {previewNextIntervalLabel(prevSrs, rating)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h2 className="text-xl font-extrabold">¡Mazo al día!</h2>
            <p className="text-xs text-slate-500">
              No te quedan tarjetas pendientes en este mazo para hoy.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
              <button
                onClick={() => setPracticeIds(shuffle(deckCards.map((c) => c.id)))}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-bold"
              >
                Repasar igualmente
              </button>
              <button
                onClick={() => handleGenerate20AI(selectedDeck)}
                className="px-4 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold"
              >
                Generar 20 tarjetas con IA
              </button>
            </div>
          </div>
        )}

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
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-up">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight">Flashcards SRS</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          {allCards.length} tarjetas precargadas (incl. los 60 verbos fuertes) con algoritmo tipo Anki.
        </p>
      </div>

      {/* Level filter */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
        {(
          [
            ['ALL', 'Todos'],
            ['A1-A2', 'Bases A1–A2'],
            ['B1', 'B1']
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setLevelFilter(id)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
              levelFilter === id
                ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 7 Deck cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {DECKS.map((deck) => {
          const cards = allCards.filter(
            (c) => c.deckId === deck.id && (levelFilter === 'ALL' || c.level === levelFilter)
          );
          const due = cards.filter((c) => isCardDue(state.srsStates[c.id])).length;
          const mastered = cards.filter((c) => isCardMastered(state.srsStates[c.id])).length;
          const pct = cards.length ? Math.round((mastered / cards.length) * 100) : 0;

          return (
            <div
              key={deck.id}
              onClick={() => {
                setSelectedDeck(deck.id);
                setRevealed(false);
                setPracticeIds(null);
              }}
              className="cursor-pointer p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-brand-400 transition shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r ${deck.accent} text-white`}>
                  {deck.badge}
                </span>
                <span className="text-xs font-extrabold text-brand-600 dark:text-brand-400">
                  {due} pendientes
                </span>
              </div>
              <div>
                <h2 className="text-base font-bold leading-snug">{deck.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                  {deck.description}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-500 font-semibold">
                  <span>Dominadas: {mastered}/{cards.length}</span>
                  <span>{pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${deck.accent}`} style={{ width: `${Math.max(pct, 2)}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
