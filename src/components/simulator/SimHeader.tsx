import React, { useEffect, useState } from 'react';
import { Clock, Flag, RotateCcw, X } from 'lucide-react';

interface Props {
  title: string;
  onExit: () => void;
  onRestart: () => void;
  /** Con respuestas a medias, reiniciar pide un segundo toque. */
  confirmRestart: boolean;
  canRestart: boolean;
  /** Termina el intento sin esperar al reloj. Sin esta función no hay botón. */
  onFinish?: () => void;
  /** Pregunta del segundo toque. Si falta, se finaliza al primero. */
  finishQuestion?: string;
  secondsLeft?: number;
  children?: React.ReactNode;
}

export function SimHeader({
  title,
  onExit,
  onRestart,
  confirmRestart,
  canRestart,
  onFinish,
  finishQuestion,
  secondsLeft,
  children
}: Props) {
  const [asking, setAsking] = useState<'restart' | 'finish' | null>(null);

  useEffect(() => {
    if (!asking) return;
    const id = window.setTimeout(() => setAsking(null), 4000);
    return () => window.clearTimeout(id);
  }, [asking]);

  const handleRestart = () => {
    if (confirmRestart && asking !== 'restart') {
      setAsking('restart');
      return;
    }
    setAsking(null);
    onRestart();
  };

  const handleFinish = () => {
    if (finishQuestion && asking !== 'finish') {
      setAsking('finish');
      return;
    }
    setAsking(null);
    onFinish?.();
  };

  return (
    <header className="sticky top-0 z-10 safe-top -mx-5 sm:-mx-8 px-3 sm:px-8 bg-white dark:bg-slate-900 shadow-[0_0_0_100vmax_#fff] dark:shadow-[0_0_0_100vmax_#1b2024] [clip-path:inset(0_-100vmax)]">
      <div className="min-h-[64px] py-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button
          onClick={onExit}
          aria-label="Salir del examen"
          title="Salir del examen"
          className="shrink-0 w-11 h-11 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-6 h-6" />
        </button>
        <strong lang="de" className="text-lg">
          {title}
        </strong>
        <div className="ml-auto flex items-center gap-4">
          {children}
          {canRestart && (
            <button
              onClick={handleRestart}
              className={`min-h-[44px] px-2.5 inline-flex items-center gap-1.5 rounded-xl text-sm font-semibold ${
                asking === 'restart' ? 'bg-rose-600 text-white' : 'text-slate-500'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span className={asking === 'restart' ? '' : 'sr-only sm:not-sr-only'}>{asking === 'restart' ? '¿Borrar lo escrito?' : 'Empezar de nuevo'}</span>
            </button>
          )}
          {onFinish && (
            <button
              onClick={handleFinish}
              className={`min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-xl border-2 text-sm font-bold ${
                asking === 'finish' ? 'bg-brand-600 border-brand-600 text-white' : 'border-slate-900 dark:border-slate-300'
              }`}
            >
              <Flag className="w-4 h-4" />
              {asking === 'finish' ? finishQuestion : 'Finalizar'}
            </button>
          )}
          {secondsLeft !== undefined && (
            <strong
              role="timer"
              aria-label="Tiempo restante"
              className={`inline-flex items-center gap-2 text-lg tabular-nums ${secondsLeft < 300 ? 'text-rose-600 dark:text-rose-300' : ''}`}
            >
              <Clock className="w-5 h-5" />
              {String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:{String(secondsLeft % 60).padStart(2, '0')}
            </strong>
          )}
        </div>
      </div>
    </header>
  );
}
