import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { StudyBar } from './StudyBar';

interface Props {
  onExit: () => void;
  exitLabel: string;
  /** Barra de progreso, partes del examen… */
  header?: React.ReactNode;
  width?: 'normal' | 'wide';
  children: React.ReactNode;
}

/** Pantalla completa sin menús, para practicar sin distracciones. */
export function FocusShell({ onExit, exitLabel, header, width = 'normal', children }: Props) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-10 safe-top bg-slate-50 dark:bg-slate-950">
        <div className="flex items-center gap-3 sm:gap-6 px-3 sm:px-8 py-3 min-h-[64px]">
          <button
            onClick={onExit}
            aria-label={exitLabel}
            title={exitLabel}
            className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <X className="w-6 h-6" />
          </button>
          {header}
        </div>
      </header>
      <div className={`flex-1 flex flex-col w-full mx-auto px-5 pt-2 sm:pt-6 pb-8 ${width === 'wide' ? 'max-w-7xl' : 'max-w-3xl'}`}>
        <StudyBar onlyReminder />
        {children}
      </div>
    </div>
  );
}
