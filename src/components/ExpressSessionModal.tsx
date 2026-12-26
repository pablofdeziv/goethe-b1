import React, { useMemo, useState } from 'react';
import { X, Volume2, CheckCircle2, XCircle, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { German } from './German';
import { TypeAnswer } from './TypeAnswer';
import { useAppStore } from '../store/useAppStore';
import { StudyBar } from './StudyBar';
import { generateProceduralDrill } from '../services/proceduralDrills';
import { checkTyped, isOrderCorrect, isPlayableDrill, shuffleDrill, type TypedResult } from '../services/drillUtils';
import { pickErrorsToReview } from '../services/errorReview';
import { previewNextIntervalLabel } from '../services/srs';
import {
  ERROR_CATEGORY_LABELS,
  type DrillItem,
  type ErrorLogEntry,
  type Flashcard,
  type SRSRating
} from '../types';

interface Props {
  open: boolean;
  onClose: () => void;
  /** Solo los errores pendientes, sin tarjetas ni ejercicios nuevos. */
  errorsOnly?: boolean;
}

type SessionStep =
  | { kind: 'card'; card: Flashcard }
  | { kind: 'drill'; drill: DrillItem; error?: ErrorLogEntry }
  | { kind: 'recall'; error: ErrorLogEntry };

const MAX_ERRORS_EXPRESS = 3;
const MAX_ERRORS_ONLY = 10;

/** Si se guardó el ejercicio se repite tal cual; si no, se recuerda la respuesta y se comprueba. */
function toErrorStep(error: ErrorLogEntry): SessionStep {
  return error.drill && isPlayableDrill(error.drill)
    ? { kind: 'drill', drill: shuffleDrill(error.drill), error }
    : { kind: 'recall', error };
}

export function ExpressSessionModal({ open, onClose, errorsOnly = false }: Props) {
  const { state, dueCards, dueErrors, speak, reviewCard, reviewError, logError, showToast } = useAppStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [typedResult, setTypedResult] = useState<TypedResult | null>(null);
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(null);
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [sessionSeed, setSessionSeed] = useState(0);

  const steps: SessionStep[] = useMemo(() => {
    if (!open) return [];
    const errors = pickErrorsToReview(dueErrors, errorsOnly ? MAX_ERRORS_ONLY : MAX_ERRORS_EXPRESS).map(toErrorStep);
    if (errorsOnly) return errors;
    const cards = dueCards.slice(0, 4).map((card): SessionStep => ({ kind: 'card', card }));
    const drills: SessionStep[] = [
      generateProceduralDrill('order', 'mixed'),
      generateProceduralDrill('cloze', 'mixed'),
      generateProceduralDrill('transform', 'B1'),
      generateProceduralDrill('error_hunt', 'mixed'),
      generateProceduralDrill('verb_prep', 'mixed')
    ].map((drill): SessionStep => ({ kind: 'drill', drill }));
    return [...errors, ...cards, ...drills];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, sessionSeed, errorsOnly]);

  if (!open) return null;

  const current = steps[stepIndex];
  const total = steps.length;
  const pct = total ? Math.round((stepIndex / total) * 100) : 0;

  const resetInteraction = () => {
    setRevealed(false);
    setTypedResult(null);
    setSelectedOpt(null);
    setSelectedWordIdx(null);
    setOrderedTokens([]);
  };

  const goNext = () => {
    if (stepIndex + 1 >= total) {
      setFinished(true);
      showToast(errorsOnly ? 'Repaso de errores completado' : 'Sesión exprés completada');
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

  /** Un error repasado avanza o vuelve a empezar; un fallo en un ejercicio nuevo se registra. */
  const saveResult = (ok: boolean, drill: DrillItem, source: string, prompt: string, userAnswer: string, correctAnswer: string) => {
    setRevealed(true);
    if (ok) setCorrectCount((c) => c + 1);
    if (current.kind === 'drill' && current.error) {
      reviewError(current.error.id, ok);
    } else if (!ok) {
      logError({
        category: drill.errorCategory,
        source,
        prompt,
        userAnswer,
        correctAnswer,
        explanation: drill.explanation,
        drill
      });
    }
  };

  const handleRateRecall = (error: ErrorLogEntry, ok: boolean) => {
    reviewError(error.id, ok);
    if (ok) setCorrectCount((c) => c + 1);
    goNext();
  };

  const handleCheckOrder = (drill: DrillItem) => {
    const answer = (drill.answerTokens || []).join(' ');
    const given = orderedTokens.join(' ');
    saveResult(isOrderCorrect(drill, orderedTokens), drill, 'Sesión Exprés (V2)', drill.prompt, given, answer);
  };

  const handleOption = (drill: DrillItem, opt: string) => {
    if (revealed) return;
    setSelectedOpt(opt);
    const answer = drill.correctAnswer || drill.clozeAnswers?.[0] || '';
    const ok = opt === drill.correctAnswer || opt === drill.clozeAnswers?.[0];
    const prompt = drill.prompt + (drill.sourceSentence ? ` — ${drill.sourceSentence}` : '');
    saveResult(ok, drill, `Sesión Exprés (${drill.mode})`, prompt, opt, answer);
  };

  const handleType = (drill: DrillItem, text: string) => {
    if (revealed) return;
    const result = checkTyped(drill, text);
    setTypedResult(result);
    saveResult(result !== 'wrong', drill, 'Sesión Exprés (Escribir)', drill.prompt, text, drill.correctAnswer || '');
  };

  const handleWordClick = (drill: DrillItem, idx: number) => {
    if (revealed) return;
    setSelectedWordIdx(idx);
    const words = drill.sentenceWords || [];
    saveResult(idx === drill.wrongIndex, drill, 'Sesión Exprés (Error Hunt)', words.join(' '), words[idx] || '', drill.correctedWord || '');
  };

  return (
    <div className="fixed inset-0 z-50 safe-top bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-3xl h-full mx-auto flex flex-col">
        <div className="px-5 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold">
              <Sparkles className="w-4 h-4 text-brand-600" />
              {errorsOnly ? 'Repaso de errores' : 'Sesión exprés'}
            </div>
            <button onClick={onClose} aria-label="Salir de la sesión" className="w-11 h-11 flex items-center justify-center rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
          {!finished && (
            <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800">
              <div className="h-full bg-emerald-600 transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <StudyBar onlyReminder />
          {finished ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold">¡Sesión completada!</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Has acertado o dominado <strong>{correctCount} / {total}</strong> bloques. Los fallos volverán a salir en tus próximos repasos hasta que los domines.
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
              <div className="flex items-center justify-between text-slate-500">
                <span className="font-semibold">
                  {current.kind === 'card'
                    ? 'Tarjeta'
                    : current.kind === 'recall' || current.error
                      ? `Tu error · ${ERROR_CATEGORY_LABELS[current.kind === 'recall' ? current.error.category : current.drill.errorCategory].label}`
                      : 'Frase'}
                </span>
                <span>
                  {stepIndex + 1} / {total}
                </span>
              </div>

              {current.kind === 'card' ? (
                <div className="space-y-4">
                  <div className="p-6 sm:p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 min-h-[240px]">
                    <div>
                      {current.card.frontHint && (
                        <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 mb-3">
                          {current.card.frontHint}
                        </span>
                      )}
                      <p className="text-2xl sm:text-3xl font-bold">{current.card.front}</p>
                      {current.card.contextHint && <p className="mt-2 text-slate-600 dark:text-slate-300">{current.card.contextHint}</p>}
                    </div>
                    {revealed && (
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2 animate-fade-up">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xl font-semibold whitespace-pre-line">
                            <German>{current.card.back}</German>
                          </p>
                          <button
                            onClick={() => speak(current.card.audioText || current.card.back)}
                            className="p-2 rounded-xl bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 shrink-0"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        {current.card.grammarNote && (
                          <p className="text-slate-600 dark:text-slate-300">{current.card.grammarNote}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {!revealed ? (
                    <button
                      onClick={() => setRevealed(true)}
                      className="w-full h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg"
                    >
                      Mostrar respuesta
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
                          onClick={() => handleRateCard(current.card, rating)}
                          className="h-[72px] rounded-xl border-2 border-slate-900 dark:border-slate-300 bg-white dark:bg-slate-900 hover:bg-sign hover:text-ink font-bold flex flex-col items-center justify-center"
                        >
                          <span>{label}</span>
                          <span className="text-xs font-medium">{previewNextIntervalLabel(state.srsStates[current.card.id], rating)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : current.kind === 'recall' ? (
                <div className="space-y-4">
                  <div className="p-6 sm:p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                    <p className="text-slate-500">Piensa la respuesta correcta. Fallo de: {current.error.source}</p>
                    <p className="text-2xl sm:text-3xl font-bold">{current.error.prompt}</p>
                    <p className="text-rose-600 dark:text-rose-300">
                      Tu respuesta fue: <span className="line-through">{current.error.userAnswer}</span>
                    </p>
                    {revealed && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2 animate-fade-up">
                        <p className="text-xl font-semibold">
                          <German>{current.error.correctAnswer}</German>
                        </p>
                        <p>{current.error.explanation}</p>
                      </div>
                    )}
                  </div>
                  {!revealed ? (
                    <button
                      onClick={() => setRevealed(true)}
                      className="w-full h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg"
                    >
                      Mostrar respuesta
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleRateRecall(current.error, false)}
                        className="h-[60px] rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold"
                      >
                        No la sabía
                      </button>
                      <button
                        onClick={() => handleRateRecall(current.error, true)}
                        className="h-[60px] rounded-xl bg-emerald-600 text-white font-bold"
                      >
                        La sabía
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold">{current.drill.prompt}</h3>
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
                      <div className="min-h-[80px] py-3 border-y-2 border-slate-900 dark:border-slate-300 flex flex-wrap gap-2">
                        {orderedTokens.map((tok, i) => (
                          <button
                            key={`${tok}-${i}`}
                            disabled={revealed}
                            onClick={() => setOrderedTokens((prev) => prev.filter((_, idx) => idx !== i))}
                            className="min-h-[52px] px-4 rounded-xl border-2 border-slate-900 dark:border-slate-300 bg-white dark:bg-slate-900 text-lg font-semibold"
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
                              className="min-h-[52px] px-4 rounded-xl bg-slate-200 dark:bg-slate-800 text-lg font-semibold"
                            >
                              {tok}
                            </button>
                          ))}
                      </div>
                      {!revealed && (
                        <button
                          disabled={orderedTokens.length === 0}
                          onClick={() => handleCheckOrder(current.drill)}
                          className="w-full h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-40"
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
                          ? 'bg-slate-200 dark:bg-slate-800'
                          : isWrong
                            ? 'bg-emerald-600 text-white'
                            : isPicked
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 opacity-60';
                        return (
                          <button
                            key={idx}
                            onClick={() => handleWordClick(current.drill, idx)}
                            className={`min-h-[52px] px-4 rounded-xl text-lg font-semibold transition ${cls}`}
                          >
                            {w}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {current.drill.mode === 'type' && (
                    <>
                      <TypeAnswer
                        key={`${current.drill.id}-${stepIndex}`}
                        disabled={revealed}
                        onSubmit={(text) => handleType(current.drill, text)}
                      />
                      {revealed && (
                        <p className="text-xl font-semibold">
                          <German>{current.drill.correctAnswer || ''}</German>
                        </p>
                      )}
                    </>
                  )}

                  {current.drill.options && current.drill.mode !== 'type' && (
                    <div className="grid gap-2">
                      {current.drill.options.map((opt) => {
                        const isCorrect = opt === current.drill.correctAnswer || opt === current.drill.clozeAnswers?.[0];
                        const isSelected = selectedOpt === opt;
                        const cls = !revealed
                          ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-900 dark:hover:border-brand-400'
                          : isCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                            : isSelected
                              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-800 dark:text-rose-200'
                              : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 opacity-60';
                        return (
                          <button
                            key={opt}
                            onClick={() => handleOption(current.drill, opt)}
                            className={`w-full text-left min-h-[52px] px-4 py-2 rounded-xl border-2 text-lg font-semibold transition ${cls}`}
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
                            isOrderCorrect(current.drill, orderedTokens) ? (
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
                          ) : current.drill.mode === 'type' ? (
                            typedResult && typedResult !== 'wrong' ? (
                              <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> ¡Correcto!</>
                            ) : (
                              <><XCircle className="w-4 h-4 text-rose-600" /> Solución: {current.drill.correctAnswer}</>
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
                        <p className="text-xl font-semibold">
                          <German>{(current.drill.answerTokens || []).join(' ')}</German>
                        </p>
                      )}
                      {current.drill.mode === 'type' && typedResult === 'case' && (
                        <p className="font-semibold">Cuidado con las mayúsculas: en el examen cuentan.</p>
                      )}
                      <p>{current.drill.explanation}</p>
                      <button
                        onClick={goNext}
                        className="w-full mt-2 flex items-center justify-center gap-2 h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg"
                      >
                        Siguiente <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <p className="py-8 text-center text-sm text-slate-600 dark:text-slate-400">
              No tienes errores pendientes hoy. Los que fallaste volverán aquí en los próximos días.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
