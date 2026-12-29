import React, { useEffect, useState } from 'react';
import { Clock, Flag, Sparkles, Loader2, ChevronDown, ChevronUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { REDEMITTEL_ES } from '../../data/redemittelEs';
import type { ExamModel, SchreibenEvaluation, SchreibenTask } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { evaluateSchreiben } from '../../services/gemini';
import { useCountdown, useExamDraft } from '../../services/examDrafts';
import { SimHeader } from './SimHeader';
import { TemplatePicker } from '../TemplatePicker';
import { EXAM_GUIDES } from '../../data/examGuides';
import { useExamTranslation } from './ExamTranslation';

interface Props {
  exam: ExamModel;
  onExit: () => void;
  onOpenSettings: () => void;
}

interface SchreibenDraft {
  taskIdx: number;
  texts: Record<string, string>;
  evals: Record<string, SchreibenEvaluation>;
  secondsLeft: number;
  /** Finalizado a mano, antes de que se acabe el tiempo. */
  finished: boolean;
}

const DURATION_SEC = 60 * 60;
const MIN_WORDS_TO_EVALUATE = 10;

function countWords(text = ''): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

export function SchreibenSim({ exam, onExit, onOpenSettings }: Props) {
  const { toggle, es } = useExamTranslation(exam);
  const { state, recordExamAttempt, logError, showToast } = useAppStore();
  const [draft, update, restart] = useExamDraft<SchreibenDraft>(
    exam.id,
    'schreiben',
    { taskIdx: 0, texts: {}, evals: {}, secondsLeft: DURATION_SEC, finished: false },
    (d) => Object.values(d.texts).some((t) => t.trim())
  );
  const { taskIdx, texts, evals, secondsLeft, finished } = draft;
  const closed = finished || secondsLeft === 0;
  useCountdown(!closed, update);
  const [showRedemittel, setShowRedemittel] = useState(false);
  const [busy, setBusy] = useState(false);

  const task = exam.schreiben[taskIdx];
  const variants = EXAM_GUIDES.schreiben.parts[task.number - 1]?.variants;
  const userText = texts[task.id] || '';
  const wordCount = countWords(userText);
  const underHalf = wordCount > 0 && wordCount < task.minWordsWarning;
  const evaluation = evals[task.id];

  const setText = (next: (text: string) => string) => {
    update((p) => ({ texts: { ...p.texts, [task.id]: next(p.texts[task.id] || '') } }));
  };

  const emptyTasks = exam.schreiben.filter((t) => !(texts[t.id] || '').trim()).length;
  const pendingTasks = exam.schreiben.filter((t) => !evals[t.id] && countWords(texts[t.id]) >= MIN_WORDS_TO_EVALUATE);

  // Al finalizar se lleva la vista hasta el aviso, que queda arriba del todo.
  useEffect(() => {
    if (finished) document.getElementById('resultado')?.scrollIntoView({ block: 'center' });
  }, [finished]);

  const handleFinish = () => {
    if (emptyTasks === exam.schreiben.length) {
      showToast('No habías escrito nada: el intento no se guarda');
      onExit();
      return;
    }
    update({ finished: true });
  };

  const handleEvaluate = async (tasks: SchreibenTask[]) => {
    if (!state.settings.geminiApiKey) {
      showToast('Configura tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    if (tasks.some((t) => countWords(texts[t.id]) < MIN_WORDS_TO_EVALUATE)) {
      showToast('Escribe al menos unas frases antes de evaluar');
      return;
    }
    setBusy(true);
    try {
      for (const current of tasks) {
        const result = await evaluateSchreiben({
          apiKey: state.settings.geminiApiKey,
          model: state.settings.geminiModel,
          task: current,
          userText: texts[current.id]
        });
        update((p) => ({ evals: { ...p.evals, [current.id]: result } }));
        const pct = Math.round((result.totalScore / result.maxScore) * 100);
        recordExamAttempt({
          modelId: exam.id,
          modelTitle: `${exam.title} · A${current.number}`,
          module: 'schreiben',
          score: result.totalScore,
          maxScore: result.maxScore,
          percentage: pct,
          passed: result.passed,
          durationSec: DURATION_SEC - secondsLeft,
          feedbackSummary: result.summary
        });
        result.keyMistakes?.slice(0, 4).forEach((m) => {
          logError({
            category: m.category || 'G',
            source: `Schreiben A${current.number}`,
            prompt: `Revisión de redacción: ${current.title}`,
            userAnswer: m.original,
            correctAnswer: m.fix,
            explanation: m.reason
          });
        });
        showToast(`Evaluación lista: ${result.totalScore}/${result.maxScore}`);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error evaluando con Gemini');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4 animate-fade-up">
      <SimHeader
        title="Schreiben"
        onExit={onExit}
        onRestart={restart}
        confirmRestart={Object.keys(texts).length > 0}
        canRestart={!busy && (closed || Object.keys(texts).length > 0)}
        onFinish={closed || busy ? undefined : handleFinish}
        finishQuestion={
          emptyTasks === exam.schreiben.length
            ? undefined
            : emptyTasks > 0
              ? `¿Finalizar con ${emptyTasks} sin escribir?`
              : '¿Finalizar el intento?'
        }
        secondsLeft={secondsLeft}
      />

      {closed && (
        <div id="resultado" className="p-4 rounded-2xl border bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-800 space-y-3">
          <div className="flex items-start gap-2 text-sm">
            {finished ? (
              <Flag className="w-5 h-5 shrink-0 text-amber-600" />
            ) : (
              <Clock className="w-5 h-5 shrink-0 text-amber-600" />
            )}
            <p>
              <strong>{finished ? 'Intento finalizado.' : 'Tiempo terminado.'}</strong> Como en el examen, ya no puedes
              cambiar los textos, pero sí corregirlos con la IA.
            </p>
          </div>
          {pendingTasks.length > 0 && (
            <button
              onClick={() => handleEvaluate(pendingTasks)}
              disabled={busy}
              className="min-h-[48px] px-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 text-white font-bold disabled:opacity-60"
            >
              {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {busy
                ? 'Corrigiendo…'
                : pendingTasks.length === 1
                  ? `Corregir la Aufgabe ${pendingTasks[0].number}`
                  : `Corregir los ${pendingTasks.length} textos`}
            </button>
          )}
        </div>
      )}

      {/* Task switcher */}
      <div
        lang="de"
        className="flex gap-6 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800"
      >
        {exam.schreiben.map((t, idx) => (
          <button
            key={t.id}
            onClick={() => update({ taskIdx: idx })}
            aria-current={taskIdx === idx ? 'step' : undefined}
            className={`shrink-0 min-h-[48px] px-1 border-b-4 ${
              taskIdx === idx ? 'border-sign font-bold' : 'border-transparent font-medium text-slate-500'
            }`}
          >
            Aufgabe {t.number}
            <span lang="es" className="ml-1.5 text-sm font-medium">
              {t.maxPoints} puntos
            </span>
          </button>
        ))}
      </div>

      {toggle}

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-start">
        {/* Prompt card */}
        <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 lang="de" className="font-bold text-xl">
              {task.title}
            </h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              {task.register}
            </span>
          </div>
          <p lang="de" className="leading-relaxed">
            {task.prompt}
            {es(task.prompt)}
          </p>
          <ul lang="de" className="list-disc pl-5 space-y-1.5 font-medium">
            {task.bullets.map((b, i) => (
              <li key={i}>
                {b}
                {es(b)}
              </li>
            ))}
          </ul>

          {variants && (
            <details>
              <summary className="min-h-[48px] px-3.5 flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                Ver las plantillas ({variants.length})
              </summary>
              <div className="pt-3">
                <TemplatePicker key={task.number} variants={variants} />
              </div>
            </details>
          )}

          {/* Collapsible Redemittel */}
          <div className="pt-1">
            <button
              onClick={() => setShowRedemittel((v) => !v)}
              className="w-full flex items-center justify-between px-3.5 min-h-[48px] rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300"
            >
              <span>Frases útiles ({task.redemittel.length})</span>
              {showRedemittel ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {showRedemittel && (
              <div className="mt-2 space-y-1.5 animate-fade-up">
                {task.redemittel.map((r, i) => (
                  <button
                    key={i}
                    disabled={closed}
                    onClick={() => setText((text) => (text ? `${text}\n` : '') + r)}
                    lang="de"
                    className="w-full text-left px-3.5 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300 font-medium"
                  >
                    + {r}
                    {REDEMITTEL_ES[r] && (
                      <span lang="es" className="block text-sm font-normal text-slate-600 dark:text-slate-300">
                        {REDEMITTEL_ES[r]}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Textarea + Live counter */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-bold ${underHalf ? 'text-rose-600' : wordCount >= task.targetWords ? 'text-emerald-600' : 'text-slate-600 dark:text-slate-400'}`}
            >
              {wordCount} de {task.targetWords} palabras
            </span>
            {underHalf && (
              <span className="inline-flex items-center gap-1 text-rose-600 font-bold">
                <AlertTriangle className="w-4 h-4" /> Demasiado corto: escribe al menos {task.minWordsWarning}
              </span>
            )}
          </div>
          <textarea
            rows={14}
            lang="de"
            aria-label="Tu texto en alemán"
            value={userText}
            readOnly={closed}
            onChange={(e) => setText(() => e.target.value)}
            placeholder="Escribe aquí tu texto en alemán"
            className="w-full p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-300 leading-relaxed"
          />
        </div>
      </div>

      <button
        onClick={() => handleEvaluate([task])}
        disabled={busy}
        className="w-full sm:w-auto sm:px-8 h-[60px] flex items-center justify-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-60"
      >
        {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
        {busy ? 'Corrigiendo…' : 'Corregir como en el examen'}
      </button>

      {evaluation && (
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 animate-fade-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500">Puntuación estimada</p>
              <p className="text-3xl font-bold">
                {evaluation.totalScore} / {evaluation.maxScore}
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${evaluation.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {evaluation.passed ? 'Apto' : 'Mejorar'}
            </span>
          </div>

          <p>{evaluation.summary}</p>

          <div className="grid sm:grid-cols-2 gap-2.5">
            {(
              [
                ['Erfüllung', evaluation.criteria.erfuellung],
                ['Kohärenz', evaluation.criteria.kohaerenz],
                ['Wortschatz', evaluation.criteria.wortschatz],
                ['Strukturen', evaluation.criteria.strukturen]
              ] as const
            ).map(([label, crit]) => (
              <div key={label} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 space-y-1">
                <div className="flex justify-between font-bold">
                  <span>{label}</span>
                  <span>
                    {crit.score}/{crit.max}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{crit.comment}</p>
              </div>
            ))}
          </div>

          {evaluation.keyMistakes?.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-slate-500">Errores clave (guardados en Registro)</p>
              {evaluation.keyMistakes.map((m, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-xs">
                  <span className="line-through text-rose-600">{m.original}</span> →{' '}
                  <span className="font-bold text-emerald-700 dark:text-emerald-300">{m.fix}</span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">{m.reason}</p>
                </div>
              ))}
            </div>
          )}

          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1">
            <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Versión B1 corregida</p>
            <p lang="de" className="whitespace-pre-line">
              {evaluation.correctedText}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
