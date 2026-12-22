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
  Play
} from 'lucide-react';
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
  'Einen Moment bitte, ich überlege kurz.',
  'Mir fällt das Wort gerade nicht ein, ich meine das Ding für …',
  'Entschuldigung, könnten Sie die Frage bitte wiederholen?',
  'Könnten Sie bitte etwas langsamer sprechen?',
  'Also, was ich eigentlich sagen wollte, ist …'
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
      t3ReverseInput: ''
    },
    hasWork
  );
  const { part, history, topicIdx, notes, t3Answer, t3ReverseInput } = draft;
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

  return (
    <div className="space-y-4 animate-fade-up">
      <SimHeader onExit={onExit} onRestart={handleRestart} confirmRestart canRestart={!t2Busy && !t1Busy && (hasWork(draft) || audioUrl !== null)}>
        <button
          onClick={() => setShowRescue((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 text-xs font-bold"
        >
          <LifeBuoy className="w-3.5 h-3.5" /> Rescate
        </button>
      </SimHeader>

      {showRescue && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-2 animate-fade-up">
          <p className="text-xs font-bold text-rose-800 dark:text-rose-300">Redemittel rápidos para salir de un bloqueo:</p>
          {RESCUE_PHRASES.map((p) => (
            <button
              key={p}
              onClick={() => speak(p)}
              className="w-full flex items-center justify-between gap-2 p-2 rounded-xl bg-white/80 dark:bg-slate-900/60 text-left text-xs font-semibold"
            >
              <span>{p}</span>
              <Volume2 className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            </button>
          ))}
        </div>
      )}

      {/* 3 Parts */}
      <div className="grid grid-cols-3 gap-2">
        {([
          [1, 'Teil 1 · Planen'],
          [2, 'Teil 2 · Vortrag'],
          [3, 'Teil 3 · Fragen']
        ] as const).map(([p, label]) => (
          <button
            key={p}
            onClick={() => setPart(p)}
            className={`py-2.5 px-2 rounded-2xl text-xs font-bold border transition ${
              part === p
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TEIL 1 */}
      {part === 1 && (
        <div className="space-y-4">
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <h2 className="font-extrabold text-sm">{exam.sprechen.t1.title}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">{exam.sprechen.t1.situation}</p>
            <ul className="list-disc pl-5 text-xs font-semibold space-y-0.5 text-slate-700 dark:text-slate-300">
              {exam.sprechen.t1.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>

          <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
            {history.map((h, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-2xl text-sm space-y-1 ${
                  h.role === 'partner'
                    ? 'bg-slate-100 dark:bg-slate-800 mr-6'
                    : 'bg-brand-600 text-white ml-6'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium">{h.text}</p>
                  {h.role === 'partner' && (
                    <button onClick={() => speak(h.text)} className="shrink-0 p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700">
                      <Volume2 className="w-4 h-4 text-brand-600" />
                    </button>
                  )}
                </div>
                {h.tip && <p className="text-[11px] text-slate-500 dark:text-slate-400">💡 {h.tip}</p>}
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
              className="flex-1 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
            />
            <button
              onClick={handleSendT1}
              disabled={t1Busy || !t1Input.trim()}
              className="p-3 rounded-2xl bg-rose-600 text-white disabled:opacity-40 shrink-0"
            >
              {t1Busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>
      )}

      {/* TEIL 2 */}
      {part === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {exam.sprechen.t2Topics.map((tp, idx) => (
              <button
                key={tp.id}
                onClick={() => handleTopicChange(idx)}
                className={`p-3 rounded-2xl text-left border text-xs font-bold transition ${
                  topicIdx === idx
                    ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                Tema {idx + 1}: {tp.title}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 font-mono text-lg font-extrabold">
              <Clock className="w-5 h-5 text-rose-600" /> {t2mm}:{t2ss}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (t2Timer === 0) setT2Timer(PRESENTATION_SEC);
                  setT2Running((r) => !r);
                }}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
              >
                {t2Running ? 'Pausar' : 'Timer'}
              </button>
              <button
                onClick={toggleRecording}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white ${
                  recording ? 'bg-slate-900 animate-pulse' : 'bg-rose-600'
                }`}
              >
                {recording ? <Square className="w-3.5 h-3.5 fill-white" /> : <Mic className="w-3.5 h-3.5" />}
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
                <p className="text-xs font-extrabold text-rose-600 dark:text-rose-400">{sl.title}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{sl.prompt}</p>
                <div className="flex flex-wrap gap-1">
                  {sl.redemittel.map((r) => (
                    <span key={r} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {r}
                    </span>
                  ))}
                </div>
                <input
                  value={notes[`${topicIdx}-${idx}`] || ''}
                  onChange={(e) => update((p) => ({ notes: { ...p.notes, [`${topicIdx}-${idx}`]: e.target.value } }))}
                  placeholder="Palabras clave (máx. 5–8)…"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleEvaluateT2}
            disabled={t2Busy}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-indigo-600 text-white font-extrabold text-sm shadow-md disabled:opacity-60"
          >
            {t2Busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {t2Busy ? 'Evaluando audio/notas con Gemini…' : 'Evaluar con IA (Rúbrica oficial 28/40/16/16)'}
          </button>

          {t2Eval && (
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 animate-fade-up">
              <div className="flex justify-between items-center">
                <p className="text-2xl font-extrabold">{t2Eval.totalScore} / 100</p>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${t2Eval.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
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
              {t2Eval.followUpQuestions?.length ? (
                <button
                  onClick={() => setPart(3)}
                  className="w-full py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold"
                >
                  Ir a Teil 3: responder las 2 preguntas sobre tu charla →
                </button>
              ) : null}
            </div>
          )}
        </div>
      )}

      {/* TEIL 3 */}
      {part === 3 && (
        <div className="space-y-4">
          {t2Eval?.followUpQuestions?.length ? (
            <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <p className="text-xs font-extrabold uppercase text-brand-600">Preguntas de la IA sobre tu presentación (Teil 2)</p>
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
                <p className="text-[11px] font-bold uppercase text-rose-600">Modo inverso (Escucha + Feedback)</p>
                <h3 className="font-extrabold text-sm">{exam.sprechen.t3ReversePresentation.topic}</h3>
              </div>
              <button
                onClick={() => speak(exam.sprechen.t3ReversePresentation.text)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
              >
                <Play className="w-3.5 h-3.5 fill-white" /> Escuchar a {exam.sprechen.t3ReversePresentation.speakerName}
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
