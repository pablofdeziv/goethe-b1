import React from 'react';
import { BookOpenText, Headphones } from 'lucide-react';
import { SKILL_LABELS, examPart, lastResult, unitExercises } from '../../services/comprehension';
import { useAppStore } from '../../store/useAppStore';
import type { ComprehensionExercise } from '../../types';

/** Lecturas y audios de una unidad, con el último resultado. Las de A1 no tienen. */
export function UnitComprehension({ unitId, onOpen }: { unitId: string; onOpen: (exercise: ComprehensionExercise) => void }) {
  const { state } = useAppStore();
  const exercises = unitExercises(unitId);
  if (exercises.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-xl font-bold">Lee y escucha</h2>
        <p className="text-slate-500">Con lo que ya has visto y preguntas como las del examen.</p>
      </div>
      <ul className="border-b border-slate-200 dark:border-slate-800">
        {exercises.map((exercise) => {
          const Icon = exercise.skill === 'lesen' ? BookOpenText : Headphones;
          const last = lastResult(state, exercise.id);
          return (
            <li key={exercise.id} className="border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => onOpen(exercise)}
                className="w-full min-h-[64px] py-3 flex items-center gap-4 text-left hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                <Icon className="w-6 h-6 shrink-0 text-slate-500" />
                <span className="flex-1 min-w-0">
                  <strong lang="de" className="block">
                    {exercise.title}
                  </strong>
                  <span className="text-slate-500">
                    {SKILL_LABELS[exercise.skill]}, como {examPart(exercise)}
                  </span>
                </span>
                {last && (
                  <span className="shrink-0 font-semibold">
                    {last.ok} de {last.total}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
