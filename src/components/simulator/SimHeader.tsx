import React, { useEffect, useState } from 'react';
import { ChevronLeft, Clock, RotateCcw } from 'lucide-react';

interface Props {
  onExit: () => void;
  onRestart: () => void;
  /** Con respuestas a medias, reiniciar pide un segundo toque. */
  confirmRestart: boolean;
  canRestart: boolean;
  secondsLeft?: number;
  clockClass?: string;
  children?: React.ReactNode;
}

export function SimHeader({
  onExit,
  onRestart,
  confirmRestart,
  canRestart,
  secondsLeft,
  clockClass = 'text-brand-600',
  children
}: Props) {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!asking) return;
    const id = window.setTimeout(() => setAsking(false), 4000);
    return () => window.clearTimeout(id);
  }, [asking]);

  const handleRestart = () => {
    if (confirmRestart && !asking) {
      setAsking(true);
      return;
    }
    setAsking(false);
    onRestart();
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <button onClick={onExit} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
        <ChevronLeft className="w-4 h-4" /> Simulador
      </button>
      <div className="flex items-center gap-2">
        {canRestart && (
          <button
            onClick={handleRestart}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
              asking ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" /> {asking ? '¿Borrar lo escrito?' : 'Empezar de nuevo'}
          </button>
        )}
        {secondsLeft !== undefined && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold ${
              secondsLeft === 0
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            <Clock className={`w-3.5 h-3.5 ${clockClass}`} />
            {String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:{String(secondsLeft % 60).padStart(2, '0')}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}
