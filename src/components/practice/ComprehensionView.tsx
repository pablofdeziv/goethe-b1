import React, { useState } from 'react';
import { ArrowRight, BookOpenText, CheckCircle2, Headphones, Loader2, Play, Square, XCircle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { COMPREHENSION } from '../../data/comprehension';
import { COURSE_UNITS } from '../../data/units';
import { unlockSpeechForIOS } from '../../services/audio';
import {
  COMPREHENSION_TASK_ID,
  SKILL_LABELS,
  comprehensionDetail,
  comprehensionMinutes,
  examPart,
  exerciseItems,
  lastResult,
  pickComprehension
} from '../../services/comprehension';
import type { AudioLine, ComprehensionBlock, ComprehensionExercise, ComprehensionItem } from '../../types';
import { FocusShell } from '../FocusShell';
import { PracticeHeader } from './PracticeHeader';
import { useLinePlayer } from './useLinePlayer';

const SLOW_RATE = 0.7;

/** Qué hay que hacer en cada parte y, en los audios, cuántas veces se oyen en el examen. */
const INSTRUCTIONS: Record<string, string> = {
  'lesen-1': 'Lee el texto y marca si cada frase es verdadera (Richtig) o falsa (Falsch).',
  'lesen-2': 'Lee el artículo y elige la respuesta correcta.',
  'lesen-3': 'Busca un anuncio para cada persona. Marca 0 si no le sirve ninguno.',
  'lesen-4': 'Lee cada opinión y di si la persona está a favor (Ja) o en contra (Nein).',
  'lesen-5': 'Lee las normas y elige la respuesta correcta.',
  'hoeren-1': 'Lee las preguntas y escucha. En el examen, cada texto suena dos veces.',
  'hoeren-2': 'Lee las preguntas y escucha. En el examen suena una sola vez.',
  'hoeren-3': 'Marca Richtig o Falsch. En el examen suena una sola vez.',
  'hoeren-4': 'Marca quién dice cada cosa. En el examen suena dos veces.'
};

interface Props {
  /** Ejercicio abierto desde su unidad; sin él, el que toca en el plan. */
  initialId?: string;
  onBack: () => void;
}

export function ComprehensionView({ initialId, onBack }: Props) {
  const { state, todayPlan } = useAppStore();
  const [id, setId] = useState(() => {
    const planned = todayPlan.find((t) => t.id === COMPREHENSION_TASK_ID)?.target as { exerciseId: string } | undefined;
    return initialId || planned?.exerciseId || pickComprehension(state)?.id || COMPREHENSION[0].id;
  });
  const [running, setRunning] = useState(false);
  const exercise = COMPREHENSION.find((e) => e.id === id)!;

  if (running) return <Run exercise={exercise} onExit={() => setRunning(false)} onDone={onBack} />;

  const last = lastResult(state, id);
  const Icon = exercise.skill === 'lesen' ? BookOpenText : Headphones;
  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader title="Lecturas y audios" detail="Textos cortos con lo visto hasta cada unidad y preguntas de examen." onBack={onBack} />

      <div className="p-5 sm:p-6 flex gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <Icon className="w-7 h-7 shrink-0 text-slate-500" />
        <div className="space-y-1">
          <h2 lang="de" className="text-xl font-bold">
            {exercise.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            {comprehensionDetail(exercise)}. Unos {comprehensionMinutes(exercise)} minutos.
          </p>
          {last && (
            <p className="font-semibold">
              La última vez: {last.ok} de {last.total}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={() => {
          // Safari solo deja hablar al navegador si la primera vez es dentro de un toque.
          unlockSpeechForIOS();
          setRunning(true);
        }}
        className="w-full inline-flex items-center justify-center gap-2 min-h-[60px] px-5 rounded-xl bg-brand-600 text-white font-bold text-lg"
      >
        Empezar <ArrowRight className="w-5 h-5" />
      </button>

      <label className="block space-y-1.5">
        <span className="font-semibold">Elegir otra</span>
        <select
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="w-full min-h-[52px] px-3 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
        >
          {COURSE_UNITS.filter((u) => COMPREHENSION.some((e) => e.unitId === u.id)).map((u) => (
            <optgroup key={u.id} label={`${u.code} · ${u.title}`}>
              {COMPREHENSION.filter((e) => e.unitId === u.id).map((e) => (
                <option key={e.id} value={e.id}>
                  {SKILL_LABELS[e.skill]}: {e.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
    </div>
  );
}

function Run({ exercise, onExit, onDone }: { exercise: ComprehensionExercise; onExit: () => void; onDone: () => void }) {
  const { recordComprehension } = useAppStore();
  const items = exerciseItems(exercise);
  const [answers, setAnswers] = useState<(string | undefined)[]>(() => items.map(() => undefined));
  const [checked, setChecked] = useState(false);
  const answered = answers.filter(Boolean).length;
  const ok = items.filter((item, i) => answers[i] === item.answer).length;
  const reading = exercise.skill === 'lesen';
  // Con preguntas comunes, en pantallas anchas el texto y las preguntas van uno al lado de las otras.
  const sideBySide = reading && exercise.items.length > 0;

  const check = () => {
    setChecked(true);
    recordComprehension({ exerciseId: exercise.id, ok, total: items.length });
  };

  const question = (item: ComprehensionItem) => {
    const i = items.indexOf(item);
    return (
      <Question
        key={i}
        number={i + 1}
        item={item}
        picked={answers[i]}
        checked={checked}
        source={reading ? 'En el texto' : 'En el audio'}
        onPick={(option) => setAnswers((prev) => prev.map((a, j) => (j === i ? option : a)))}
      />
    );
  };

  return (
    <FocusShell
      exitLabel="Salir de la práctica"
      onExit={checked ? onDone : onExit}
      width={sideBySide ? 'wide' : 'normal'}
      header={
        <>
          <span className="flex-1 min-w-0 truncate font-bold">{examPart(exercise)}</span>
          <span className="shrink-0 font-bold">
            {checked ? `${ok} de ${items.length} bien` : `${answered} de ${items.length}`}
          </span>
        </>
      }
    >
      <div className="space-y-8">
        <header className="space-y-2">
          <h1 lang="de" className="text-2xl font-bold">
            {exercise.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-300">{INSTRUCTIONS[`${exercise.skill}-${exercise.part}`]}</p>
          {exercise.question && (
            <p lang="de" className="text-lg font-semibold">
              {exercise.question}
            </p>
          )}
        </header>

        <div className={sideBySide ? 'grid gap-8 lg:grid-cols-2 lg:gap-12 lg:items-start' : 'space-y-8'}>
          <div
            className={`${exercise.part === 3 && reading ? 'grid gap-3 sm:grid-cols-2' : 'space-y-8'} ${
              sideBySide ? 'lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto' : ''
            }`}
          >
            {exercise.blocks.map((block, i) => (
              <section key={i} className="space-y-5">
                <Source block={block} index={i} checked={checked} quotes={quotesFor(block, exercise)} />
                {block.items?.map(question)}
              </section>
            ))}
          </div>
          {exercise.items.length > 0 && <div className="space-y-8">{exercise.items.map(question)}</div>}
        </div>

        <details className="border-y border-slate-200 dark:border-slate-800">
          <summary className="min-h-[52px] py-3 font-semibold cursor-pointer">Palabras nuevas</summary>
          <dl className="pb-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {exercise.words.map(([de, es]) => (
              <div key={de}>
                <dt lang="de" className="inline font-bold">
                  {de}
                </dt>
                <dd className="inline text-slate-600 dark:text-slate-300">: {es}</dd>
              </div>
            ))}
          </dl>
        </details>

        {checked ? (
          <div className="space-y-4">
            <p className="text-xl font-bold" role="status">
              Has acertado {ok} de {items.length}
            </p>
            <button
              onClick={onDone}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[60px] px-5 rounded-xl bg-brand-600 text-white font-bold text-lg"
            >
              Terminar <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <button
            onClick={check}
            disabled={answered < items.length}
            className="w-full min-h-[60px] px-5 rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-50"
          >
            {answered < items.length ? `Te faltan ${items.length - answered}` : 'Comprobar'}
          </button>
        )}
      </div>
    </FocusShell>
  );
}

/** Frases que dan las respuestas, para marcarlas al corregir. En los anuncios, solo las que son de ese anuncio. */
const quotesFor = (block: ComprehensionBlock, exercise: ComprehensionExercise) =>
  [...(block.items || []), ...exercise.items.filter((i) => !block.label || i.answer === block.label)]
    .map((i) => i.quote)
    .filter((q): q is string => Boolean(q));

function Source({ block, index, checked, quotes }: { block: ComprehensionBlock; index: number; checked: boolean; quotes: string[] }) {
  if (block.lines) return <Audio title={block.title} lines={block.lines} id={`audio-${index}`} checked={checked} quotes={quotes} />;
  return (
    <div className="p-5 space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      {block.title && (
        <h2 className="font-bold flex items-center gap-2.5">
          {block.label && <span className="px-2.5 bg-sign text-ink">{block.label}</span>}
          <span lang="de">{block.title}</span>
        </h2>
      )}
      {block.text!.split('\n\n').map((paragraph, i) => (
        <p key={i} lang="de" className="leading-relaxed whitespace-pre-line">
          <Marked text={paragraph} quotes={checked ? quotes : []} />
        </p>
      ))}
    </div>
  );
}

function Audio({ id, title, lines, checked, quotes }: { id: string; title?: string; lines: AudioLine[]; checked: boolean; quotes: string[] }) {
  const { play, stop, playingId, loading, activeLine } = useLinePlayer();
  const [times, setTimes] = useState(0);
  const playing = playingId !== null;
  const start = (rate?: number) => play(id, lines, { rate, onStart: () => setTimes((n) => n + 1) });
  const several = new Set(lines.map((l) => l.speakerName)).size > 1;

  return (
    <div className="p-5 space-y-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      {title && (
        <h2 lang="de" className="font-bold">
          {title}
        </h2>
      )}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={playing ? stop : () => start()}
          className="h-12 px-5 inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : playing ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {playing ? 'Parar' : 'Escuchar'}
        </button>
        <button
          onClick={() => start(SLOW_RATE)}
          disabled={playing}
          className="h-12 px-2 font-semibold underline underline-offset-4 disabled:opacity-50"
        >
          Más despacio
        </button>
        {times > 0 && <span className="text-slate-500">{times === 1 ? 'Oído 1 vez' : `Oído ${times} veces`}</span>}
      </div>
      {checked && (
        <div className="space-y-3">
          {lines.map((l, i) => (
            <p key={i} lang="de" className={`pl-3 border-l-4 ${i === activeLine ? 'border-sign' : 'border-transparent'}`}>
              {several && <strong>{l.speakerName}: </strong>}
              <Marked text={l.text} quotes={quotes} />
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/** Texto con las frases que dan la respuesta resaltadas. */
function Marked({ text, quotes }: { text: string; quotes: string[] }) {
  const ranges = quotes
    .map((q) => [text.indexOf(q), q.length])
    .filter(([start]) => start >= 0)
    .sort((a, b) => a[0] - b[0]);
  const pieces: React.ReactNode[] = [];
  let end = 0;
  ranges.forEach(([start, length]) => {
    if (start < end) return;
    pieces.push(text.slice(end, start));
    end = start + length;
    pieces.push(
      <mark key={start} className="bg-sign text-ink">
        {text.slice(start, end)}
      </mark>
    );
  });
  return (
    <>
      {pieces}
      {text.slice(end)}
    </>
  );
}

interface QuestionProps {
  number: number;
  item: ComprehensionItem;
  picked?: string;
  checked: boolean;
  source: string;
  onPick: (option: string) => void;
}

function Question({ number, item, picked, checked, source, onPick }: QuestionProps) {
  const right = picked === item.answer;
  const styleOf = (option: string) => {
    if (!checked) {
      return option === picked
        ? 'bg-brand-600 text-white border-brand-600'
        : 'border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300';
    }
    if (option === item.answer) return 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200';
    if (option === picked) return 'border-rose-600 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200';
    return 'border-slate-200 dark:border-slate-800 opacity-60';
  };

  return (
    <div role="group" aria-label={`Pregunta ${number}`} className="space-y-3">
      {item.question && (
        <p className="text-lg font-semibold">
          {number}. <span lang="de">{item.question}</span>
        </p>
      )}
      <div className={item.kind === 'list' ? 'space-y-2.5' : 'flex flex-wrap gap-2.5'}>
        {item.options.map((option, i) => (
          <button
            key={option}
            lang="de"
            disabled={checked}
            aria-pressed={option === picked}
            onClick={() => onPick(option)}
            className={`min-h-[48px] min-w-[48px] px-4 py-2 rounded-xl border-2 font-semibold ${
              item.kind === 'list' ? 'w-full text-left' : ''
            } ${styleOf(option)}`}
          >
            {item.kind === 'list' && `${'abc'[i]}) `}
            {option}
          </button>
        ))}
      </div>
      {checked && (
        <div className="flex gap-2.5">
          {right ? (
            <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600" aria-label="Bien" />
          ) : (
            <XCircle className="w-5 h-5 mt-0.5 shrink-0 text-rose-600" aria-label="Mal" />
          )}
          <div>
            <p>{item.why}</p>
            {item.quote && (
              <p className="text-slate-600 dark:text-slate-300">
                {source}: «<span lang="de">{item.quote}</span>»
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
