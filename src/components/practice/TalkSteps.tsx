import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, Mic, RotateCcw, Snail, Square, Volume2 } from 'lucide-react';
import type { TalkLine, TalkPiece, TalkSpeech, TalkSwap } from '../../types';
import { pieceText } from '../../services/talk';
import { German } from '../German';
import { useRecorder } from './useRecorder';
import { useSay } from './useSay';

const SLOW_RATE = 0.7;
const MAX_ANSWER_SEC = 25;

const PRIMARY =
  'w-full inline-flex items-center justify-center gap-2 min-h-[60px] px-5 rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-40';
const SECONDARY =
  'flex-1 inline-flex items-center justify-center gap-2 min-h-[52px] px-4 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold';
const LINK = 'min-h-[44px] inline-flex items-center gap-2 font-semibold underline underline-offset-4';

/** Se llama al terminar con si ha salido bien y la grabación, si la hay. */
type OnAnswered = (ok: boolean, audio?: Blob) => void;

interface AnswerProps {
  /** Falso si no hay micrófono: se practica igual, sin grabar. */
  micOn: boolean;
  onMicError: () => void;
  onAnswered: OnAnswered;
}

/** Frase con la parte que se cambia subrayada. */
function PieceText({ piece, swap }: { piece: TalkPiece; swap?: TalkSwap }) {
  const [before, slot, after] = piece.de.split('*');
  return (
    <span lang="de">
      {before}
      <span className="underline decoration-4 decoration-sign underline-offset-4">{swap ? swap[3] || swap[1] : slot}</span>
      {after}
    </span>
  );
}

export function RepeatStep({ piece, onNext }: { piece: TalkPiece; onNext: () => void }) {
  const { say } = useSay();
  const text = pieceText(piece);
  useEffect(() => say(text), [say, text]);

  return (
    <>
      <div className="flex-1 space-y-4">
        <p className="text-slate-500">Escúchala y repítela en voz alta, dos o tres veces.</p>
        <p className="text-2xl font-bold">
          <PieceText piece={piece} />
        </p>
        <p className="text-slate-600 dark:text-slate-300">{piece.es}</p>
        <div className="flex gap-2">
          <button onClick={() => say(text)} className={SECONDARY}>
            <Volume2 className="w-5 h-5" /> Oír
          </button>
          <button onClick={() => say(text, undefined, SLOW_RATE)} className={SECONDARY}>
            <Snail className="w-5 h-5" /> Despacio
          </button>
        </div>
      </div>
      <button onClick={onNext} className={PRIMARY}>
        Ya la he dicho <ArrowRight className="w-5 h-5" />
      </button>
    </>
  );
}

export function SwapStep({ piece, swap, onNext }: { piece: TalkPiece; swap: TalkSwap; onNext: () => void }) {
  const { say } = useSay();
  const [shown, setShown] = useState(false);
  const [icon, cue, es] = swap;
  const text = pieceText(piece, swap);

  return (
    <>
      <div className="flex-1 space-y-5">
        <p className="text-slate-500">Di la frase en voz alta cambiando lo subrayado.</p>
        <p className="text-xl font-semibold">
          <PieceText piece={piece} />
        </p>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
          {icon && (
            <p className="text-[4rem] leading-tight" aria-hidden="true">
              {icon}
            </p>
          )}
          <p lang="de" className="text-xl font-bold">
            {cue}
          </p>
          {shown && <p className="text-slate-600 dark:text-slate-300">{es}</p>}
        </div>
        {shown && (
          <div role="status" className="space-y-2">
            <p className="text-2xl font-bold">
              <PieceText piece={piece} swap={swap} />
            </p>
            <button onClick={() => say(text)} className={LINK}>
              <Volume2 className="w-5 h-5" /> Oír otra vez
            </button>
          </div>
        )}
      </div>
      {shown ? (
        <button onClick={onNext} className={PRIMARY}>
          Siguiente <ArrowRight className="w-5 h-5" />
        </button>
      ) : (
        <button
          onClick={() => {
            setShown(true);
            say(text);
          }}
          className={PRIMARY}
        >
          Ya la he dicho, ver la frase
        </button>
      )}
    </>
  );
}

/** Tras contestar: escucharse, comparar con una respuesta posible y decir si ha salido. */
function AnswerCheck({
  line,
  audio,
  onRepeat,
  onRate,
  children
}: {
  line: TalkLine;
  audio: { blob: Blob; url: string } | null;
  onRepeat: () => void;
  onRate: OnAnswered;
  children?: React.ReactNode;
}) {
  const { say, stop } = useSay();
  return (
    <>
      <div className="flex-1 space-y-5">
        <div>
          <p className="text-xl font-bold">
            <German>{line.de}</German>
          </p>
          <p className="text-slate-600 dark:text-slate-300">{line.es}</p>
        </div>
        {children}
        {audio && (
          <div className="space-y-1.5">
            <p className="font-semibold">Lo que has dicho</p>
            <audio controls src={audio.url} onPlay={stop} className="w-full" />
          </div>
        )}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <p className="font-semibold">Una respuesta posible</p>
          <p className="text-lg whitespace-pre-line">
            <German>{line.model}</German>
          </p>
          <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line">{line.modelEs}</p>
          <button onClick={() => say(line.model)} className={LINK}>
            <Volume2 className="w-5 h-5" /> Oírla y repetirla
          </button>
        </div>
        <button onClick={onRepeat} className={LINK}>
          <RotateCcw className="w-5 h-5" /> Contestar otra vez
        </button>
      </div>
      <div className="space-y-3">
        <p className="text-slate-500">Ha salido si has contestado sin quedarte en blanco, aunque tenga algún fallo.</p>
        <div className="flex gap-2">
          <button onClick={() => onRate(false, audio?.blob)} className={`${SECONDARY} min-h-[60px]`}>
            Me ha costado
          </button>
          <button onClick={() => onRate(true, audio?.blob)} className={`${PRIMARY} flex-1`}>
            Me ha salido
          </button>
        </div>
      </div>
    </>
  );
}

interface QuestionStepProps extends AnswerProps {
  line: TalkLine;
  scene?: string;
  /** Lo que hay que contestar, en español. */
  cue?: string;
  /** Segundos para empezar a hablar. */
  seconds: number;
}

export function QuestionStep({ line, scene, cue, seconds, micOn, onMicError, onAnswered }: QuestionStepProps) {
  const { say, stop } = useSay();
  const recorder = useRecorder(MAX_ANSWER_SEC);
  const { start, reset } = recorder;
  const [phase, setPhase] = useState<'listen' | 'answer' | 'check'>('listen');
  const [late, setLate] = useState(false);
  const [help, setHelp] = useState(false);
  // Se lee al acabar la pregunta, cuando puede haber cambiado.
  const mic = useRef({ micOn, onMicError });
  mic.current = { micOn, onMicError };

  const ask = React.useCallback(() => {
    reset();
    setLate(false);
    setPhase('listen');
    say(line.de, () => {
      setPhase('answer');
      if (mic.current.micOn) start().catch(() => mic.current.onMicError());
    });
  }, [line.de, reset, say, start]);

  useEffect(() => {
    ask();
    return stop;
  }, [ask, stop]);

  useEffect(() => {
    if (phase !== 'answer') return;
    const id = window.setTimeout(() => setLate(true), seconds * 1000);
    return () => window.clearTimeout(id);
  }, [phase, seconds]);

  // Se ha llegado al máximo de la grabación.
  useEffect(() => {
    if (recorder.audio && phase === 'answer') setPhase('check');
  }, [recorder.audio, phase]);

  if (phase === 'check') {
    return <AnswerCheck line={line} audio={recorder.audio} onRepeat={ask} onRate={onAnswered} />;
  }

  return (
    <>
      <div className="flex-1 space-y-5">
        {scene && <p className="text-slate-600 dark:text-slate-300">{scene}</p>}
        {cue && (
          <p className="font-semibold">
            Tienes que decir: <span className="font-normal">«{cue}»</span>
          </p>
        )}
        <div role="status" className="py-8 flex flex-col items-center text-center gap-4">
          {phase === 'listen' ? <Volume2 className="w-14 h-14" /> : <Mic className="w-14 h-14 text-rose-600" />}
          <p className="text-2xl font-bold">
            {phase === 'listen' ? 'Escucha' : late ? 'Di lo primero que te salga' : 'Contesta'}
          </p>
          <div className="w-full max-w-xs h-3 bg-slate-200 dark:bg-slate-800">
            {phase === 'answer' && (
              <div className="talk-countdown h-full bg-sign" style={{ animationDuration: `${seconds}s` }} />
            )}
          </div>
        </div>
        {help ? (
          <div className="space-y-1">
            <p className="text-xl font-bold">
              <German>{line.de}</German>
            </p>
            <p className="text-slate-600 dark:text-slate-300">{line.es}</p>
            <p>
              Puedes empezar así: <strong lang="de">{line.model.split(' ').slice(0, 2).join(' ').replace(/[.,!?]+$/, '')}…</strong>
            </p>
          </div>
        ) : (
          <button onClick={() => setHelp(true)} className={LINK}>
            <Eye className="w-5 h-5" /> Necesito ayuda
          </button>
        )}
      </div>
      <div className="space-y-3">
        <button onClick={ask} className={`${SECONDARY} w-full`}>
          <RotateCcw className="w-5 h-5" /> Oír otra vez
        </button>
        <button
          disabled={phase !== 'answer' || (micOn && !recorder.recording)}
          onClick={() => {
            recorder.stop();
            setPhase('check');
          }}
          className={PRIMARY}
        >
          Ya he contestado
        </button>
      </div>
    </>
  );
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

interface SpeechStepProps extends AnswerProps {
  speech: TalkSpeech;
  /** Al repetirla otro día, los comienzos de frase quedan ocultos hasta pedirlos. */
  showStarters: boolean;
}

export function SpeechStep({ speech, showStarters, micOn, onMicError, onAnswered }: SpeechStepProps) {
  const { say, stop } = useSay();
  const recorder = useRecorder(speech.seconds);
  const [phase, setPhase] = useState<'prepare' | 'speak' | 'check'>('prepare');
  const [starters, setStarters] = useState(showStarters);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (phase !== 'speak') return;
    const startedAt = Date.now();
    const id = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 500);
    return () => window.clearInterval(id);
  }, [phase]);

  const { audio } = recorder;
  useEffect(() => {
    if (phase === 'speak' && (audio || elapsed >= speech.seconds)) {
      recorder.stop();
      setPhase('check');
    }
  }, [audio, elapsed, phase, speech.seconds, recorder]);

  const begin = async () => {
    stop();
    setElapsed(0);
    if (micOn) {
      try {
        await recorder.start();
      } catch {
        onMicError();
      }
    }
    setPhase('speak');
  };

  const points = (
    <ul className="space-y-1 list-disc pl-6">
      {speech.points.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );

  if (phase === 'check') {
    return (
      <AnswerCheck
        line={speech}
        audio={audio}
        onRepeat={() => {
          recorder.reset();
          setPhase('prepare');
        }}
        onRate={onAnswered}
      >
        <div className="space-y-1">
          <p className="font-semibold">¿Has dicho todo esto?</p>
          {points}
        </div>
      </AnswerCheck>
    );
  }

  return (
    <>
      <div className="flex-1 space-y-5">
        {speech.exam && <p className="font-semibold text-slate-500">Examen: {speech.exam.charAt(0).toLowerCase() + speech.exam.slice(1)}</p>}
        <div className="space-y-1">
          <p className="text-xl font-bold">
            <German>{speech.de}</German>
          </p>
          <p className="text-slate-600 dark:text-slate-300">{speech.es}</p>
          {phase === 'prepare' && (
            <button onClick={() => say(speech.de)} className={LINK}>
              <Volume2 className="w-5 h-5" /> Oír
            </button>
          )}
        </div>
        {points}
        {starters ? (
          <ul className="space-y-1 text-lg" lang="de">
            {speech.starters.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        ) : (
          <button onClick={() => setStarters(true)} className={LINK}>
            <Eye className="w-5 h-5" /> Ver comienzos de frase
          </button>
        )}
      </div>
      {phase === 'prepare' ? (
        <div className="space-y-3">
          <p className="text-slate-500">
            Prepáralo un momento y habla sin leer. Tienes {speech.seconds < 60 ? `${speech.seconds} segundos` : `${clock(speech.seconds)} minutos`} como
            máximo.
          </p>
          <button onClick={begin} className={PRIMARY}>
            <Mic className="w-5 h-5" /> Empezar a hablar
          </button>
        </div>
      ) : (
        <button
          onClick={() => {
            recorder.stop();
            setPhase('check');
          }}
          className={PRIMARY}
        >
          <Square className="w-5 h-5" /> Terminar, {clock(Math.max(0, speech.seconds - elapsed))}
        </button>
      )}
    </>
  );
}
