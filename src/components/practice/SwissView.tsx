import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ChevronRight, ExternalLink, Loader2, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import {
  DIALECT_RULES,
  DIALECT_WORDS,
  SWISS_SITUATIONS,
  type SwissQuestion,
  type SwissSituation
} from '../../data/swiss';
import { shuffle } from '../../services/drillUtils';
import type { AudioLine } from '../../types';
import { PracticeHeader } from './PracticeHeader';
import { useLinePlayer } from './useLinePlayer';
import { German } from '../German';

const CARD = 'p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3';
const DIALECT_QUIZ_SIZE = 6;

type Screen = 'list' | 'dialect' | SwissSituation;

export function SwissView({ onBack }: { onBack: () => void }) {
  const [screen, setScreen] = useState<Screen>('list');
  const { state } = useAppStore();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);
  const backToList = () => setScreen('list');

  if (screen === 'dialect') return <DialectScreen onBack={backToList} />;
  if (screen !== 'list') return <SituationScreen key={screen.id} situation={screen} onBack={backToList} />;

  const rows = [
    ...SWISS_SITUATIONS.map((s) => ({ id: s.id, title: s.title, subtitle: s.subtitle, open: () => setScreen(s) })),
    { id: 'dialect', title: 'Entender el suizo alemán', subtitle: 'Schweizerdeutsch básico', open: () => setScreen('dialect') }
  ];

  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader title="Vida en Suiza" detail="Lo que vas a tener que decir y entender los primeros meses." onBack={onBack} />
      <ul className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
        {rows.map((row) => {
          const best = state.vocabTopicProgress?.[`swiss-${row.id}`]?.quizBestPct;
          return (
            <li key={row.id}>
              <button onClick={row.open} className="w-full flex items-center gap-3 px-5 py-4 text-left">
                <span className="flex-1 min-w-0">
                  <span className="block font-bold">{row.title}</span>
                  <span className="block text-slate-600 dark:text-slate-300">{row.subtitle}</span>
                </span>
                {best !== undefined && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {best === 100 && <CheckCircle2 className="w-4 h-4" />} {best} %
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ListenButton({ id, lines, label, player }: { id: string; lines: AudioLine[]; label: string; player: ReturnType<typeof useLinePlayer> }) {
  const active = player.playingId === id;
  return (
    <button
      onClick={() => (active ? player.stop() : player.play(id, lines))}
      aria-label={active ? 'Parar' : label}
      className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
    >
      {active && player.loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : active ? (
        <Square className="w-4 h-4" />
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
    </button>
  );
}

const single = (text: string): AudioLine[] => [{ speaker: 'B', speakerName: 'Sprecherin', text }];

function SituationScreen({ situation, onBack }: { situation: SwissSituation; onBack: () => void }) {
  const player = useLinePlayer();

  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader title={situation.title} detail={situation.subtitle} onBack={onBack} />

      <section className={CARD}>
        <h2 className="text-xl font-bold">Lo que conviene saber</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          {situation.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <a
          href={situation.source.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300"
        >
          Comprueba plazos e importes en {situation.source.label} <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      <section className={CARD}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Diálogo</h2>
          <ListenButton id="dialogue" lines={situation.dialogue} label="Escuchar el diálogo" player={player} />
        </div>
        <div className="space-y-2">
          {situation.dialogue.map((line, i) => (
            <p
              key={i}
              className={`leading-relaxed rounded-lg px-2 py-1 ${
                player.playingId === 'dialogue' && player.activeLine === i ? 'bg-slate-100 dark:bg-slate-800' : ''
              }`}
            >
              <span className="font-bold">{line.speakerName}:</span> <German>{line.text}</German>
            </p>
          ))}
        </div>
      </section>

      <section className={CARD}>
        <h2 className="text-xl font-bold">Palabras clave</h2>
        <dl className="space-y-1.5">
          {situation.terms.map((t) => (
            <div key={t.de}>
              <dt className="inline font-semibold">{t.de}</dt>
              <dd className="inline text-slate-600 dark:text-slate-400">: {t.es}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={CARD}>
        <h2 className="text-xl font-bold">Frases para llevar preparadas</h2>
        {situation.phrases.map((p, i) => (
          <div key={p.de} className="flex items-start gap-3">
            <ListenButton id={`phrase-${i}`} lines={single(p.de)} label={`Escuchar «${p.de}»`} player={player} />
            <p>
              <span className="block text-lg font-semibold">
                <German>{p.de}</German>
              </span>
              <span className="text-slate-600 dark:text-slate-400">{p.es}</span>
            </p>
          </div>
        ))}
      </section>

      <Quiz id={situation.id} title={situation.title} build={() => situation.quiz.map((q) => ({ ...q, options: shuffle(q.options) }))} />
    </div>
  );
}

function buildDialectQuiz(): SwissQuestion[] {
  return shuffle(DIALECT_WORDS)
    .slice(0, DIALECT_QUIZ_SIZE)
    .map((word) => {
      const others = shuffle(DIALECT_WORDS.filter((w) => w.es !== word.es && w.standard !== word.standard)).slice(0, 2);
      return {
        question: `¿Qué significa «${word.dialect}»?`,
        options: shuffle([word, ...others].map((w) => w.es)),
        answer: word.es,
        explanation: `En alemán estándar: ${word.standard}.`
      };
    });
}

function DialectScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader
        title="Entender el suizo alemán"
        detail="En la calle oirás dialecto. Basta con entenderlo: puedes contestar en alemán estándar."
        onBack={onBack}
      />
      <section className={CARD}>
        <h2 className="text-xl font-bold">Pistas para reconocerlo</h2>
        <ul className="space-y-2">
          {DIALECT_RULES.map((r) => (
            <li key={r.title}>
              <span className="font-semibold">{r.title}.</span> {r.detail}
            </li>
          ))}
        </ul>
      </section>
      <section className={CARD}>
        <h2 className="text-xl font-bold">Lo que más oirás</h2>
        <p className="text-slate-600 dark:text-slate-300">
          Formas de Zúrich; en cada cantón cambian un poco y no hay ortografía oficial.
        </p>
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {DIALECT_WORDS.map((w) => (
            <li key={w.dialect} className="py-2 grid grid-cols-2 gap-3">
              <span>
                <span className="block font-bold">{w.dialect}</span>
                <span className="text-slate-600 dark:text-slate-400">{w.standard}</span>
              </span>
              <span>{w.es}</span>
            </li>
          ))}
        </ul>
      </section>
      <Quiz id="dialect" title="Suizo alemán" build={buildDialectQuiz} />
    </div>
  );
}

function Quiz({ id, title, build }: { id: string; title: string; build: () => SwissQuestion[] }) {
  const { logError, recordPractice, recordVocabQuizScore } = useAppStore();
  const [round, setRound] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo(build, [id, round]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const answered = Object.keys(answers).length;
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;

  const choose = (index: number, option: string) => {
    if (answers[index]) return;
    const next = { ...answers, [index]: option };
    setAnswers(next);
    const q = questions[index];
    if (option !== q.answer) {
      logError({
        category: 'V',
        source: `Vida en Suiza · ${title}`,
        prompt: q.question,
        userAnswer: option,
        correctAnswer: q.answer,
        explanation: q.explanation
      });
    }
    if (Object.keys(next).length === questions.length) {
      const hits = questions.filter((item, i) => next[i] === item.answer).length;
      recordVocabQuizScore(`swiss-${id}`, Math.round((hits / questions.length) * 100));
      recordPractice('swiss');
    }
  };

  return (
    <section className={CARD}>
      <h2 className="text-xl font-bold">Compruébalo</h2>
      {questions.map((q, i) => (
        <div key={`${round}-${i}`} className="space-y-2">
          <p className="text-lg font-semibold">{q.question}</p>
          <div className="grid gap-2">
            {q.options.map((opt) => {
              const chosen = answers[i];
              const style = !chosen
                ? 'border-slate-200 dark:border-slate-700 hover:border-slate-900 dark:hover:border-brand-400'
                : opt === q.answer
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                  : opt === chosen
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                    : 'border-slate-200 dark:border-slate-700 opacity-60';
              return (
                <button key={opt} onClick={() => choose(i, opt)} className={`text-left px-4 min-h-[52px] py-2 rounded-xl border-2 font-semibold ${style}`}>
                  {opt}
                </button>
              );
            })}
          </div>
          {answers[i] && <p className="text-slate-600 dark:text-slate-300">{q.explanation}</p>}
        </div>
      ))}
      {answered === questions.length && (
        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="font-bold">
            {correct} de {questions.length}
          </p>
          <button
            onClick={() => {
              setAnswers({});
              setRound(round + 1);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 text-white font-bold"
          >
            <RotateCcw className="w-4 h-4" /> Repetir
          </button>
        </div>
      )}
    </section>
  );
}
