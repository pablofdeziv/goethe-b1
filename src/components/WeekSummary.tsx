import React, { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { WEEKDAYS, addDays } from '../services/studySchedule';
import { formatDuration, studyStats } from '../services/studyStats';
import { todayISODate } from '../services/sync';

/** Resumen de la semana en Inicio, con la entrada al calendario. */
export function WeekSummary({ onOpen }: { onOpen: () => void }) {
  const { state } = useAppStore();
  const today = todayISODate();
  const stats = useMemo(() => studyStats(state, today), [state, today]);
  const { thisWeek, goal, weekStreak } = stats;
  const missing = goal - thisWeek.days;

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">
        {weekStreak > 0 ? `${weekStreak} ${weekStreak === 1 ? 'semana cumplida' : 'semanas seguidas'}` : 'Tu semana'}
      </h2>
      <ol className="grid grid-cols-7 gap-1.5" aria-label="Días estudiados esta semana">
        {WEEKDAYS.map((weekday, i) => {
          const day = addDays(thisWeek.monday, i);
          const done = stats.days.has(day);
          return (
            <li key={day} className="text-center space-y-1">
              <span className={`block text-sm ${day === today ? 'font-bold' : 'text-slate-500'}`} aria-hidden="true">
                {weekday.short}
              </span>
              <span
                role="img"
                aria-label={`${weekday.name}, ${done ? 'estudiado' : 'sin estudio'}`}
                className={`h-10 flex items-center justify-center rounded-lg border-2 ${
                  done
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : day === today
                      ? 'border-slate-900 dark:border-slate-300'
                      : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {done && <Check className="w-5 h-5" />}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="text-slate-500">
        {missing > 0
          ? `Te ${missing === 1 ? 'falta 1 día' : `faltan ${missing} días`} para cumplir la semana.`
          : 'Semana cumplida.'}
        {stats.totalSeconds >= 60 && ` Llevas ${formatDuration(stats.totalSeconds)} de estudio.`}
      </p>
      <button
        onClick={onOpen}
        className="min-h-[44px] inline-flex items-center gap-2 font-semibold underline underline-offset-4"
      >
        Ver mi calendario <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
}
