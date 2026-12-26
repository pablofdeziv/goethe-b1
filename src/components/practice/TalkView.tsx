import React, { useState } from 'react';
import { ArrowRight, Loader2, Mic, Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { TALK_LESSONS } from '../../data/talk';
import { COURSE_UNITS } from '../../data/units';
import { blobToBase64, toWav, unlockSpeechForIOS } from '../../services/audio';
import { evaluateTalk } from '../../services/gemini';
import {
  TALK_SHORT_MINUTES,
  TALK_TASK_ID,
  buildTalkSteps,
  pickTalkUnit,
  startSeconds,
  talkLesson,
  talkMinutes,
  talkRound,
  type TalkStep
} from '../../services/talk';
import type { SpeakingFeedback } from '../../types';
import { FocusShell } from '../FocusShell';
import { PracticeHeader } from './PracticeHeader';
import { SpeakingFeedbackCard } from './SpeakingFeedbackCard';
import { QuestionStep, RepeatStep, SpeechStep, SwapStep } from './TalkSteps';
import { useLinePlayer } from './useLinePlayer';

const MAX_LOGGED_ERRORS = 3;

const STEP_TITLES: Record<TalkStep['kind'], string> = {
  repeat: 'Oye y repite',
  swap: 'Cambia una palabra',
  question: 'Contesta sin leer',
  turn: 'Conversa',
  speech: 'Habla más rato'
};

const STEP_DETAILS: Record<TalkStep['kind'], string> = {
  repeat: 'Cuatro frases hechas que te sirven muchas veces.',
  swap: 'La misma frase con otra palabra, sin pasar por el español.',
  question: 'Oyes una pregunta y tienes unos segundos para empezar.',
  turn: 'Una conversación corta con esas mismas frases.',
  speech: 'Una respuesta larga con sus partes en orden.'
};

interface Answer {
  question: string;
  audio: Blob;
}

interface Run {
  steps: TalkStep[];
  index: number;
  ok: number;
  total: number;
  /** Respuestas grabadas de la conversación y de la respuesta larga, para corregirlas. */
  answers: Answer[];
}

interface Props {
  onBack: () => void;
  onOpenSettings: () => void;
}

export function TalkView({ onBack, onOpenSettings }: Props) {
  const { state, todayPlan, recordTalk, showToast } = useAppStore();
  const planned = todayPlan.find((t) => t.id === TALK_TASK_ID)?.target as { unitId: string; short: boolean } | undefined;
  const [unitId, setUnitId] = useState(() => planned?.unitId || pickTalkUnit(state));
  const [short, setShort] = useState(planned?.short ?? false);
  const [micOn, setMicOn] = useState(true);
  const [starting, setStarting] = useState(false);
  const [run, setRun] = useState<Run | null>(null);

  const lesson = talkLesson(unitId);
  const round = talkRound(state, unitId);

  const micFailed = () => {
    setMicOn(false);
    showToast('No se pudo usar el micrófono: sigues sin grabarte');
  };

  const begin = async () => {
    // Safari solo deja hablar al navegador si la primera vez es dentro de un toque.
    unlockSpeechForIOS();
    setStarting(true);
    try {
      // El permiso se pide antes de empezar, para que no corte la primera respuesta.
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setMicOn(true);
    } catch {
      micFailed();
    }
    setStarting(false);
    setRun({ steps: buildTalkSteps(state, unitId, short), index: 0, ok: 0, total: 0, answers: [] });
  };

  if (!run) {
    const kinds = Array.from(new Set(buildTalkSteps(state, unitId, short).map((s) => s.kind)));
    return (
      <div className="max-w-3xl space-y-6 animate-fade-up">
        <PracticeHeader title={lesson.goal} detail="Practica en voz alta. Equivocarse no importa: importa contestar." onBack={onBack} />

        <ol className="border-b border-slate-200 dark:border-slate-800">
          {kinds.map((kind, i) => (
            <li key={kind} className="flex gap-4 py-4 border-t border-slate-200 dark:border-slate-800">
              <span className="waymark w-9 h-9 font-bold">{i + 1}</span>
              <span>
                <strong className="block">{STEP_TITLES[kind]}</strong>
                <span className="text-slate-600 dark:text-slate-300">{STEP_DETAILS[kind]}</span>
              </span>
            </li>
          ))}
        </ol>
        {round > 0 && (
          <p className="text-slate-600 dark:text-slate-300">
            Esta conversación ya te salió. Ahora cambian las preguntas y tienes {startSeconds(round)} segundos para empezar.
          </p>
        )}

        <div role="group" aria-label="Duración" className="flex gap-2">
          {[false, true].map((value) => (
            <button
              key={String(value)}
              onClick={() => setShort(value)}
              aria-pressed={short === value}
              className={`px-4 min-h-[48px] rounded-xl font-semibold border-2 ${
                short === value ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
              }`}
            >
              {value ? `Corta, ${TALK_SHORT_MINUTES} min` : `Entera, ${talkMinutes(unitId)} min`}
            </button>
          ))}
        </div>

        <button
          onClick={begin}
          disabled={starting}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[60px] px-5 rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-60"
        >
          {starting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mic className="w-5 h-5" />} Empezar
        </button>

        <label className="block space-y-1.5">
          <span className="font-semibold">Practicar otra conversación</span>
          <select
            value={unitId}
            onChange={(e) => setUnitId(e.target.value)}
            className="w-full min-h-[52px] px-3 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            {TALK_LESSONS.map((l) => (
              <option key={l.unitId} value={l.unitId}>
                {COURSE_UNITS.find((u) => u.id === l.unitId)?.code} · {l.goal}
              </option>
            ))}
          </select>
        </label>
      </div>
    );
  }

  const step = run.steps[run.index];
  if (!step) {
    return (
      <FocusShell exitLabel="Volver" onExit={onBack}>
        <TalkResult run={run} unitId={unitId} onDone={onBack} onOpenSettings={onOpenSettings} />
      </FocusShell>
    );
  }

  const next = (ok?: boolean, answer?: Answer) => {
    const following: Run = {
      ...run,
      index: run.index + 1,
      ok: run.ok + (ok ? 1 : 0),
      total: run.total + (ok === undefined ? 0 : 1),
      answers: answer ? [...run.answers, answer] : run.answers
    };
    if (following.index === run.steps.length) recordTalk({ unitId, ok: following.ok, total: following.total });
    setRun(following);
  };
  /** Las preguntas sueltas no se mandan a corregir, para que la petición sea corta. */
  const answered = (question: string, keep: boolean) => (ok: boolean, audio?: Blob) =>
    next(ok, keep && audio ? { question, audio } : undefined);

  const mic = { micOn, onMicError: micFailed };
  return (
    <FocusShell
      exitLabel="Salir de la práctica"
      onExit={() => setRun(null)}
      header={
        <>
          <div
            role="progressbar"
            aria-label="Avance de la práctica"
            aria-valuenow={run.index}
            aria-valuemin={0}
            aria-valuemax={run.steps.length}
            className="flex-1 h-2.5 bg-slate-200 dark:bg-slate-800"
          >
            <div className="h-full bg-emerald-600" style={{ width: `${(run.index / run.steps.length) * 100}%` }} />
          </div>
          <span className="shrink-0 font-bold">
            {run.index + 1} de {run.steps.length}
          </span>
        </>
      }
    >
      <div key={run.index} className="flex-1 flex flex-col gap-6">
        <h1 className="text-xl font-bold">{STEP_TITLES[step.kind]}</h1>
        {step.kind === 'repeat' && <RepeatStep piece={step.piece} onNext={() => next()} />}
        {step.kind === 'swap' && <SwapStep piece={step.piece} swap={step.swap} onNext={() => next()} />}
        {step.kind === 'question' && (
          <QuestionStep {...mic} line={step.line} seconds={startSeconds(round)} onAnswered={answered(step.line.de, false)} />
        )}
        {step.kind === 'turn' && (
          <QuestionStep
            {...mic}
            line={step.line}
            scene={step.scene}
            cue={step.cue}
            seconds={startSeconds(round)}
            onAnswered={answered(step.line.de, true)}
          />
        )}
        {step.kind === 'speech' && (
          <SpeechStep {...mic} speech={step.speech} showStarters={round === 0} onAnswered={answered(step.speech.de, true)} />
        )}
      </div>
    </FocusShell>
  );
}

function TalkResult({
  run,
  unitId,
  onDone,
  onOpenSettings
}: {
  run: Run;
  unitId: string;
  onDone: () => void;
  onOpenSettings: () => void;
}) {
  const { state, logError, showToast } = useAppStore();
  const player = useLinePlayer();
  const [feedback, setFeedback] = useState<SpeakingFeedback | null>(null);
  const [busy, setBusy] = useState(false);
  const { geminiApiKey, geminiModel } = state.settings;

  const correct = async () => {
    if (!geminiApiKey) {
      showToast('Pega tu API Key gratuita de Gemini en Ajustes para corregir la conversación');
      onOpenSettings();
      return;
    }
    setBusy(true);
    try {
      const answers = await Promise.all(
        run.answers.map(async ({ question, audio }) => {
          const wav = await toWav(audio);
          return { question, audioBase64: await blobToBase64(wav), audioMimeType: wav.type.split(';')[0] };
        })
      );
      const result = await evaluateTalk({
        apiKey: geminiApiKey,
        model: geminiModel,
        level: COURSE_UNITS.find((u) => u.id === unitId)?.cefrLevel || 'B1',
        scene: run.steps.find((s) => s.kind === 'turn')?.scene || talkLesson(unitId).goal,
        answers
      });
      setFeedback(result);
      result.mistakes.slice(0, MAX_LOGGED_ERRORS).forEach((m) =>
        logError({
          category: m.category,
          source: 'Conversación',
          prompt: `Di mejor: «${m.original}»`,
          userAnswer: m.original,
          correctAnswer: m.fix,
          explanation: m.reason
        })
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo corregir la conversación');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">
          Te han salido {run.ok} de {run.total}
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Esta conversación volverá en otra sesión, con preguntas cambiadas y menos tiempo cuando te vaya saliendo.
        </p>
      </div>

      {feedback ? (
        <SpeakingFeedbackCard feedback={feedback} player={player} />
      ) : (
        run.answers.length > 0 && (
          <button
            disabled={busy}
            onClick={correct}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[60px] px-5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold disabled:opacity-60"
          >
            {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            {busy ? 'Escuchando tus respuestas…' : 'Corregir la conversación con Gemini'}
          </button>
        )
      )}

      <button
        onClick={onDone}
        className="w-full inline-flex items-center justify-center gap-2 min-h-[60px] px-5 rounded-xl bg-brand-600 text-white font-bold text-lg"
      >
        Terminar <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
