import React, { useState } from 'react';
import { CheckCircle2, Loader2, Shuffle, Sparkles, Volume2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { WRITING_PROMPTS } from '../../data/writingPrompts';
import { evaluateSchreiben } from '../../services/gemini';
import { todayISODate } from '../../services/sync';
import { REDEMITTEL_ES } from '../../data/redemittelEs';
import type { SchreibenEvaluation, UserPersistedState } from '../../types';
import { PracticeHeader } from './PracticeHeader';

const DRAFT_KEY = 'goethe_b1_writing_draft_v1';
const MAX_LOGGED_ERRORS = 3;

interface Draft {
  id: string;
  text: string;
}

function loadDraft(): Draft | null {
  try {
    const draft = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || 'null') as Draft | null;
    return draft?.text && WRITING_PROMPTS.some((p) => p.id === draft.id) ? draft : null;
  } catch {
    return null;
  }
}

function saveDraft(draft: Draft | null): void {
  try {
    if (draft?.text.trim()) window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    else window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Sin espacio o en navegación privada: se sigue sin borrador.
  }
}

/** Avanza una tarea por cada día en que se ha escrito, empezando por el nivel del plan. */
function nextPrompt(state: UserPersistedState): number {
  const today = todayISODate();
  const written = Object.entries(state.dailyLog || {}).filter(([day, ids]) => day < today && ids.includes('writing')).length;
  const start = state.studyPlan?.startLevel === 'B1' ? WRITING_PROMPTS.findIndex((p) => p.level === 'B1') : 0;
  return (start + written) % WRITING_PROMPTS.length;
}

interface Props {
  onBack: () => void;
  onOpenSettings: () => void;
}

export function WritingView({ onBack, onOpenSettings }: Props) {
  const { state, speak, logError, recordPractice, showToast } = useAppStore();
  const [draft] = useState(loadDraft);
  const [promptIdx, setPromptIdx] = useState(() =>
    draft ? WRITING_PROMPTS.findIndex((p) => p.id === draft.id) : nextPrompt(state)
  );
  const [text, setText] = useState(draft?.text || '');
  const [finished, setFinished] = useState(false);
  const [evaluation, setEvaluation] = useState<SchreibenEvaluation | null>(null);
  const [busy, setBusy] = useState(false);
  const prompt = WRITING_PROMPTS[promptIdx];
  const { geminiApiKey, geminiModel } = state.settings;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const longEnough = wordCount >= prompt.minWordsWarning;

  const changeText = (next: string) => {
    setText(next);
    saveDraft({ id: prompt.id, text: next });
  };

  const changePrompt = () => {
    if (!finished && text.trim() && !window.confirm('Se borrará lo que has escrito. ¿Cambiar de tarea?')) return;
    saveDraft(null);
    setText('');
    setFinished(false);
    setEvaluation(null);
    setPromptIdx((promptIdx + 1) % WRITING_PROMPTS.length);
  };

  const finish = () => {
    setFinished(true);
    saveDraft(null);
    recordPractice('writing');
  };

  const evaluate = async () => {
    if (!geminiApiKey) {
      showToast('Pega tu API Key gratuita de Gemini en Ajustes para corregir el texto');
      onOpenSettings();
      return;
    }
    setBusy(true);
    try {
      const res = await evaluateSchreiben({ apiKey: geminiApiKey, model: geminiModel, task: prompt, userText: text });
      setEvaluation(res);
      finish();
      res.keyMistakes.slice(0, MAX_LOGGED_ERRORS).forEach((m) =>
        logError({
          category: m.category,
          source: 'Escribe un texto corto',
          prompt: `Escribe mejor: «${m.original}»`,
          userAnswer: m.original,
          correctAnswer: m.fix,
          explanation: m.reason
        })
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo corregir el texto');
    } finally {
      setBusy(false);
    }
  };

  const card = 'p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3';

  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader
        title="Escribe un texto corto"
        detail="Escríbelo sin traductor. Al terminar podrás compararlo con un modelo."
        onBack={onBack}
      />

      <section className={card}>
        <p className="text-sm text-slate-500">
          {prompt.level}, como la tarea {prompt.number} de Schreiben
        </p>
        <h2 className="text-xl font-bold">{prompt.title}</h2>
        <p className="text-slate-600 dark:text-slate-300">{prompt.es}</p>
        <p lang="de" className="font-medium">
          {prompt.prompt}
        </p>
        <ul lang="de" className="list-disc pl-5 space-y-1.5 font-medium">
          {prompt.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <details>
          <summary className="min-h-[44px] flex items-center cursor-pointer font-semibold underline underline-offset-4">
            Frases útiles
          </summary>
          <ul lang="de" className="space-y-1.5 pt-1">
            {prompt.redemittel.map((r) => (
              <li key={r}>
                {r}
                {REDEMITTEL_ES[r] && (
                  <span lang="es" className="block text-sm font-normal text-slate-600 dark:text-slate-300">
                    {REDEMITTEL_ES[r]}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </details>
        <button
          disabled={busy}
          onClick={changePrompt}
          className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold disabled:opacity-40"
        >
          <Shuffle className="w-4 h-4" /> Otra tarea
        </button>
      </section>

      <section className="space-y-3">
        <p className={`font-bold ${wordCount >= prompt.targetWords ? 'text-emerald-600' : 'text-slate-600 dark:text-slate-400'}`}>
          {wordCount} de unas {prompt.targetWords} palabras
        </p>
        <textarea
          rows={10}
          lang="de"
          spellCheck={false}
          aria-label="Tu texto en alemán"
          value={text}
          readOnly={finished || busy}
          onChange={(e) => changeText(e.target.value)}
          placeholder="Escribe aquí tu texto en alemán"
          className="w-full p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-300 leading-relaxed"
        />
        {!longEnough && (
          <p className="text-sm text-slate-500">Escribe al menos {prompt.minWordsWarning} palabras para poder terminar.</p>
        )}
        <div className="flex flex-col sm:flex-row gap-2.5">
          {!finished && (
            <button
              disabled={!longEnough || busy}
              onClick={finish}
              className="min-h-[60px] px-6 rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-40"
            >
              Terminar y ver un modelo
            </button>
          )}
          {!evaluation && (
            <button
              disabled={!longEnough || busy}
              onClick={evaluate}
              className="min-h-[60px] px-6 inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold disabled:opacity-40"
            >
              {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {busy ? 'Corrigiendo…' : 'Corregir con Gemini'}
            </button>
          )}
        </div>
      </section>

      {evaluation && (
        <section className={card}>
          <p className="text-lg font-bold">
            {evaluation.totalScore} de {evaluation.maxScore} puntos
          </p>
          <p>{evaluation.summary}</p>
          {evaluation.keyMistakes.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Correcciones</h2>
              {evaluation.keyMistakes.map((m, i) => (
                <div key={i} className="text-sm">
                  <p lang="de" className="text-rose-600 dark:text-rose-400 line-through">
                    {m.original}
                  </p>
                  <p lang="de" className="text-emerald-700 dark:text-emerald-300 font-semibold">
                    {m.fix}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">{m.reason}</p>
                </div>
              ))}
            </div>
          )}
          <h2 className="text-xl font-bold">Tu texto corregido</h2>
          <p lang="de" className="leading-relaxed whitespace-pre-line">
            {evaluation.correctedText}
          </p>
        </section>
      )}

      {finished && (
        <section className={card}>
          <p className="inline-flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-5 h-5" /> Tarea de hoy hecha
          </p>
          <h2 className="text-xl font-bold">Repasa tu texto</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>¿Respondes a los tres puntos?</li>
            <li>¿El verbo está en posición 2, y al final después de «weil», «dass» o «wenn»?</li>
            <li>¿Los sustantivos llevan mayúscula y el artículo correcto?</li>
            {prompt.register !== 'opinion' && <li>¿El saludo y la despedida encajan con «du» o con «Sie»?</li>}
          </ul>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Un modelo posible</h2>
            <button
              onClick={() => speak(prompt.model)}
              aria-label="Escuchar el modelo"
              className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
          <p lang="de" className="leading-relaxed whitespace-pre-line">
            {prompt.model}
          </p>
        </section>
      )}
    </div>
  );
}
