import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, ChevronLeft, XCircle } from 'lucide-react';
import type { ExamModel } from '../../types';
import { useAppStore } from '../../store/useAppStore';

interface Props {
  exam: ExamModel;
  onExit: () => void;
}

export function LesenSim({ exam, onExit }: Props) {
  const { recordExamAttempt, logError, showToast } = useAppStore();
  const [part, setPart] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(exam.lesen.durationMin * 60);

  useEffect(() => {
    if (submitted) return;
    const t = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [submitted]);

  const setAns = (id: string, val: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const allItems = [
    ...exam.lesen.t1.items.map((i) => ({ id: i.id, answer: i.answer, label: i.statement, exp: i.explanation, part: 'T1' })),
    ...exam.lesen.t2.article1.items.map((i) => ({ id: i.id, answer: i.answer, label: i.question, exp: i.explanation, part: 'T2' })),
    ...exam.lesen.t2.article2.items.map((i) => ({ id: i.id, answer: i.answer, label: i.question, exp: i.explanation, part: 'T2' })),
    ...exam.lesen.t3.items.map((i) => ({ id: i.id, answer: i.answer, label: i.situation, exp: i.explanation, part: 'T3' })),
    ...exam.lesen.t4.items.map((i) => ({ id: i.id, answer: i.answer, label: `${i.name}: ${i.text.slice(0, 60)}…`, exp: i.explanation, part: 'T4' })),
    ...exam.lesen.t5.items.map((i) => ({ id: i.id, answer: i.answer, label: i.question, exp: i.explanation, part: 'T5' }))
  ];

  const correctCount = allItems.filter((it) => answers[it.id] === it.answer).length;
  const maxItems = allItems.length;
  const pct = Math.round((correctCount / maxItems) * 100);
  const passed = correctCount >= Math.ceil(maxItems * 0.6);

  const handleSubmit = () => {
    setSubmitted(true);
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
          userAnswer: answers[it.id],
          correctAnswer: it.answer,
          explanation: it.exp
        });
      }
    });
    showToast(`Lesen corregido: ${correctCount}/${maxItems} (${pct}%)`);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-4 animate-fade-up">
      <div className="flex items-center justify-between gap-2">
        <button onClick={onExit} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
          <ChevronLeft className="w-4 h-4" /> Simulador
        </button>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-mono font-bold">
            <Clock className="w-3.5 h-3.5 text-brand-600" /> {mm}:{ss}
          </span>
          <span className="text-xs font-bold text-slate-500">
            {Object.keys(answers).length}/{maxItems}
          </span>
        </div>
      </div>

      {submitted && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${passed ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800' : 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800'}`}>
          <div>
            <p className="font-extrabold text-base">{passed ? '¡Aprobado (Bestanden)!' : 'Necesita repaso'}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">Resultado: {correctCount}/{maxItems} ítems ({pct}%) · Umbral: 18/30</p>
          </div>
          {passed ? <CheckCircle2 className="w-7 h-7 text-emerald-600" /> : <XCircle className="w-7 h-7 text-rose-600" />}
        </div>
      )}

      {/* Parts selector */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {([1, 2, 3, 4, 5] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPart(p)}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition ${
              part === p
                ? 'bg-brand-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Teil {p}
          </button>
        ))}
      </div>

      {/* Teil 1 */}
      {part === 1 && (
        <div className="space-y-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <h2 className="font-extrabold text-lg">{exam.lesen.t1.title}</h2>
            <p className="text-sm leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-300">{exam.lesen.t1.text}</p>
          </div>
          {exam.lesen.t1.items.map((it, idx) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <p className="text-sm font-semibold">{idx + 1}. {it.statement}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['R', 'F'] as const).map((opt) => {
                  const chosen = answers[it.id] === opt;
                  const right = submitted && it.answer === opt;
                  const wrong = submitted && chosen && it.answer !== opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => setAns(it.id, opt)}
                      className={`py-2.5 rounded-xl text-sm font-bold border transition ${
                        right ? 'bg-emerald-600 text-white border-emerald-600' :
                        wrong ? 'bg-rose-600 text-white border-rose-600' :
                        chosen ? 'bg-brand-600 text-white border-brand-600' :
                        'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {opt === 'R' ? 'Richtig (R)' : 'Falsch (F)'}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="text-xs text-slate-500">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Teil 2 */}
      {part === 2 && (
        <div className="space-y-5">
          {[exam.lesen.t2.article1, exam.lesen.t2.article2].map((art, aIdx) => (
            <div key={aIdx} className="space-y-3">
              <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="font-extrabold text-base">{art.title}</h2>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{art.text}</p>
              </div>
              {art.items.map((it) => (
                <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-sm font-semibold">{it.question}</p>
                  <div className="space-y-1.5">
                    {(['a', 'b', 'c'] as const).map((k) => {
                      const chosen = answers[it.id] === k;
                      const right = submitted && it.answer === k;
                      const wrong = submitted && chosen && it.answer !== k;
                      return (
                        <button
                          key={k}
                          onClick={() => setAns(it.id, k)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition ${
                            right ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' :
                            wrong ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' :
                            chosen ? 'bg-brand-50 border-brand-500 text-brand-800 dark:bg-brand-950/40 dark:text-brand-200' :
                            'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <span className="font-extrabold uppercase mr-1.5">{k})</span>{it.options[k]}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && <p className="text-xs text-slate-500">{it.explanation}</p>}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Teil 3 */}
      {part === 3 && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-2">
            {exam.lesen.t3.ads.map((ad) => (
              <div key={ad.letter} className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
                <p className="font-extrabold text-brand-600 dark:text-brand-400">[{ad.letter.toUpperCase()}] {ad.title}</p>
                <p className="text-slate-600 dark:text-slate-400 mt-0.5">{ad.body}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2.5">
            {exam.lesen.t3.items.map((it, idx) => (
              <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <p className="text-sm font-semibold">{idx + 1}. {it.situation}</p>
                <div className="flex flex-wrap gap-1.5">
                  {[...exam.lesen.t3.ads.map((a) => a.letter), '0'].map((opt) => {
                    const chosen = answers[it.id] === opt;
                    const right = submitted && it.answer === opt;
                    const wrong = submitted && chosen && it.answer !== opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setAns(it.id, opt)}
                        className={`w-9 h-9 rounded-xl text-xs font-extrabold uppercase border transition ${
                          right ? 'bg-emerald-600 text-white border-emerald-600' :
                          wrong ? 'bg-rose-600 text-white border-rose-600' :
                          chosen ? 'bg-brand-600 text-white border-brand-600' :
                          'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && <p className="text-xs text-slate-500">Correcta: <strong className="uppercase">{it.answer}</strong> — {it.explanation}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Teil 4 */}
      {part === 4 && (
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800 text-sm font-bold text-brand-900 dark:text-brand-200">
            Frage: {exam.lesen.t4.question}
          </div>
          {exam.lesen.t4.items.map((it) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold">{it.name}</span>
                <span className="text-[11px] text-slate-400">{it.ageCity}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{it.text}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['Ja', 'Nein'] as const).map((opt) => {
                  const chosen = answers[it.id] === opt;
                  const right = submitted && it.answer === opt;
                  const wrong = submitted && chosen && it.answer !== opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => setAns(it.id, opt)}
                      className={`py-2.5 rounded-xl text-sm font-bold border transition ${
                        right ? 'bg-emerald-600 text-white border-emerald-600' :
                        wrong ? 'bg-rose-600 text-white border-rose-600' :
                        chosen ? 'bg-brand-600 text-white border-brand-600' :
                        'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="text-xs text-slate-500">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Teil 5 */}
      {part === 5 && (
        <div className="space-y-3">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <h2 className="font-extrabold text-base">{exam.lesen.t5.title}</h2>
            <p className="text-sm leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-300">{exam.lesen.t5.text}</p>
          </div>
          {exam.lesen.t5.items.map((it) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <p className="text-sm font-semibold">{it.question}</p>
              <div className="space-y-1.5">
                {(['a', 'b', 'c'] as const).map((k) => {
                  const chosen = answers[it.id] === k;
                  const right = submitted && it.answer === k;
                  const wrong = submitted && chosen && it.answer !== k;
                  return (
                    <button
                      key={k}
                      onClick={() => setAns(it.id, k)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition ${
                        right ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' :
                        wrong ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' :
                        chosen ? 'bg-brand-50 border-brand-500 text-brand-800 dark:bg-brand-950/40 dark:text-brand-200' :
                        'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span className="font-extrabold uppercase mr-1.5">{k})</span>{it.options[k]}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="text-xs text-slate-500">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {!submitted && (
        <button
          onClick={handleSubmit}
          className="w-full py-4 rounded-2xl bg-brand-600 text-white font-extrabold text-base shadow-md"
        >
          Corregir Lesen ({Object.keys(answers).length}/{maxItems} respondidas)
        </button>
      )}
    </div>
  );
}
