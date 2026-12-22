import React from 'react';
import { Play, Square } from 'lucide-react';
import { useStudyTimer } from '../store/useStudyTimer';
import { formatDuration } from '../services/studyStats';

/** Empezar y terminar la sesión. En las pantallas completas solo avisa si no hay ninguna en marcha. */
export function StudyBar({ onlyReminder = false }: { onlyReminder?: boolean }) {
  const { studying, paused, seconds, start, stop } = useStudyTimer();
  if (studying && onlyReminder) return null;

  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
      <p className={studying ? 'font-bold' : 'text-slate-500'}>
        {studying ? `${paused ? 'En pausa' : 'Estudiando'}, ${formatDuration(seconds)}` : 'Ahora no cuenta como estudio.'}
      </p>
      {studying ? (
        <button
          onClick={stop}
          className="min-h-[48px] inline-flex items-center gap-2 px-4 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold"
        >
          <Square className="w-4 h-4" /> Terminar sesión
        </button>
      ) : (
        <button
          onClick={start}
          className="min-h-[48px] inline-flex items-center gap-2 px-4 rounded-xl bg-brand-600 text-white font-bold"
        >
          <Play className="w-4 h-4" /> Empezar a estudiar
        </button>
      )}
    </div>
  );
}
