import type { StudyPlan, StudySchedule, UserPersistedState } from '../types';
import { toISODate, todayISODate } from './sync';

const DAY_MS = 86_400_000;
/** Marca en el registro del día: se decidió estudiar aunque tocaba descanso. */
export const EXTRA_SESSION = 'extra';
/** Marca en el registro del día: la sesión se pasó al día siguiente. */
export const POSTPONED_SESSION = 'postponed';
const DAY_MARKERS = [EXTRA_SESSION, POSTPONED_SESSION];
export const isDayMarker = (id: string) => DAY_MARKERS.includes(id);

export const WEEKDAYS = [
  { id: 1, short: 'L', name: 'lunes' },
  { id: 2, short: 'M', name: 'martes' },
  { id: 3, short: 'X', name: 'miércoles' },
  { id: 4, short: 'J', name: 'jueves' },
  { id: 5, short: 'V', name: 'viernes' },
  { id: 6, short: 'S', name: 'sábado' },
  { id: 0, short: 'D', name: 'domingo' }
];

export function toDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function daysUntil(iso: string, today = todayISODate()): number {
  return Math.round((toDate(iso).getTime() - toDate(today).getTime()) / DAY_MS);
}

export function addDays(iso: string, days: number): string {
  const date = toDate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

export function daysSinceMonday(iso: string): number {
  return (toDate(iso).getDay() + 6) % 7;
}

/** Los planes guardados antes de poder elegir días son diarios. */
export function scheduleOf(plan?: StudyPlan): StudySchedule {
  return plan?.schedule || { kind: 'daily' };
}

/** Desde qué día vale el horario. En los planes antiguos, lo más tarde que pudo elegirse. */
export function scheduleSince(plan: StudyPlan): string {
  if (plan.scheduleSince) return plan.scheduleSince;
  return plan.schedule?.kind === 'alternate' ? plan.schedule.startDate : toISODate(new Date(plan.updatedAt));
}

function sameSchedule(a: StudySchedule, b: StudySchedule): boolean {
  if (a.kind === 'alternate' && b.kind === 'alternate') return daysUntil(a.startDate, b.startDate) % 2 === 0;
  if (a.kind === 'weekdays' && b.kind === 'weekdays') {
    return a.days.length === b.days.length && a.days.every((day) => b.days.includes(day));
  }
  if (a.kind === 'flexible' && b.kind === 'flexible') return a.perWeek === b.perWeek;
  return a.kind === b.kind;
}

/** Horario que se guarda con el plan: si los días no cambian, sigue valiendo desde la misma fecha. */
export function nextSchedule(
  prev: StudyPlan | undefined,
  schedule: StudySchedule,
  today = todayISODate()
): Pick<StudyPlan, 'schedule' | 'scheduleSince' | 'fixedRhythm'> {
  const unchanged = prev && prev.examDate > today && sameSchedule(scheduleOf(prev), schedule);
  return unchanged
    ? { schedule: scheduleOf(prev), scheduleSince: scheduleSince(prev), fixedRhythm: true }
    : { schedule, scheduleSince: today, fixedRhythm: true };
}

export function sessionsPerWeek(schedule: StudySchedule): number {
  if (schedule.kind === 'daily') return 7;
  if (schedule.kind === 'alternate') return 3.5;
  return schedule.kind === 'weekdays' ? schedule.days.length : schedule.perWeek;
}

export function describeSchedule(schedule: StudySchedule): string {
  if (schedule.kind === 'daily') return 'al día';
  if (schedule.kind === 'alternate') return 'un día sí y otro no';
  if (schedule.kind === 'flexible') return schedule.perWeek === 1 ? 'un día por semana' : `${schedule.perWeek} días por semana`;
  const names = WEEKDAYS.filter((d) => schedule.days.includes(d.id)).map((d) => d.name);
  return `los ${names.length > 1 ? `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}` : names[0]}`;
}

/** Con días por semana sueltos no hay fechas fijas: cualquier día vale. */
export function isScheduled(schedule: StudySchedule, iso: string): boolean {
  if (schedule.kind === 'alternate') {
    const days = daysUntil(iso, schedule.startDate);
    return days >= 0 && days % 2 === 0;
  }
  return schedule.kind !== 'weekdays' || schedule.days.includes(toDate(iso).getDay());
}

/** Sesiones que caben desde hoy hasta la víspera del examen. */
export function countSessions(plan: StudyPlan, state: UserPersistedState, today = todayISODate()): number {
  const schedule = scheduleOf(plan);
  const daysLeft = Math.max(0, daysUntil(plan.examDate, today));
  if (schedule.kind === 'flexible') {
    // Las que faltan esta semana más las de las siguientes: baja de una en una con cada sesión hecha.
    const thisWeek = Math.min(daysLeft, 7 - daysSinceMonday(today));
    const pending = Math.max(0, schedule.perWeek - studiedThisWeek(state, today));
    return Math.min(thisWeek, pending) + Math.round(((daysLeft - thisWeek) * schedule.perWeek) / 7);
  }
  let count = 0;
  for (let i = 0; i < daysLeft; i += 1) if (isDue(state, addDays(today, i))) count += 1;
  return count;
}

/** Una sesión sin ejercicios, por ejemplo solo leyendo teoría, cuenta como día desde este tiempo. */
export const MIN_DAY_SECONDS = 10 * 60;

/** Días deducidos de lo ya hecho, para los datos de antes de llevar la cuenta de los días. */
function inferredDays(state: UserPersistedState): string[] {
  const logged = Object.entries(state.dailyLog || {})
    .filter(([, ids]) => ids.some((id) => !isDayMarker(id)))
    .map(([day]) => day);
  const times = [
    ...Object.values(state.srsStates).map((s) => s.lastReviewedAt),
    ...Object.values(state.unitProgress).flatMap((u) => [u.lastStudiedAt, u.completedAt]),
    ...Object.values(state.vocabTopicProgress || {}).map((t) => t.lastStudiedAt),
    ...Object.values(state.articleMastery || {}).map((a) => a.lastSeenAt),
    ...state.errorLog.map((e) => e.createdAt),
    ...state.examHistory.map((a) => a.completedAt)
  ];
  return [...logged, ...times.flatMap((time) => (time ? [toISODate(new Date(time))] : []))];
}

/** Segundos de estudio de un día: los medidos en la app y los apuntados a mano. */
export function secondsOn(state: UserPersistedState, day: string): number {
  const measured = Object.values(state.studyTime?.[day] || {}).reduce((sum, s) => sum + s, 0);
  return (state.manualTime || []).reduce((sum, m) => (m.day === day ? sum + m.minutes * 60 : sum), measured);
}

/** Días con algún tiempo, en orden. */
export function timedDays(state: UserPersistedState, today = todayISODate()): string[] {
  const days = new Set([...Object.keys(state.studyTime || {}), ...(state.manualTime || []).map((m) => m.day)]);
  return Array.from(days).filter((day) => day <= today && secondsOn(state, day) > 0).sort();
}

/** Días guardados como de estudio, o los deducidos si aún no se llevaba la cuenta. */
export function recordedDays(state: UserPersistedState): string[] {
  return (state.studyDays || [state.lastStudyDate, ...inferredDays(state)]).filter(Boolean);
}

/** Días con estudio hasta hoy: los guardados y los que tienen tiempo suficiente. */
export function studiedDays(state: UserPersistedState, today = todayISODate()): Set<string> {
  const timed = timedDays(state, today).filter((day) => secondsOn(state, day) >= MIN_DAY_SECONDS);
  return new Set([...recordedDays(state).filter((day) => day <= today), ...timed]);
}

/** Días distintos de hoy en los que se ha estudiado desde el lunes. */
function studiedThisWeek(state: UserPersistedState, today: string): number {
  const monday = addDays(today, -daysSinceMonday(today));
  return Array.from(studiedDays(state, today)).filter((day) => day >= monday && day < today).length;
}

export function isPostponed(state: UserPersistedState, day: string): boolean {
  const log = state.dailyLog?.[day] || [];
  return log.includes(POSTPONED_SESSION) && !log.includes(EXTRA_SESSION);
}

/** Si ese día toca sesión, contando la que se aplazó del día anterior. El resto de días no se mueve. */
export function isDue(state: UserPersistedState, day: string): boolean {
  if (isScheduled(scheduleOf(state.studyPlan), day)) return !isPostponed(state, day);
  const previous = addDays(day, -1);
  return isPostponed(state, previous) && !studiedDays(state, previous).has(previous);
}

/**
 * Antes, estudiar un día de descanso o aplazar una sesión cambiaba los días alternos desde entonces.
 * Vuelve a contar desde el estudio anterior a esos cambios, una sola vez por plan.
 */
export function restoreRhythm(state: UserPersistedState): UserPersistedState {
  const plan = state.studyPlan;
  if (!plan || plan.fixedRhythm) return state;
  if (plan.schedule?.kind !== 'alternate') return { ...state, studyPlan: { ...plan, fixedRhythm: true } };
  let start = plan.schedule.startDate;
  const earlier = Array.from(studiedDays(state)).filter((day) => day < start).sort().reverse();
  for (const day of earlier) {
    const gap = daysUntil(start, day);
    if (gap > 7 || gap % 2 === 0) break;
    start = day;
  }
  if (start === plan.schedule.startDate) return { ...state, studyPlan: { ...plan, fixedRhythm: true } };
  return {
    ...state,
    studyPlan: { ...plan, schedule: { kind: 'alternate', startDate: start }, scheduleSince: start, fixedRhythm: true }
  };
}

export type TodayStatus = { rest: false } | { rest: true; nextDate: string };

export function todayStatus(state: UserPersistedState, today = todayISODate()): TodayStatus {
  const schedule = scheduleOf(state.studyPlan);
  if (state.dailyLog?.[today]?.includes(EXTRA_SESSION)) return { rest: false };
  if (schedule.kind === 'flexible') {
    if (studiedThisWeek(state, today) < schedule.perWeek) return { rest: false };
    return { rest: true, nextDate: addDays(today, 7 - daysSinceMonday(today)) };
  }
  if (isDue(state, today)) return { rest: false };
  let nextDate = addDays(today, 1);
  while (!isDue(state, nextDate)) nextDate = addDays(nextDate, 1);
  return { rest: true, nextDate };
}

/** La racha sigue viva si no se ha saltado ningún día previsto, o solo uno y hoy, que no toca, se puede recuperar. */
export function keepsStreak(lastStudyDate: string, plan?: StudyPlan, today = todayISODate()): boolean {
  if (!lastStudyDate) return false;
  const gap = daysUntil(today, lastStudyDate);
  if (gap < 0 || gap > 7) return false;
  const schedule = scheduleOf(plan);
  if (schedule.kind === 'flexible') return true;
  // De antes del horario actual no se sabe qué días tocaban.
  const since = plan ? scheduleSince(plan) : '';
  let skipped = 0;
  for (let i = 1; i < gap; i += 1) {
    const day = addDays(lastStudyDate, i);
    if (day >= since && isScheduled(schedule, day)) skipped += 1;
  }
  return skipped === 0 || (skipped === 1 && !isScheduled(schedule, today));
}

/** Días estudiados sin romper la racha, contados sobre los mismos días que enseña el calendario. */
export function studyStreak(state: UserPersistedState, today = todayISODate()): number {
  let count = 0;
  let next = today;
  for (const day of Array.from(studiedDays(state, today)).sort().reverse()) {
    if (day !== today && !keepsStreak(day, state.studyPlan, next)) break;
    count += 1;
    next = day;
  }
  return count;
}
