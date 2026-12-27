import type { UserPersistedState } from '../types';
import { addDays, isPostponed, isScheduled, scheduleOf, scheduleSince } from './studySchedule';
import { mondayOf } from './studyStats';
import { toISODate, todayISODate } from './sync';

export type DayMark =
  /** Tocaba y no se estudió. Con `by`, el día de esa semana que lo compensa. */
  | { kind: 'missed'; by?: string }
  /** Se estudió sin que tocara, en lugar de `of`: un día perdido antes o después. */
  | { kind: 'swap'; of: string }
  /** Se estudió sin que tocara y sin nada que compensar. */
  | { kind: 'extra' };

/**
 * Compara los días previstos con los estudiados. Cada día de más compensa uno solo, y de la misma semana.
 * Una sesión aplazada del domingo también se compensa el lunes.
 * Solo mira desde que vale el horario actual: de los anteriores no se guarda qué días tocaban.
 */
export function dayMarks(state: UserPersistedState, studied: Set<string>, today = todayISODate()): Map<string, DayMark> {
  const marks = new Map<string, DayMark>();
  const plan = state.studyPlan;
  const schedule = scheduleOf(plan);
  if (!plan || schedule.kind === 'flexible') return marks;

  // Al reiniciar el progreso se borran los días estudiados: los de antes no son días perdidos.
  const resetDay = state.resetAt ? toISODate(new Date(state.resetAt)) : '';
  const since = scheduleSince(plan);
  let missed: string[] = [];
  let spare: string[] = [];
  const swap = (missedDay: string, studiedDay: string) => {
    marks.set(missedDay, { kind: 'missed', by: studiedDay });
    marks.set(studiedDay, { kind: 'swap', of: missedDay });
  };

  for (let day = since > resetDay ? since : resetDay; day <= today && day < plan.examDate; day = addDays(day, 1)) {
    if (day === mondayOf(day)) {
      missed = missed.filter((d) => d === addDays(day, -1) && isPostponed(state, d));
      spare = [];
    }
    const done = studied.has(day);
    if (isScheduled(schedule, day)) {
      if (done || day === today) continue;
      const by = spare.shift();
      if (by) swap(day, by);
      else {
        marks.set(day, { kind: 'missed' });
        missed.push(day);
      }
    } else if (done) {
      const of = missed.shift();
      if (of) swap(of, day);
      else {
        marks.set(day, { kind: 'extra' });
        spare.push(day);
      }
    }
  }
  return marks;
}
