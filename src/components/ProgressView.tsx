import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { ManualTimeEditor } from './ManualTimeEditor';
import { dayActivities } from '../services/dayActivities';
import { dayMarks, type DayMark } from '../services/dayMarks';
import { WEEKDAYS, addDays, isScheduled, scheduleOf, secondsOn, sessionsPerWeek, timedDays, toDate } from '../services/studySchedule';
import { formatDuration, mondayOf, studyStats, type StudyWeek } from '../services/studyStats';
import { todayISODate } from '../services/sync';

const monthOf = (iso: string) => iso.slice(0, 7);
const shiftMonth = (month: string, by: number) => {
  const [y, m] = month.split('-').map(Number);
  const total = y * 12 + (m - 1) + by;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}`;
};
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const longDate = (iso: string) =>
  toDate(iso).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
const weekdayOf = (iso: string) => toDate(iso).toLocaleDateString('es-ES', { weekday: 'long' });
const shortDate = (iso: string) => toDate(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-2xl font-bold">{value}</dd>
      <dd className="text-sm text-slate-500">{detail}</dd>
    </div>
  );
}

function describeMark(day: string, mark: DayMark): string {
  if (mark.kind === 'extra') return 'Día extra: no te tocaba estudiar.';
  if (mark.kind === 'swap') {
    return `${mark.of < day ? 'Recuperaste' : 'Adelantaste'} la sesión del ${weekdayOf(mark.of)}.`;
  }
  if (!mark.by) return 'Tenías sesión prevista.';
  return `${mark.by > day ? 'Lo recuperaste' : 'Lo adelantaste'} el ${weekdayOf(mark.by)}.`;
}

/** Rombo relleno: previsto o recuperado. Apagado: se hizo otro día. Hueco: no se hizo. */
function MarkIcon({ mark, className }: { mark: DayMark; className: string }) {
  if (mark.kind === 'extra') return <Plus className={className} strokeWidth={4} aria-hidden="true" />;
  if (mark.kind === 'swap') return <span className={`waymark ${className}`} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 12 12" className={`text-slate-400 dark:text-slate-500 ${className}`} aria-hidden="true">
      <path
        d="M6 1 11 6 6 11 1 6Z"
        fill={mark.by ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function WeekBars({ weeks }: { weeks: StudyWeek[] }) {
  const max = Math.max(...weeks.map((w) => w.seconds), 1);
  return (
    <ol className="space-y-2">
      {weeks.map((week, i) => (
        <li key={week.monday} className="grid grid-cols-[6.5rem_minmax(0,1fr)_6rem] items-center gap-3">
          <span className="text-sm text-slate-500">{i === weeks.length - 1 ? 'Esta semana' : shortDate(week.monday)}</span>
          <span className="h-4" aria-hidden="true">
            {week.seconds >= 60 && (
              <span
                className="block h-full min-w-[4px] rounded-r bg-emerald-600"
                style={{ width: `${(week.seconds / max) * 100}%` }}
              />
            )}
          </span>
          <span className="text-sm text-right whitespace-nowrap">{formatDuration(week.seconds)}</span>
        </li>
      ))}
    </ol>
  );
}

/** Calendario de estudio: qué días se ha estudiado, cuántas semanas seguidas y cuánto tiempo. */
export function ProgressView({ onBack }: { onBack: () => void }) {
  const { state } = useAppStore();
  const today = todayISODate();
  const stats = useMemo(() => studyStats(state, today), [state, today]);
  const marks = useMemo(() => dayMarks(state, stats.days, today), [state, stats, today]);
  const [month, setMonth] = useState(monthOf(today));
  const [selected, setSelected] = useState(today);

  const plan = state.studyPlan;
  const schedule = scheduleOf(plan);
  // Con días sueltos por semana no hay fechas previstas que señalar.
  const isPlanned = (day: string) =>
    Boolean(plan) && schedule.kind !== 'flexible' && day >= today && day < plan!.examDate && isScheduled(schedule, day);

  const firstDay = [...stats.days, ...timedDays(state, today), addDays(today, -31)].sort()[0];
  const lastMonth = monthOf(plan && plan.examDate > today ? plan.examDate : today);

  const weeks: string[] = [];
  for (let monday = mondayOf(`${month}-01`); monday < `${shiftMonth(month, 1)}-01`; monday = addDays(monday, 7)) {
    weeks.push(monday);
  }
  const monthDays = [...stats.days].filter((day) => monthOf(day) === month);
  const monthMarks = [...marks].filter(([day]) => monthOf(day) === month).map(([, mark]) => mark);
  const legend = [
    { label: 'Recuperado o adelantado', mark: monthMarks.find((m) => m.kind === 'swap') },
    { label: 'Hecho otro día', mark: monthMarks.find((m) => m.kind === 'missed' && m.by) },
    { label: 'No hecho', mark: monthMarks.find((m) => m.kind === 'missed' && !m.by) },
    { label: 'Extra', mark: monthMarks.find((m) => m.kind === 'extra') }
  ];
  const monthSeconds = timedDays(state, today)
    .filter((day) => monthOf(day) === month)
    .reduce((sum, day) => sum + secondsOn(state, day), 0);

  // Antes de empezar a medir no hay ceros que enseñar, solo falta el dato.
  const measuredWeeks = stats.recentWeeks.filter(
    (w) => w.seconds > 0 || (stats.timedSince && addDays(w.monday, 6) >= stats.timedSince)
  );

  const selectedMark = marks.get(selected);
  const partner = selectedMark?.kind === 'swap' ? selectedMark.of : selectedMark?.kind === 'missed' ? selectedMark.by : undefined;
  const selectedSeconds = secondsOn(state, selected);
  // Lo hecho sin sesión, por ejemplo al enseñar la app, no se presenta como estudio.
  const activities = stats.days.has(selected) || selectedSeconds >= 60 ? dayActivities(state, selected) : [];
  const missing = stats.goal - stats.thisWeek.days;

  const plannedSeconds = plan ? Math.round((sessionsPerWeek(schedule) * plan.minutesPerDay) / 5) * 300 : 0;
  const extraSeconds = stats.thisWeek.seconds - plannedSeconds;
  const weekDetail = !plan
    ? 'de estudio'
    : extraSeconds >= 60
      ? `${formatDuration(extraSeconds)} más de lo previsto`
      : `de ${formatDuration(plannedSeconds)} previstas`;

  const changeMonth = (by: number) => {
    const next = shiftMonth(month, by);
    setMonth(next);
    setSelected(next === monthOf(today) ? today : `${next}-01`);
  };

  return (
    <div className="space-y-10 animate-fade-up">
      <div className="space-y-2">
        <button onClick={onBack} className="min-h-[44px] inline-flex items-center gap-2 font-semibold">
          <ArrowLeft className="w-5 h-5" /> Inicio
        </button>
        <h1 className="text-3xl font-bold">
          {stats.weekStreak > 0
            ? `${stats.weekStreak} ${stats.weekStreak === 1 ? 'semana cumplida' : 'semanas seguidas'}`
            : 'Tu calendario'}
        </h1>
        <p className="text-slate-500">
          {missing > 0
            ? `Con ${missing} ${missing === 1 ? 'día' : 'días'} más cumples esta semana.`
            : 'Esta semana ya está cumplida.'}{' '}
          Una semana cuenta con {stats.goal} {stats.goal === 1 ? 'día' : 'días'} de estudio.
        </p>
      </div>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
        <Stat label="Días estudiados" value={String(stats.days.size)} detail={`${stats.thisWeek.days} esta semana`} />
        <Stat
          label="Tiempo total"
          value={formatDuration(stats.totalSeconds)}
          detail={
            stats.manualSeconds > 0
              ? `${formatDuration(stats.manualSeconds)} fuera de la app`
              : stats.timedSince
                ? `Desde el ${shortDate(stats.timedSince)}`
                : 'Aún sin sesiones'
          }
        />
        <Stat label="Esta semana" value={formatDuration(stats.thisWeek.seconds)} detail={weekDetail} />
        <Stat
          label="Mejor racha"
          value={String(stats.bestWeekStreak)}
          detail={stats.bestWeekStreak === 1 ? 'semana cumplida' : 'semanas seguidas'}
        />
      </dl>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-16">
        <section className="min-w-0 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold" aria-live="polite">
                {capitalize(toDate(`${month}-01`).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }))}
              </h2>
              <p className="text-sm text-slate-500">
                {monthDays.length} {monthDays.length === 1 ? 'día' : 'días'}
                {monthSeconds >= 60 && `, ${formatDuration(monthSeconds)}`}
              </p>
            </div>
            <div className="flex">
              <button
                onClick={() => changeMonth(-1)}
                disabled={month <= monthOf(firstDay)}
                aria-label="Mes anterior"
                className="w-12 h-12 flex items-center justify-center disabled:opacity-30"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => changeMonth(1)}
                disabled={month >= lastMonth}
                aria-label="Mes siguiente"
                className="w-12 h-12 flex items-center justify-center disabled:opacity-30"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="grid grid-cols-7 gap-1.5 text-center text-sm text-slate-500" aria-hidden="true">
              {WEEKDAYS.map((d) => (
                <span key={d.id}>{d.short}</span>
              ))}
            </div>
            {weeks.map((monday) => (
              <div key={monday} className="grid grid-cols-7 gap-1.5">
                {WEEKDAYS.map((weekday, i) => {
                  const day = addDays(monday, i);
                  if (monthOf(day) !== month) return <span key={day} />;
                  const done = stats.days.has(day);
                  const exam = plan?.examDate === day;
                  const planned = !done && isPlanned(day);
                  const mark = marks.get(day);
                  const status = exam ? ', examen' : done ? ', estudiado' : planned ? ', sesión prevista' : '';
                  return (
                    <button
                      key={day}
                      onClick={() => setSelected(day)}
                      aria-pressed={selected === day}
                      aria-current={day === today ? 'date' : undefined}
                      aria-label={`${longDate(day)}${status}${mark ? `. ${describeMark(day, mark)}` : ''}`}
                      className={`relative h-12 sm:h-14 flex items-center justify-center rounded-lg border-2 ${
                        exam
                          ? 'bg-rose-600 border-rose-600 text-white font-bold'
                          : done
                            ? 'bg-emerald-600 border-emerald-600 text-white font-bold'
                            : day === today
                              ? 'border-slate-900 dark:border-slate-300 font-bold'
                              : 'border-slate-200 dark:border-slate-800 text-slate-500'
                      } ${selected === day ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-slate-100 ring-offset-slate-50 dark:ring-offset-slate-950' : ''} ${partner === day ? 'outline-dashed outline-2 outline-offset-2 outline-slate-500' : ''}`}
                    >
                      {Number(day.slice(8))}
                      {planned && <span className="waymark absolute bottom-1 w-2.5 h-2.5" aria-hidden="true" />}
                      {mark && <MarkIcon mark={mark} className="absolute bottom-1 w-2.5 h-2.5" />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-500">
            <li className="inline-flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-emerald-600" aria-hidden="true" /> Estudiado
            </li>
            {plan && schedule.kind !== 'flexible' && (
              <li className="inline-flex items-center gap-2">
                <span className="waymark w-3 h-3" aria-hidden="true" /> Previsto
              </li>
            )}
            {legend.map(
              ({ label, mark }) =>
                mark && (
                  <li key={label} className="inline-flex items-center gap-2">
                    {mark.kind === 'missed' ? (
                      <MarkIcon mark={mark} className="w-3 h-3" />
                    ) : (
                      <span className="w-4 h-4 rounded bg-emerald-600 text-white flex items-center justify-center" aria-hidden="true">
                        <MarkIcon mark={mark} className="w-2.5 h-2.5" />
                      </span>
                    )}{' '}
                    {label}
                  </li>
                )
            )}
            {plan && (
              <li className="inline-flex items-center gap-2">
                <span className="w-4 h-4 rounded bg-rose-600" aria-hidden="true" /> Examen
              </li>
            )}
          </ul>
        </section>

        <section className="space-y-3" aria-live="polite">
          <h2 className="text-xl font-bold">{capitalize(longDate(selected))}</h2>
          {plan?.examDate === selected && <p className="font-bold">Día del examen</p>}
          {selectedMark && <p>{describeMark(selected, selectedMark)}</p>}
          {selectedSeconds >= 60 && <p>{formatDuration(selectedSeconds)} de estudio</p>}
          {activities.length > 0 && (
            <ul className="space-y-2">
              {activities.map((activity) => (
                <li key={activity} className="flex gap-2">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-500" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{activity}</span>
                </li>
              ))}
            </ul>
          )}
          {activities.length === 0 && selectedSeconds < 60 && plan?.examDate !== selected && selectedMark?.kind !== 'missed' && (
            <p className="text-slate-500">
              {stats.days.has(selected)
                ? 'Estudiaste este día.'
                : isPlanned(selected)
                  ? selected === today
                    ? 'Hoy toca sesión.'
                    : 'Sesión prevista.'
                  : selected > today
                    ? 'Día libre.'
                    : 'Sin estudio registrado.'}
            </p>
          )}
          {selected <= today && <ManualTimeEditor key={selected} day={selected} />}
        </section>
      </div>

      <section className="max-w-2xl space-y-4">
        <h2 className="text-xl font-bold">Tiempo por semana</h2>
        {stats.totalSeconds >= 60 && <WeekBars weeks={measuredWeeks} />}
        <p className="text-sm text-slate-500">
          Cuenta lo que haces entre «Empezar a estudiar» y «Terminar sesión», y lo que añadas a mano. El tiempo se para si pasas tres minutos sin
          tocar nada, y la sesión termina sola a la media hora.
          {stats.timedSince
            ? ` Se mide desde el ${shortDate(stats.timedSince)}; los días anteriores aparecen sin horas.`
            : ' Los días anteriores aparecen sin horas.'}
        </p>
      </section>
    </div>
  );
}
