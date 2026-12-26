import React from 'react';
import { Loader2, Square, Volume2 } from 'lucide-react';
import type { SpeakingFeedback } from '../../types';
import type { useLinePlayer } from './useLinePlayer';

type LinePlayer = ReturnType<typeof useLinePlayer>;

/** Los botones de una pantalla comparten reproductor, para que uno pare al otro. */
export function ListenButton({ player, text, label }: { player: LinePlayer; text: string; label?: string }) {
  const { play, stop, playingId, loading } = player;
  const playing = playingId === text;
  const Icon = !playing ? Volume2 : loading ? Loader2 : Square;
  return (
    <button
      onClick={() => (playing ? stop() : play(text, [{ speaker: 'Narrator', speakerName: 'Sprecherin', text }]))}
      aria-label={playing ? 'Parar' : label || `Escuchar «${text}»`}
      className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300"
    >
      <Icon className={`w-4 h-4 ${playing && loading ? 'animate-spin' : ''}`} />
    </button>
  );
}

/** Corrección de Gemini a una grabación. */
export function SpeakingFeedbackCard({ feedback, player }: { feedback: SpeakingFeedback; player: LinePlayer }) {
  return (
    <section className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
      <p className="text-lg font-bold">{feedback.score} de 100</p>
      <p>{feedback.strengths}</p>

      {feedback.pronunciationTips.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xl font-bold">Pronunciación</h2>
          {feedback.pronunciationTips.map((t) => (
            <div key={t.word} className="flex items-center gap-3">
              <ListenButton player={player} text={t.word} />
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
          <ListenButton player={player} text={feedback.correctedText} label="Escuchar la versión corregida" />
        </div>
        <p lang="de" className="leading-relaxed whitespace-pre-line">{feedback.correctedText}</p>
      </div>
      <details className="text-slate-600 dark:text-slate-300">
        <summary className="cursor-pointer font-semibold">Lo que se te ha entendido</summary>
        <p lang="de" className="pt-2 whitespace-pre-line">{feedback.transcript}</p>
      </details>
    </section>
  );
}
