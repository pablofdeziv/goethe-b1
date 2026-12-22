import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Play, RotateCcw, Snail, Square } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import {
  compareDictation,
  pickDictation,
  type DictationLevel,
  type DictationSentence,
  type WordResult
} from '../../services/dictation';
import { PracticeHeader } from './PracticeHeader';
import { useLinePlayer } from './useLinePlayer';

const SPECIAL_CHARS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];
const SLOW_RATE = 0.7;

const WORD_STYLES: Record<WordResult['status'], string> = {
  ok: 'text-emerald-700 dark:text-emerald-300',
  case: 'text-amber-700 dark:text-amber-300 underline decoration-dotted',
  wrong: 'text-rose-700 dark:text-rose-300 font-bold',
  missing: 'text-rose-700 dark:text-rose-300 font-bold underline',
  extra: 'text-slate-500 line-through'
};

export function DictationView({ onBack }: { onBack: () => void }) {
  const { state, logError, recordPractice } = useAppStore();
  const [level, setLevel] = useState<DictationLevel>(state.studyPlan?.startLevel === 'B1' ? 'B1' : 'A2');
  const [sentences, setSentences] = useState<DictationSentence[]>(() => pickDictation(level));
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [result, setResult] = useState<WordResult[] | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { play, stop, playingId, loading } = useLinePlayer();

  const sentence = sentences[index];
  const finished = index >= sentences.length;

  const start = (next: DictationLevel) => {
    stop();
    setLevel(next);
    setSentences(pickDictation(next));
    setIndex(0);
    setText('');
    setResult(null);
    setScores([]);
  };

  const listen = (id: string, rate?: number) => {
    if (playingId === id) stop();
    else play(id, [{ speaker: 'Narrator', speakerName: 'Sprecherin', text: sentence.de }], { rate });
  };

  const insertChar = (char: string) => {
    const el = inputRef.current;
    const from = el?.selectionStart ?? text.length;
    const to = el?.selectionEnd ?? text.length;
    setText(text.slice(0, from) + char + text.slice(to));
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(from + 1, from + 1);
    });
  };

  const check = () => {
    stop();
    const words = compareDictation(sentence.de, text);
    const failed = words.filter((w) => w.status !== 'ok');
    const expectedCount = words.filter((w) => w.expected).length;
    setResult(words);
    setScores((prev) => [...prev, Math.max(0, Math.round(((expectedCount - failed.length) / expectedCount) * 100))]);
    if (failed.length > 0) {
      logError({
        category: 'C',
        source: 'Dictado',
        prompt: `Escribe en alemán: «${sentence.es}»`,
        userAnswer: text.trim(),
        correctAnswer: sentence.de,
        explanation: `Fíjate en: ${failed.map((w) => w.expected || `sobra «${w.typed}»`).join(', ')}.`
      });
    }
  };

  const next = () => {
    if (index + 1 === sentences.length) recordPractice('dictation');
    setIndex(index + 1);
    setText('');
    setResult(null);
  };

  const playButton = (id: string, label: string, Icon: typeof Play, primary: boolean, rate?: number) => (
    <button
      onClick={() => listen(id, rate)}
      className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[56px] px-5 rounded-xl font-bold ${
        primary ? 'bg-brand-600 text-white' : 'border border-slate-200 dark:border-slate-700'
      }`}
    >
      {playingId === id && loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : playingId === id ? (
        <Square className="w-4 h-4" />
      ) : (
        <Icon className="w-4 h-4" />
      )}
      {playingId === id ? (loading ? 'Preparando…' : 'Parar') : label}
    </button>
  );

  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader title="Dictado" detail="Escucha la frase las veces que quieras y escríbela. Las mayúsculas de los sustantivos cuentan." onBack={onBack} />

      <div className="flex gap-2">
        {(['A2', 'B1'] as const).map((l) => (
          <button
            key={l}
            onClick={() => start(l)}
            className={`px-4 min-h-[44px] rounded-xl font-semibold border-2 ${
              level === l ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            {l === 'A2' ? 'A2, frases cortas' : 'B1, frases largas'}
          </button>
        ))}
      </div>

      <section className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        {finished ? (
          <div className="text-center space-y-3 py-4">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-600" />
            <p className="text-xl font-bold">
              {Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)} % de palabras correctas
            </p>
            <p className="text-slate-600 dark:text-slate-300">Las frases con fallos volverán en tu repaso de errores.</p>
            <button onClick={() => start(level)} className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-5 rounded-xl bg-brand-600 text-white font-bold">
              <RotateCcw className="w-4 h-4" /> Otras cinco frases
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
              Frase {index + 1} de {sentences.length}
            </p>
            <div className="flex gap-2">
              {playButton('normal', 'Escuchar', Play, true)}
              {playButton('slow', 'Despacio', Snail, false, SLOW_RATE)}
            </div>

            <textarea
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              readOnly={Boolean(result)}
              rows={3}
              lang="de"
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              placeholder="Escribe aquí lo que oyes"
              aria-label="Tu dictado"
              className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-base"
            />
            {!result ? (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {SPECIAL_CHARS.map((c) => (
                    <button key={c} onClick={() => insertChar(c)} className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 font-bold">
                      {c}
                    </button>
                  ))}
                </div>
                <button
                  disabled={!text.trim()}
                  onClick={check}
                  className="w-full min-h-[56px] px-5 rounded-xl bg-brand-600 text-white font-bold disabled:opacity-40"
                >
                  Comprobar
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <p className="text-lg leading-relaxed">
                  {result.map((w, i) => (
                    <span key={i} className={WORD_STYLES[w.status]}>
                      {w.expected || w.typed}{' '}
                    </span>
                  ))}
                </p>
                <ul className="text-slate-600 dark:text-slate-300 space-y-0.5">
                  {result
                    .filter((w) => w.status !== 'ok')
                    .map((w, i) => (
                      <li key={i}>
                        {w.status === 'missing' && <>Faltaba «{w.expected}».</>}
                        {w.status === 'extra' && <>Sobra «{w.typed}».</>}
                        {w.status === 'wrong' && <>«{w.typed}» se escribe «{w.expected}».</>}
                        {w.status === 'case' && <>Mayúsculas: «{w.expected}», no «{w.typed}».</>}
                      </li>
                    ))}
                </ul>
                <p>{sentence.es}</p>
                <button onClick={next} className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-5 rounded-xl bg-brand-600 text-white font-bold">
                  {index + 1 === sentences.length ? 'Ver resultado' : 'Siguiente frase'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
