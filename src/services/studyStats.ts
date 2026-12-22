import type { StudyPlan, UserPersistedState } from '../types';
import { addDays, daysSinceMonday, scheduleOf, studiedDays } from './studySchedule';
import { todayISODate } from './sync';

export function secondsOn(state: UserPersistedState, day: string): number {
  return Object.values(state.studyTime?.[day] || {}).reduce((sum, s) => sum + s, 0);
}

export const mondayOf = (iso: string): string => addDays(iso, -daysSinceMonday(iso));

/** Días que hacen falta para dar la semana por cumplida. Nunca más de cinco, para que un imprevisto no la rompa. */
export function weekGoal(plan?: StudyPlan): number {
  if (!plan) return 3;
  const schedule = scheduleOf(plan);
  if (schedule.kind === 'daily') return 5;
  if (schedule.kind === 'alternate') return 3;
  return Math.min(5, schedule.kind === 'weekdays' ? schedule.days.length : schedule.perWeek);
}

export interface StudyWeek {
  monday: string;
  days: number;
  seconds: number;
}

export interface StudyStats {
  days: Set<string>;
  goal: number;
  /** Semanas cumplidas seguidas. La actual solo suma cuando se cumple, y mientras tanto no rompe la racha. */
  weekStreak: number;
  bestWeekStreak: number;
  totalSeconds: number;
  /** Primer día con tiempo medido. */
  timedSince: string | null;
  thisWeek: StudyWeek;
  /** Las últimas ocho semanas, de la más antigua a la actual. */
  recentWeeks: StudyWeek[];
}

const RECENT_WEEKS = 8;

export function studyStats(state: UserPersistedState, today = todayISODate()): StudyStats {
  const days = studiedDays(state, today);
  const goal = weekGoal(state.studyPlan);
  const perWeek = new Map<string, StudyWeek>();
  const weekOf = (day: string) => {
    const monday = mondayOf(day);
    const week = perWeek.get(monday) || { monday, days: 0, seconds: 0 };
    perWeek.set(monday, week);
    return week;
  };
  days.forEach((day) => {
    weekOf(day).days += 1;
  });
  const timed = Object.keys(state.studyTime || {})
    .filter((day) => day <= today && secondsOn(state, day) > 0)
    .sort();
  timed.forEach((day) => {
    weekOf(day).seconds += secondsOn(state, day);
  });

  const current = mondayOf(today);
  const met = (monday: string) => (perWeek.get(monday)?.days || 0) >= goal;
  let weekStreak = met(current) ? 1 : 0;
  for (let monday = addDays(current, -7); met(monday); monday = addDays(monday, -7)) weekStreak += 1;

  let bestWeekStreak = 0;
  let run = 0;
  let previous = '';
  [...perWeek.keys()].sort().forEach((monday) => {
    if (!met(monday)) return;
    run = previous && addDays(previous, 7) === monday ? run + 1 : 1;
    previous = monday;
    bestWeekStreak = Math.max(bestWeekStreak, run);
  });

  const weekAt = (monday: string) => perWeek.get(monday) || { monday, days: 0, seconds: 0 };
  return {
    days,
    goal,
    weekStreak,
    bestWeekStreak,
    totalSeconds: timed.reduce((sum, day) => sum + secondsOn(state, day), 0),
    timedSince: timed[0] || null,
    thisWeek: weekAt(current),
    recentWeeks: Array.from({ length: RECENT_WEEKS }, (_, i) => weekAt(addDays(current, (i - RECENT_WEEKS + 1) * 7)))
  };
}

/** «45 min», «1 h 5 min». */
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  if (!hours) return `${minutes} min`;
  return minutes % 60 ? `${hours} h ${minutes % 60} min` : `${hours} h`;
}
