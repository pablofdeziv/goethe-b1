import React, { useEffect } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { ExamModel } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { useCountdown, useExamDraft } from '../../services/examDrafts';
import { SimHeader } from './SimHeader';
import { useExamTranslation } from './ExamTranslation';

interface Props {
  exam: ExamModel;
  onExit: () => void;
}

interface LesenDraft {
  part: 1 | 2 | 3 | 4 | 5;
  answers: Record<string, string>;
  secondsLeft: number;
  submitted: boolean;
}

const RF_LABELS: Record<string, string> = { R: 'Richtig', F: 'Falsch' };

export function LesenSim({ exam, onExit }: Props) {
  const { toggle, es } = useExamTranslation(exam);
  const { recordExamAttempt, logError, showToast } = useAppStore();
  const [draft, update, restart] = useExamDraft<LesenDraft>(
    exam.id,
    'lesen',
    { part: 1, answers: {}, secondsLeft: exam.lesen.durationMin * 60, submitted: false },
    (d) => !d.submitted && Object.keys(d.answers).length > 0
  );
  const { part, answers, secondsLeft, submitted } = draft;
  const setPart = (next: LesenDraft['part']) => update({ part: next });
  useCountdown(!submitted, update);

  const setAns = (id: string, val: string) => {
    if (submitted) return;
    update((prev) => ({ answers: { ...prev.answers, [id]: val } }));
  };

  // `text` traduce la letra elegida a su contenido, para que el Registro de Errores se entienda solo.
  const adText = (letter: string) =>
    letter === '0'
      ? '0 (ningún anuncio)'
      : `[${letter}] ${exam.lesen.t3.ads.find((a) => a.letter === letter)?.title || ''}`;

  const allItems: {
    id: string;
    answer: string;
    label: string;
    exp: string;
    part: string;
    text: (a: string) => string;
  }[] = [
    ...exam.lesen.t1.items.map((i) => ({
      id: i.id,
      answer: i.answer,
      label: i.statement,
      exp: i.explanation,
      part: 'T1',
      text: (a: string) => RF_LABELS[a]
    })),
    ...exam.lesen.t2.article1.items.map((i) => ({
      id: i.id,
      answer: i.answer,
      label: i.question,
      exp: i.explanation,
      part: 'T2',
      text: (a: string) => i.options[a as 'a' | 'b' | 'c']
    })),
    ...exam.lesen.t2.article2.items.map((i) => ({
      id: i.id,
      answer: i.answer,
      label: i.question,
      exp: i.explanation,
      part: 'T2',
      text: (a: string) => i.options[a as 'a' | 'b' | 'c']
    })),
    ...exam.lesen.t3.items.map((i) => ({
      id: i.id,
      answer: i.answer,
      label: i.situation,
      exp: i.explanation,
      part: 'T3',
      text: adText
    })),
    ...exam.lesen.t4.items.map((i) => ({
      id: i.id,
      answer: i.answer,
      label: `${i.name}: ${i.text.slice(0, 60)}…`,
      exp: i.explanation,
      part: 'T4',
      text: (a: string) => a
    })),
    ...exam.lesen.t5.items.map((i) => ({
      id: i.id,
      answer: i.answer,
      label: i.question,
      exp: i.explanation,
      part: 'T5',
      text: (a: string) => i.options[a as 'a' | 'b' | 'c']
    }))
  ];

  const correctCount = allItems.filter((it) => answers[it.id] === it.answer).length;
  const maxItems = allItems.length;
  const pct = Math.round((correctCount / maxItems) * 100);
  const passed = correctCount >= Math.ceil(maxItems * 0.6);

  const handleSubmit = () => {
    update({ submitted: true });
    recordExamAttempt({
      modelId: exam.id,
      modelTitle: exam.title,
      module: 'lesen',
      score: correctCount,
      maxScore: maxItems,
      percentage: pct,
      passed,
      durationSec: exam.lesen.durationMin * 60 - secondsLeft
    });
    allItems.forEach((it) => {
      if (answers[it.id] && answers[it.id] !== it.answer) {
        logError({
          category: 'C',
          source: `Lesen ${it.part}`,
          prompt: it.label,
          userAnswer: it.text(answers[it.id]),
          correctAnswer: it.text(it.answer),
          explanation: it.exp
        });
      }
    });
    showToast(`${secondsLeft === 0 ? 'Tiempo terminado. ' : ''}Lesen corregido: ${correctCount}/${maxItems} (${pct}%)`);
  };

  const unanswered = maxItems - allItems.filter((it) => answers[it.id]).length;

  const handleFinish = () => {
    if (unanswered === maxItems) {
      showToast('No habías respondido nada: el intento no se guarda');
      onExit();
      return;
    }
    handleSubmit();
  };

  // Como en el examen real: al acabarse el tiempo se corrige lo que haya.
  useEffect(() => {
    if (secondsLeft === 0 && !submitted) handleSubmit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted]);

  // Al entregar, la nota queda arriba del todo: se lleva la vista hasta ella.
  useEffect(() => {
    if (submitted) document.getElementById('resultado')?.scrollIntoView({ block: 'center' });
  }, [submitted]);

  return (
    <div className="space-y-4 animate-fade-up">
      <SimHeader
        title="Lesen"
        onExit={onExit}
        onRestart={restart}
        confirmRestart={!submitted}
        canRestart={submitted || Object.keys(answers).length > 0}
        onFinish={submitted ? undefined : handleFinish}
        finishQuestion={
          unanswered === maxItems
            ? undefined
            : unanswered > 0
              ? `¿Finalizar con ${unanswered} sin responder?`
              : '¿Finalizar y corregir?'
        }
        secondsLeft={secondsLeft}
      >
        <span className="text-xs font-bold text-slate-500">
          {Object.keys(answers).length}/{maxItems}
        </span>
      </SimHeader>

      {submitted && (
        <div
          id="resultado"
          className={`p-4 rounded-2xl border flex items-center justify-between ${passed ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800' : 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800'}`}
        >
          <div>
            <p className="font-bold text-base">{passed ? '¡Aprobado (Bestanden)!' : 'Necesita repaso'}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Resultado: {correctCount}/{maxItems} ítems ({pct}%) · Umbral: 18/30
              {unanswered > 0 && ` · ${unanswered} sin responder`}
            </p>
          </div>
          {passed ? (
            <CheckCircle2 className="w-7 h-7 text-emerald-600" />
          ) : (
            <XCircle className="w-7 h-7 text-rose-600" />
          )}
        </div>
      )}

      {/* Parts selector */}
      <div
        lang="de"
        className="flex gap-6 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800"
      >
        {([1, 2, 3, 4, 5] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPart(p)}
            aria-current={part === p ? 'step' : undefined}
            className={`shrink-0 min-h-[48px] px-1 border-b-4 ${
              part === p ? 'border-sign font-bold' : 'border-transparent font-medium text-slate-500'
            }`}
          >
            Teil {p}
          </button>
        ))}
      </div>

      {toggle}

      {/* Teil 1 */}
      {part === 1 && (
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-start">
          <div
            lang="de"
            className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
          >
            <h2 className="font-bold text-xl">{exam.lesen.t1.title}</h2>
            <p className="leading-relaxed whitespace-pre-line">{exam.lesen.t1.text}</p>
          </div>
          <div className="space-y-4">
            {exam.lesen.t1.items.map((it, idx) => (
              <div
                key={it.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
              >
                <p lang="de" className="font-medium">
                  {idx + 1}. {it.statement}{es(it.statement)}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(['R', 'F'] as const).map((opt) => {
                    const chosen = answers[it.id] === opt;
                    const right = submitted && it.answer === opt;
                    const wrong = submitted && chosen && it.answer !== opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setAns(it.id, opt)}
                        className={`min-h-[48px] rounded-xl font-semibold border-2 transition ${
                          right
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : wrong
                              ? 'bg-rose-600 text-white border-rose-600'
                              : chosen
                                ? 'bg-brand-600 text-white border-brand-600'
                                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                        }`}
                      >
                        {opt === 'R' ? 'Richtig (R)' : 'Falsch (F)'}
                      </button>
                    );
                  })}
                </div>
                {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{it.explanation}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Teil 2 */}
      {part === 2 && (
        <div className="space-y-12">
          {[exam.lesen.t2.article1, exam.lesen.t2.article2].map((art, aIdx) => (
            <div key={aIdx} className="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-start">
              <div
                lang="de"
                className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
              >
                <h2 className="font-bold text-xl">{art.title}</h2>
                <p className="leading-relaxed">{art.text}</p>
              </div>
              <div className="space-y-4">
                {art.items.map((it) => (
                  <div
                    key={it.id}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <p lang="de" className="font-medium">
                      {it.question}{es(it.question)}
                    </p>
                    <div className="space-y-1.5">
                      {(['a', 'b', 'c'] as const).map((k) => {
                        const chosen = answers[it.id] === k;
                        const right = submitted && it.answer === k;
                        const wrong = submitted && chosen && it.answer !== k;
                        return (
                          <button
                            key={k}
                            onClick={() => setAns(it.id, k)}
                            className={`w-full text-left px-4 py-3 rounded-xl font-medium border-2 transition ${
                              right
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : wrong
                                  ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                                  : chosen
                                    ? 'bg-brand-50 border-brand-500 text-brand-800 dark:bg-brand-950/40 dark:text-brand-200'
                                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                            }`}
                          >
                            <span className="font-bold uppercase mr-1.5">{k})</span>
                            {it.options[k]}{es(it.options[k])}
                          </button>
                        );
                      })}
                    </div>
                    {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{it.explanation}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Teil 3 */}
      {part === 3 && (
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-start">
          <div
            lang="de"
            className="grid sm:grid-cols-2 gap-2.5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
          >
            {exam.lesen.t3.ads.map((ad) => (
              <div
                key={ad.letter}
                className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
              >
                <p className="font-bold text-base">
                  <span className="mr-2 px-1.5 bg-sign text-ink">{ad.letter.toUpperCase()}</span>
                  {ad.title}
                </p>
                <p className="text-slate-600 dark:text-slate-400 mt-0.5">{ad.body}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2.5">
            {exam.lesen.t3.items.map((it, idx) => (
              <div
                key={it.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <p lang="de" className="font-medium">
                  {idx + 1}. {it.situation}{es(it.situation)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[...exam.lesen.t3.ads.map((a) => a.letter), '0'].map((opt) => {
                    const chosen = answers[it.id] === opt;
                    const right = submitted && it.answer === opt;
                    const wrong = submitted && chosen && it.answer !== opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setAns(it.id, opt)}
                        className={`w-11 h-11 rounded-xl font-semibold uppercase border-2 transition ${
                          right
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : wrong
                              ? 'bg-rose-600 text-white border-rose-600'
                              : chosen
                                ? 'bg-brand-600 text-white border-brand-600'
                                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Correcta: <strong className="uppercase">{it.answer}</strong> — {it.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Teil 4 */}
      {part === 4 && (
        <div className="max-w-3xl space-y-4">
          <h2 lang="de" className="text-xl font-bold">
            {exam.lesen.t4.question}{es(exam.lesen.t4.question)}
          </h2>
          {exam.lesen.t4.items.map((it) => (
            <div
              key={it.id}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
            >
              <div className="flex justify-between items-center">
                <span className="font-bold">{it.name}</span>
                <span className="text-xs text-slate-400">{it.ageCity}</span>
              </div>
              <p lang="de" className="leading-relaxed">
                {it.text}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(['Ja', 'Nein'] as const).map((opt) => {
                  const chosen = answers[it.id] === opt;
                  const right = submitted && it.answer === opt;
                  const wrong = submitted && chosen && it.answer !== opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => setAns(it.id, opt)}
                      className={`min-h-[48px] rounded-xl font-semibold border-2 transition ${
                        right
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : wrong
                            ? 'bg-rose-600 text-white border-rose-600'
                            : chosen
                              ? 'bg-brand-600 text-white border-brand-600'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Teil 5 */}
      {part === 5 && (
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-start">
          <div
            lang="de"
            className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
          >
            <h2 className="font-bold text-xl">{exam.lesen.t5.title}</h2>
            <p className="leading-relaxed whitespace-pre-line">{exam.lesen.t5.text}</p>
          </div>
          <div className="space-y-4">
            {exam.lesen.t5.items.map((it) => (
              <div
                key={it.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <p lang="de" className="font-medium">
                  {it.question}{es(it.question)}
                </p>
                <div className="space-y-1.5">
                  {(['a', 'b', 'c'] as const).map((k) => {
                    const chosen = answers[it.id] === k;
                    const right = submitted && it.answer === k;
                    const wrong = submitted && chosen && it.answer !== k;
                    return (
                      <button
                        key={k}
                        onClick={() => setAns(it.id, k)}
                        className={`w-full text-left px-4 py-3 rounded-xl font-medium border-2 transition ${
                          right
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : wrong
                              ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                              : chosen
                                ? 'bg-brand-50 border-brand-500 text-brand-800 dark:bg-brand-950/40 dark:text-brand-200'
                                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                        }`}
                      >
                        <span className="font-bold uppercase mr-1.5">{k})</span>
                        {it.options[k]}{es(it.options[k])}
                      </button>
                    );
                  })}
                </div>
                {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{it.explanation}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {!submitted && (
        <button
          onClick={() => handleSubmit()}
          className="w-full sm:w-auto sm:px-8 h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg"
        >
          Corregir Lesen ({Object.keys(answers).length}/{maxItems} respondidas)
        </button>
      )}
    </div>
  );
}
