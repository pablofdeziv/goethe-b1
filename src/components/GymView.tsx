import React, { useCallback, useState } from 'react';
import { Volume2, Sparkles, CheckCircle2, XCircle, ArrowRight, RotateCcw, Loader2 } from 'lucide-react';
import { useAppStore, type UnitReviewResult } from '../store/useAppStore';
import { STATIC_DRILLS } from '../data/drills';
import { COURSE_UNITS } from '../data/units';
import { generateProceduralDrill } from '../services/proceduralDrills';
import { checkTyped, isOrderCorrect, shuffleDrill, type TypedResult } from '../services/drillUtils';
import { generateAIDrillsBatch } from '../services/gemini';
import { solvedCount, unitDrills, unitTarget } from '../services/unitGate';
import { byLastSeen, mixedReviewDrills, unitReviewDrills } from '../services/unitReview';
import type { DrillItem, DrillMode, LevelFilter, TabId } from '../types';
import { FocusShell } from './FocusShell';
import { German } from './German';
import { ReviewResult } from './ReviewResult';
import { TypeAnswer } from './TypeAnswer';

const MODES: { id: DrillMode; label: string; short: string; desc: string }[] = [
  { id: 'order', label: 'Ordenar frases', short: 'Orden V2', desc: 'Coloca el verbo en su sitio: posición 2 o final' },
  { id: 'cloze', label: 'Completar huecos', short: 'Cloze', desc: 'La palabra exacta en frases de examen' },
  {
    id: 'transform',
    label: 'Transformar frases',
    short: 'Transformar',
    desc: 'obwohl y trotzdem, activa y pasiva, du y Sie'
  },
  { id: 'error_hunt', label: 'Cazar el error', short: 'Error', desc: 'Los fallos típicos de hispanohablantes' },
  { id: 'verb_prep', label: 'Verbo + preposición', short: 'Verbo+Prep', desc: 'warten auf, denken an, träumen von…' },
  { id: 'type', label: 'Escribir la respuesta', short: 'Escribir', desc: 'Sin opciones: la forma correcta, con el teclado' }
];

const MORE: { tab: TabId; label: string; desc: string }[] = [
  { tab: 'talk', label: 'Conversación', desc: 'Frases hechas, preguntas y un diálogo de cada unidad' },
  { tab: 'comprehension', label: 'Lecturas y audios', desc: 'Textos cortos de cada unidad con preguntas de examen' },
  { tab: 'dictation', label: 'Dictado', desc: 'Escucha y escribe 5 frases' },
  { tab: 'speaking', label: 'Hablar un minuto', desc: 'Grábate y corrige la pronunciación' },
  { tab: 'writing', label: 'Escribir un texto corto', desc: 'Correos y opiniones como en Schreiben' },
  { tab: 'swiss', label: 'Vida en Suiza', desc: 'Situaciones reales y suizo alemán' }
];

/** Respuestas que forman una ronda en la barra de progreso. */
const ROUND = 10;

/** Repaso de una unidad o, sin `unitId`, de varias mezcladas. */
export interface ReviewRequest {
  unitId?: string;
}

interface Props {
  /** Con un repaso, la práctica es una ronda cerrada que acaba con el resultado. */
  review?: ReviewRequest | null;
  onOpenUnit: (unitId: string) => void;
  initialUnitFilter?: string | null;
  initialLevel?: LevelFilter;
  initialMode?: DrillMode;
  onClearUnitFilter?: () => void;
  onOpenSettings: () => void;
  onNavigate: (tab: TabId) => void;
}

interface DrillRequest {
  /** null = cualquier tipo de ejercicio de la unidad */
  mode: DrillMode | null;
  level: LevelFilter;
  unitId: string | null;
  cursor: number;
}

/** Los ejercicios escritos empiezan cada vez por un sitio distinto, porque no se generan nuevos. */
const TYPE_OFFSET = Math.floor(Math.random() * 1000);

function pickDrill(
  aiDrills: DrillItem[],
  solved: string[],
  seen: Record<string, number>,
  { mode, level, unitId, cursor }: DrillRequest
): DrillItem {
  const curated = [...aiDrills, ...STATIC_DRILLS].filter(
    (d) => (!mode || d.mode === mode) && (unitId ? d.unitId === unitId : level === 'mixed' || d.level === level)
  );

  // Con una unidad elegida solo salen sus ejercicios, primero los que aún no se han acertado y luego los más olvidados.
  if (unitId && curated.length > 0) {
    const queue = [
      ...curated.filter((d) => !solved.includes(d.id)),
      ...byLastSeen(
        curated.filter((d) => solved.includes(d.id)),
        { solved, seen }
      )
    ];
    return shuffleDrill(queue[cursor % queue.length]);
  }
  if (mode === 'type') {
    const pool = curated.length > 0 ? curated : STATIC_DRILLS.filter((d) => d.mode === 'type');
    return pool[(TYPE_OFFSET + cursor) % pool.length];
  }
  if (curated.length > 0 && cursor % 2 === 0) {
    return shuffleDrill(curated[Math.floor(cursor / 2) % curated.length]);
  }
  const unit = COURSE_UNITS.find((u) => u.id === unitId);
  return generateProceduralDrill(mode || unit?.recommendedDrillMode || 'order', unit?.level || level);
}

export function GymView({
  review,
  onOpenUnit,
  initialUnitFilter,
  initialLevel,
  initialMode,
  onClearUnitFilter,
  onOpenSettings,
  onNavigate
}: Props) {
  const { state, speak, logError, recordPractice, addAIDrills, recordUnitSolved, recordReview, recordDrillSeen, showToast } = useAppStore();
  const [level, setLevel] = useState<LevelFilter>(initialLevel || 'mixed');
  const [unitFilter, setUnitFilter] = useState<string | null>(initialUnitFilter || null);
  // Al entrar desde una unidad se practican todos sus tipos hasta que se elige una pestaña.
  const [anyMode, setAnyMode] = useState(Boolean(initialUnitFilter));
  // Se fijan al entrar para que la cola no cambie de orden a mitad de la práctica.
  const [solvedAtStart, setSolvedAtStart] = useState<string[]>(
    () => state.unitProgress[initialUnitFilter || '']?.solvedDrills || []
  );
  const [seenAtStart, setSeenAtStart] = useState(() => state.drillSeen || {});
  const [reviewQueue] = useState<DrillItem[]>(() => {
    if (!review) return [];
    return review.unitId ? unitReviewDrills(state, review.unitId) : mixedReviewDrills(state);
  });
  const inReview = reviewQueue.length > 0;
  const [reviewResults, setReviewResults] = useState<UnitReviewResult[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [current, setCurrent] = useState<DrillItem>(() =>
    reviewQueue[0] || pickDrill(state.aiDrills, solvedAtStart, seenAtStart, {
      mode: initialUnitFilter ? null : initialMode || 'order',
      level: initialLevel || 'mixed',
      unitId: initialUnitFilter || null,
      cursor: 0
    })
  );
  const mode = current.mode;
  // Desde una unidad del curso se entra directo a practicar; si no, primero se elige ejercicio.
  const [practicing, setPracticing] = useState(Boolean(initialUnitFilter) || inReview);
  const [streak, setStreak] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [typed, setTyped] = useState<{ text: string; result: TypedResult } | null>(null);
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [poolCursor, setPoolCursor] = useState(0);

  const resetRound = useCallback(() => {
    setRevealed(false);
    setIsCorrect(false);
    setTyped(null);
    setOrderedTokens([]);
    setSelectedOpt(null);
    setSelectedWordIdx(null);
  }, []);

  const showDrill = (request: DrillRequest) => {
    setPoolCursor(request.cursor);
    setCurrent(pickDrill(state.aiDrills, solvedAtStart, seenAtStart, request));
    resetRound();
  };

  const loadNext = () => {
    if (!inReview) {
      showDrill({ mode: anyMode && unitFilter ? null : mode, level, unitId: unitFilter, cursor: poolCursor + 1 });
    } else if (totalAnswered >= reviewQueue.length) {
      setShowResult(true);
    } else {
      setPoolCursor(totalAnswered);
      setCurrent(reviewQueue[totalAnswered]);
      resetRound();
    }
  };

  const handleModeChange = (nextMode: DrillMode) => {
    const solved = state.unitProgress[unitFilter || '']?.solvedDrills || [];
    const request: DrillRequest = { mode: nextMode, level, unitId: unitFilter, cursor: 0 };
    setAnyMode(false);
    const seen = state.drillSeen || {};
    setSolvedAtStart(solved);
    setSeenAtStart(seen);
    setPoolCursor(0);
    setCurrent(pickDrill(state.aiDrills, solved, seen, request));
    resetRound();
    setPracticing(true);
  };

  const handleLevelChange = (nextLevel: LevelFilter) => {
    setLevel(nextLevel);
    setUnitFilter(null);
    onClearUnitFilter?.();
    showDrill({ mode, level: nextLevel, unitId: null, cursor: 0 });
  };

  const finalizeAnswer = (ok: boolean, userAnswer: string, correctAnswer: string) => {
    setRevealed(true);
    setIsCorrect(ok);
    setTotalAnswered((t) => t + 1);
    const { unitId } = current;
    const isUnitDrill = Boolean(unitId) && unitDrills(unitId!).some((d) => d.id === current.id);
    if (isUnitDrill) recordDrillSeen(current.id);
    if (inReview) {
      const before = reviewResults.find((r) => r.unitId === unitId) || { unitId: unitId!, ok: 0, total: 0 };
      const result = { ...before, ok: before.ok + (ok ? 1 : 0), total: before.total + 1 };
      const results = [...reviewResults.filter((r) => r.unitId !== unitId), result];
      setReviewResults(results);
      if (totalAnswered + 1 === reviewQueue.length) recordReview(results, !review?.unitId);
    } else if (totalAnswered + 1 === ROUND) {
      recordPractice('gym');
    }
    if (ok) {
      setStreak((s) => s + 1);
      if (isUnitDrill && (inReview || unitId === unitFilter)) recordUnitSolved(unitId!, current.id);
    } else {
      setStreak(0);
      logError({
        category: current.errorCategory,
        source: `${inReview ? 'Repaso' : 'Gimnasio'} · ${MODES.find((m) => m.id === current.mode)?.short || current.mode}`,
        prompt: [current.prompt, current.sourceSentence || current.clozeParts?.join('___')].filter(Boolean).join(' — '),
        userAnswer,
        correctAnswer,
        explanation: current.explanation,
        drill: current
      });
    }
  };

  const handleCheckOrder = () => {
    const userStr = orderedTokens.join(' ');
    const targetStr = (current.answerTokens || []).join(' ');
    finalizeAnswer(isOrderCorrect(current, orderedTokens), userStr, targetStr);
  };

  const handleSelectOption = (opt: string) => {
    if (revealed) return;
    setSelectedOpt(opt);
    const target = current.correctAnswer || current.clozeAnswers?.[0] || '';
    finalizeAnswer(opt === target || opt === current.clozeAnswers?.[0], opt, target);
  };

  const handleTapWord = (idx: number) => {
    if (revealed) return;
    setSelectedWordIdx(idx);
    const ok = idx === current.wrongIndex;
    const words = current.sentenceWords || [];
    finalizeAnswer(ok, words[idx] || '', `${current.correctedWord || ''} (${words.join(' ')})`);
  };

  const handleType = (text: string) => {
    if (revealed) return;
    const result = checkTyped(current, text);
    setTyped({ text, result });
    finalizeAnswer(result !== 'wrong', text, current.correctAnswer || '');
  };

  const handleGenerateAI = async () => {
    if (!state.settings.geminiApiKey) {
      showToast('Configura tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    setAiBusy(true);
    try {
      const unitObj = COURSE_UNITS.find((u) => u.id === unitFilter);
      const batch = await generateAIDrillsBatch({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        mode,
        level: unitObj?.level || level,
        unitId: unitObj?.id,
        topicHint: unitObj ? `${unitObj.code}: ${unitObj.title}` : undefined
      });
      addAIDrills(batch);
      if (batch.length > 0) {
        setCurrent(shuffleDrill(batch[0]));
        resetRound();
        setPracticing(true);
      }
      showToast(`${batch.length} ejercicios IA guardados en tu Banco Propio`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error generando ejercicios IA');
    } finally {
      setAiBusy(false);
    }
  };

  const activeUnit = COURSE_UNITS.find((u) => u.id === (inReview ? current.unitId : unitFilter));
  const activeMode = MODES.find((m) => m.id === mode);

  const clearUnit = () => {
    setUnitFilter(null);
    onClearUnitFilter?.();
  };

  if (!practicing) {
    return (
      <div className="max-w-3xl space-y-8 animate-fade-up">
        <h1 className="text-3xl font-bold">Practicar</h1>

        <h2 className="text-xl font-bold">Frases</h2>

        <div role="group" aria-label="Nivel" className="flex flex-wrap gap-2">
          {(
            [
              ['A1-A2', 'A1 y A2'],
              ['B1', 'B1'],
              ['mixed', 'Todo mezclado']
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleLevelChange(id)}
              aria-pressed={level === id && !unitFilter}
              className={`min-h-[44px] px-4 rounded-xl border-2 font-semibold ${
                level === id && !unitFilter
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'border-slate-300 dark:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeUnit && (
          <div className="flex items-center justify-between gap-4 py-3 border-y border-slate-200 dark:border-slate-800">
            <span>
              Solo ejercicios de <strong>{activeUnit.code}</strong>, {activeUnit.title}
            </span>
            <button onClick={clearUnit} className="shrink-0 min-h-[44px] font-semibold underline underline-offset-4">
              Quitar
            </button>
          </div>
        )}

        <div className="space-y-2">
          {MODES.map((m, i) => (
            <button
              key={m.id}
              onClick={() => handleModeChange(m.id)}
              className={`signpost ${i === 0 ? 'is-next' : ''}`}
            >
              <span>
                <span className="flex flex-col">
                  <strong className="text-lg">{m.label}</strong>
                  <span className="text-sm">{m.desc}</span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={handleGenerateAI}
          disabled={aiBusy}
          className="min-h-[52px] inline-flex items-center gap-2.5 px-5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold disabled:opacity-60"
        >
          {aiBusy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          {aiBusy ? 'Creando 15 ejercicios…' : `Crear 15 más de «${activeMode?.label}» con IA`}
        </button>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Escuchar, hablar y escribir</h2>
          <div className="space-y-2">
            {MORE.map((item) => (
              <button key={item.tab} onClick={() => onNavigate(item.tab)} className="signpost">
                <span>
                  <span className="flex flex-col">
                    <strong className="text-lg">{item.label}</strong>
                    <span className="text-sm">{item.desc}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const roundSize = inReview ? reviewQueue.length : ROUND;
  const roundDone = totalAnswered === 0 ? 0 : ((totalAnswered - 1) % roundSize) + 1;
  // Al pasar de ejercicio tras completar la ronda, la barra vuelve a empezar.
  const filled = roundDone === roundSize && !revealed ? 0 : roundDone;
  const chip = 'min-h-[52px] px-4 py-2 rounded-xl border-2 text-lg font-semibold';

  if (showResult) {
    const goHome = () => onNavigate('home');
    return (
      <FocusShell exitLabel="Volver al inicio" onExit={goHome}>
        <ReviewResult results={reviewResults} onOpenUnit={onOpenUnit} onDone={goHome} />
      </FocusShell>
    );
  }

  return (
    <FocusShell
      exitLabel={inReview ? 'Salir del repaso' : 'Salir de la práctica'}
      onExit={() => (inReview ? onNavigate('home') : setPracticing(false))}
      header={
        <>
          <div role="img" aria-label={`${filled} de ${roundSize} ejercicios de la ronda`} className="flex-1 flex gap-1">
            {Array.from({ length: roundSize }, (_, i) => (
              <span
                key={i}
                className={`flex-1 h-2.5 ${
                  i < filled ? 'bg-emerald-600' : i === filled ? 'bg-sign' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            ))}
          </div>
          <span className="shrink-0 font-bold">
            {inReview
              ? `${Math.min(poolCursor + 1, roundSize)} de ${roundSize}`
              : activeUnit && !state.unitProgress[activeUnit.id]?.completed
                ? `${Math.min(solvedCount(state.unitProgress[activeUnit.id]), unitTarget(activeUnit.id))} de ${unitTarget(activeUnit.id)} aciertos`
                : `${streak} seguidas`}
          </span>
        </>
      }
    >
      <div className="flex-1 flex flex-col gap-6 sm:gap-8">
        <div className="space-y-2">
          <p className="text-slate-500 dark:text-slate-400">
            {activeMode?.label}, {current.level}
            {current.isAI ? ', creado con IA' : ''}
            {activeUnit ? `, ${activeUnit.code}` : ''}
          </p>
          {current.verbBase && (
            <p lang="de" className="text-lg font-bold">
              {current.verbBase}
            </p>
          )}
          <h1 className="text-2xl sm:text-[2.375rem] font-bold">{current.prompt}</h1>
          {current.sourceSentence && (
            <p className="pt-3 text-lg sm:text-xl font-medium">
              <German>{current.sourceSentence}</German>
            </p>
          )}
          {current.targetCue && <p className="font-semibold">{current.targetCue}</p>}
        </div>

        {/* Frase con huecos */}
        {current.clozeParts && current.clozeParts.length >= 2 && (
          <p
            lang="de"
            className="py-5 border-y-2 border-slate-900 dark:border-slate-300 text-xl font-medium leading-relaxed"
          >
            {current.clozeParts.map((part, idx) => (
              <React.Fragment key={idx}>
                <span>{part}</span>
                {idx < current.clozeParts!.length - 1 && (
                  <span
                    className={`inline-block min-w-[72px] text-center px-2 mx-1 font-bold border-b-4 ${
                      revealed ? 'border-emerald-600' : 'border-sign'
                    }`}
                  >
                    {revealed ? current.clozeAnswers?.[idx] || current.correctAnswer : '\u00a0'}
                  </span>
                )}
              </React.Fragment>
            ))}
          </p>
        )}

        {/* Ordenar */}
        {current.mode === 'order' && (
          <>
            <div
              lang="de"
              aria-label="Tu frase"
              className="min-h-[80px] py-3 border-y-2 border-slate-900 dark:border-slate-300 flex flex-wrap gap-2 content-start"
            >
              {orderedTokens.map((tok, idx) => (
                <button
                  key={`${tok}-${idx}`}
                  disabled={revealed}
                  onClick={() => setOrderedTokens((prev) => prev.filter((_, i) => i !== idx))}
                  className={`${chip} bg-white dark:bg-slate-900 border-slate-900 dark:border-slate-300`}
                >
                  {tok}
                </button>
              ))}
            </div>
            {!revealed && (
              <>
                <div lang="de" className="flex flex-wrap gap-2.5">
                  {(current.tokens || []).map((tok, idx) => {
                    // Con palabras repetidas, se apagan tantas como se hayan usado.
                    const usedCount = orderedTokens.filter((t) => t === tok).length;
                    const priorSameCount = (current.tokens || []).slice(0, idx).filter((t) => t === tok).length;
                    const isUsed = priorSameCount < usedCount;
                    return (
                      <button
                        key={`${tok}-${idx}`}
                        disabled={isUsed}
                        onClick={() => setOrderedTokens((prev) => [...prev, tok])}
                        className={`${chip} border-transparent bg-slate-200 dark:bg-slate-800 ${
                          isUsed ? 'opacity-30' : 'hover:border-slate-900 dark:hover:border-slate-300'
                        }`}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-auto sm:mt-0 flex gap-2.5">
                  <button
                    onClick={() => setOrderedTokens([])}
                    className="shrink-0 w-[60px] h-[60px] flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
                    aria-label="Borrar la frase"
                  >
                    <RotateCcw className="w-6 h-6" />
                  </button>
                  <button
                    disabled={orderedTokens.length !== (current.tokens || []).length}
                    onClick={handleCheckOrder}
                    className="flex-1 sm:max-w-sm h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-40"
                  >
                    Comprobar
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* Cazar el error */}
        {current.mode === 'error_hunt' && (
          <div lang="de" className="flex flex-wrap gap-2.5">
            {(current.sentenceWords || []).map((word, idx) => {
              const isWrong = idx === current.wrongIndex;
              const isPicked = idx === selectedWordIdx;
              const cls = !revealed
                ? 'border-transparent bg-slate-200 dark:bg-slate-800 hover:border-slate-900 dark:hover:border-slate-300'
                : isWrong
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : isPicked
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 border-transparent opacity-50';
              return (
                <button
                  key={`${word}-${idx}`}
                  disabled={revealed}
                  onClick={() => handleTapWord(idx)}
                  className={`${chip} ${cls}`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        )}

        {/* Escribir la respuesta */}
        {current.mode === 'type' && <TypeAnswer key={`${current.id}-${poolCursor}`} disabled={revealed} onSubmit={handleType} />}

        {/* Elegir una opción */}
        {current.options && current.mode !== 'order' && current.mode !== 'error_hunt' && current.mode !== 'type' && (
          <div className="grid gap-2.5">
            {current.options.map((opt) => {
              const target = current.correctAnswer || current.clozeAnswers?.[0];
              const isRight = opt === target;
              const isPicked = opt === selectedOpt;
              const cls = !revealed
                ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                : isRight
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-800 dark:text-emerald-200'
                  : isPicked
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-600 text-rose-800 dark:text-rose-200'
                    : 'bg-transparent border-slate-200 dark:border-slate-800 opacity-60';
              return (
                <button
                  key={opt}
                  lang="de"
                  disabled={revealed}
                  onClick={() => handleSelectOption(opt)}
                  className={`${chip} w-full text-left ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* Corrección */}
        {revealed && (
          <div aria-live="polite" className="space-y-4 animate-fade-up">
            <p
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 font-bold ${
                isCorrect
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
              }`}
            >
              {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              {isCorrect ? 'Correcto' : 'Casi. Guardado en tus fallos'}
            </p>
            <div className="flex items-start gap-4">
              {current.audioText && (
                <button
                  onClick={() => speak(current.audioText!)}
                  className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
                  aria-label="Escuchar la solución"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              )}
              <div className="space-y-2">
                {current.mode === 'order' && (
                  <p className="text-xl font-semibold">
                    <German>{(current.answerTokens || []).join(' ')}</German>
                  </p>
                )}
                {current.mode === 'error_hunt' && (
                  <p className="text-xl font-semibold">
                    Se dice <span lang="de">{current.correctedWord}</span>
                  </p>
                )}
                {current.mode === 'type' && (
                  <p className="text-xl font-semibold">
                    <German>{current.correctAnswer || ''}</German>
                  </p>
                )}
                {typed?.result === 'case' && <p className="font-semibold">Cuidado con las mayúsculas: en el examen cuentan.</p>}
                <p>{current.explanation}</p>
              </div>
            </div>
            <button
              onClick={() => loadNext()}
              className="w-full sm:w-auto sm:min-w-[240px] h-[60px] px-6 flex items-center justify-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold text-lg"
            >
              {inReview && totalAnswered >= roundSize ? 'Ver el resultado' : 'Siguiente'} <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </FocusShell>
  );
}
