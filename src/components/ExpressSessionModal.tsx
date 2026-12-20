import React, { useMemo, useState } from 'react';
import { X, Volume2, CheckCircle2, XCircle, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { generateProceduralDrill } from '../services/proceduralDrills';
import type { DrillItem, Flashcard, SRSRating } from '../types';

interface Props {
  open: boolean;
  onClose: () => void;
}

type SessionStep =
  | { kind: 'card'; card: Flashcard }
  | { kind: 'drill'; drill: DrillItem };

export function ExpressSessionModal({ open, onClose }: Props) {
  const { dueCards, state, speak, reviewCard, logError, showToast } = useAppStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(null);
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [sessionSeed, setSessionSeed] = useState(0);

  const steps: SessionStep[] = useMemo(() => {
    if (!open) return [];
    const cards = dueCards.slice(0, 4).map((card): SessionStep => ({ kind: 'card', card }));
    const drills: SessionStep[] = [
      generateProceduralDrill('order', 'mixed'),
      generateProceduralDrill('cloze', 'mixed'),
      generateProceduralDrill('transform', 'B1'),
      generateProceduralDrill('error_hunt', 'mixed'),
      generateProceduralDrill('verb_prep', 'mixed')
    ].map((drill): SessionStep => ({ kind: 'drill', drill }));
    return [...cards, ...drills];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, sessionSeed]);

  if (!open) return null;

  const current = steps[stepIndex];
  const total = steps.length;
  const pct = total ? Math.round((stepIndex / total) * 100) : 0;

  const resetInteraction = () => {
    setRevealed(false);
    setSelectedOpt(null);
    setSelectedWordIdx(null);
    setOrderedTokens([]);
  };

  const goNext = () => {
    if (stepIndex + 1 >= total) {
      setFinished(true);
      showToast('Sesión exprés completada');
    } else {
      setStepIndex((i) => i + 1);
      resetInteraction();
    }
  };

  const handleRestart = () => {
    setStepIndex(0);
    setCorrectCount(0);
    setFinished(false);
    resetInteraction();
    setSessionSeed((s) => s + 1);
  };

  const handleRateCard = (card: Flashcard, rating: SRSRating) => {
    reviewCard(card.id, rating);
    if (rating === 'good' || rating === 'easy') setCorrectCount((c) => c + 1);
    goNext();
  };

  const handleCheckOrder = (drill: DrillItem) => {
    const ok = orderedTokens.join(' ') === (drill.answerTokens || []).join(' ');
    setRevealed(true);
    if (ok) setCorrectCount((c) => c + 1);
    else {
      logError({
        category: drill.errorCategory,
        source: 'Sesión Exprés (V2)',
        prompt: drill.prompt,
        userAnswer: orderedTokens.join(' '),
        correctAnswer: (drill.answerTokens || []).join(' '),
        explanation: drill.explanation
      });
    }
  };

  const handleOption = (drill: DrillItem, opt: string) => {
    if (revealed) return;
    setSelectedOpt(opt);
    setRevealed(true);
    const ok = opt === drill.correctAnswer || opt === drill.clozeAnswers?.[0];
    if (ok) setCorrectCount((c) => c + 1);
    else {
      logError({
        category: drill.errorCategory,
        source: `Sesión Exprés (${drill.mode})`,
        prompt: drill.prompt,
        userAnswer: opt,
        correctAnswer: drill.correctAnswer || drill.clozeAnswers?.[0] || '',
        explanation: drill.explanation
      });
    }
  };

  const handleWordClick = (drill: DrillItem, idx: number) => {
    if (revealed) return;
    setSelectedWordIdx(idx);
    setRevealed(true);
    const ok = idx === drill.wrongIndex;
    if (ok) setCorrectCount((c) => c + 1);
    else {
      logError({
        category: drill.errorCategory,
        source: 'Sesión Exprés (Error Hunt)',
        prompt: (drill.sentenceWords || []).join(' '),
        userAnswer: (drill.sentenceWords || [])[idx] || '',
        correctAnswer: drill.correctedWord || '',
        explanation: drill.explanation
      });
    }
  };

  const recentUnresolvedErrors = state.errorLog.filter((e) => !e.resolved).slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4">
      <div className="w-full max-w-lg max-h-[92dvh] flex flex-col bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-fade-up">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold">
              <Sparkles className="w-4 h-4 text-brand-600" />
              Sesión Exprés (5 min)
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
          {!finished && (
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-brand-600 transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {finished ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-extrabold">¡Sesión completada!</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Has acertado o dominado <strong>{correctCount} / {total}</strong> bloques hoy. Tus fallos quedaron guardados en el Registro de Errores.
              </p>
              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={handleRestart}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 font-semibold text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  Otra ronda
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-2xl bg-brand-600 text-white font-semibold text-sm"
                >
                  Volver al inicio
                </button>
              </div>
            </div>
          ) : current ? (
            <>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold uppercase tracking-wider">
                  {current.kind === 'card' ? 'Flashcard pendiente' : `Estructura · ${current.drill.mode}`}
                </span>
                <span>
                  {stepIndex + 1} / {total}
                </span>
              </div>

              {stepIndex === 0 && recentUnresolvedErrors.length > 0 && (
                <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-800 dark:text-rose-200">
                  <span className="font-bold">Ojo con tu último fallo [{recentUnresolvedErrors[0].category}]: </span>
                  {recentUnresolvedErrors[0].correctAnswer}
                </div>
              )}

              {current.kind === 'card' ? (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 min-h-[160px] flex flex-col justify-between">
                    <div>
                      {current.card.frontHint && (
                        <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 mb-2">
                          {current.card.frontHint}
                        </span>
                      )}
                      <p className="text-lg font-bold leading-snug">{current.card.front}</p>
                    </div>
                    {revealed && (
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2 animate-fade-up">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-base font-semibold text-brand-700 dark:text-brand-300 whitespace-pre-line">
                            {current.card.back}
                          </p>
                          <button
                            onClick={() => speak(current.card.audioText || current.card.back)}
                            className="p-2 rounded-xl bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 shrink-0"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        {current.card.grammarNote && (
                          <p className="text-xs text-slate-600 dark:text-slate-400">{current.card.grammarNote}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {!revealed ? (
                    <button
                      onClick={() => setRevealed(true)}
                      className="w-full py-3.5 rounded-2xl bg-brand-600 text-white font-bold text-sm"
                    >
                      Mostrar respuesta
                    </button>
                  ) : (
                    <div className="grid grid-cols-4 gap-2">
                      {(
                        [
                          ['again', 'Otra', '1m', 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'],
                          ['hard', 'Difícil', '1d', 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'],
                          ['good', 'Bien', '3d', 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'],
                          ['easy', 'Fácil', '7d', 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300']
                        ] as const
                      ).map(([rating, label, iv, cls]) => (
                        <button
                          key={rating}
                          onClick={() => handleRateCard(current.card, rating)}
                          className={`py-2.5 rounded-xl text-xs font-bold flex flex-col items-center ${cls}`}
                        >
                          <span>{label}</span>
                          <span className="opacity-75 font-medium">{iv}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-base font-bold">{current.drill.prompt}</p>
                  {current.drill.sourceSentence && (
                    <p className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-medium">
                      {current.drill.sourceSentence}
                    </p>
                  )}
                  {current.drill.clozeParts && (
                    <p className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-base font-medium">
                      {current.drill.clozeParts[0]}
                      <span className="inline-block px-2.5 py-0.5 mx-1 rounded-lg bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 font-bold">
                        {revealed ? current.drill.clozeAnswers?.[0] || current.drill.correctAnswer : '_____'}
                      </span>
                      {current.drill.clozeParts[1]}
                    </p>
                  )}

                  {current.drill.mode === 'order' && (
                    <div className="space-y-3">
                      <div className="min-h-[54px] p-3 rounded-2xl border-2 border-dashed border-brand-300 dark:border-brand-700 flex flex-wrap gap-2">
                        {orderedTokens.map((tok, i) => (
                          <button
                            key={`${tok}-${i}`}
                            disabled={revealed}
                            onClick={() => setOrderedTokens((prev) => prev.filter((_, idx) => idx !== i))}
                            className="px-3 py-1.5 rounded-xl bg-brand-600 text-white text-sm font-semibold"
                          >
                            {tok}
                          </button>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(current.drill.tokens || [])
                          .filter((tok) => {
                            const usedCount = orderedTokens.filter((t) => t === tok).length;
                            const totalCount = (current.drill.tokens || []).filter((t) => t === tok).length;
                            return usedCount < totalCount;
                          })
                          .map((tok, i) => (
                            <button
                              key={`${tok}-${i}`}
                              disabled={revealed}
                              onClick={() => setOrderedTokens((prev) => [...prev, tok])}
                              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
                            >
                              {tok}
                            </button>
                          ))}
                      </div>
                      {!revealed && (
                        <button
                          disabled={orderedTokens.length === 0}
                          onClick={() => handleCheckOrder(current.drill)}
                          className="w-full py-3 rounded-2xl bg-brand-600 text-white font-bold text-sm disabled:opacity-40"
                        >
                          Comprobar
                        </button>
                      )}
                    </div>
                  )}

                  {current.drill.mode === 'error_hunt' && (
                    <div className="flex flex-wrap gap-2">
                      {(current.drill.sentenceWords || []).map((w, idx) => {
                        const isWrong = idx === current.drill.wrongIndex;
                        const isPicked = idx === selectedWordIdx;
                        const cls = !revealed
                          ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'
                          : isWrong
                            ? 'bg-emerald-600 text-white'
                            : isPicked
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 opacity-60';
                        return (
                          <button
                            key={idx}
                            onClick={() => handleWordClick(current.drill, idx)}
                            className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${cls}`}
                          >
                            {w}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {current.drill.options && (
                    <div className="grid gap-2">
                      {current.drill.options.map((opt) => {
                        const isCorrect = opt === current.drill.correctAnswer || opt === current.drill.clozeAnswers?.[0];
                        const isSelected = selectedOpt === opt;
                        const cls = !revealed
                          ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-brand-400'
                          : isCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                            : isSelected
                              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-800 dark:text-rose-200'
                              : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 opacity-60';
                        return (
                          <button
                            key={opt}
                            onClick={() => handleOption(current.drill, opt)}
                            className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {revealed && (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 animate-fade-up">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-bold">
                          {current.drill.mode === 'order' ? (
                            orderedTokens.join(' ') === (current.drill.answerTokens || []).join(' ') ? (
                              <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> ¡Correcto!</>
                            ) : (
                              <><XCircle className="w-4 h-4 text-rose-600" /> Revisa el orden:</>
                            )
                          ) : current.drill.mode === 'error_hunt' ? (
                            selectedWordIdx === current.drill.wrongIndex ? (
                              <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> ¡Error cazado!</>
                            ) : (
                              <><XCircle className="w-4 h-4 text-rose-600" /> Corrección: {current.drill.correctedWord}</>
                            )
                          ) : selectedOpt === current.drill.correctAnswer || selectedOpt === current.drill.clozeAnswers?.[0] ? (
                            <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> ¡Correcto!</>
                          ) : (
                            <><XCircle className="w-4 h-4 text-rose-600" /> Solución: {current.drill.correctAnswer}</>
                          )}
                        </div>
                        {current.drill.audioText && (
                          <button
                            onClick={() => speak(current.drill.audioText!)}
                            className="p-1.5 rounded-lg bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      {current.drill.mode === 'order' && (
                        <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                          {(current.drill.answerTokens || []).join(' ')}
                        </p>
                      )}
                      <p className="text-xs text-slate-600 dark:text-slate-400">{current.drill.explanation}</p>
                      <button
                        onClick={goNext}
                        className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 text-white font-bold text-sm"
                      >
                        Siguiente <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
