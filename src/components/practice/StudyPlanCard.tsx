import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { SEVILLA_SESSIONS, daysUntil, forecastPlan } from '../../services/studyPlan';
import { todayISODate } from '../../services/sync';
import type { StartLevel } from '../../types';

const MINUTES = [30, 45, 60, 90, 120];
const LEVELS: { id: StartLevel; label: string }[] = [
  { id: 'A1', label: 'A1 o cero' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'Casi B1' }
];

const VERDICTS = {
  realista: { label: 'Ritmo realista', cls: 'text-emerald-700 dark:text-emerald-300' },
  justo: { label: 'Ritmo justo', cls: 'text-amber-700 dark:text-amber-300' },
  muy_justo: { label: 'Va muy justo', cls: 'text-rose-700 dark:text-rose-300' }
};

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
export function PlanForecastCard({ onEdit }: { onEdit: () => void }) {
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
      <p className="text-sm text-slate-500">
        Con {plan.minutesPerDay} min al día sumas unas {forecast.hoursAvailable} h y suelen hacer falta entre{' '}
        {forecast.hoursNeeded[0]} y {forecast.hoursNeeded[1]}.
        {forecast.verdict === 'muy_justo' &&
          ` Para llegar al mínimo necesitarías unos ${forecast.minutesNeeded} min al día o una fecha posterior.`}
        {forecast.unitsLeft > 0 &&
          ` Te quedan ${forecast.unitsLeft} unidades, unas ${String(forecast.unitsPerWeek).replace('.', ',')} por semana.`}
      </p>
      <button onClick={onEdit} className="min-h-[44px] font-semibold underline underline-offset-4">
        Cambiar fecha o ritmo
      </button>
    </section>
  );
}

export function PlanForm({ onDone }: { onDone: () => void }) {
  const { state, setStudyPlan, showToast } = useAppStore();
  const plan = state.studyPlan;
  const today = todayISODate();
  const [examDate, setExamDate] = useState(plan && daysUntil(plan.examDate) > 0 ? plan.examDate : '');
  const [minutesPerDay, setMinutesPerDay] = useState(plan?.minutesPerDay || 60);
  const [startLevel, setStartLevel] = useState<StartLevel>(plan?.startLevel || 'A2');
  const valid = Boolean(examDate) && daysUntil(examDate) > 0;

  const save = () => {
    setStudyPlan({ examDate, minutesPerDay, startLevel });
    showToast('Plan guardado');
    onDone();
  };

  return (
    <section className={CARD}>
      <div>
        <h2 className="text-2xl font-bold">Tu plan de estudio</h2>
        <p className="text-slate-600 dark:text-slate-300">
          Elige una fecha orientativa y cada día verás qué toca. Puedes cambiarla cuando quieras.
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
        <p className="font-bold">¿Cuánto tiempo tienes al día?</p>
        <div className="flex flex-wrap gap-2">
          {MINUTES.map((m) => (
            <button key={m} onClick={() => setMinutesPerDay(m)} className={chip(minutesPerDay === m)}>
              {m} min
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="font-bold">¿Qué nivel tienes ahora?</p>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <button key={l.id} onClick={() => setStartLevel(l.id)} className={chip(startLevel === l.id)}>
              {l.label}
            </button>
          ))}
        </div>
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
