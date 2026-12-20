import React, { useCallback, useEffect, useState } from 'react';
import {
  Flame,
  Volume2,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Loader2,
  X
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { STATIC_DRILLS } from '../data/drills';
import { COURSE_UNITS } from '../data/units';
import { generateProceduralDrill } from '../services/proceduralDrills';
import { generateAIDrillsBatch } from '../services/gemini';
import type { DrillItem, DrillMode, LevelFilter } from '../types';

const MODES: { id: DrillMode; label: string; short: string; desc: string }[] = [
  { id: 'order', label: 'Constructor de Frases', short: 'Orden V2', desc: 'Toca bloques en orden para automatizar V2 y verbo final.' },
  { id: 'cloze', label: 'Huecos Redemittel', short: 'Cloze', desc: 'Completa la palabra exacta en fórmulas oficiales de examen.' },
  { id: 'transform', label: 'Transformación Exprés', short: 'Transformar', desc: 'obwohl ↔ trotzdem, Activa ↔ Pasiva, um...zu, du ↔ Sie.' },
  { id: 'error_hunt', label: 'Caza del Error', short: 'Error', desc: 'Detecta y toca el fallo típico de hispanohablante.' },
  { id: 'verb_prep', label: 'Verbo + Preposición', short: 'Verbo+Prep', desc: 'Ronda rápida de régimen (Akk/Dat) y da-/wo-.' }
];

interface Props {
  initialUnitFilter?: string | null;
  initialLevel?: LevelFilter;
  initialMode?: DrillMode;
  onClearUnitFilter?: () => void;
  onOpenSettings: () => void;
}

export function GymView({ initialUnitFilter, initialLevel, initialMode, onClearUnitFilter, onOpenSettings }: Props) {
  const { state, speak, logError, addAIDrills, markUnitStudied, showToast } = useAppStore();
  const [mode, setMode] = useState<DrillMode>(initialMode || 'order');
  const [level, setLevel] = useState<LevelFilter>(initialLevel || 'mixed');
  const [unitFilter, setUnitFilter] = useState<string | null>(initialUnitFilter || null);
  const [current, setCurrent] = useState<DrillItem>(() => generateProceduralDrill(initialMode || 'order', initialLevel || 'mixed'));
  const [streak, setStreak] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [poolCursor, setPoolCursor] = useState(0);

  useEffect(() => {
    if (initialUnitFilter) {
      setUnitFilter(initialUnitFilter);
      if (initialLevel) setLevel(initialLevel);
      if (initialMode) {
        setMode(initialMode);
        setCurrent(generateProceduralDrill(initialMode, initialLevel || 'mixed'));
      }
    }
  }, [initialUnitFilter, initialLevel, initialMode]);

  const pickNextDrill = useCallback(
    (targetMode: DrillMode, targetLevel: LevelFilter, targetUnit: string | null, cursor: number) => {
      const matchingAI = state.aiDrills.filter(
        (d) => d.mode === targetMode && (targetLevel === 'mixed' || d.level === targetLevel)
      );
      const matchingStatic = STATIC_DRILLS.filter(
        (d) =>
          d.mode === targetMode &&
          (targetUnit ? d.unitId === targetUnit : targetLevel === 'mixed' || d.level === targetLevel)
      );
      const curated = [...matchingAI, ...matchingStatic];

      // Alternate curated/AI items with fresh infinite procedural variations
      if (curated.length > 0 && cursor % 2 === 0) {
        return curated[Math.floor(cursor / 2) % curated.length];
      }
      return generateProceduralDrill(targetMode, targetLevel);
    },
    [state.aiDrills]
  );

  const resetRound = useCallback(() => {
    setRevealed(false);
    setIsCorrect(false);
    setOrderedTokens([]);
    setSelectedOpt(null);
    setSelectedWordIdx(null);
  }, []);

  const loadNext = useCallback(
    (overrideMode?: DrillMode, overrideLevel?: LevelFilter, overrideUnit?: string | null) => {
      const m = overrideMode ?? mode;
      const l = overrideLevel ?? level;
      const u = overrideUnit !== undefined ? overrideUnit : unitFilter;
      const nextCursor = poolCursor + 1;
      setPoolCursor(nextCursor);
      setCurrent(pickNextDrill(m, l, u, nextCursor));
      resetRound();
    },
    [mode, level, unitFilter, poolCursor, pickNextDrill, resetRound]
  );

  const handleModeChange = (nextMode: DrillMode) => {
    setMode(nextMode);
    setPoolCursor(0);
    setCurrent(pickNextDrill(nextMode, level, unitFilter, 0));
    resetRound();
  };

  const handleLevelChange = (nextLevel: LevelFilter) => {
    setLevel(nextLevel);
    setUnitFilter(null);
    onClearUnitFilter?.();
    setPoolCursor(0);
    setCurrent(pickNextDrill(mode, nextLevel, null, 0));
    resetRound();
  };

  const finalizeAnswer = (ok: boolean, userAnswer: string, correctAnswer: string) => {
    setRevealed(true);
    setIsCorrect(ok);
    setTotalAnswered((t) => t + 1);
    if (ok) {
      setStreak((s) => s + 1);
      setCorrectTotal((c) => c + 1);
      if (unitFilter) markUnitStudied(unitFilter, undefined, 100);
    } else {
      setStreak(0);
      logError({
        category: current.errorCategory,
        source: `Gimnasio · ${MODES.find((m) => m.id === current.mode)?.short || current.mode}`,
        prompt: current.prompt + (current.sourceSentence ? ` — ${current.sourceSentence}` : ''),
        userAnswer,
        correctAnswer,
        explanation: current.explanation
      });
    }
  };

  const handleCheckOrder = () => {
    const userStr = orderedTokens.join(' ');
    const targetStr = (current.answerTokens || []).join(' ');
    finalizeAnswer(userStr === targetStr, userStr, targetStr);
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
        level,
        topicHint: unitObj ? `${unitObj.code}: ${unitObj.title}` : undefined
      });
      addAIDrills(batch);
      if (batch.length > 0) {
        setCurrent(batch[0]);
        resetRound();
      }
      showToast(`${batch.length} ejercicios IA guardados en tu Banco Propio`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error generando ejercicios IA');
    } finally {
      setAiBusy(false);
    }
  };

  const activeUnit = COURSE_UNITS.find((u) => u.id === unitFilter);
  const aiCountForMode = state.aiDrills.filter((d) => d.mode === mode).length;

  return (
    <div className="space-y-4 animate-fade-up">
      {/* Header + Streak */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Gimnasio de Estructuras</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Memoria muscular instantánea offline + lotes infinitos con Gemini IA.
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-extrabold text-sm shrink-0">
          <Flame className="w-4 h-4" />
          {streak}
        </div>
      </div>

      {/* Top Level Filter */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
        {(
          [
            ['A1-A2', 'Bases A1–A2'],
            ['B1', 'B1 Completo'],
            ['mixed', 'Mezclado']
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => handleLevelChange(id)}
            className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition ${
              level === id
                ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activeUnit && (
        <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 text-xs">
          <span className="font-semibold text-brand-800 dark:text-brand-200">
            Enfoque unidad: <strong>{activeUnit.code}</strong> · {activeUnit.title}
          </span>
          <button
            onClick={() => {
              setUnitFilter(null);
              onClearUnitFilter?.();
            }}
            className="p-1 text-brand-600 hover:bg-brand-100 rounded-md"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 5 Mode Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => handleModeChange(m.id)}
            className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-xs font-bold border transition ${
              mode === m.id
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {m.short}
          </button>
        ))}
      </div>

      {/* Exercise Card */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {current.level}
            </span>
            {current.isAI && (
              <span className="font-bold px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300">
                IA Propia
              </span>
            )}
            <span>{totalAnswered > 0 ? `${Math.round((correctTotal / totalAnswered) * 100)}% acierto` : MODES.find((m) => m.id === mode)?.label}</span>
          </div>
          {aiCountForMode > 0 && <span className="font-semibold text-violet-600 dark:text-violet-400">+{aiCountForMode} IA</span>}
        </div>

        <div className="space-y-2">
          {current.verbBase && (
            <span className="inline-block text-sm font-extrabold px-3 py-1 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200">
              {current.verbBase}
            </span>
          )}
          <h2 className="text-lg font-bold leading-snug">{current.prompt}</h2>
          {current.sourceSentence && (
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-sm font-semibold">
              {current.sourceSentence}
            </div>
          )}
          {current.targetCue && (
            <p className="text-xs font-bold text-brand-600 dark:text-brand-400">{current.targetCue}</p>
          )}
        </div>

        {/* Cloze sentence display */}
        {current.clozeParts && current.clozeParts.length >= 2 && (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-base font-semibold leading-relaxed">
            {current.clozeParts.map((part, idx) => (
              <React.Fragment key={idx}>
                <span>{part}</span>
                {idx < current.clozeParts!.length - 1 && (
                  <span className="inline-block min-w-[56px] text-center px-2.5 py-0.5 mx-1 rounded-lg bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 font-bold">
                    {revealed ? current.clozeAnswers?.[idx] || current.correctAnswer : '___'}
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Mode 1: Tap-to-Order */}
        {current.mode === 'order' && (
          <div className="space-y-3">
            <div className="min-h-[68px] p-3.5 rounded-2xl border-2 border-dashed border-brand-300 dark:border-brand-700 bg-brand-50/40 dark:bg-brand-950/20 flex flex-wrap gap-2 items-start">
              {orderedTokens.length === 0 && (
                <span className="text-xs text-slate-400 py-1">Toca los bloques en el orden correcto…</span>
              )}
              {orderedTokens.map((tok, idx) => (
                <button
                  key={`${tok}-${idx}`}
                  disabled={revealed}
                  onClick={() => setOrderedTokens((prev) => prev.filter((_, i) => i !== idx))}
                  className="px-3.5 py-2 rounded-xl bg-brand-600 text-white text-sm font-bold shadow-sm active:scale-95 transition"
                >
                  {tok}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {(current.tokens || []).map((tok, idx) => {
                // Track duplicate tokens accurately by comparing slice counts
                const usedCount = orderedTokens.filter((t) => t === tok).length;
                const priorSameCount = (current.tokens || []).slice(0, idx).filter((t) => t === tok).length;
                const isUsed = priorSameCount < usedCount;
                return (
                  <button
                    key={`${tok}-${idx}`}
                    disabled={revealed || isUsed}
                    onClick={() => setOrderedTokens((prev) => [...prev, tok])}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition ${
                      isUsed
                        ? 'opacity-25 bg-slate-100 dark:bg-slate-800 border-transparent'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-brand-400 active:scale-95'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>
            {!revealed && (
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => setOrderedTokens([])}
                  className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold text-sm"
                  aria-label="Limpiar orden"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  disabled={orderedTokens.length !== (current.tokens || []).length}
                  onClick={handleCheckOrder}
                  className="flex-1 py-3 rounded-2xl bg-brand-600 text-white font-extrabold text-sm disabled:opacity-40 transition"
                >
                  Comprobar frase
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mode 4: Error Hunt */}
        {current.mode === 'error_hunt' && (
          <div className="flex flex-wrap gap-2">
            {(current.sentenceWords || []).map((word, idx) => {
              const isWrong = idx === current.wrongIndex;
              const isPicked = idx === selectedWordIdx;
              const cls = !revealed
                ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-rose-400 active:scale-95'
                : isWrong
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : isPicked
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 border-transparent opacity-55';
              return (
                <button
                  key={`${word}-${idx}`}
                  onClick={() => handleTapWord(idx)}
                  className={`px-4 py-3 rounded-2xl border text-base font-bold transition ${cls}`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        )}

        {/* Modes 2, 3, 5: Options */}
        {current.options && current.mode !== 'order' && current.mode !== 'error_hunt' && (
          <div className="grid gap-2.5">
            {current.options.map((opt) => {
              const target = current.correctAnswer || current.clozeAnswers?.[0];
              const isRight = opt === target;
              const isPicked = opt === selectedOpt;
              const cls = !revealed
                ? 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-brand-400 active:scale-[0.99]'
                : isRight
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                  : isPicked
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-800 dark:text-rose-200'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-55';
              return (
                <button
                  key={opt}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl border text-sm font-bold transition ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* Instant Feedback */}
        {revealed && (
          <div
            className={`p-4 rounded-2xl border space-y-2.5 animate-fade-up ${
              isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-sm">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-800 dark:text-emerald-300">¡Clavado!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span className="text-rose-800 dark:text-rose-300">Guardado en Registro de Errores</span>
                  </>
                )}
              </div>
              {current.audioText && (
                <button
                  onClick={() => speak(current.audioText!)}
                  className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-brand-600 dark:text-brand-400"
                  aria-label="Escuchar solución"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>
            {current.mode === 'order' && !isCorrect && (
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {(current.answerTokens || []).join(' ')}
              </p>
            )}
            {current.mode === 'error_hunt' && (
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Corrección: <span className="text-emerald-700 dark:text-emerald-300">{current.correctedWord}</span>
              </p>
            )}
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{current.explanation}</p>
            <button
              onClick={() => loadNext()}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm"
            >
              Siguiente variación <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Generate 15 more with AI */}
      <button
        onClick={handleGenerateAI}
        disabled={aiBusy}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm shadow-sm hover:opacity-95 disabled:opacity-60 transition"
      >
        {aiBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
        {aiBusy ? 'Generando lote de 15 ejercicios con Gemini…' : 'Generar 15 más con IA (Banco Propio)'}
      </button>
    </div>
  );
}
