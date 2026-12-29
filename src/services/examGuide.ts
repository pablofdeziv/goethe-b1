import type { ExamAttempt, UserPersistedState } from '../types';
import { todayISODate } from './sync';

type ExamModuleId = ExamAttempt['module'];

/** La primera vez se lee la guía entera; después basta el repaso. */
const FIRST_MINUTES = 15;
const REVIEW_MINUTES = 10;

export const guideTaskId = (module: ExamModuleId) => `guide:${module}`;

/** Sin contar hoy, para que la tarea no cambie al terminarla. */
export function isFirstGuide(state: UserPersistedState, module: ExamModuleId, today = todayISODate()): boolean {
  const id = guideTaskId(module);
  return !Object.entries(state.dailyLog || {}).some(([day, ids]) => day < today && ids.includes(id));
}

export const guideMinutes = (first: boolean) => (first ? FIRST_MINUTES : REVIEW_MINUTES);
