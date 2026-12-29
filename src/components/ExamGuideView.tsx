import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Loader2, Square, Volume2, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { EXAM_GUIDES, type ExamGuide, type ExamModuleId, type GuidePart } from '../data/examGuides';
import { guideEs } from '../data/examGuides/translations';
import { guideTaskId, isFirstGuide } from '../services/examGuide';
import { shuffle } from '../services/drillUtils';
import type { AudioLine } from '../types';
import { German } from './German';
import { TemplatePicker } from './TemplatePicker';
import { PracticeHeader } from './practice/PracticeHeader';
import { useLinePlayer } from './practice/useLinePlayer';

const CARD = 'p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3';
const PRIMARY = 'min-h-[60px] px-6 inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold text-lg';
const SECONDARY = 'min-h-[60px] px-6 inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold';

interface Props {
  module: ExamModuleId;
  onBack: () => void;
  onStartExam: (module: ExamModuleId) => void;
}

/** Cómo se hace un módulo: la guía completa y un repaso de memoria para justo antes del simulacro. */
export function ExamGuideView({ module, onBack, onStartExam }: Props) {
  const { state } = useAppStore();
  const guide = EXAM_GUIDES[module];
  // Quien ya la ha leído otro día entra directo al repaso.
  const [screen, setScreen] = useState<'guide' | 'review'>(() => (isFirstGuide(state, module) ? 'guide' : 'review'));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader title={`Cómo se hace ${guide.label}`} detail={guide.summary} onBack={onBack} />
      <div role="group" aria-label="Guía o repaso" className="flex gap-6 border-b border-slate-200 dark:border-slate-800">
        {(
          [
            ['guide', 'Guía completa'],
            ['review', 'Repaso rápido']
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setScreen(id)}
            aria-pressed={screen === id}
            className={`min-h-[48px] border-b-4 ${screen === id ? 'border-sign font-bold' : 'border-transparent font-medium text-slate-500'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {screen === 'guide' ? (
        <GuideScreen guide={guide} onReview={() => setScreen('review')} />
      ) : (
        <ReviewScreen guide={guide} onStartExam={() => onStartExam(module)} />
      )}
    </div>
  );
}

/** Traducción debajo del texto alemán. */
function Es({ children }: { children: string | undefined }) {
  if (!children) return null;
  return (
    <span lang="es" className="block text-base font-normal whitespace-pre-line text-slate-600 dark:text-slate-300">
      {children}
    </span>
  );
}

function SpeakButton({ text, label }: { text: string; label: string }) {
  const { speak } = useAppStore();
  return (
    <button
      onClick={() => speak(text)}
      aria-label={label}
      className="shrink-0 w-11 h-11 flex items-center justify-center rounded-xl border-2 border-slate-300 dark:border-slate-700"
    >
      <Volume2 className="w-4 h-4" />
    </button>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-1.5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function GuideScreen({ guide, onReview }: { guide: ExamGuide; onReview: () => void }) {
  const [partIdx, setPartIdx] = useState(0);
  const part = guide.parts[partIdx];

  return (
    <>
      <section className={CARD}>
        <h2 className="text-xl font-bold">Lo básico</h2>
        <Bullets items={guide.facts} />
      </section>

      <section className={CARD}>
        <h2 className="text-xl font-bold">{guide.module === 'hoeren' ? 'Qué hacer en cada momento' : 'Cómo repartir el tiempo'}</h2>
        <dl className="space-y-2">
          {guide.timePlan.map((row) => (
            <div key={row.task} className="grid grid-cols-[92px_1fr] gap-3">
              <dt className="font-bold">{row.minutes}</dt>
              <dd>{row.task}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={CARD}>
        <h2 className="text-xl font-bold">{guide.scoring.title}</h2>
        <Bullets items={guide.scoring.lines} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Parte por parte</h2>
        <p className="text-slate-600 dark:text-slate-300">
          {guide.module === 'schreiben' ? '«Aufgabe» significa tarea.' : '«Teil» significa parte.'}
        </p>
        <div role="group" aria-label="Parte del examen" className="flex gap-2 overflow-x-auto no-scrollbar">
          {guide.parts.map((p, i) => (
            <button
              key={p.id}
              lang="de"
              onClick={() => setPartIdx(i)}
              aria-pressed={partIdx === i}
              className={`shrink-0 min-h-[44px] px-4 rounded-xl border-2 font-semibold ${
                partIdx === i ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <PartDetail key={part.id} part={part} />
        {partIdx < guide.parts.length - 1 && (
          <button
            onClick={() => setPartIdx(partIdx + 1)}
            className="min-h-[44px] inline-flex items-center gap-2 font-semibold underline underline-offset-4"
          >
            Siguiente: {guide.parts[partIdx + 1].name}, {guide.parts[partIdx + 1].title.toLowerCase()} <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </section>

      <section className={CARD}>
        <h2 className="text-xl font-bold">{guide.module === 'sprechen' ? 'Antes de entrar' : 'Antes de entregar'}</h2>
        <Bullets items={guide.finalCheck} />
      </section>

      <section className={CARD}>
        <h2 className="text-xl font-bold">Lo que cuentan otros</h2>
        <ul className="space-y-4">
          {guide.voices.map((v) => (
            <li key={v.url + v.text}>
              <p>{v.text}</p>
              <SourceLink label={v.source} url={v.url} />
            </li>
          ))}
        </ul>
      </section>

      <button onClick={onReview} className={PRIMARY}>
        Comprobar lo que recuerdo <ArrowRight className="w-5 h-5" />
      </button>

      <section className="space-y-1">
        <h2 className="font-bold">De dónde sale</h2>
        <p className="text-slate-600 dark:text-slate-300">
          Formato, puntos y criterios son del Goethe-Institut. Las plantillas siguen el orden en que coinciden varios profesores y webs de
          preparación; las frases y los ejemplos están escritos para esta web.
        </p>
        <ul>
          {guide.sources.map((s) => (
            <li key={s.url}>
              <SourceLink label={s.label} url={s.url} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function SourceLink({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="min-h-[36px] inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300 underline underline-offset-4"
    >
      {label} <ExternalLink className="w-4 h-4 shrink-0" />
    </a>
  );
}

function PartDetail({ part }: { part: GuidePart }) {
  return (
    <div className="space-y-4">
      <div className={CARD}>
        <div className="space-y-1">
          <h3 className="text-xl font-bold">{part.title}</h3>
          <p className="text-sm text-slate-500">
            {part.minutes}, {part.points} puntos
          </p>
        </div>
        <p>{part.what}</p>
        <h4 className="font-bold pt-1">Paso a paso</h4>
        <ol className="list-decimal pl-5 space-y-1.5">
          {part.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <h4 className="font-bold pt-1">Lo que más puntos quita</h4>
        <Bullets items={part.mistakes} />
      </div>

      {part.template && (
        <div className={CARD}>
          <h3 className="text-xl font-bold">Plantilla para cualquier tema</h3>
          <p>
            Apréndete estas frases por separado y rellena los huecos con la tarea que te toque. Un texto entero de memoria casi nunca encaja.
          </p>
          <p>{part.template.tip}</p>
          <ol className="divide-y divide-slate-200 dark:divide-slate-800">
            {part.template.lines.map((l) => (
              <li key={l.role} className="py-3 space-y-1">
                <p className="text-sm font-semibold text-slate-500">{l.role}</p>
                <p lang="de" className="text-lg font-semibold whitespace-pre-line">
                  {l.de}
                </p>
                <Es>{l.es}</Es>
              </li>
            ))}
          </ol>
        </div>
      )}

      {part.variants && (
        <div className={CARD}>
          <h3 className="text-xl font-bold">¿Qué te piden? Elige la plantilla</h3>
          <p>
            Tipos sacados de los modelos oficiales y de colecciones de enunciados.{' '}
            {part.variants.some((v) => v.freq) && 'Los de la etiqueta amarilla son los primeros que conviene estudiar. '}Si el tuyo mezcla dos, sigue el orden de sus
            puntos y coge de cada plantilla la frase que te haga falta.
          </p>
          <TemplatePicker variants={part.variants} />
        </div>
      )}

      {part.structure && (
        <div className={CARD}>
          <h3 className="text-xl font-bold">{part.template ? 'Un ejemplo con esa estructura' : 'La estructura, con un ejemplo'}</h3>
          {part.task && (
            <div lang="de" className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-1.5">
              <p>{part.task.prompt}</p>
              <Es>{guideEs(part.task.prompt)}</Es>
              {part.task.bullets.length > 0 && (
                <ul className="list-disc pl-5">
                  {part.task.bullets.map((b) => (
                    <li key={b}>
                      {b}
                      <Es>{guideEs(b)}</Es>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          <ol className="divide-y divide-slate-200 dark:divide-slate-800">
            {part.structure.map((s) => (
              <li key={s.role} className="py-3 space-y-1">
                <p className="text-sm font-semibold text-slate-500">{s.role}</p>
                <div className="flex items-start gap-3">
                  <div className="flex-1 space-y-1">
                    <p className="text-lg whitespace-pre-line">
                      <German>{s.de}</German>
                    </p>
                    <Es>{guideEs(s.de)}</Es>
                  </div>
                  <SpeakButton text={s.de} label={`Escuchar: ${s.role}`} />
                </div>
                {s.alt && (
                  <div className="pt-1">
                    <p className="text-sm text-slate-500">También puedes decir:</p>
                    <ul className="space-y-1.5 pt-1">
                      {s.alt.map((a) => (
                        <li key={a}>
                          <span lang="de">{a}</span>
                          <Es>{guideEs(a)}</Es>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {part.trap && <TrapCard trap={part.trap} />}

      {part.phrases && (
        <div className={CARD}>
          <h3 className="text-xl font-bold">{part.structure || part.variants ? 'Más frases útiles' : 'Palabras y frases que dan la pista'}</h3>
          <ul className="space-y-2">
            {part.phrases.map((p) => (
              <li key={p.de}>
                <span lang="de" className="block font-semibold">
                  {p.de}
                </span>
                <span className="text-slate-600 dark:text-slate-300">{p.es}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function TrapCard({ trap }: { trap: NonNullable<GuidePart['trap']> }) {
  const [open, setOpen] = useState(false);
  const [translated, setTranslated] = useState(false);
  return (
    <div className={CARD}>
      <h3 className="text-xl font-bold">Una trampa típica</h3>
      {trap.text && (
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-1">
          <p lang="de">{trap.text}</p>
          {open || translated ? (
            <Es>{guideEs(trap.text)}</Es>
          ) : (
            <button onClick={() => setTranslated(true)} className="min-h-[44px] font-semibold underline underline-offset-4">
              Ver la traducción
            </button>
          )}
        </div>
      )}
      {trap.audio && <TrapAudio lines={trap.audio} showText={open} />}
      <div>
        <p className="font-semibold">{trap.question}</p>
        <Es>{guideEs(trap.question)}</Es>
      </div>
      {open ? (
        <div className="space-y-1">
          <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{trap.answer}</p>
          <p>{trap.why}</p>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="min-h-[48px] px-5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold">
          Ver la respuesta
        </button>
      )}
    </div>
  );
}

function TrapAudio({ lines, showText }: { lines: AudioLine[]; showText: boolean }) {
  const player = useLinePlayer();
  const playing = player.playingId === 'trap';
  return (
    <div className="space-y-3">
      <button
        onClick={() => (playing ? player.stop() : player.play('trap', lines))}
        className="min-h-[48px] px-5 inline-flex items-center gap-2.5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold"
      >
        {playing && player.loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : playing ? (
          <Square className="w-5 h-5" />
        ) : (
          <Volume2 className="w-5 h-5" />
        )}
        {playing ? 'Parar' : 'Escuchar'}
      </button>
      {showText && (
        <div lang="de" className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-1">
          {lines.map((l) => (
            <p key={l.text}>
              <strong>{l.speakerName}:</strong> {l.text}
              <Es>{guideEs(l.text)}</Es>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/** Primero las frases de memoria, hasta que salgan todas; después, cuatro decisiones de examen. */
function ReviewScreen({ guide, onStartExam }: { guide: ExamGuide; onStartExam: () => void }) {
  const { speak, recordPractice } = useAppStore();
  const [queue, setQueue] = useState(() => guide.recall.map((_, i) => i));
  const [shown, setShown] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const questions = useMemo(() => guide.quiz.map((q) => ({ ...q, options: shuffle(q.options) })), [guide]);

  const fromSpanish = guide.recallFrom === 'es';
  const total = guide.recall.length;
  const current = queue.length > 0 ? guide.recall[queue[0]] : null;
  const answered = Object.keys(answers).length;
  const finished = !current && answered === questions.length;
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;

  const rate = (known: boolean) => {
    setShown(false);
    setQueue(([first, ...rest]) => (known ? rest : [...rest, first]));
  };

  const choose = (index: number, option: string) => {
    if (answers[index]) return;
    const next = { ...answers, [index]: option };
    setAnswers(next);
    if (Object.keys(next).length === questions.length) recordPractice(guideTaskId(guide.module));
  };

  if (current) {
    return (
      <section className={CARD}>
        <p className="text-sm text-slate-500">
          {total - queue.length} de {total} {total - queue.length === 1 ? 'sabida' : 'sabidas'}
        </p>
        <h2 className="text-xl font-bold">{fromSpanish ? 'Dilo o escríbelo en alemán' : '¿Qué te dice esta pista?'}</h2>
        <p lang={guide.recallFrom} className="text-xl">
          {fromSpanish ? current.es : current.de}
        </p>
        {shown ? (
          <>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-100 dark:bg-slate-800">
              <p className="flex-1 text-xl font-semibold">{fromSpanish ? <German>{current.de}</German> : current.es}</p>
              <button
                onClick={() => speak(current.de)}
                aria-label="Escuchar en alemán"
                className="shrink-0 w-11 h-11 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button onClick={() => rate(false)} className={SECONDARY}>
                No me salió
              </button>
              <button onClick={() => rate(true)} className={PRIMARY}>
                La sabía
              </button>
            </div>
          </>
        ) : (
          <button onClick={() => setShown(true)} className={`${PRIMARY} w-full sm:w-auto`}>
            Ver la respuesta
          </button>
        )}
      </section>
    );
  }

  return (
    <>
      <section className={`${CARD} space-y-6`}>
        <h2 className="text-xl font-bold">¿Qué harías en el examen?</h2>
        {questions.map((q, i) => (
          <div key={q.question} className="space-y-2">
            <p className="text-lg font-semibold">{q.question}</p>
            <div className="grid gap-2">
              {q.options.map((opt) => {
                const chosen = answers[i];
                const right = Boolean(chosen) && opt === q.answer;
                const wrong = opt === chosen && !right;
                return (
                  <button
                    key={opt}
                    onClick={() => choose(i, opt)}
                    disabled={Boolean(chosen)}
                    className={`text-left px-4 min-h-[52px] py-2 flex items-center justify-between gap-3 rounded-xl border-2 font-semibold ${
                      right
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                        : wrong
                          ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                          : `border-slate-200 dark:border-slate-700 ${chosen ? 'opacity-60' : 'hover:border-slate-900 dark:hover:border-brand-400'}`
                    }`}
                  >
                    {opt}
                    {right && <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />}
                    {wrong && <X className="w-5 h-5 shrink-0 text-rose-600" />}
                  </button>
                );
              })}
            </div>
            {answers[i] && <p className="text-slate-600 dark:text-slate-300">{q.explanation}</p>}
          </div>
        ))}
      </section>

      {finished && (
        <section className={CARD}>
          <h2 className="text-xl font-bold">
            {correct} de {questions.length} decisiones bien
          </h2>
          <p>Ten esto presente al {guide.module === 'sprechen' ? 'empezar' : 'terminar'}:</p>
          <Bullets items={guide.finalCheck} />
          <button onClick={onStartExam} className={`${PRIMARY} w-full sm:w-auto`}>
            Ir al simulacro de {guide.label} <ArrowRight className="w-5 h-5" />
          </button>
        </section>
      )}
    </>
  );
}
