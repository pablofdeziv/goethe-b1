import React, { useMemo, useState } from 'react';
import {
  Zap,
  Flame,
  BookOpen,
  Layers,
  Headphones,
  PenTool,
  Mic,
  FileText,
  Plus,
  Check,
  Trash2,
  AlertTriangle,
  Compass,
  BookMarked
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { COURSE_UNITS } from '../data/units';
import { isCardMastered } from '../services/srs';
import { todayISODate, yesterdayISODate } from '../services/sync';
import { ERROR_CATEGORY_LABELS, type ErrorCategory, type TabId } from '../types';
import { ExpressSessionModal } from './ExpressSessionModal';

interface Props {
  onNavigate: (tab: TabId) => void;
  onOpenFundamentals?: () => void;
}

export function DashboardView({ onNavigate, onOpenFundamentals }: Props) {
  const {
    state,
    allCards,
    dueCards,
    resolveError,
    deleteError,
    convertErrorToCard
  } = useAppStore();

  const [expressOpen, setExpressOpen] = useState(false);
  const [catFilter, setCatFilter] = useState<ErrorCategory | 'ALL'>('ALL');

  const masteredCount = useMemo(
    () => allCards.filter((c) => isCardMastered(state.srsStates[c.id])).length,
    [allCards, state.srsStates]
  );

  const completedUnits = useMemo(
    () => COURSE_UNITS.filter((u) => state.unitProgress[u.id]?.completed).length,
    [state.unitProgress]
  );

  // Lo guardado es del último día de estudio: solo vale si ese día fue hoy (o ayer, para la racha).
  const today = todayISODate();
  const todayReviewed = state.lastStudyDate === today ? state.todayReviewed : 0;
  const streakDays =
    state.lastStudyDate === today || state.lastStudyDate === yesterdayISODate() ? state.streakDays : 0;

  const bestModuleScore = (mod: 'lesen' | 'hoeren' | 'schreiben' | 'sprechen') => {
    const attempts = state.examHistory.filter((a) => a.module === mod);
    if (!attempts.length) return 0;
    return Math.max(...attempts.map((a) => a.percentage));
  };

  const modules = [
    {
      label: 'Gramática A1–B1',
      value: `${completedUnits}/${COURSE_UNITS.length}`,
      pct: Math.round((completedUnits / COURSE_UNITS.length) * 100),
      icon: BookOpen,
      color: 'bg-blue-600',
      tab: 'course' as TabId
    },
    {
      label: 'Flashcards',
      value: `${masteredCount}/${allCards.length}`,
      pct: allCards.length ? Math.round((masteredCount / allCards.length) * 100) : 0,
      icon: Layers,
      color: 'bg-emerald-600',
      tab: 'flashcards' as TabId
    },
    {
      label: 'Lesen',
      value: `${bestModuleScore('lesen')}%`,
      pct: bestModuleScore('lesen'),
      icon: FileText,
      color: 'bg-sky-600',
      tab: 'simulator' as TabId
    },
    {
      label: 'Hören',
      value: `${bestModuleScore('hoeren')}%`,
      pct: bestModuleScore('hoeren'),
      icon: Headphones,
      color: 'bg-indigo-600',
      tab: 'simulator' as TabId
    },
    {
      label: 'Schreiben',
      value: `${bestModuleScore('schreiben')}%`,
      pct: bestModuleScore('schreiben'),
      icon: PenTool,
      color: 'bg-violet-600',
      tab: 'simulator' as TabId
    },
    {
      label: 'Sprechen',
      value: `${bestModuleScore('sprechen')}%`,
      pct: bestModuleScore('sprechen'),
      icon: Mic,
      color: 'bg-rose-600',
      tab: 'simulator' as TabId
    }
  ];

  const filteredErrors = state.errorLog.filter(
    (e) => catFilter === 'ALL' || e.category === catFilter
  );

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Hero CTA: Sesión Exprés de 5 min */}
      <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-brand-700 via-brand-600 to-indigo-700 text-white shadow-lg shadow-brand-900/15">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              Racha: {streakDays} {streakDays === 1 ? 'día' : 'días'} · Hoy: {todayReviewed}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Listo para tu Goethe B1
            </h1>
            <p className="text-sm text-blue-100 max-w-md">
              Tienes <strong>{dueCards.length} flashcards pendientes</strong> y{' '}
              <strong>{state.errorLog.filter((e) => !e.resolved).length} fallos activos</strong> por repasar.
            </p>
          </div>
          <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-2xl bg-swiss-500 items-center justify-center shadow-inner" title="Con notas de Suiza">
            <div className="relative w-6 h-6">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-white rounded-sm" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-2 bg-white rounded-sm" />
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={() => setExpressOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-white text-brand-700 font-extrabold text-base shadow-sm hover:bg-blue-50 active:scale-[0.99] transition"
          >
            <Zap className="w-5 h-5 fill-brand-600" />
            Sesión Exprés de 5 min
          </button>
          <button
            onClick={() => onNavigate('gym')}
            className="sm:w-auto py-3.5 px-5 rounded-2xl bg-white/15 hover:bg-white/25 font-bold text-sm transition"
          >
            Ir al Gimnasio →
          </button>
        </div>
      </div>

      {/* Quick access to Fundamentos & Vocabulario por Tópicos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={() => (onOpenFundamentals ? onOpenFundamentals() : onNavigate('course'))}
          className="text-left p-4 rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 dark:from-rose-950/30 dark:to-orange-950/20 border border-rose-200/80 dark:border-rose-900/50 hover:border-rose-400 transition flex items-center gap-3.5"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold">Fundamentos: der/die/das y Satzbau</p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate">Wortarten, Declinación, Camaleón y Entrenador</p>
          </div>
        </button>
        <button
          onClick={() => onNavigate('vocab')}
          className="text-left p-4 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/20 border border-teal-200/80 dark:border-teal-900/50 hover:border-teal-400 transition flex items-center gap-3.5"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
            <BookMarked className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold">Vocabulario por Tópicos (17 bloques)</p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate">Frases reales, notas CH y mini-quiz contextual</p>
          </div>
        </button>
      </div>

      {/* Progreso por módulo */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold tracking-tight">Progreso por módulo</h2>
          <span className="text-xs text-slate-500">Objetivo Goethe: ≥ 60%</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.label}
                onClick={() => onNavigate(m.tab)}
                className="text-left p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-700 transition shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-xl ${m.color} text-white flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-extrabold">{m.value}</span>
                </div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {m.label}
                </p>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${m.color} rounded-full transition-all duration-500`}
                    style={{ width: `${Math.max(m.pct, 2)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Registro de Errores Activo */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold tracking-tight flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-500" />
            Registro de Errores Activo
          </h2>
          <span className="text-xs text-slate-500">{filteredErrors.length} registros</span>
        </div>

        {/* Category chips */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setCatFilter('ALL')}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition ${
              catFilter === 'ALL'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            Todos
          </button>
          {(Object.keys(ERROR_CATEGORY_LABELS) as ErrorCategory[]).map((cat) => {
            const meta = ERROR_CATEGORY_LABELS[cat];
            const count = state.errorLog.filter((e) => e.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setCatFilter(cat)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                  catFilter === cat
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {meta.short} · {meta.label.split(' ')[0]} {count > 0 ? `(${count})` : ''}
              </button>
            );
          })}
        </div>

        {filteredErrors.length === 0 ? (
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-1">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Sin fallos registrados en esta categoría
            </p>
            <p className="text-xs text-slate-500">
              Cada fallo en el Gimnasio, Sesión Exprés o Simulador se clasifica automáticamente aquí.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredErrors.slice(0, 12).map((err) => {
              const meta = ERROR_CATEGORY_LABELS[err.category];
              return (
                <div
                  key={err.id}
                  className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border transition ${
                    err.resolved
                      ? 'border-emerald-200 dark:border-emerald-900/50 opacity-70'
                      : 'border-slate-200/80 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${meta.color}`}>
                        {meta.short} · {meta.label}
                      </span>
                      <span className="text-[11px] text-slate-500">{err.source}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => resolveError(err.id)}
                        className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-emerald-600"
                        title="Marcar dominado"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteError(err.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-500"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-semibold mb-1">{err.prompt}</p>
                  <div className="text-xs space-y-0.5 mb-2">
                    <p className="text-rose-600 dark:text-rose-400 line-through">{err.userAnswer}</p>
                    <p className="text-emerald-700 dark:text-emerald-400 font-semibold">{err.correctAnswer}</p>
                    <p className="text-slate-500 dark:text-slate-400">{err.explanation}</p>
                  </div>
                  <button
                    onClick={() => convertErrorToCard(err.id)}
                    disabled={err.convertedToCard}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition ${
                      err.convertedToCard
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 hover:bg-brand-100'
                    }`}
                  >
                    {err.convertedToCard ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Ya en Flashcards
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> Convertir en Flashcard
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {expressOpen && <ExpressSessionModal open={expressOpen} onClose={() => setExpressOpen(false)} />}
    </div>
  );
}
