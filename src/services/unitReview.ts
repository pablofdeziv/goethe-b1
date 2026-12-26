import { COURSE_UNITS } from '../data/units';
import type { DrillItem, UnitProgress, UnitReview, UserPersistedState } from '../types';
import { shuffle, shuffleDrill } from './drillUtils';
import { addDays, daysUntil } from './studySchedule';
import { toISODate, todayISODate } from './sync';
import { unitDrills } from './unitGate';

/** Días de espera antes de cada repaso: contando desde el final de la unidad, a los 7, 21 y 60 días. */
export const UNIT_REVIEW_GAPS = [7, 14, 39];
/** Si el repaso no sale bien, la unidad vuelve a los pocos días y no pasa al plazo siguiente. */
export const REVIEW_RETRY_DAYS = 3;
/** Ejercicios de un repaso, y cuántos de ellos se escriben sin opciones. */
export const REVIEW_SIZE = 5;
const REVIEW_TYPED = 4;
/** Aciertos para darlo por bueno: 4 de 5, y en el mezclado, los 2 de cada unidad. */
const PASS_RATE = 0.8;

/** Repaso mezclado: unas pocas unidades, dos frases de cada una, alternadas. */
export const MIXED_TASK_ID = 'mixed';
const MIXED_UNITS = 5;
const MIXED_PER_UNIT = 2;
/** Con menos unidades hechas no hay nada que mezclar. */
export const MIXED_MIN_UNITS = 3;

/** Marca del repaso en el registro del día y en el plan. */
export const reviewTaskId = (unitId: string) => `review:${unitId}`;

export const isReviewPassed = ({ ok, total }: Pick<UnitReview, 'ok' | 'total'>) => ok / total >= PASS_RATE;

/** Las unidades completadas antes de guardar esta fecha usan la de su último estudio. */
export function completedDate(progress?: UnitProgress): string | null {
  if (!progress?.completed) return null;
  return toISODate(new Date(progress.completedAt || progress.lastStudiedAt));
}

/** Días con repaso de la unidad anteriores a `before`. Los que no tienen nota (antiguos o marcados a mano) cuentan como buenos. */
function reviewDays(state: UserPersistedState, unitId: string, before: string) {
  const completed = completedDate(state.unitProgress[unitId]);
  if (!completed) return [];
  const results = new Map((state.unitReviews || []).filter((r) => r.unitId === unitId).map((r) => [r.day, r]));
  return Object.entries(state.dailyLog || {})
    .filter(([day, ids]) => day > completed && day < before && ids.includes(reviewTaskId(unitId)))
    .map(([day]) => {
      const result = results.get(day);
      return { day, passed: !result || isReviewPassed(result) };
    })
    .sort((a, b) => a.day.localeCompare(b.day));
}

/** Fecha del próximo repaso, sin contar lo que se haya hecho hoy. `null` si no queda ninguno. */
export function nextUnitReview(state: UserPersistedState, unitId: string, today = todayISODate()): string | null {
  const completed = completedDate(state.unitProgress[unitId]);
  if (!completed) return null;
  const reviews = reviewDays(state, unitId, today);
  const last = reviews[reviews.length - 1];
  if (last && !last.passed) return addDays(last.day, REVIEW_RETRY_DAYS);
  const passed = reviews.filter((r) => r.passed).length;
  if (passed >= UNIT_REVIEW_GAPS.length) return null;
  return addDays(last?.day || completed, UNIT_REVIEW_GAPS[passed]);
}

export function isUnitReviewDue(state: UserPersistedState, unitId: string, today = todayISODate()): boolean {
  const next = nextUnitReview(state, unitId, today);
  return next !== null && next <= today;
}

/** Toca hoy y aún no se ha hecho. */
export const isReviewPending = (state: UserPersistedState, unitId: string, today = todayISODate()) =>
  isUnitReviewDue(state, unitId, today) && !state.dailyLog?.[today]?.includes(reviewTaskId(unitId));

/** Unidades que toca repasar, primero la que más tiempo lleva esperando. */
export function dueUnits(state: UserPersistedState, today = todayISODate()): string[] {
  return COURSE_UNITS.map((u) => ({ id: u.id, next: nextUnitReview(state, u.id, today) }))
    .filter((u): u is { id: string; next: string } => u.next !== null && u.next <= today)
    .sort((a, b) => a.next.localeCompare(b.next))
    .map((u) => u.id);
}

/** Unidades del repaso mezclado: las que tocan y, si sobra sitio, las que hace más que no se ven. */
export function mixedUnits(state: UserPersistedState, today = todayISODate()): string[] {
  const due = dueUnits(state, today);
  const lastContact = (unitId: string) => {
    const days = reviewDays(state, unitId, today);
    return days[days.length - 1]?.day || completedDate(state.unitProgress[unitId])!;
  };
  const others = COURSE_UNITS.map((u) => u.id)
    .filter((id) => !due.includes(id) && (completedDate(state.unitProgress[id]) || today) < today)
    .sort((a, b) => lastContact(a).localeCompare(lastContact(b)));
  return [...due, ...others].slice(0, MIXED_UNITS);
}

/** Días desde el último repaso mezclado o, si no hubo, desde que hay unidades para mezclar. `null` si aún no las hay. */
export function daysSinceMixed(state: UserPersistedState, today = todayISODate()): number | null {
  const completed = COURSE_UNITS.map((u) => completedDate(state.unitProgress[u.id]))
    .filter((day): day is string => day !== null && day < today)
    .sort();
  if (completed.length < MIXED_MIN_UNITS) return null;
  const last = Object.keys(state.dailyLog || {})
    .filter((day) => day < today && state.dailyLog![day].includes(MIXED_TASK_ID))
    .sort()
    .pop();
  return daysUntil(today, last || completed[MIXED_MIN_UNITS - 1]);
}

type SeenState = { solved?: string[]; seen?: Record<string, number> };

/** 0 si nunca ha salido, 1 si se acertó antes de guardar la fecha y, si no, cuándo salió. */
const lastSeen = (drill: DrillItem, { solved = [], seen = {} }: SeenState) =>
  seen[drill.id] ?? (solved.includes(drill.id) ? 1 : 0);

/** Del más olvidado al más reciente. */
export function byLastSeen(drills: DrillItem[], seenState: SeenState): DrillItem[] {
  return [...drills].sort((a, b) => lastSeen(a, seenState) - lastSeen(b, seenState));
}

/** Frases para repasar una unidad: primero las nuevas, casi todas de escribir, y después las menos vistas. */
function pickForUnit(state: UserPersistedState, unitId: string, size: number, typedSize: number): DrillItem[] {
  const seenState = { solved: state.unitProgress[unitId]?.solvedDrills, seen: state.drillSeen };
  const queue = byLastSeen(shuffle(unitDrills(unitId)), seenState);
  const isNew = (d: DrillItem) => lastSeen(d, seenState) === 0;
  const typed = queue.filter((d) => d.mode === 'type' && isNew(d)).slice(0, typedSize);
  const others = queue.filter((d) => !typed.includes(d) && isNew(d) && d.mode !== 'type');
  const rest = queue.filter((d) => !typed.includes(d) && !others.includes(d));
  // Sin frases nuevas de escribir, las ya vistas de escribir van por delante de las demás.
  const old = [...rest.filter((d) => d.mode === 'type'), ...rest.filter((d) => d.mode !== 'type')];
  return shuffle([...typed, ...others, ...old].slice(0, size)).map(shuffleDrill);
}

export const unitReviewDrills = (state: UserPersistedState, unitId: string): DrillItem[] =>
  pickForUnit(state, unitId, REVIEW_SIZE, REVIEW_TYPED);

/** Las unidades se alternan: una frase de cada una y vuelta a empezar. */
export function mixedReviewDrills(state: UserPersistedState, today = todayISODate()): DrillItem[] {
  const perUnit = mixedUnits(state, today).map((id) => pickForUnit(state, id, MIXED_PER_UNIT, MIXED_PER_UNIT));
  return Array.from({ length: MIXED_PER_UNIT }, (_, i) => perUnit.map((drills) => drills[i])).flat().filter(Boolean);
}
