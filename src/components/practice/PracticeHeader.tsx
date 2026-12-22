import React from 'react';
import { ChevronLeft } from 'lucide-react';

export function PracticeHeader({ title, detail, onBack }: { title: string; detail: string; onBack: () => void }) {
  return (
    <header className="space-y-2">
      <button onClick={onBack} className="min-h-[44px] inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600">
        <ChevronLeft className="w-5 h-5" /> Volver
      </button>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-slate-600 dark:text-slate-300">{detail}</p>
    </header>
  );
}
