import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, Trash2, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { COURSE_UNITS } from '../data/units';
import { isUnitSkipped } from '../services/placement';
import { pendingUnits } from '../services/studyPlan';
import { todayISODate } from '../services/sync';
import { EXTRA_SESSION, POSTPONED_SESSION, addDays, daysUntil, isDayMarker, isScheduled, keepsStreak, scheduleOf, toDate, todayStatus } from '../services/studySchedule';
import { ERROR_CATEGORY_LABELS, type ErrorCategory, type PlanTarget, type PlanTask, type TabId } from '../types';
import { PlanForecastCard, PlanForm } from './practice/StudyPlanCard';
import { ExpressSessionModal } from './ExpressSessionModal';
import { German } from './German';
import { ElevationProfile } from './ElevationProfile';
import { WeekSummary } from './WeekSummary';

interface Props {
  onNavigate: (tab: TabId) => void;
  onOpenFundamentals?: () => void;
  onOpenUnit: (unitId: string) => void;
  /** Sin unidad, el repaso que mezcla varias. */
  onReview: (unitId?: string) => void;
}

export function DashboardView({ onNavigate, onOpenFundamentals, onOpenUnit, onReview }: Props) {
  const { state, dueCards, dueErrors, todayPlan, togglePlanTask, showToast, resolveError, deleteError, convertErrorToCard } =
    useAppStore();

  const [session, setSession] = useState<'express' | 'errors' | null>(null);
  const [editingPlan, setEditingPlan] = useState(false);
  const [catFilter, setCatFilter] = useState<ErrorCategory | 'ALL'>('ALL');

  const completedUnits = useMemo(
    () => COURSE_UNITS.filter((u) => state.unitProgress[u.id]?.completed).length,
    [state.unitProgress]
  );

  // Lo guardado es del último día de estudio: solo vale si ese día fue hoy (o si no se ha saltado ninguna sesión, para la racha).
  const today = todayISODate();
  const todayReviewed = state.lastStudyDate === today ? state.todayReviewed : 0;
  const streakDays = keepsStreak(state.lastStudyDate, state.studyPlan, today) ? state.streakDays : 0;

  const streakUnit =
    scheduleOf(state.studyPlan).kind === 'daily'
      ? streakDays === 1 ? 'día seguido' : 'días seguidos'
      : streakDays === 1 ? 'sesión' : 'sesiones sin fallar';
  const streakText = streakDays > 0 ? `Llevas ${streakDays} ${streakUnit}. ` : '';

  const modules = (
    [
      ['lesen', 'Lesen'],
      ['hoeren', 'Hören'],
      ['schreiben', 'Schreiben'],
      ['sprechen', 'Sprechen']
    ] as const
  ).map(([id, label]) => {
    const attempts = state.examHistory.filter((a) => a.module === id);
    return { id, label, best: attempts.length ? Math.max(...attempts.map((a) => a.percentage)) : null };
  });
  // Se sigue desde el nivel indicado en el plan o en la prueba; lo anterior queda para después.
  const nextUnit =
    pendingUnits(state, state.studyPlan?.startLevel || 'A1')[0] ||
    COURSE_UNITS.find((u) => !state.unitProgress[u.id]?.completed && !isUnitSkipped(state, u.id));
  const skippedUnits = COURSE_UNITS.filter((u) => isUnitSkipped(state, u.id)).length;
  // De dónde sale el total: solo hace falta explicarlo si hay unidades que ya sabía.
  const unitsBreakdown =
    skippedUnits === 0
      ? ''
      : completedUnits === 0
        ? `: ya ${skippedUnits === 1 ? 'la' : 'las'} sabías`
        : `: ${completedUnits} ${completedUnits === 1 ? 'hecha' : 'hechas'} y ${skippedUnits} que ya sabías`;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [editingPlan]);

  const openTarget = (target: PlanTarget) => {
    if (target.view === 'errors') setSession('errors');
    else if (target.view === 'unit') onOpenUnit((target as { unitId: string }).unitId);
    else if (target.view === 'review') onReview((target as { unitId?: string }).unitId);
    else onNavigate(target.view);
  };

  // Con plan manda su lista. Sin fecha de examen, una propuesta sencilla para hoy.
  const planActive = Boolean(state.studyPlan) && daysUntil(state.studyPlan!.examDate) > 0;
  const schedule = scheduleOf(state.studyPlan);
  const status = todayStatus(state, today);
  const restDay = planActive && status.rest;
  const nextDate = status.rest ? status.nextDate : '';
  const nextLabel =
    nextDate === addDays(today, 1)
      ? 'mañana'
      : nextDate && `el ${toDate(nextDate).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}`;

  // Estudiar un día de más o aplazar una sesión no mueve las siguientes.
  const studyToday = () => togglePlanTask(EXTRA_SESSION);
  const postpone = () => {
    togglePlanTask(POSTPONED_SESSION);
    showToast('Sesión pasada a mañana');
  };

  const cardsToday = Math.min(dueCards.length, 25);
  const suggestion: PlanTask[] = [];
  if (dueErrors.length > 0) {
    suggestion.push({
      id: 'errors',
      title: 'Repasa tus errores',
      detail: `${dueErrors.length} por repasar`,
      minutes: 5,
      target: { view: 'errors' },
      done: false
    });
  }
  if (cardsToday > 0) {
    suggestion.push({
      id: 'cards',
      title: `Repasa ${cardsToday} ${cardsToday === 1 ? 'tarjeta' : 'tarjetas'}`,
      detail: 'Las que te tocan hoy',
      minutes: Math.max(2, Math.round(cardsToday / 3)),
      target: { view: 'flashcards' },
      done: false
    });
  }
  if (nextUnit) {
    suggestion.push({
      id: 'unit',
      title: nextUnit.title,
      detail: `Curso, ${nextUnit.code}`,
      minutes: nextUnit.estimatedMin,
      target: { view: 'unit', unitId: nextUnit.id },
      done: false
    });
  }
  suggestion.push({
    id: 'gym',
    title: 'Practica 10 frases',
    detail: 'Orden, huecos y errores típicos',
    minutes: 8,
    target: { view: 'gym' },
    done: false
  });
  const tasks = planActive ? todayPlan : suggestion;
  // Solo la sesión que toca hoy: la que ya viene de ayer no se vuelve a aplazar.
  const canPostpone =
    planActive &&
    schedule.kind === 'alternate' &&
    isScheduled(schedule, today) &&
    !state.dailyLog?.[today]?.some(isDayMarker) &&
    !tasks.some((t) => t.done);
  const nextTask = tasks.find((t) => !t.done);
  const minutesLeft = tasks.reduce((sum, t) => sum + (t.done ? 0 : t.minutes), 0);

  const filteredErrors = state.errorLog.filter((e) => catFilter === 'ALL' || e.category === catFilter);

  if (editingPlan) {
    return (
      <div className="max-w-2xl animate-fade-up">
        <PlanForm onDone={() => setEditingPlan(false)} onOpenPlacement={() => onNavigate('placement')} />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-12 animate-fade-up">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-16">
          <section className="min-w-0 space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">
                {restDay ? 'Hoy no toca alemán' : nextTask ? `Hoy, ${minutesLeft} minutos` : 'Por hoy, hecho'}
              </h1>
              <p className="text-slate-500">
                {streakText}
                {restDay ? `Tu próxima sesión es ${nextLabel}. ` : ''}
                {todayReviewed > 0
                  ? `Hoy has respondido ${todayReviewed}.`
                  : nextTask
                    ? 'Empieza por el cartel amarillo.'
                    : ''}
              </p>
            </div>
            <ol className="space-y-2">
              {tasks.map((task) => (
                <li key={task.id} className="flex items-center gap-2">
                  {planActive && (
                    <button
                      onClick={() => togglePlanTask(task.id)}
                      aria-pressed={task.done}
                      aria-label={
                        task.done ? `Marcar «${task.title}» como pendiente` : `Marcar «${task.title}» como hecha`
                      }
                      className="shrink-0 w-11 h-11 -ml-2 flex items-center justify-center"
                    >
                      <span
                        className={`w-7 h-7 flex items-center justify-center border-2 rounded-lg ${
                          task.done
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-400 dark:border-slate-500'
                        }`}
                      >
                        {task.done && <Check className="w-5 h-5" />}
                      </span>
                    </button>
                  )}
                  <button
                    onClick={() => openTarget(task.target)}
                    className={`signpost min-w-0 ${task === nextTask ? 'is-next' : ''} ${task.done ? 'opacity-50' : ''}`}
                  >
                    <span>
                      <span className="flex-1 min-w-0 flex flex-col">
                        <strong className={`text-lg break-words ${task.done ? 'line-through' : ''}`}>{task.title}</strong>
                        <span className="text-sm">{task.detail}</span>
                      </span>
                      <strong className="shrink-0">{task.minutes} min</strong>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            {restDay && (
              <button
                onClick={studyToday}
                className="min-h-[52px] mr-3 px-5 rounded-xl bg-brand-600 text-white font-bold"
              >
                Estudiar hoy de todos modos
              </button>
            )}
            <button
              onClick={() => setSession('express')}
              className="min-h-[52px] inline-flex items-center gap-2.5 px-5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold"
            >
              <Zap className="w-5 h-5" />
              {restDay ? 'Solo 5 minutos' : 'Solo tengo 5 minutos'}
            </button>
            {canPostpone && (
              <button onClick={postpone} className="block min-h-[44px] font-semibold underline underline-offset-4">
                Hoy no puedo, pasarla a mañana
              </button>
            )}
          </section>

          <div className="space-y-10">
            <WeekSummary onOpen={() => onNavigate('progress')} />
            {state.studyPlan ? (
              <PlanForecastCard onEdit={() => setEditingPlan(true)} onOpenPlacement={() => onNavigate('placement')} />
            ) : (
              <section className="space-y-3">
                <h2 className="text-xl font-bold">¿Cuándo es tu examen?</h2>
                <p className="text-slate-500">
                  Elige la fecha y los días que estudias, y verás qué te toca en cada sesión. Puedes cambiarla cuando quieras.
                </p>
                <button
                  onClick={() => setEditingPlan(true)}
                  className="min-h-[52px] px-5 rounded-xl bg-brand-600 text-white font-bold"
                >
                  Hacer mi plan
                </button>
              </section>
            )}
            <section className="space-y-5">
              <h2 className="text-xl font-bold">Tu mejor nota</h2>
              {modules.map((m) => (
                <button
                  key={m.id}
                  onClick={() => onNavigate('simulator')}
                  className="group block w-full text-left space-y-1.5"
                >
                  <span className="flex justify-between gap-3">
                    <strong lang="de" className="group-hover:underline underline-offset-4">
                      {m.label}
                    </strong>
                    <span className={m.best === null ? 'text-slate-500' : 'font-bold'}>{m.best ?? 'Sin hacer'}</span>
                  </span>
                  <span className="relative block h-3 bg-slate-200 dark:bg-slate-800">
                    <span
                      className={`block h-full ${(m.best ?? 0) >= 60 ? 'bg-emerald-600' : 'bg-sign'}`}
                      style={{ width: `${m.best ?? 0}%` }}
                    />
                    <span className="absolute -inset-y-1 left-[60%] w-[3px] bg-rose-600" />
                  </span>
                </button>
              ))}
              <p className="flex items-center gap-2 text-sm text-slate-500">
                <span className="w-[3px] h-4 bg-rose-600" aria-hidden="true" /> 60, el mínimo para aprobar
              </p>
            </section>
          </div>
        </div>

        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="text-xl font-bold">El camino al B1</h2>
            <span className="text-slate-500">
              Has superado {completedUnits + skippedUnits} de {COURSE_UNITS.length} unidades{unitsBreakdown}
            </span>
          </div>
          <ElevationProfile
            units={COURSE_UNITS.map((u) => ({ code: u.code, done: Boolean(state.unitProgress[u.id]?.completed) || isUnitSkipped(state, u.id) }))}
            currentCode={nextUnit?.code}
          />
          <div className="flex flex-wrap gap-x-8">
            <button
              onClick={() => (onOpenFundamentals ? onOpenFundamentals() : onNavigate('course'))}
              className="min-h-[44px] inline-flex items-center gap-2 font-semibold underline underline-offset-4"
            >
              Fundamentos: der, die, das y orden de la frase <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('vocab')}
              className="min-h-[44px] inline-flex items-center gap-2 font-semibold underline underline-offset-4"
            >
              Vocabulario por temas <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        <section className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h2 className="text-xl font-bold">Tus fallos</h2>
            <span className="text-slate-500">{dueErrors.length} por repasar hoy</span>
          </div>

          {dueErrors.length > 0 && (
            <button
              onClick={() => setSession('errors')}
              className="min-h-[56px] px-6 inline-flex items-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold"
            >
              Repasar mis errores <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {state.errorLog.length > 0 && (
            <div role="group" aria-label="Tipo de fallo" className="flex gap-2 overflow-x-auto no-scrollbar">
              {(['ALL', ...Object.keys(ERROR_CATEGORY_LABELS)] as (ErrorCategory | 'ALL')[]).map((cat) => {
                const count = cat === 'ALL' ? 0 : state.errorLog.filter((e) => e.category === cat).length;
                if (cat !== 'ALL' && count === 0) return null;
                return (
                  <button
                    key={cat}
                    onClick={() => setCatFilter(cat)}
                    aria-pressed={catFilter === cat}
                    className={`shrink-0 min-h-[44px] px-4 rounded-xl border-2 font-semibold ${
                      catFilter === cat
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {cat === 'ALL' ? 'Todos' : `${ERROR_CATEGORY_LABELS[cat].label} (${count})`}
                  </button>
                );
              })}
            </div>
          )}

          {filteredErrors.length === 0 ? (
            <p className="text-slate-500">Aquí aparecerá lo que falles al practicar, para repasarlo.</p>
          ) : (
            <ul className="border-b border-slate-200 dark:border-slate-800">
              {filteredErrors.slice(0, 12).map((err) => (
                <li
                  key={err.id}
                  className={`py-5 border-t border-slate-200 dark:border-slate-800 space-y-3 ${err.resolved ? 'opacity-60' : ''}`}
                >
                  <div className="space-y-1">
                    <p className="text-sm text-slate-500">
                      {ERROR_CATEGORY_LABELS[err.category].label}, {err.source}
                    </p>
                    <p className="font-semibold">{err.prompt}</p>
                    <p lang="de" className="text-rose-600 dark:text-rose-300 line-through">
                      {err.userAnswer}
                    </p>
                    <p className="text-lg font-semibold">
                      <German>{err.correctAnswer}</German>
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">{err.explanation}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 text-sm font-semibold">
                    <button
                      onClick={() => resolveError(err.id)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                    >
                      <Check className="w-4 h-4" /> {err.resolved ? 'Dominado' : 'Ya lo domino'}
                    </button>
                    <button
                      onClick={() => convertErrorToCard(err.id)}
                      disabled={err.convertedToCard}
                      className="min-h-[44px] inline-flex items-center gap-1.5 hover:underline underline-offset-4 disabled:no-underline"
                    >
                      {err.convertedToCard ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      {err.convertedToCard ? 'Ya es tarjeta' : 'Crear tarjeta'}
                    </button>
                    <button
                      onClick={() => deleteError(err.id)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-slate-500 hover:underline underline-offset-4"
                    >
                      <Trash2 className="w-4 h-4" /> Borrar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {session && <ExpressSessionModal open errorsOnly={session === 'errors'} onClose={() => setSession(null)} />}
    </>
  );
}
