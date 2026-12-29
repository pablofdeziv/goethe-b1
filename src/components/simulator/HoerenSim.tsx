import React, { useEffect, useState } from 'react';
import { Loader2, Play, Square, Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import type { AudioLine, ExamModel } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { useCountdown, useExamDraft } from '../../services/examDrafts';
import { SimHeader } from './SimHeader';
import { useExamTranslation } from './ExamTranslation';
import { useLinePlayer } from '../practice/useLinePlayer';

interface Props {
  exam: ExamModel;
  onExit: () => void;
}

interface HoerenDraft {
  part: 1 | 2 | 3 | 4;
  answers: Record<string, string>;
  playCounts: Record<string, number>;
  trainingMode: boolean;
  secondsLeft: number;
  submitted: boolean;
}

const RF_LABELS: Record<string, string> = { R: 'Richtig', F: 'Falsch' };

const OFFICIAL_PLAYS: Record<1 | 2 | 3 | 4, number> = { 1: 2, 2: 1, 3: 1, 4: 2 };

export function HoerenSim({ exam, onExit }: Props) {
  const { toggle, es } = useExamTranslation(exam);
  const { recordExamAttempt, logError, showToast } = useAppStore();
  const [draft, update, restart] = useExamDraft<HoerenDraft>(
    exam.id,
    'hoeren',
    {
      part: 1,
      answers: {},
      playCounts: {},
      trainingMode: true,
      secondsLeft: exam.hoeren.durationMin * 60,
      submitted: false
    },
    (d) => !d.submitted && Object.keys(d.answers).length > 0
  );
  const { part, answers, playCounts, trainingMode, secondsLeft, submitted } = draft;
  const [showTranscript, setShowTranscript] = useState<Record<string, boolean>>({});
  const { play, stop: handleStop, playingId, loading, activeLine: activeLineIdx } = useLinePlayer();

  useCountdown(!submitted, update);

  const handlePlay = (key: string, lines: AudioLine[], maxPlays: number) => {
    if (playingId === key) {
      handleStop();
      return;
    }
    const used = playCounts[key] || 0;
    if (!trainingMode && used >= maxPlays) {
      showToast(`Límite oficial alcanzado (${maxPlays}x)`);
      return;
    }
    // La reproducción cuenta cuando empieza a sonar, no mientras se prepara la voz.
    play(key, lines, {
      onStart: () => update((p) => ({ playCounts: { ...p.playCounts, [key]: (p.playCounts[key] || 0) + 1 } }))
    });
  };

  const setAns = (id: string, val: string) => {
    if (submitted) return;
    update((p) => ({ answers: { ...p.answers, [id]: val } }));
  };

  // `text` traduce la letra elegida a su contenido, para que el Registro de Errores se entienda solo.
  const allItems: { id: string; answer: string; label: string; exp: string; part: string; text: (a: string) => string }[] = [
    ...exam.hoeren.t1.flatMap((c) => [
      { id: `${c.id}-rf`, answer: c.rfItem.answer, label: c.rfItem.statement, exp: c.rfItem.explanation, part: 'T1', text: (a: string) => RF_LABELS[a] },
      { id: `${c.id}-mc`, answer: c.mcItem.answer, label: c.mcItem.question, exp: c.mcItem.explanation, part: 'T1', text: (a: string) => c.mcItem.options[a as 'a' | 'b' | 'c'] }
    ]),
    ...exam.hoeren.t2.items.map((i) => ({ id: i.id, answer: i.answer, label: i.question, exp: i.explanation, part: 'T2', text: (a: string) => i.options[a as 'a' | 'b' | 'c'] })),
    ...exam.hoeren.t3.items.map((i) => ({ id: i.id, answer: i.answer, label: i.statement, exp: i.explanation, part: 'T3', text: (a: string) => RF_LABELS[a] })),
    ...exam.hoeren.t4.items.map((i) => ({ id: i.id, answer: i.answer, label: i.statement, exp: i.explanation, part: 'T4', text: (a: string) => exam.hoeren.t4.speakers[a as 'a' | 'b' | 'c'] }))
  ];

  const correctCount = allItems.filter((it) => answers[it.id] === it.answer).length;
  const maxItems = allItems.length;
  const pct = Math.round((correctCount / maxItems) * 100);
  const passed = correctCount >= Math.ceil(maxItems * 0.6);

  const handleSubmit = () => {
    handleStop();
    update({ submitted: true });
    recordExamAttempt({
      modelId: exam.id,
      modelTitle: exam.title,
      module: 'hoeren',
      score: correctCount,
      maxScore: maxItems,
      percentage: pct,
      passed,
      durationSec: exam.hoeren.durationMin * 60 - secondsLeft
    });
    allItems.forEach((it) => {
      if (answers[it.id] && answers[it.id] !== it.answer) {
        logError({
          category: 'C',
          source: `Hören ${it.part}`,
          prompt: it.label,
          userAnswer: it.text(answers[it.id]),
          correctAnswer: it.text(it.answer),
          explanation: it.exp
        });
      }
    });
    showToast(`${secondsLeft === 0 ? 'Tiempo terminado. ' : ''}Hören corregido: ${correctCount}/${maxItems}`);
  };

  const unanswered = maxItems - allItems.filter((it) => answers[it.id]).length;

  const handleFinish = () => {
    if (unanswered === maxItems) {
      handleStop();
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

  const renderAudioControls = (key: string, lines: AudioLine[], maxPlays: number, title: string) => {
    const used = playCounts[key] || 0;
    const isPlaying = playingId === key;
    const visible = showTranscript[key];
    return (
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p lang="de" className="text-lg font-bold">
              {title}
              {es(title)}
            </p>
            <p className="text-sm text-slate-500">
              {trainingMode ? `Escuchado ${used} ${used === 1 ? 'vez' : 'veces'}` : `Escuchado ${used} de ${maxPlays}`}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {trainingMode && (
              <button
                onClick={() => setShowTranscript((p) => ({ ...p, [key]: !p[key] }))}
                className="w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
                title={visible ? 'Ocultar el texto' : 'Ver el texto'}
                aria-label={visible ? 'Ocultar el texto' : 'Ver el texto'}
              >
                {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            )}
            <button
              onClick={() => handlePlay(key, lines, maxPlays)}
              className={`inline-flex items-center gap-1.5 px-5 min-h-[48px] rounded-xl font-bold transition ${
                isPlaying ? 'bg-rose-600 text-white' : 'bg-brand-600 text-white'
              }`}
            >
              {!isPlaying ? (
                <Play className="w-4 h-4 fill-current" />
              ) : loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Square className="w-4 h-4 fill-current" />
              )}
              {!isPlaying ? 'Escuchar' : loading ? 'Preparando…' : 'Parar'}
            </button>
          </div>
        </div>
        {trainingMode && visible && (
          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            {lines.map((l, i) => (
                <p
                  key={i}
                  className={`p-2 rounded-lg transition ${
                    isPlaying && activeLineIdx === i
                      ? 'bg-brand-200 dark:bg-brand-900 font-semibold'
                      : ''
                  }`}
                >
                  <span className="font-bold text-brand-700 dark:text-brand-300 mr-1.5">
                    {l.speakerName}
                  </span>
                  {l.text}
                </p>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4 animate-fade-up">
      <SimHeader
        title="Hören"
        onExit={() => { handleStop(); onExit(); }}
        onRestart={() => { handleStop(); setShowTranscript({}); restart(); }}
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
      />

      {/* Mode Toggle: Entrenamiento vs Examen */}
      <div className="flex gap-2">
        <button
          onClick={() => update({ trainingMode: true })}
          aria-pressed={trainingMode}
          className={`min-h-[48px] px-4 rounded-xl border-2 font-semibold ${trainingMode ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'}`}
        >
          Entrenar
        </button>
        <button
          onClick={() => { update({ trainingMode: false }); setShowTranscript({}); }}
          aria-pressed={!trainingMode}
          className={`min-h-[48px] px-4 rounded-xl border-2 font-semibold ${!trainingMode ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'}`}
        >
          Como en el examen
        </button>
      </div>

      {submitted && (
        <div id="resultado" className={`p-4 rounded-2xl border flex items-center justify-between ${passed ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40' : 'bg-rose-50 border-rose-200 dark:bg-rose-950/40'}`}>
          <div>
            <p className="font-bold">{passed ? '¡Aprobado (Bestanden)!' : 'Necesita más práctica auditiva'}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">{correctCount}/{maxItems} ({pct}%) · Umbral: 18/30{unanswered > 0 && ` · ${unanswered} sin responder`}</p>
          </div>
          {passed ? <CheckCircle2 className="w-7 h-7 text-emerald-600" /> : <XCircle className="w-7 h-7 text-rose-600" />}
        </div>
      )}

      {/* Parts */}
      <div lang="de" className="flex gap-6 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800">
        {([1, 2, 3, 4] as const).map((p) => (
          <button
            key={p}
            onClick={() => { handleStop(); update({ part: p }); }}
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
        <div className="max-w-3xl space-y-4">
          {exam.hoeren.t1.map((clip) => (
            <div key={clip.id} className="space-y-2.5 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              {renderAudioControls(clip.id, clip.lines, OFFICIAL_PLAYS[1], clip.title)}
              <div className="space-y-1.5 pt-1">
                <p lang="de" className="font-medium">{clip.rfItem.statement}{es(clip.rfItem.statement)}</p>
                <div className="grid grid-cols-2 gap-2">
                  {(['R', 'F'] as const).map((o) => {
                    const id = `${clip.id}-rf`;
                    const chosen = answers[id] === o;
                    const right = submitted && clip.rfItem.answer === o;
                    const wrong = submitted && chosen && clip.rfItem.answer !== o;
                    return (
                      <button
                        key={o}
                        onClick={() => setAns(id, o)}
                        className={`min-h-[48px] rounded-xl font-semibold border-2 ${
                          right ? 'bg-emerald-600 text-white border-emerald-600' :
                          wrong ? 'bg-rose-600 text-white border-rose-600' :
                          chosen ? 'bg-brand-600 text-white border-brand-600' :
                          'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                        }`}
                      >
                        {o === 'R' ? 'Richtig' : 'Falsch'}
                      </button>
                    );
                  })}
                </div>
                {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{clip.rfItem.explanation}</p>}
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <p lang="de" className="font-medium">{clip.mcItem.question}{es(clip.mcItem.question)}</p>
                {(['a', 'b', 'c'] as const).map((k) => {
                  const id = `${clip.id}-mc`;
                  const chosen = answers[id] === k;
                  const right = submitted && clip.mcItem.answer === k;
                  const wrong = submitted && chosen && clip.mcItem.answer !== k;
                  return (
                    <button
                      key={k}
                      onClick={() => setAns(id, k)}
                      className={`w-full text-left px-4 py-3 rounded-xl font-medium border-2 ${
                        right ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' :
                        wrong ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' :
                        chosen ? 'bg-brand-50 border-brand-500 text-brand-800 dark:bg-brand-950/40 dark:text-brand-200' :
                        'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                      }`}
                    >
                      <span className="font-bold uppercase mr-1">{k})</span> {clip.mcItem.options[k]}{es(clip.mcItem.options[k])}
                    </button>
                  );
                })}
                {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{clip.mcItem.explanation}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Teil 2 */}
      {part === 2 && (
        <div className="max-w-3xl space-y-3">
          {renderAudioControls('t2', exam.hoeren.t2.lines, OFFICIAL_PLAYS[2], exam.hoeren.t2.title)}
          {exam.hoeren.t2.items.map((it) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <p lang="de" className="font-medium">{it.question}{es(it.question)}</p>
              {(['a', 'b', 'c'] as const).map((k) => {
                const chosen = answers[it.id] === k;
                const right = submitted && it.answer === k;
                const wrong = submitted && chosen && it.answer !== k;
                return (
                  <button
                    key={k}
                    onClick={() => setAns(it.id, k)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium border-2 ${
                      right ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' :
                      wrong ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' :
                      chosen ? 'bg-brand-50 border-brand-500 text-brand-800 dark:bg-brand-950/40 dark:text-brand-200' :
                      'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                    }`}
                  >
                    <span className="font-bold uppercase mr-1">{k})</span> {it.options[k]}{es(it.options[k])}
                  </button>
                );
              })}
              {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Teil 3 */}
      {part === 3 && (
        <div className="max-w-3xl space-y-3">
          {renderAudioControls('t3', exam.hoeren.t3.lines, OFFICIAL_PLAYS[3], exam.hoeren.t3.title)}
          {exam.hoeren.t3.items.map((it, idx) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <p lang="de" className="font-medium">{idx + 1}. {it.statement}{es(it.statement)}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['R', 'F'] as const).map((o) => {
                  const chosen = answers[it.id] === o;
                  const right = submitted && it.answer === o;
                  const wrong = submitted && chosen && it.answer !== o;
                  return (
                    <button
                      key={o}
                      onClick={() => setAns(it.id, o)}
                      className={`min-h-[48px] rounded-xl font-semibold border-2 ${
                        right ? 'bg-emerald-600 text-white border-emerald-600' :
                        wrong ? 'bg-rose-600 text-white border-rose-600' :
                        chosen ? 'bg-brand-600 text-white border-brand-600' :
                        'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                      }`}
                    >
                      {o === 'R' ? 'Richtig' : 'Falsch'}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Teil 4 */}
      {part === 4 && (
        <div className="max-w-3xl space-y-3">
          {renderAudioControls('t4', exam.hoeren.t4.lines, OFFICIAL_PLAYS[4], exam.hoeren.t4.title)}
          <div className="grid grid-cols-3 gap-2 text-xs font-bold">
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-center">a: {exam.hoeren.t4.speakers.a}{es(exam.hoeren.t4.speakers.a)}</div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-center">b: {exam.hoeren.t4.speakers.b}{es(exam.hoeren.t4.speakers.b)}</div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-center">c: {exam.hoeren.t4.speakers.c}{es(exam.hoeren.t4.speakers.c)}</div>
          </div>
          {exam.hoeren.t4.items.map((it, idx) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <p lang="de" className="font-medium">{idx + 1}. {it.statement}{es(it.statement)}</p>
              <div className="grid grid-cols-3 gap-2">
                {(['a', 'b', 'c'] as const).map((k) => {
                  const chosen = answers[it.id] === k;
                  const right = submitted && it.answer === k;
                  const wrong = submitted && chosen && it.answer !== k;
                  return (
                    <button
                      key={k}
                      onClick={() => setAns(it.id, k)}
                      className={`min-h-[48px] rounded-xl font-semibold uppercase border-2 ${
                        right ? 'bg-emerald-600 text-white border-emerald-600' :
                        wrong ? 'bg-rose-600 text-white border-rose-600' :
                        chosen ? 'bg-brand-600 text-white border-brand-600' :
                        'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
                      }`}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="text-sm text-slate-600 dark:text-slate-300">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {!submitted && (
        <button onClick={handleSubmit} className="w-full py-4 rounded-2xl bg-brand-600 text-white font-bold text-base shadow-md">
          Corregir Hören ({Object.keys(answers).length}/{maxItems})
        </button>
      )}
    </div>
  );
}
