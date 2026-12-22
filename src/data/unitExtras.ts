import type { CourseUnit, UnitCheck, UnitDialogue, UnitSection, UnitWritingTask } from '../types';
import { EXTRAS_A1 } from './unitExtrasA1';
import { EXTRAS_A2 } from './unitExtrasA2';
import { EXTRAS_B1 } from './unitExtrasB1';

export interface UnitExtra {
  dialogue: UnitDialogue;
  /** Preguntas para los apartados que ya tenía la unidad, por posición. */
  checks?: Record<number, UnitCheck>;
  /** Apartados que se añaden al final. */
  sections?: UnitSection[];
  writingTask: UnitWritingTask;
}

const EXTRAS: Record<string, UnitExtra> = { ...EXTRAS_A1, ...EXTRAS_A2, ...EXTRAS_B1 };

/** Minutos de más que piden el diálogo, las preguntas y los apartados añadidos. */
const EXTRA_MINUTES = 5;

/** Añade a una unidad su diálogo, sus preguntas rápidas y los apartados que le faltaban. */
export function withExtras(unit: CourseUnit): CourseUnit {
  const extra = EXTRAS[unit.id];
  if (!extra) return unit;
  return {
    ...unit,
    estimatedMin: unit.estimatedMin + EXTRA_MINUTES,
    dialogue: extra.dialogue,
    sections: [
      ...unit.sections.map((section, i) => (extra.checks?.[i] ? { ...section, check: extra.checks[i] } : section)),
      ...(extra.sections || [])
    ],
    writingTask: extra.writingTask
  };
}
