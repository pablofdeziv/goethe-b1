import { COURSE_UNITS } from '../data/units';
import type { UserPersistedState } from '../types';
import { isDayMarker } from './studySchedule';
import { toISODate } from './sync';
import { completedDate, reviewTaskId } from './unitReview';

const MODULE_LABELS = { lesen: 'Lesen', hoeren: 'Hören', schreiben: 'Schreiben', sprechen: 'Sprechen' };

const TASK_LABELS: Record<string, string> = {
  errors: 'Repaso de errores',
  cards: 'Tarjetas',
  writing: 'Texto corto',
  dictation: 'Dictado',
  talk: 'Conversación',
  comprehension: 'Lectura o audio',
  speaking: 'Un minuto hablando',
  vocab: 'Vocabulario por temas',
  gym: 'Práctica de frases',
  swiss: 'Vida en Suiza',
  mixed: 'Repaso mezclado',
  ...Object.fromEntries(Object.entries(MODULE_LABELS).map(([id, label]) => [`guide:${id}`, `Cómo se hace ${label}`])),
  ...Object.fromEntries(Object.entries(MODULE_LABELS).map(([id, label]) => [id, `Simulacro de ${label}`]))
};

/** Lo que consta de un día, en frases cortas y sin repetir. */
export function dayActivities(state: UserPersistedState, day: string): string[] {
  const on = (time?: number) => Boolean(time) && toISODate(new Date(time!)) === day;
  const log = state.dailyLog?.[day] || [];
  const result: string[] = [];

  COURSE_UNITS.forEach((unit) => {
    const name = `${unit.code} · ${unit.title}`;
    if (completedDate(state.unitProgress[unit.id]) === day) result.push(`Unidad completada: ${name}`);
    else if (log.includes(`unit:${unit.id}`)) result.push(`Unidad: ${name}`);
    if (log.includes(reviewTaskId(unit.id))) result.push(`Repaso de ${name}`);
  });

  const attempts = state.examHistory.filter((a) => on(a.completedAt));
  attempts.forEach((a) => result.push(`Simulacro de ${MODULE_LABELS[a.module]}: ${a.percentage} de 100`));

  if (!log.includes('cards') && Object.values(state.srsStates).some((s) => on(s.lastReviewedAt))) {
    result.push(TASK_LABELS.cards);
  }
  log.forEach((id) => {
    if (isDayMarker(id) || attempts.some((a) => a.module === id)) return;
    if (TASK_LABELS[id]) result.push(TASK_LABELS[id]);
  });
  return Array.from(new Set(result));
}
