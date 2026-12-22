import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, Eye, EyeOff, CheckCircle2, XCircle, Volume2 } from 'lucide-react';
import type { AudioLine, ExamModel } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { useCountdown, useExamDraft } from '../../services/examDrafts';
import { SimHeader } from './SimHeader';
import { getSpeakerProfile, speakDialogue, stopSpeaking } from '../../services/audio';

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
  const { state, recordExamAttempt, logError, showToast } = useAppStore();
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
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const signalRef = useRef<{ cancelled: boolean }>({ cancelled: false });

  useCountdown(!submitted, update);

  useEffect(() => {
    return () => {
      signalRef.current.cancelled = true;
      stopSpeaking();
    };
  }, []);

  const handleStop = () => {
    signalRef.current.cancelled = true;
    stopSpeaking();
    setPlayingId(null);
    setActiveLineIdx(-1);
  };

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
    handleStop();
    const signal = { cancelled: false };
    signalRef.current = signal;
    setPlayingId(key);
    update((p) => ({ playCounts: { ...p.playCounts, [key]: (p.playCounts[key] || 0) + 1 } }));
    speakDialogue(lines, {
      rate: state.settings.audioRate,
      preferredVoiceURI: state.settings.preferredVoiceURI,
      signal,
      onLineChange: (idx) => setActiveLineIdx(idx),
      onDone: () => {
        setPlayingId(null);
        setActiveLineIdx(-1);
      }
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

  // Como en el examen real: al acabarse el tiempo se corrige lo que haya.
  useEffect(() => {
    if (secondsLeft === 0 && !submitted) handleSubmit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted]);

  const renderAudioControls = (key: string, lines: AudioLine[], maxPlays: number, title: string) => {
    const used = playCounts[key] || 0;
    const isPlaying = playingId === key;
    const visible = showTranscript[key];
    return (
      <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-bold flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="truncate">{title}</span>
            </p>
            <p className="text-[11px] text-slate-500">
              {trainingMode ? `Reproducciones: ${used} (Entrenamiento ilimitado)` : `Reproducciones: ${used}/${maxPlays} (Límite oficial)`}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {trainingMode && (
              <button
                onClick={() => setShowTranscript((p) => ({ ...p, [key]: !p[key] }))}
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                title="Ver transcripción"
              >
                {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            )}
            <button
              onClick={() => handlePlay(key, lines, maxPlays)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                isPlaying ? 'bg-rose-600 text-white' : 'bg-indigo-600 text-white'
              }`}
            >
              {isPlaying ? <Square className="w-3.5 h-3.5 fill-white" /> : <Play className="w-3.5 h-3.5 fill-white" />}
              {isPlaying ? 'Parar' : 'Escuchar'}
            </button>
          </div>
        </div>
        {trainingMode && visible && (
          <div className="space-y-1.5 pt-2 border-t border-indigo-200/70 dark:border-indigo-800/60 text-xs">
            {lines.map((l, i) => {
              const prof = getSpeakerProfile(l.speaker);
              return (
                <p
                  key={i}
                  className={`p-2 rounded-lg transition ${
                    isPlaying && activeLineIdx === i
                      ? 'bg-indigo-200/70 dark:bg-indigo-800/60 font-semibold'
                      : 'bg-white/70 dark:bg-slate-900/50'
                  }`}
                >
                  <span className="font-extrabold text-indigo-700 dark:text-indigo-300 mr-1.5">
                    {l.speakerName}
                  </span>
                  <span className="text-[10px] text-slate-400 mr-1.5">[{prof.voiceLabel}]</span>
                  {l.text}
                </p>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4 animate-fade-up">
      <SimHeader
        onExit={() => { handleStop(); onExit(); }}
        onRestart={() => { handleStop(); setShowTranscript({}); restart(); }}
        confirmRestart={!submitted}
        canRestart={submitted || Object.keys(answers).length > 0}
        secondsLeft={secondsLeft}
        clockClass="text-indigo-600"
      />

      {/* Mode Toggle: Entrenamiento vs Examen */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
        <button
          onClick={() => update({ trainingMode: true })}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${trainingMode ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-sm' : 'text-slate-500'}`}
        >
          Entrenamiento (transcripción + repetir)
        </button>
        <button
          onClick={() => { update({ trainingMode: false }); setShowTranscript({}); }}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${!trainingMode ? 'bg-white dark:bg-slate-900 text-rose-600 shadow-sm' : 'text-slate-500'}`}
        >
          Examen oficial (2/1/1/2x)
        </button>
      </div>

      {submitted && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${passed ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40' : 'bg-rose-50 border-rose-200 dark:bg-rose-950/40'}`}>
          <div>
            <p className="font-extrabold">{passed ? '¡Aprobado (Bestanden)!' : 'Necesita más práctica auditiva'}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">{correctCount}/{maxItems} ({pct}%) · Umbral: 18/30</p>
          </div>
          {passed ? <CheckCircle2 className="w-7 h-7 text-emerald-600" /> : <XCircle className="w-7 h-7 text-rose-600" />}
        </div>
      )}

      {/* Parts */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {([1, 2, 3, 4] as const).map((p) => (
          <button
            key={p}
            onClick={() => { handleStop(); update({ part: p }); }}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition ${
              part === p ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Teil {p} ({OFFICIAL_PLAYS[p]}x)
          </button>
        ))}
      </div>

      {/* Teil 1 */}
      {part === 1 && (
        <div className="space-y-4">
          {exam.hoeren.t1.map((clip) => (
            <div key={clip.id} className="space-y-2.5 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              {renderAudioControls(clip.id, clip.lines, OFFICIAL_PLAYS[1], clip.title)}
              <div className="space-y-1.5 pt-1">
                <p className="text-xs font-bold">{clip.rfItem.statement}</p>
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
                        className={`py-2 rounded-xl text-xs font-bold border ${
                          right ? 'bg-emerald-600 text-white border-emerald-600' :
                          wrong ? 'bg-rose-600 text-white border-rose-600' :
                          chosen ? 'bg-indigo-600 text-white border-indigo-600' :
                          'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {o === 'R' ? 'Richtig' : 'Falsch'}
                      </button>
                    );
                  })}
                </div>
                {submitted && <p className="text-[11px] text-slate-500">{clip.rfItem.explanation}</p>}
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs font-bold">{clip.mcItem.question}</p>
                {(['a', 'b', 'c'] as const).map((k) => {
                  const id = `${clip.id}-mc`;
                  const chosen = answers[id] === k;
                  const right = submitted && clip.mcItem.answer === k;
                  const wrong = submitted && chosen && clip.mcItem.answer !== k;
                  return (
                    <button
                      key={k}
                      onClick={() => setAns(id, k)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border ${
                        right ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' :
                        wrong ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' :
                        chosen ? 'bg-indigo-50 border-indigo-500 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200' :
                        'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span className="font-extrabold uppercase mr-1">{k})</span> {clip.mcItem.options[k]}
                    </button>
                  );
                })}
                {submitted && <p className="text-[11px] text-slate-500">{clip.mcItem.explanation}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Teil 2 */}
      {part === 2 && (
        <div className="space-y-3">
          {renderAudioControls('t2', exam.hoeren.t2.lines, OFFICIAL_PLAYS[2], exam.hoeren.t2.title)}
          {exam.hoeren.t2.items.map((it) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <p className="text-sm font-semibold">{it.question}</p>
              {(['a', 'b', 'c'] as const).map((k) => {
                const chosen = answers[it.id] === k;
                const right = submitted && it.answer === k;
                const wrong = submitted && chosen && it.answer !== k;
                return (
                  <button
                    key={k}
                    onClick={() => setAns(it.id, k)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold border ${
                      right ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' :
                      wrong ? 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' :
                      chosen ? 'bg-indigo-50 border-indigo-500 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200' :
                      'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <span className="font-extrabold uppercase mr-1">{k})</span> {it.options[k]}
                  </button>
                );
              })}
              {submitted && <p className="text-xs text-slate-500">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Teil 3 */}
      {part === 3 && (
        <div className="space-y-3">
          {renderAudioControls('t3', exam.hoeren.t3.lines, OFFICIAL_PLAYS[3], exam.hoeren.t3.title)}
          {exam.hoeren.t3.items.map((it, idx) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <p className="text-sm font-semibold">{idx + 1}. {it.statement}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['R', 'F'] as const).map((o) => {
                  const chosen = answers[it.id] === o;
                  const right = submitted && it.answer === o;
                  const wrong = submitted && chosen && it.answer !== o;
                  return (
                    <button
                      key={o}
                      onClick={() => setAns(it.id, o)}
                      className={`py-2.5 rounded-xl text-xs font-bold border ${
                        right ? 'bg-emerald-600 text-white border-emerald-600' :
                        wrong ? 'bg-rose-600 text-white border-rose-600' :
                        chosen ? 'bg-indigo-600 text-white border-indigo-600' :
                        'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {o === 'R' ? 'Richtig' : 'Falsch'}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="text-xs text-slate-500">{it.explanation}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Teil 4 */}
      {part === 4 && (
        <div className="space-y-3">
          {renderAudioControls('t4', exam.hoeren.t4.lines, OFFICIAL_PLAYS[4], exam.hoeren.t4.title)}
          <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-center">a: {exam.hoeren.t4.speakers.a}</div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-center">b: {exam.hoeren.t4.speakers.b}</div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-center">c: {exam.hoeren.t4.speakers.c}</div>
          </div>
          {exam.hoeren.t4.items.map((it, idx) => (
            <div key={it.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <p className="text-sm font-semibold">{idx + 1}. {it.statement}</p>
              <div className="grid grid-cols-3 gap-2">
                {(['a', 'b', 'c'] as const).map((k) => {
                  const chosen = answers[it.id] === k;
                  const right = submitted && it.answer === k;
                  const wrong = submitted && chosen && it.answer !== k;
                  return (
                    <button
                      key={k}
                      onClick={() => setAns(it.id, k)}
                      className={`py-2.5 rounded-xl text-xs font-extrabold uppercase border ${
                        right ? 'bg-emerald-600 text-white border-emerald-600' :
                        wrong ? 'bg-rose-600 text-white border-rose-600' :
                        chosen ? 'bg-indigo-600 text-white border-indigo-600' :
                        'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {k}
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
        <button onClick={handleSubmit} className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-extrabold text-base shadow-md">
          Corregir Hören ({Object.keys(answers).length}/{maxItems})
        </button>
      )}
    </div>
  );
}
