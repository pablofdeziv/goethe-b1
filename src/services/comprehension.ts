import { COMPREHENSION } from '../data/comprehension';
import { COURSE_UNITS } from '../data/units';
import type { ComprehensionExercise, ComprehensionItem, ComprehensionRecord, UserPersistedState } from '../types';
import { isUnitSkipped } from './placement';
import { daysUntil } from './studySchedule';
import { todayISODate } from './sync';
import { completedDate } from './unitReview';

/** Marca de la práctica en el registro del día y en el plan. */
export const COMPREHENSION_TASK_ID = 'comprehension';
const MINUTES_A2 = 5;
const MINUTES_B1 = 8;
/** Aciertos para darla por buena, como en el examen, y días hasta que vuelve si no se llega. */
const PASS_RATE = 0.6;
const RETRY_DAYS = 7;
/** Días sin ninguna a partir de los que el plan le guarda sitio. */
const WAIT_DAYS = 14;

export const SKILL_LABELS: Record<ComprehensionExercise['skill'], string> = { lesen: 'Lectura', hoeren: 'Audio' };
const EXAM_LABELS: Record<ComprehensionExercise['skill'], string> = { lesen: 'Lesen', hoeren: 'Hören' };

const unitOf = (exercise: ComprehensionExercise) => COURSE_UNITS.find((u) => u.id === exercise.unitId);

/** Parte del examen que imita, por ejemplo «Hören Teil 3». */
export const examPart = ({ skill, part }: ComprehensionExercise) => `${EXAM_LABELS[skill]} Teil ${part}`;

export const comprehensionMinutes = (exercise: ComprehensionExercise) =>
  unitOf(exercise)?.cefrLevel === 'B1' ? MINUTES_B1 : MINUTES_A2;

export const comprehensionDetail = (exercise: ComprehensionExercise) =>
  `${unitOf(exercise)?.code}, con preguntas como las de ${examPart(exercise)}`;

export const unitExercises = (unitId: string) => COMPREHENSION.filter((e) => e.unitId === unitId);

/** Todas las preguntas, en el orden en que se ven. */
export const exerciseItems = (exercise: ComprehensionExercise): ComprehensionItem[] => [
  ...exercise.blocks.flatMap((b) => b.items || []),
  ...exercise.items
];

export const lastResult = (state: UserPersistedState, exerciseId: string): ComprehensionRecord | undefined =>
  (state.comprehensionLog || [])
    .filter((r) => r.exerciseId === exerciseId)
    .sort((a, b) => b.day.localeCompare(a.day))[0];

const isPassed = ({ ok, total }: ComprehensionRecord) => ok / total >= PASS_RATE;

/**
 * Práctica que toca: de unidades hechas, superadas en la prueba de nivel o de la de hoy. Primero una de cada unidad,
 * empezando por la más reciente, y luego otra vuelta: así la dificultad sube con el curso aunque no dé tiempo a todas.
 * Alterna lectura y audio, y las que salieron mal vuelven a los 7 días.
 * La de hoy no cambia al terminarla. `null` si no hay ninguna pendiente.
 */
export function pickComprehension(
  state: UserPersistedState,
  unitsToday: string[] = [],
  today = todayISODate()
): ComprehensionExercise | null {
  const log = state.comprehensionLog || [];
  const doneToday = log.find((r) => r.day === today);
  const known = doneToday && COMPREHENSION.find((e) => e.id === doneToday.exerciseId);
  if (known) return known;

  const available = COMPREHENSION.filter(
    ({ unitId }) => state.unitProgress[unitId]?.completed || isUnitSkipped(state, unitId) || unitsToday.includes(unitId)
  );
  const retry = available.find((e) => {
    const last = lastResult(state, e.id);
    return last && !isPassed(last) && daysUntil(today, last.day) >= RETRY_DAYS;
  });
  if (retry) return retry;

  const fresh = available.filter((e) => !lastResult(state, e.id));
  const doneIn = (unitId: string) => unitExercises(unitId).filter((e) => lastResult(state, e.id)).length;
  const units = Array.from(new Set(fresh.map((e) => e.unitId))).reverse();
  const unitId = units.sort((a, b) => doneIn(a) - doneIn(b))[0];
  const inUnit = fresh.filter((e) => e.unitId === unitId);

  const latest = [...log].sort((a, b) => b.day.localeCompare(a.day))[0];
  const latestSkill = COMPREHENSION.find((e) => e.id === latest?.exerciseId)?.skill;
  return inUnit.find((e) => e.skill !== latestSkill) || inUnit[0] || null;
}

/**
 * La que lleva esperando dos semanas sin que saliera ninguna, o desde el principio; `null` si no hace falta guardarle sitio.
 * No cuenta nada de hoy, para que el plan no cambie al terminar una tarea.
 */
export function waitingComprehension(state: UserPersistedState, today = todayISODate()): ComprehensionExercise | null {
  const comprehensionLog = (state.comprehensionLog || []).filter((r) => r.day < today);
  if (comprehensionLog.some((r) => daysUntil(today, r.day) < WAIT_DAYS)) return null;
  const unitProgress = Object.fromEntries(
    Object.entries(state.unitProgress).filter(([, progress]) => (completedDate(progress) || today) < today)
  );
  return pickComprehension({ ...state, comprehensionLog, unitProgress }, [], today);
}
