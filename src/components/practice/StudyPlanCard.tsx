import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { activePlacement, placementLevel } from '../../services/placement';
import { SEVILLA_SESSIONS, forecastPlan, type PlanVerdict, type UnitPace } from '../../services/studyPlan';
import { WEEKDAYS, addDays, daysUntil, describeSchedule, isScheduled, scheduleOf, sessionsPerWeek } from '../../services/studySchedule';
import { formatDuration } from '../../services/studyStats';
import { todayISODate } from '../../services/sync';
import type { StartLevel, StudySchedule, UnitLevelResult } from '../../types';

const MINUTES = [30, 45, 60, 90, 120];
const LEVELS: { id: StartLevel; label: string }[] = [
  { id: 'A1', label: 'A1 o cero' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'Casi B1' }
];

const VERDICTS: Record<PlanVerdict, { label: string; cls: string }> = {
  buen_camino: { label: 'Vas por buen camino', cls: 'text-emerald-700 dark:text-emerald-300' },
  justo: { label: 'Vas justo de tiempo', cls: 'text-amber-700 dark:text-amber-300' },
  faltan_datos: { label: 'Aún faltan simulacros para saberlo', cls: '' },
  reforzar: { label: 'Hay módulos por debajo de 60', cls: 'text-amber-700 dark:text-amber-300' },
  acelerar: { label: 'A este ritmo no acabas las unidades', cls: 'text-rose-700 dark:text-rose-300' }
};

const PACES: Record<UnitPace, string> = {
  holgado: 'y vas con margen',
  justo: 'y vas justo',
  insuficiente: 'y no caben en tus sesiones: añade días o minutos, o elige otra fecha'
};

const listOf = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}` : items[0];

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function chip(active: boolean): string {
  return `px-4 py-2 min-h-[48px] rounded-xl font-semibold border-2 transition ${
    active
      ? 'bg-brand-600 text-white border-brand-600'
      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-900 dark:hover:border-brand-400'
  }`;
}

const CARD = 'p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4';

/** Fecha del examen y si da tiempo a llegar. */
export function PlanForecastCard({ onEdit, onOpenPlacement }: { onEdit: () => void; onOpenPlacement: () => void }) {
  const { state } = useAppStore();
  const plan = state.studyPlan;
  if (!plan) return null;

  const daysLeft = daysUntil(plan.examDate);
  if (daysLeft <= 0) {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-bold">{daysLeft === 0 ? 'Hoy es tu examen. ¡Viel Erfolg!' : 'La fecha de tu examen ya pasó'}</h2>
        <button onClick={onEdit} className="min-h-[52px] px-5 rounded-xl bg-brand-600 text-white font-bold">
          Elegir otra fecha
        </button>
      </section>
    );
  }

  const forecast = forecastPlan(plan, state);
  const verdict = VERDICTS[forecast.verdict];
  const session = SEVILLA_SESSIONS.find((s) => s.date === plan.examDate);
  return (
    <section className="space-y-2">
      <h2 className="text-xl font-bold">
        {daysLeft === 1 ? 'Falta 1 día' : `Faltan ${daysLeft} días`}
      </h2>
      <p>
        Examen el {formatDate(plan.examDate)}
        {session ? `, en Sevilla. ${session.registration}` : '.'}
      </p>
      <p className={`font-bold ${verdict.cls}`}>{verdict.label}</p>
      <ul className="space-y-1">
        <li>
          {forecast.unitsLeft > 0
            ? `Unidades: te quedan ${forecast.unitsLeft}${
                forecast.reviewsLeft > 0 ? ` (${forecast.reviewsLeft} solo de repaso)` : ''
              }, ${
                forecast.unitsPerWeek <= 1 ? 'una' : `unas ${String(forecast.unitsPerWeek).replace('.', ',')}`
              } por semana, ${PACES[forecast.pace]}.`
            : 'Unidades: todas completadas.'}
        </li>
        <li>
          {forecast.weakModules.length > 0 && `Simulacros: refuerza ${listOf(forecast.weakModules)}. `}
          {forecast.untestedModules.length === 4
            ? 'Simulacros: aún no has hecho ninguno.'
            : forecast.untestedModules.length > 0
              ? `${forecast.weakModules.length > 0 ? 'Te' : 'Simulacros: te'} falta probar ${listOf(forecast.untestedModules)}.`
              : forecast.weakModules.length === 0 && 'Simulacros: 60 o más en los cuatro módulos.'}
        </li>
      </ul>
      <p className="text-sm text-slate-500">
        Te quedan {forecast.sessionsLeft} sesiones de {plan.minutesPerDay} min, {describeSchedule(scheduleOf(plan))}: unas{' '}
        {forecast.hoursAvailable} h. {forecast.hoursDone >= 1 / 60 && `Llevas ${formatDuration(forecast.hoursDone * 3600)}. `}
        Como referencia, desde tu nivel suelen hacer falta de {forecast.hoursReference[0]} a {forecast.hoursReference[1]} horas de
        clase.
      </p>
      <div className="flex flex-col items-start">
        <button onClick={onEdit} className="min-h-[44px] font-semibold underline underline-offset-4">
          Cambiar fecha, días o tiempo
        </button>
        {!activePlacement(state) && plan.startLevel !== 'B1' && (
          <button onClick={onOpenPlacement} className="min-h-[44px] text-left font-semibold underline underline-offset-4">
            Prueba de nivel: ver qué unidades te puedes saltar
          </button>
        )}
      </div>
    </section>
  );
}

const SCHEDULE_OPTIONS: { kind: StudySchedule['kind']; label: string; detail: string }[] = [
  { kind: 'daily', label: 'Todos los días', detail: 'Siete días por semana' },
  { kind: 'alternate', label: 'Un día sí y otro no', detail: 'Para alternar con otra actividad' },
  { kind: 'weekdays', label: 'Días fijos', detail: 'Eliges cuáles, por ejemplo lunes y jueves' },
  { kind: 'flexible', label: 'Varios días por semana', detail: 'Decides sobre la marcha qué días' }
];

export function PlanForm({ onDone, onOpenPlacement }: { onDone: () => void; onOpenPlacement: () => void }) {
  const { state, setStudyPlan, setPlacement, showToast } = useAppStore();
  const plan = state.studyPlan;
  const placement = activePlacement(state);
  const today = todayISODate();
  const [examDate, setExamDate] = useState(plan && daysUntil(plan.examDate) > 0 ? plan.examDate : '');
  const [minutesPerDay, setMinutesPerDay] = useState(plan?.minutesPerDay || 60);
  const [startLevel, setStartLevel] = useState<StartLevel>(
    plan?.startLevel || (placement ? placementLevel(placement.units) : 'A2')
  );
  const saved = scheduleOf(plan);
  const [kind, setKind] = useState<StudySchedule['kind']>(saved.kind);
  const [startsToday, setStartsToday] = useState(saved.kind !== 'alternate' || isScheduled(saved, today));
  const [weekdays, setWeekdays] = useState<number[]>(saved.kind === 'weekdays' ? saved.days : []);
  const [perWeek, setPerWeek] = useState(saved.kind === 'flexible' ? saved.perWeek : 3);

  const schedule: StudySchedule =
    kind === 'alternate'
      ? { kind, startDate: startsToday ? today : addDays(today, 1) }
      : kind === 'weekdays'
        ? { kind, days: weekdays }
        : kind === 'flexible'
          ? { kind, perWeek }
          : { kind };
  const weeklyHours = Math.round((sessionsPerWeek(schedule) * minutesPerDay) / 6) / 10;
  const hasDays = kind !== 'weekdays' || weekdays.length > 0;
  const valid = Boolean(examDate) && daysUntil(examDate) > 0 && hasDays;

  const toggleWeekday = (day: number) =>
    setWeekdays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));

  const store = () => setStudyPlan({ examDate, minutesPerDay, startLevel, schedule });

  const save = () => {
    store();
    showToast('Plan guardado');
    onDone();
  };

  // Lo elegido hasta ahora no se pierde al pasar a la prueba.
  const openPlacement = () => {
    if (valid) store();
    onOpenPlacement();
  };

  const levelUnits = (result: UnitLevelResult) =>
    Object.values(placement?.units || {}).filter((r) => r === result).length;

  return (
    <section className={CARD}>
      <div>
        <h2 className="text-2xl font-bold">Tu plan de estudio</h2>
        <p className="text-slate-600 dark:text-slate-300">
          Elige una fecha orientativa y qué días estudias, y verás qué toca en cada sesión. Puedes cambiarla cuando quieras.
        </p>
      </div>

      <div className="space-y-2">
        <p className="font-bold">¿Cuándo es el examen?</p>
        {SEVILLA_SESSIONS.filter((s) => s.date > today).map((s) => (
          <button key={s.date} onClick={() => setExamDate(s.date)} className={`w-full text-left ${chip(examDate === s.date)}`}>
            Sevilla, {s.label}
            <span className={`block text-xs font-normal ${examDate === s.date ? 'text-white dark:text-ink' : 'text-slate-600 dark:text-slate-400'}`}>
              {s.registration}
            </span>
          </button>
        ))}
        <label className="flex items-center justify-between gap-3 text-sm">
          Otra fecha
          <input
            type="date"
            min={today}
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </label>
      </div>

      <div className="space-y-2">
        <p className="font-bold">¿Qué días estudias?</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {SCHEDULE_OPTIONS.map((o) => (
            <button
              key={o.kind}
              onClick={() => setKind(o.kind)}
              aria-pressed={kind === o.kind}
              className={`w-full text-left ${chip(kind === o.kind)}`}
            >
              {o.label}
              <span className={`block text-xs font-normal ${kind === o.kind ? 'text-white dark:text-ink' : 'text-slate-600 dark:text-slate-400'}`}>
                {o.detail}
              </span>
            </button>
          ))}
        </div>
        {kind === 'alternate' && (
          <div className="space-y-2 pt-1">
            <p className="text-sm">¿Cuándo es tu próxima sesión?</p>
            <div className="flex gap-2">
              <button onClick={() => setStartsToday(true)} aria-pressed={startsToday} className={chip(startsToday)}>
                Hoy
              </button>
              <button onClick={() => setStartsToday(false)} aria-pressed={!startsToday} className={chip(!startsToday)}>
                Mañana
              </button>
            </div>
          </div>
        )}
        {kind === 'weekdays' && (
          <div className="grid grid-cols-7 gap-1.5 pt-1">
            {WEEKDAYS.map((d) => (
              <button
                key={d.id}
                onClick={() => toggleWeekday(d.id)}
                aria-label={d.name}
                aria-pressed={weekdays.includes(d.id)}
                className={`${chip(weekdays.includes(d.id))} !px-0`}
              >
                {d.short}
              </button>
            ))}
          </div>
        )}
        {kind === 'flexible' && (
          <div className="grid grid-cols-6 gap-1.5 pt-1">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                onClick={() => setPerWeek(n)}
                aria-label={n === 1 ? '1 día por semana' : `${n} días por semana`}
                aria-pressed={perWeek === n}
                className={`${chip(perWeek === n)} !px-0`}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <p className="font-bold">¿Cuánto dura cada sesión?</p>
        <div className="flex flex-wrap gap-2">
          {MINUTES.map((m) => (
            <button key={m} onClick={() => setMinutesPerDay(m)} className={chip(minutesPerDay === m)}>
              {m} min
            </button>
          ))}
        </div>
        {hasDays && (
          <p className="text-sm text-slate-500">Son unas {String(weeklyHours).replace('.', ',')} horas por semana.</p>
        )}
      </div>

      <div className="space-y-2">
        <p className="font-bold">¿Qué nivel tienes ahora?</p>
        {placement ? (
          <>
            <p>
              Según tu prueba de nivel, de las unidades de A1 y A2 tienes {levelUnits('study')} para estudiar,{' '}
              {levelUnits('review')} para repasar y {levelUnits('skip')} que te puedes saltar.
            </p>
            <div className="flex flex-wrap gap-x-6">
              <button onClick={openPlacement} className="min-h-[44px] font-semibold underline underline-offset-4">
                Repetir la prueba
              </button>
              <button onClick={() => setPlacement({})} className="min-h-[44px] font-semibold underline underline-offset-4">
                Elegir el nivel a mano
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((l) => (
                <button key={l.id} onClick={() => setStartLevel(l.id)} className={chip(startLevel === l.id)}>
                  {l.label}
                </button>
              ))}
            </div>
            <button onClick={openPlacement} className="min-h-[44px] text-left font-semibold underline underline-offset-4">
              No lo sé, hacer la prueba de nivel
            </button>
          </>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={onDone} className="flex-1 min-h-[56px] px-5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold">
          Cancelar
        </button>
        <button
          disabled={!valid}
          onClick={save}
          className="flex-1 min-h-[56px] px-5 rounded-xl bg-brand-600 text-white font-bold disabled:opacity-40"
        >
          Guardar plan
        </button>
      </div>
    </section>
  );
}
