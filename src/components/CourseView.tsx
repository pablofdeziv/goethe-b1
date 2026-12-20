import React, { useEffect, useState } from 'react';
import { Volume2, Dumbbell, CheckCircle2, ChevronLeft, Clock, Flag, AlertTriangle, Compass } from 'lucide-react';
import { COURSE_UNITS, GRAMMAR_A1_UNITS, GRAMMAR_A2_UNITS, GRAMMAR_B1_UNITS } from '../data/units';
import { useAppStore } from '../store/useAppStore';
import type { CourseUnit, DrillMode, LevelFilter } from '../types';
import { FundamentalsView } from './FundamentalsView';

type CourseTab = 'A1' | 'A2' | 'B1' | 'fundamentals';

interface Props {
  onDrillUnit: (unitId: string, level: LevelFilter, mode?: DrillMode) => void;
  onOpenSettings: () => void;
  initialSubTab?: CourseTab;
}

export function CourseView({ onDrillUnit, onOpenSettings, initialSubTab }: Props) {
  const { state, speak, markUnitStudied, showToast } = useAppStore();
  const [courseTab, setCourseTab] = useState<CourseTab>(initialSubTab || 'B1');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubTab) {
      setCourseTab(initialSubTab);
      setSelectedId(null);
    }
  }, [initialSubTab]);

  const selectedUnit: CourseUnit | undefined = COURSE_UNITS.find((u) => u.id === selectedId);

  const levelCounts = (units: CourseUnit[]) => {
    const done = units.filter((u) => state.unitProgress[u.id]?.completed).length;
    return { done, total: units.length, pct: units.length ? Math.round((done / units.length) * 100) : 0 };
  };

  if (selectedUnit) {
    const progress = state.unitProgress[selectedUnit.id];
    const isCompleted = Boolean(progress?.completed);

    return (
      <div className="space-y-5 animate-fade-up">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600"
          >
            <ChevronLeft className="w-4 h-4" />
            Volver a {selectedUnit.cefrLevel || courseTab}
          </button>
          <button
            onClick={() => {
              markUnitStudied(selectedUnit.id, !isCompleted);
              showToast(!isCompleted ? 'Unidad marcada como completada' : 'Unidad desmarcada');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition ${
              isCompleted
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isCompleted ? 'Completada' : 'Marcar hecha'}
          </button>
        </div>

        {/* Unit header */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-brand-600 text-white">
              {selectedUnit.code}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {selectedUnit.cefrLevel || selectedUnit.level}
            </span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {selectedUnit.estimatedMin} min
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">{selectedUnit.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{selectedUnit.subtitle}</p>
          <button
            onClick={() => onDrillUnit(selectedUnit.id, selectedUnit.level, selectedUnit.recommendedDrillMode)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-brand-600 text-white font-bold text-sm hover:bg-brand-700 transition shadow-sm"
          >
            <Dumbbell className="w-4 h-4" />
            Practicar este tema en el Gimnasio
          </button>
        </div>

        {/* Swiss Highlight */}
        {state.settings.swissNotesVisible && selectedUnit.swissHighlight && (
          <div className="p-4 rounded-2xl bg-swiss-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 text-sm text-red-900 dark:text-red-200 space-y-1">
            <div className="flex items-center gap-2 font-bold text-swiss-600 dark:text-red-400">
              <Flag className="w-4 h-4" />
              Nota Suiza (CH)
            </div>
            <p className="text-xs leading-relaxed">{selectedUnit.swissHighlight}</p>
          </div>
        )}

        {/* Sections */}
        <div className="space-y-4">
          {selectedUnit.sections.map((sec, idx) => (
            <section
              key={idx}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3.5"
            >
              <h2 className="text-lg font-bold tracking-tight">{sec.title}</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{sec.summary}</p>

              {sec.bullets && (
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                  <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800/80 text-xs font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                    {sec.table.title}
                  </div>
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/50 dark:bg-slate-800/40 text-slate-500">
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-3 py-2 font-bold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`px-3 py-2.5 ${cIdx === 0 ? 'font-bold text-brand-700 dark:text-brand-400' : ''}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="space-y-2">
                {sec.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{ex.de}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{ex.es}</p>
                      {ex.highlight && (
                        <p className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">
                          {ex.highlight}
                        </p>
                      )}
                      {state.settings.swissNotesVisible && ex.swiss && (
                        <p className="text-[11px] font-semibold text-swiss-600 dark:text-red-400">
                          CH: {ex.swiss}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => speak(ex.de)}
                      className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-brand-600 dark:text-brand-400 shrink-0 active:scale-95 transition"
                      aria-label="Escuchar ejemplo"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {state.settings.swissNotesVisible && sec.swissTip && (
                <div className="p-3 rounded-xl bg-swiss-50 dark:bg-red-950/30 text-xs text-red-800 dark:text-red-200 border border-red-100 dark:border-red-900/40">
                  <strong>Tip Suiza:</strong> {sec.swissTip}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Common Spanish-speaker mistakes */}
        {selectedUnit.commonErrors && selectedUnit.commonErrors.length > 0 && (
          <section className="p-5 rounded-3xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-2.5">
            <h3 className="text-sm font-extrabold flex items-center gap-2 text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4" />
              Errores típicos de hispanohablantes
            </h3>
            {selectedUnit.commonErrors.map((err, i) => (
              <div key={i} className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/60 text-xs space-y-0.5">
                <p className="text-rose-600 dark:text-rose-400 line-through">{err.wrong}</p>
                <p className="text-emerald-700 dark:text-emerald-400 font-bold">{err.right}</p>
                <p className="text-slate-600 dark:text-slate-400">{err.tip}</p>
              </div>
            ))}
          </section>
        )}

        <button
          onClick={() => onDrillUnit(selectedUnit.id, selectedUnit.level, selectedUnit.recommendedDrillMode)}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-brand-600 text-white font-extrabold text-base shadow-md hover:bg-brand-700 transition"
        >
          <Dumbbell className="w-5 h-5" />
          Practicar {selectedUnit.code} ahora
        </button>
      </div>
    );
  }

  const a1Stats = levelCounts(GRAMMAR_A1_UNITS);
  const a2Stats = levelCounts(GRAMMAR_A2_UNITS);
  const b1Stats = levelCounts(GRAMMAR_B1_UNITS);

  const visibleUnits =
    courseTab === 'A1' ? GRAMMAR_A1_UNITS : courseTab === 'A2' ? GRAMMAR_A2_UNITS : GRAMMAR_B1_UNITS;

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight">Curso y Gramática (A1 → B1)</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Camino completo desde cero (U0–U23) + Fundamentos visuales de artículos, declinación y orden verbal.
        </p>
      </div>

      {/* Level Tabs: A1 | A2 | B1 | Fundamentos */}
      <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
        {(
          [
            ['A1', `A1 (${a1Stats.done}/${a1Stats.total})`],
            ['A2', `A2 (${a2Stats.done}/${a2Stats.total})`],
            ['B1', `B1 (${b1Stats.done}/${b1Stats.total})`],
            ['fundamentals', 'Bases']
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setCourseTab(id)}
            className={`py-2.5 px-1 rounded-xl text-[11px] sm:text-xs font-extrabold transition flex items-center justify-center gap-1 ${
              courseTab === id
                ? id === 'fundamentals'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {id === 'fundamentals' && <Compass className="w-3.5 h-3.5 shrink-0" />}
            <span>{label}</span>
          </button>
        ))}
      </div>

      {courseTab === 'fundamentals' ? (
        <FundamentalsView onOpenSettings={onOpenSettings} />
      ) : (
        <>
          {/* Progress bar for active level */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>
                Progreso Nivel {courseTab} ({courseTab === 'A1' ? 'U0–U7' : courseTab === 'A2' ? 'U8–U15' : 'U16–U23'})
              </span>
              <span className="text-brand-600">
                {courseTab === 'A1' ? a1Stats.pct : courseTab === 'A2' ? a2Stats.pct : b1Stats.pct}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  courseTab === 'A1' ? 'bg-emerald-500' : courseTab === 'A2' ? 'bg-sky-500' : 'bg-brand-600'
                }`}
                style={{
                  width: `${Math.max(
                    courseTab === 'A1' ? a1Stats.pct : courseTab === 'A2' ? a2Stats.pct : b1Stats.pct,
                    2
                  )}%`
                }}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {visibleUnits.map((unit) => {
              const done = Boolean(state.unitProgress[unit.id]?.completed);
              return (
                <div
                  key={unit.id}
                  onClick={() => setSelectedId(unit.id)}
                  className="group cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-brand-400 dark:hover:border-brand-600 transition shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-extrabold px-2.5 py-1 rounded-lg text-white ${
                            courseTab === 'A1' ? 'bg-emerald-600' : courseTab === 'A2' ? 'bg-sky-600' : 'bg-brand-600'
                          }`}
                        >
                          {unit.code}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {unit.estimatedMin}m
                        </span>
                      </div>
                      {done && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                    </div>
                    <h2 className="text-base font-bold leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">
                      {unit.title}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {unit.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex gap-1 flex-wrap">
                      {unit.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDrillUnit(unit.id, unit.level, unit.recommendedDrillMode);
                      }}
                      className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      <Dumbbell className="w-3.5 h-3.5" /> Practicar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
