import React, { useState } from 'react';
import { Languages } from 'lucide-react';
import type { ExamModel } from '../../types';
import { EXAM_ES } from '../../data/examEs';

/** Botón para ver los enunciados en español. Empieza apagado, como en el examen; los exámenes creados con IA no tienen traducción. */
export function useExamTranslation(exam: ExamModel) {
  const [on, setOn] = useState(false);
  const available = Boolean(EXAM_ES[exam.schreiben[0]?.prompt]);

  const toggle = available ? (
    <button
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      className="min-h-[44px] inline-flex items-center gap-2 px-3.5 rounded-xl border-2 border-slate-900 dark:border-slate-300 text-sm font-bold"
    >
      <Languages className="w-4 h-4" /> {on ? 'Ocultar la traducción' : 'Traducir los enunciados'}
    </button>
  ) : null;

  const es = (de: string) =>
    on && EXAM_ES[de] ? (
      <span lang="es" className="block text-sm font-normal text-slate-600 dark:text-slate-300">
        {EXAM_ES[de]}
      </span>
    ) : null;

  return { toggle, es };
}
