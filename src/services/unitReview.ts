import type { UnitProgress, UserPersistedState } from '../types';
import { addDays } from './studySchedule';
import { toISODate, todayISODate } from './sync';

/** Días de espera antes de cada repaso: contando desde el final de la unidad, a los 7, 21 y 60 días. */
export const UNIT_REVIEW_GAPS = [7, 14, 39];

/** Marca del repaso en el registro del día y en el plan. */
export const reviewTaskId = (unitId: string) => `review:${unitId}`;

/** Las unidades completadas antes de guardar esta fecha usan la de su último estudio. */
export function completedDate(progress?: UnitProgress): string | null {
  if (!progress?.completed) return null;
  return toISODate(new Date(progress.completedAt || progress.lastStudiedAt));
}

/** Fecha del próximo repaso, sin contar lo que se haya hecho hoy. `null` si no queda ninguno. */
export function nextUnitReview(state: UserPersistedState, unitId: string, today = todayISODate()): string | null {
  const completed = completedDate(state.unitProgress[unitId]);
  if (!completed) return null;
  const reviews = Object.entries(state.dailyLog || {})
    .filter(([day, ids]) => day > completed && day < today && ids.includes(reviewTaskId(unitId)))
    .map(([day]) => day)
    .sort();
  if (reviews.length >= UNIT_REVIEW_GAPS.length) return null;
  return addDays(reviews[reviews.length - 1] || completed, UNIT_REVIEW_GAPS[reviews.length]);
}

export function isUnitReviewDue(state: UserPersistedState, unitId: string, today = todayISODate()): boolean {
  const next = nextUnitReview(state, unitId, today);
  return next !== null && next <= today;
}
