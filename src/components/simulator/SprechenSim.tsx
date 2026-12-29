import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Send,
  Volume2,
  Sparkles,
  Loader2,
  LifeBuoy,
  Clock,
  Flag,
  Play
} from 'lucide-react';
import { REDEMITTEL_ES } from '../../data/redemittelEs';
import type { ExamModel, SprechenEvaluation } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import {
  blobToBase64,
  getBestRecorderMimeType,
  isSpeechRecognitionAvailable,
  stopSpeaking,
  toWav,
  unlockSpeechForIOS
} from '../../services/audio';
import { useExamDraft } from '../../services/examDrafts';
import { SimHeader } from './SimHeader';
import { useExamTranslation } from './ExamTranslation';
import {
  evaluateSprechen,
  generateReversePresentationFeedback,
  nextSprechenPartnerTurn
} from '../../services/gemini';

interface Props {
  exam: ExamModel;
  onExit: () => void;
  onOpenSettings: () => void;
}

const RESCUE_PHRASES = [
  { de: 'Einen Moment bitte, ich überlege kurz.', es: 'Un momento, por favor, estoy pensando.' },
  { de: 'Mir fällt das Wort gerade nicht ein, ich meine das Ding für …', es: 'Ahora no me sale la palabra, me refiero a la cosa para …' },
  { de: 'Entschuldigung, könnten Sie die Frage bitte wiederholen?', es: 'Perdone, ¿podría repetir la pregunta, por favor?' },
  { de: 'Könnten Sie bitte etwas langsamer sprechen?', es: '¿Podría hablar un poco más despacio, por favor?' },
  { de: 'Also, was ich eigentlich sagen wollte, ist …', es: 'Bueno, lo que en realidad quería decir es …' }
];

interface DialogueTurn {
  role: 'user' | 'partner';
  text: string;
  tip?: string;
}

interface SprechenDraft {
  part: 1 | 2 | 3;
  history: DialogueTurn[];
  topicIdx: number;
  /** Notas por lámina, con clave `tema-lámina`. */
  notes: Record<string, string>;
  t3Answer: string;
  t3ReverseInput: string;
  finished: boolean;
}

const PRESENTATION_SEC = 180;

function hasWork(d: SprechenDraft): boolean {
  return (
    d.history.length > 1 ||
    Boolean(d.t3Answer.trim() || d.t3ReverseInput.trim()) ||
    Object.values(d.notes).some((n) => n.trim())
  );
}

export function SprechenSim({ exam, onExit, onOpenSettings }: Props) {
  const { toggle, es } = useExamTranslation(exam);
  const { state, speak, recordExamAttempt, showToast } = useAppStore();
  const [draft, update, restartDraft] = useExamDraft<SprechenDraft>(
    exam.id,
    'sprechen',
    {
      part: 1,
      history: [{ role: 'partner', text: exam.sprechen.t1.openingLine }],
      topicIdx: 0,
      notes: {},
      t3Answer: '',
      t3ReverseInput: '',
      finished: false
    },
    hasWork
  );
  const { part, history, topicIdx, notes, t3Answer, t3ReverseInput, finished } = draft;
  const setPart = (next: SprechenDraft['part']) => update({ part: next });
  const [showRescue, setShowRescue] = useState(false);

  // Teil 1 dialogue state
  const [t1Input, setT1Input] = useState('');
  const [t1Busy, setT1Busy] = useState(false);
  const [listening, setListening] = useState(false);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const mountedRef = useRef(true);

  // Teil 2 presentation state
  const [t2Timer, setT2Timer] = useState(PRESENTATION_SEC);
  const [t2Running, setT2Running] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [t2Eval, setT2Eval] = useState<SprechenEvaluation | null>(null);
  const [t2Busy, setT2Busy] = useState(false);
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Teil 3 state
  const [t3Feedback, setT3Feedback] = useState<{ score: number; feedbackSpanish: string; improvedGerman: string } | null>(null);
  const [t3Busy, setT3Busy] = useState(false);

  useEffect(() => {
    if (!t2Running) return;
    const id = window.setInterval(() => setT2Timer((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [t2Running]);

  const stopRecording = () => {
    if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') mediaRecRef.current.stop();
    setRecording(false);
    setT2Running(false);
  };

  useEffect(() => {
    if (t2Timer > 0 || !t2Running) return;
    if (recording) showToast('Se acabaron los 3 minutos: grabación terminada');
    stopRecording();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t2Timer, t2Running]);

  // Al salir no debe quedar abierto el micrófono ni seguir sonando la voz.
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      recRef.current?.stop();
      if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') mediaRecRef.current.stop();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!audioUrl) return;
    return () => URL.revokeObjectURL(audioUrl);
  }, [audioUrl]);

  const resetPresentation = () => {
    stopRecording();
    setT2Timer(PRESENTATION_SEC);
    mediaRecRef.current = null;
    setAudioUrl(null);
    setAudioBlob(null);
    setT2Eval(null);
    update({ t3Answer: '' });
  };

  const handleTopicChange = (idx: number) => {
    if (idx === topicIdx || t2Busy) return;
    resetPresentation();
    update({ topicIdx: idx });
  };

  const handleRestart = () => {
    recRef.current?.stop();
    stopSpeaking();
    resetPresentation();
    setT1Input('');
    setT3Feedback(null);
    restartDraft();
  };

  const canFinish = hasWork(draft) || recording || audioUrl !== null || t2Eval !== null;

  // Al finalizar se lleva la vista hasta el aviso, que queda arriba del todo.
  useEffect(() => {
    if (finished) document.getElementById('resultado')?.scrollIntoView({ block: 'center' });
  }, [finished]);

  const handleFinish = () => {
    recRef.current?.stop();
    stopSpeaking();
    stopRecording();
    if (!canFinish) {
      showToast('No habías hecho ninguna parte: el intento no se guarda');
      onExit();
      return;
    }
    setShowRescue(false);
    update({ finished: true });
  };

  const startDictation = (append: (text: string) => void) => {
    if (!isSpeechRecognitionAvailable()) {
      showToast('Usa el dictado del teclado iOS o escribe tu respuesta');
      return;
    }
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }
    const Win = window as unknown as Record<string, new () => {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
      stop: () => void;
    }>;
    const SpeechRec = Win.SpeechRecognition || Win.webkitSpeechRecognition;
    const recognition = new SpeechRec();
    recognition.lang = 'de-DE';
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const txt = e.results[0]?.[0]?.transcript || '';
      if (txt) append(txt);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const handleSendT1 = async () => {
    const clean = t1Input.trim();
    if (!clean) return;
    if (!state.settings.geminiApiKey) {
      showToast('Pega tu API Key gratuita de Gemini en Ajustes para chatear con la IA');
      onOpenSettings();
      return;
    }
    // Unlock audio strictly inside the user click gesture (never after await in Safari iOS).
    unlockSpeechForIOS();
    const nextHistory = [...history, { role: 'user' as const, text: clean }];
    update({ history: nextHistory });
    setT1Input('');
    setT1Busy(true);
    try {
      const res = await nextSprechenPartnerTurn({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        scenario: exam.sprechen.t1.situation,
        bullets: exam.sprechen.t1.bullets,
        partnerName: exam.sprechen.t1.partnerName,
        constraints: exam.sprechen.t1.constraints,
        history: nextHistory
      });
      update((p) => ({ history: [...p.history, { role: 'partner', text: res.replyGerman, tip: res.tipSpanish }] }));
      // Safari iOS blocks speechSynthesis.speak() after async await; user taps the speaker button to hear.
      showToast('Respuesta recibida · Pulsa 🔊 para escucharla');
    } catch (err) {
      // El turno no llegó: se devuelve el texto al cuadro para poder reenviarlo.
      update({ history });
      setT1Input(clean);
      showToast(err instanceof Error ? err.message : 'Error en turno de diálogo');
    } finally {
      setT1Busy(false);
    }
  };

  const toggleRecording = async () => {
    if (recording) {
      stopRecording();
      return;
    }
    try {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        showToast('Tu navegador no soporta grabación local; puedes escribir tus notas y evaluar con IA');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mountedRef.current) {
        stream.getTracks().forEach((tr) => tr.stop());
        return;
      }
      stopSpeaking();
      const mimeType = getBestRecorderMimeType();
      const rec = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      const effectiveMime = rec.mimeType || mimeType || 'audio/mp4';
      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        // Se descarta si ya se ha salido, cambiado de tema o empezado otra grabación.
        if (!mountedRef.current || mediaRecRef.current !== rec) return;
        const blob = new Blob(chunksRef.current, { type: effectiveMime });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
      };
      mediaRecRef.current = rec;
      rec.start();
      setRecording(true);
      setT2Timer(PRESENTATION_SEC);
      setT2Running(true);
    } catch {
      showToast('Permite el acceso al micrófono en Safari para grabarte');
    }
  };

  const handleEvaluateT2 = async () => {
    if (!state.settings.geminiApiKey) {
      showToast('Configura tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    const topic = exam.sprechen.t2Topics[topicIdx];
    const combinedNotes = topic.slides
      .map((_, idx) => ({ idx, note: (notes[`${topicIdx}-${idx}`] || '').trim() }))
      .filter(({ note }) => note)
      .map(({ idx, note }) => `Folie ${idx + 1}: ${note}`)
      .join('\n');
    if (!audioBlob && combinedNotes.trim().length < 8) {
      showToast('Graba un audio o escribe tus notas/texto antes de evaluar');
      return;
    }
    setT2Busy(true);
    try {
      let audioBase64: string | undefined;
      let audioMimeType: string | undefined;
      if (audioBlob) {
        const audio = await toWav(audioBlob);
        audioBase64 = await blobToBase64(audio);
        audioMimeType = audio.type.split(';')[0] || 'audio/mp4';
      }
      const res = await evaluateSprechen({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        topic: topic.title,
        notesOrTranscript: combinedNotes,
        audioBase64,
        audioMimeType
      });
      setT2Eval(res);
      recordExamAttempt({
        modelId: exam.id,
        modelTitle: `${exam.title} · Sprechen`,
        module: 'sprechen',
        score: res.totalScore,
        maxScore: 100,
        percentage: res.totalScore,
        passed: res.passed,
        durationSec: PRESENTATION_SEC - t2Timer,
        feedbackSummary: res.summary
      });
      showToast(`Sprechen evaluado: ${res.totalScore}/100`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error evaluando Sprechen');
    } finally {
      setT2Busy(false);
    }
  };

  const handleReverseFeedback = async () => {
    if (!state.settings.geminiApiKey) {
      showToast('Pega tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    if (!t3ReverseInput.trim()) return;
    setT3Busy(true);
    try {
      const fb = await generateReversePresentationFeedback({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        presentationText: exam.sprechen.t3ReversePresentation.text,
        userCommentAndQuestion: t3ReverseInput
      });
      setT3Feedback(fb);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error evaluando feedback');
    } finally {
      setT3Busy(false);
    }
  };

  const activeTopic = exam.sprechen.t2Topics[topicIdx];
  const t2mm = String(Math.floor(t2Timer / 60)).padStart(2, '0');
  const t2ss = String(t2Timer % 60).padStart(2, '0');

  const evaluateT2Button = (
    <button
      onClick={handleEvaluateT2}
      disabled={t2Busy}
      className="w-full h-[60px] flex items-center justify-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-60"
    >
      {t2Busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
      {t2Busy ? 'Corrigiendo…' : 'Corregir como en el examen'}
    </button>
  );
  const t2EvalCard = t2Eval && (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 animate-fade-up">
      <div className="flex justify-between items-center">
        <p className="text-2xl font-bold">{t2Eval.totalScore} / 100</p>
        <span className={`px-3 py-1 rounded-lg text-xs font-bold ${t2Eval.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
          {t2Eval.passed ? 'Bestanden' : 'Repasar'}
        </span>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">{t2Eval.summary}</p>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><strong>Planung:</strong> {t2Eval.criteria.planung.score}/{t2Eval.criteria.planung.max}</div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><strong>Präsentation:</strong> {t2Eval.criteria.praesentation.score}/{t2Eval.criteria.praesentation.max}</div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><strong>Fragen:</strong> {t2Eval.criteria.fragen.score}/{t2Eval.criteria.fragen.max}</div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><strong>Aussprache:</strong> {t2Eval.criteria.aussprache.score}/{t2Eval.criteria.aussprache.max}</div>
      </div>
      {!finished && t2Eval.followUpQuestions?.length ? (
        <button
          onClick={() => setPart(3)}
          className="w-full py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold"
        >
          Ir a Teil 3: responder las 2 preguntas sobre tu charla →
        </button>
      ) : null}
    </div>
  );
  const userTurns = history.filter((h) => h.role === 'user').length;
  const hasPresentation = Boolean(audioBlob) || activeTopic.slides.some((_, i) => notes[`${topicIdx}-${i}`]?.trim());

  return (
    <div className="space-y-4 animate-fade-up">
      <SimHeader
        title="Sprechen"
        onExit={onExit}
        onRestart={handleRestart}
        confirmRestart
        canRestart={!t2Busy && !t1Busy && (hasWork(draft) || audioUrl !== null)}
        onFinish={finished || t1Busy || t2Busy || t3Busy ? undefined : handleFinish}
        finishQuestion={canFinish ? '¿Finalizar el intento?' : undefined}
      >
        {!finished && (
          <button
            onClick={() => setShowRescue((v) => !v)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-xl border-2 border-slate-900 dark:border-slate-300 text-sm font-bold"
          >
            <LifeBuoy className="w-4 h-4" /> Ayuda
          </button>
        )}
      </SimHeader>

      {showRescue && (
        <div className="max-w-3xl p-5 rounded-2xl bg-sign text-ink space-y-2 animate-fade-up">
          <p className="font-bold">Frases para salir del paso:</p>
          {RESCUE_PHRASES.map((p) => (
            <button
              key={p.de}
              onClick={() => speak(p.de)}
              className="w-full min-h-[44px] py-2 flex items-center justify-between gap-2 border-t border-ink/25 text-left font-semibold"
            >
              <span>
                <span lang="de">{p.de}</span>
                <span lang="es" className="block text-sm font-normal">
                  {p.es}
                </span>
              </span>
              <Volume2 className="w-5 h-5 shrink-0" />
            </button>
          ))}
        </div>
      )}

      {finished && (
        <div className="max-w-3xl space-y-5">
          <div id="resultado" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Flag className="w-5 h-5" /> Intento finalizado
            </h2>
            <ul className="space-y-1.5">
              <li>
                <strong lang="de">Teil 1:</strong>{' '}
                {userTurns === 0 ? 'sin hacer' : `${userTurns} ${userTurns === 1 ? 'intervención tuya' : 'intervenciones tuyas'}`}
              </li>
              <li>
                <strong lang="de">Teil 2:</strong>{' '}
                {t2Eval ? `${t2Eval.totalScore} de 100` : hasPresentation ? 'hecha, sin corregir' : 'sin hacer'}
              </li>
              <li>
                <strong lang="de">Teil 3:</strong>{' '}
                {t3Feedback
                  ? `${t3Feedback.score} de 100`
                  : t3Answer.trim() || t3ReverseInput.trim()
                    ? 'hecha, sin corregir'
                    : 'sin hacer'}
              </li>
            </ul>
            {!t2Eval && hasPresentation && (
              <p className="text-sm text-slate-500">
                La nota de Sprechen sale de la presentación. Corrígela antes de salir: la grabación no se guarda.
              </p>
            )}
            <button
              onClick={() => update({ finished: false })}
              disabled={t2Busy}
              className="min-h-[48px] px-4 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold disabled:opacity-60"
            >
              Volver al intento
            </button>
          </div>
          {audioUrl && <audio controls src={audioUrl} className="w-full h-10" />}
          {!t2Eval && hasPresentation && evaluateT2Button}
          {t2EvalCard}
        </div>
      )}

      {/* 3 Parts */}
      {!finished && <div lang="de" className="flex gap-6 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800">
        {([
          [1, 'Teil 1: Planen'],
          [2, 'Teil 2: Vortrag'],
          [3, 'Teil 3: Fragen']
        ] as const).map(([p, label]) => (
          <button
            key={p}
            onClick={() => setPart(p)}
            aria-current={part === p ? 'step' : undefined}
            className={`shrink-0 min-h-[48px] px-1 border-b-4 ${
              part === p ? 'border-sign font-bold' : 'border-transparent font-medium text-slate-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>}

      {!finished && toggle}

      {/* TEIL 1 */}
      {!finished && part === 1 && (
        <div className="max-w-3xl space-y-5">
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <h2 lang="de" className="font-bold text-xl">{exam.sprechen.t1.title}{es(exam.sprechen.t1.title)}</h2>
            <p lang="de">{exam.sprechen.t1.situation}{es(exam.sprechen.t1.situation)}</p>
            <ul lang="de" className="list-disc pl-5 font-medium space-y-1">
              {exam.sprechen.t1.bullets.map((b, i) => <li key={i}>{b}{es(b)}</li>)}
            </ul>
          </div>

          <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
            {history.map((h, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl space-y-1 ${
                  h.role === 'partner'
                    ? 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mr-6'
                    : 'bg-slate-200 dark:bg-slate-700 ml-6'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium">{h.text}{es(h.text)}</p>
                  {h.role === 'partner' && (
                    <button onClick={() => speak(h.text)} className="shrink-0 p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700">
                      <Volume2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
                {h.tip && <p className="text-xs text-slate-500 dark:text-slate-400">{h.tip}</p>}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => startDictation((txt) => setT1Input((prev) => (prev ? `${prev} ${txt}` : txt)))}
              className={`p-3 rounded-2xl border shrink-0 ${listening ? 'bg-rose-600 text-white border-rose-600 animate-pulse' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'}`}
              title="Hablar / Dictar (Safari iOS)"
            >
              <Mic className="w-5 h-5" />
            </button>
            <input
              value={t1Input}
              onChange={(e) => setT1Input(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendT1()}
              placeholder="Habla o escribe tu propuesta en alemán…"
              className="flex-1 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
            />
            <button
              onClick={handleSendT1}
              disabled={t1Busy || !t1Input.trim()}
              className="p-3 rounded-2xl bg-brand-600 text-white disabled:opacity-40 shrink-0"
            >
              {t1Busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>
      )}

      {/* TEIL 2 */}
      {!finished && part === 2 && (
        <div className="max-w-3xl space-y-5">
          <div className="grid grid-cols-2 gap-2">
            {exam.sprechen.t2Topics.map((tp, idx) => (
              <button
                key={tp.id}
                onClick={() => handleTopicChange(idx)}
                className={`p-4 rounded-2xl text-left border-2 font-semibold transition ${
                  topicIdx === idx
                    ? 'bg-brand-50 dark:bg-brand-950/40 border-slate-900 dark:border-slate-300'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                Tema {idx + 1}: {tp.title}{es(tp.title)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xl tabular-nums font-bold">
              <Clock className="w-5 h-5" /> {t2mm}:{t2ss}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (t2Timer === 0) setT2Timer(PRESENTATION_SEC);
                  setT2Running((r) => !r);
                }}
                className="px-4 min-h-[48px] rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold"
              >
                {t2Running ? 'Pausar' : 'Iniciar tiempo'}
              </button>
              <button
                onClick={toggleRecording}
                className={`inline-flex items-center gap-1.5 px-4 min-h-[48px] rounded-xl font-bold text-white ${
                  recording ? 'bg-rose-600 animate-pulse' : 'bg-brand-600'
                }`}
              >
                {recording ? <Square className="w-4 h-4 fill-white" /> : <Mic className="w-4 h-4" />}
                {recording ? 'Parar' : 'Grabar voz'}
              </button>
            </div>
          </div>

          {audioUrl && (
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 space-y-1.5">
              <p className="text-xs font-bold">Tu grabación local (escúchate antes de evaluar):</p>
              <audio controls src={audioUrl} className="w-full h-10" />
            </div>
          )}

          {/* 5 Official Slides */}
          <div className="space-y-2.5">
            {activeTopic.slides.map((sl, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <h3 lang="de" className="text-lg font-bold">{sl.title}</h3>
                <p lang="de">{sl.prompt}</p>
                <ul className="space-y-1.5">
                  {sl.redemittel.map((r) => (
                    <li key={r} className="px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-800">
                      <span lang="de">{r}</span>
                      {REDEMITTEL_ES[r] && (
                        <span lang="es" className="block text-sm font-normal text-slate-600 dark:text-slate-300">
                          {REDEMITTEL_ES[r]}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <input
                  value={notes[`${topicIdx}-${idx}`] || ''}
                  onChange={(e) => update((p) => ({ notes: { ...p.notes, [`${topicIdx}-${idx}`]: e.target.value } }))}
                  placeholder="Palabras clave (máx. 5–8)…"
                  className="w-full px-3.5 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            ))}
          </div>

          {evaluateT2Button}

          {t2EvalCard}
        </div>
      )}

      {/* TEIL 3 */}
      {!finished && part === 3 && (
        <div className="max-w-3xl space-y-5">
          {t2Eval?.followUpQuestions?.length ? (
            <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <p className="font-bold">Preguntas de la IA sobre tu presentación (Teil 2)</p>
              {t2Eval.followUpQuestions.map((q, i) => (
                <div key={i} className="p-3 rounded-xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-between gap-2 text-sm font-semibold">
                  <span>{i + 1}. {q}</span>
                  <button onClick={() => speak(q)} className="p-1.5 text-brand-600"><Volume2 className="w-4 h-4" /></button>
                </div>
              ))}
              <textarea
                rows={3}
                value={t3Answer}
                onChange={(e) => update({ t3Answer: e.target.value })}
                placeholder="Practica tu respuesta en alemán…"
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
          ) : null}

          {/* Reverse Mode */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-500">Modo inverso (Escucha + Feedback)</p>
                <h3 lang="de" className="font-bold text-lg">{exam.sprechen.t3ReversePresentation.topic}{es(exam.sprechen.t3ReversePresentation.topic)}</h3>
              </div>
              <button
                onClick={() => speak(exam.sprechen.t3ReversePresentation.text)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand-600 text-white text-sm font-bold"
              >
                <Play className="w-4 h-4 fill-white" /> Escuchar a {exam.sprechen.t3ReversePresentation.speakerName}
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Escucha la presentación corta, da un comentario concreto y formula una pregunta en alemán.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => startDictation((txt) =>
                  update((p) => ({ t3ReverseInput: p.t3ReverseInput ? `${p.t3ReverseInput} ${txt}` : txt }))
                )}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <Mic className="w-4 h-4" />
              </button>
              <input
                value={t3ReverseInput}
                onChange={(e) => update({ t3ReverseInput: e.target.value })}
                placeholder="Deine Präsentation hat mir gefallen, weil… Frage?"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <button
              onClick={handleReverseFeedback}
              disabled={t3Busy || !t3ReverseInput.trim()}
              className="w-full py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold disabled:opacity-50"
            >
              {t3Busy ? 'Evaluando…' : 'Evaluar mi comentario y pregunta con IA'}
            </button>
            {t3Feedback && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1">
                <p className="font-bold">Nota: {t3Feedback.score}/100</p>
                <p>{t3Feedback.feedbackSpanish}</p>
                <p className="font-semibold text-emerald-800 dark:text-emerald-300">Sugerencia B1: {t3Feedback.improvedGerman}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
