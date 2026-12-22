import React, { useState } from 'react';
import { Loader2, Mic, Shuffle, Sparkles, Square, Volume2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { SPEAKING_PROMPTS } from '../../data/speakingPrompts';
import { blobToBase64, toWav } from '../../services/audio';
import { evaluateSpeakingMinute } from '../../services/gemini';
import type { SpeakingFeedback } from '../../types';
import { PracticeHeader } from './PracticeHeader';
import { useLinePlayer } from './useLinePlayer';
import { useRecorder } from './useRecorder';

const MAX_SEC = 60;
const MIN_SEC = 5;
const MAX_LOGGED_ERRORS = 3;

function promptOfTheDay(): number {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return day % SPEAKING_PROMPTS.length;
}

interface Props {
  onBack: () => void;
  onOpenSettings: () => void;
}

export function SpeakingMinuteView({ onBack, onOpenSettings }: Props) {
  const { state, logError, recordPractice, showToast } = useAppStore();
  const [promptIdx, setPromptIdx] = useState(promptOfTheDay);
  const [feedback, setFeedback] = useState<SpeakingFeedback | null>(null);
  const [busy, setBusy] = useState(false);
  const recorder = useRecorder(MAX_SEC);
  const { play, stop, playingId, loading } = useLinePlayer();
  const prompt = SPEAKING_PROMPTS[promptIdx];
  const { geminiApiKey, geminiModel } = state.settings;

  const listen = (id: string, text: string) => {
    if (playingId === id) stop();
    else play(id, [{ speaker: 'Narrator', speakerName: 'Sprecherin', text }]);
  };

  const listenButton = (id: string, text: string) => (
    <button
      onClick={() => listen(id, text)}
      aria-label={playingId === id ? 'Parar' : `Escuchar «${text}»`}
      className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
    >
      {playingId === id && loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : playingId === id ? (
        <Square className="w-4 h-4" />
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
    </button>
  );

  const changePrompt = () => {
    recorder.reset();
    setFeedback(null);
    setPromptIdx((promptIdx + 1) % SPEAKING_PROMPTS.length);
  };

  const handleRecord = async () => {
    if (recorder.recording) {
      recorder.stop();
      return;
    }
    stop();
    setFeedback(null);
    try {
      await recorder.start();
    } catch {
      showToast('No se pudo usar el micrófono. Revisa el permiso del navegador.');
    }
  };

  const evaluate = async () => {
    if (!recorder.audio) return;
    if (!geminiApiKey) {
      showToast('Pega tu API Key gratuita de Gemini en Ajustes para corregir la grabación');
      onOpenSettings();
      return;
    }
    setBusy(true);
    try {
      const wav = await toWav(recorder.audio.blob);
      const res = await evaluateSpeakingMinute({
        apiKey: geminiApiKey,
        model: geminiModel,
        topic: prompt.question,
        audioBase64: await blobToBase64(wav),
        audioMimeType: wav.type.split(';')[0]
      });
      setFeedback(res);
      recordPractice('speaking');
      res.mistakes.slice(0, MAX_LOGGED_ERRORS).forEach((m) =>
        logError({
          category: m.category,
          source: 'Habla un minuto',
          prompt: `Di mejor: «${m.original}»`,
          userAnswer: m.original,
          correctAnswer: m.fix,
          explanation: m.reason
        })
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo corregir la grabación');
    } finally {
      setBusy(false);
    }
  };

  const card = 'p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3';

  return (
    <div className="max-w-3xl space-y-6 animate-fade-up">
      <PracticeHeader title="Habla un minuto" detail="Habla sin leer. No importa equivocarse: lo que falles volverá en tu repaso." onBack={onBack} />

      <section className={card}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xl font-bold">{prompt.question}</p>
            <p className="text-slate-600 dark:text-slate-300">{prompt.es}</p>
          </div>
          {listenButton('question', prompt.question)}
        </div>
        <ul className="space-y-1.5">
          {prompt.starters.map((s) => (
            <li key={s} className="flex items-center gap-2 text-lg">
              <span className="flex-1">{s}</span>
            </li>
          ))}
        </ul>
        <button
          disabled={recorder.recording || busy}
          onClick={changePrompt}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold disabled:opacity-40"
        >
          <Shuffle className="w-4 h-4" /> Otro tema
        </button>
      </section>

      <section className={card}>
        <button
          disabled={busy}
          onClick={handleRecord}
          className={`w-full inline-flex items-center justify-center gap-2 min-h-[60px] px-5 rounded-xl text-white font-bold disabled:opacity-40 ${
            recorder.recording ? 'bg-rose-600' : 'bg-brand-600'
          }`}
        >
          {recorder.recording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          {recorder.recording ? `Terminar (${MAX_SEC - recorder.seconds} s)` : recorder.audio ? 'Grabar otra vez' : 'Empezar a grabar'}
        </button>

        {recorder.audio && (
          <>
            <audio controls src={recorder.audio.url} className="w-full" />
            {recorder.seconds < MIN_SEC ? (
              <p className="text-slate-600 dark:text-slate-300">La grabación es muy corta. Intenta hablar al menos medio minuto.</p>
            ) : (
              <button
                disabled={busy}
                onClick={evaluate}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-5 rounded-xl border border-brand-600 text-brand-700 dark:text-brand-300 font-bold disabled:opacity-60"
              >
                {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {busy ? 'Escuchando tu grabación…' : 'Corregir con Gemini'}
              </button>
            )}
            {!geminiApiKey && recorder.seconds >= MIN_SEC && (
              <button
                onClick={() => {
                  recordPractice('speaking');
                  showToast('Práctica de hoy anotada');
                }}
                className="w-full py-2 text-sm font-semibold text-slate-600 dark:text-slate-400"
              >
                Solo me he escuchado: dar por hecho
              </button>
            )}
          </>
        )}
      </section>

      {feedback && (
        <section className={card}>
          <p className="text-lg font-bold">{feedback.score} de 100</p>
          <p>{feedback.strengths}</p>

          {feedback.pronunciationTips.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Pronunciación</h2>
              {feedback.pronunciationTips.map((t) => (
                <div key={t.word} className="flex items-center gap-3">
                  {listenButton(`tip-${t.word}`, t.word)}
                  <p>
                    <span className="font-bold">{t.word}</span>: {t.tip}
                  </p>
                </div>
              ))}
            </div>
          )}

          {feedback.mistakes.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Correcciones</h2>
              {feedback.mistakes.map((m, i) => (
                <div key={i} className="text-sm">
                  <p className="text-rose-600 dark:text-rose-400 line-through">{m.original}</p>
                  <p className="text-emerald-700 dark:text-emerald-300 font-semibold">{m.fix}</p>
                  <p className="text-slate-600 dark:text-slate-400">{m.reason}</p>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Así sonaría mejor. Escúchalo y repítelo</h2>
              {listenButton('corrected', feedback.correctedText)}
            </div>
            <p className="leading-relaxed">{feedback.correctedText}</p>
          </div>
          <details className="text-slate-600 dark:text-slate-300">
            <summary className="cursor-pointer font-semibold">Lo que se te ha entendido</summary>
            <p className="pt-2">{feedback.transcript}</p>
          </details>
        </section>
      )}
    </div>
  );
}
