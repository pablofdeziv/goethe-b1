import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, Volume2 } from 'lucide-react';
import { COURSE_UNITS, GRAMMAR_A1_UNITS, GRAMMAR_A2_UNITS, GRAMMAR_B1_UNITS } from '../data/units';
import { useAppStore } from '../store/useAppStore';
import type { ComprehensionExercise, CourseUnit, DrillMode, LevelFilter } from '../types';
import { FundamentalsView } from './FundamentalsView';
import { German } from './German';
import { DialogueBlock, QuickCheck, WritingTaskBlock } from './UnitParts';
import { UnitComprehension } from './practice/UnitComprehension';
import { activePlacement, isUnitSkipped, unitPlacement } from '../services/placement';
import { canCompleteUnit, solvedCount, unitTarget } from '../services/unitGate';
import { isReviewPending } from '../services/unitReview';

type CourseTab = 'A1' | 'A2' | 'B1' | 'fundamentals';

interface Props {
  onDrillUnit: (unitId: string, level: LevelFilter, mode?: DrillMode) => void;
  onOpenSettings: () => void;
  onOpenPlacement: () => void;
  onOpenExercise: (exercise: ComprehensionExercise) => void;
  initialSubTab?: CourseTab;
  /** Unidad que se abre directamente al llegar desde el plan de estudio. */
  initialUnitId?: string;
}

export function CourseView({ onDrillUnit, onOpenSettings, onOpenPlacement, onOpenExercise, initialSubTab, initialUnitId }: Props) {
  const { state, speak, markUnitStudied, setUnitPlacement, showToast } = useAppStore();
  const [courseTab, setCourseTab] = useState<CourseTab>(initialSubTab || state.studyPlan?.startLevel || 'B1');
  const [selectedId, setSelectedId] = useState<string | null>(initialUnitId || null);

  useEffect(() => {
    if (initialSubTab) {
      setCourseTab(initialSubTab);
      setSelectedId(initialUnitId || null);
    }
  }, [initialSubTab, initialUnitId]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedId]);

  const selectedUnit: CourseUnit | undefined = COURSE_UNITS.find((u) => u.id === selectedId);

  const levelCounts = (units: CourseUnit[]) => {
    const done = units.filter((u) => state.unitProgress[u.id]?.completed || isUnitSkipped(state, u.id)).length;
    return { done, total: units.length, pct: units.length ? Math.round((done / units.length) * 100) : 0 };
  };

  if (selectedUnit) {
    const progress = state.unitProgress[selectedUnit.id];
    const isCompleted = Boolean(progress?.completed);
    const canComplete = canCompleteUnit(selectedUnit.id, progress);
    const placement = isCompleted ? undefined : unitPlacement(state, selectedUnit.id);

    const practice = () => onDrillUnit(selectedUnit.id, selectedUnit.level, selectedUnit.recommendedDrillMode);
    const practiceLabel = `${isReviewPending(state, selectedUnit.id) ? 'Repasar' : 'Practicar'} ${selectedUnit.code}`;
    const sectionId = (idx: number) => `apartado-${idx + 1}`;

    return (
      <div key={selectedUnit.id} className="animate-fade-up">
        <button
          onClick={() => setSelectedId(null)}
          className="min-h-[44px] mb-3 inline-flex items-center gap-1.5 font-medium text-slate-500 hover:underline underline-offset-4"
        >
          <ChevronLeft className="w-5 h-5" />
          {selectedUnit.cefrLevel || courseTab}
        </button>

        <div className="flex flex-col lg:flex-row gap-10 xl:gap-16">
          <article className="flex-1 min-w-0 max-w-[720px] space-y-11">
            <header className="space-y-3">
              <p className="flex items-center gap-3">
                <span className="px-3 py-0.5 bg-sign text-ink font-bold">{selectedUnit.code}</span>
                <span className="text-slate-500">
                  {selectedUnit.cefrLevel || selectedUnit.level}, {selectedUnit.estimatedMin} min
                </span>
              </p>
              <h1 className="text-3xl font-bold [overflow-wrap:anywhere]">{selectedUnit.title}</h1>
              <p className="text-slate-500">{selectedUnit.subtitle}</p>
            </header>

            {placement && (
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p>
                  {placement === 'skip'
                    ? 'La superaste en la prueba de nivel, así que no entra en tu plan.'
                    : placement === 'review'
                      ? 'Según la prueba de nivel, te basta con repasarla.'
                      : 'Según la prueba de nivel, te conviene estudiarla entera.'}
                </p>
                <button
                  onClick={() => {
                    setUnitPlacement(selectedUnit.id, placement === 'skip' ? 'study' : 'skip');
                    showToast(placement === 'skip' ? 'Añadida a tu plan' : 'Quitada de tu plan');
                  }}
                  className="min-h-[44px] font-semibold underline underline-offset-4"
                >
                  {placement === 'skip' ? 'Quiero estudiarla' : 'Ya me la sé, saltarla'}
                </button>
              </div>
            )}

            {state.settings.swissNotesVisible && selectedUnit.swissHighlight && (
              <SwissNote>{selectedUnit.swissHighlight}</SwissNote>
            )}

            {selectedUnit.dialogue && <DialogueBlock dialogue={selectedUnit.dialogue} />}

            {selectedUnit.sections.map((sec, idx) => (
              <section key={idx} id={sectionId(idx)} className="scroll-mt-20 space-y-4">
                <h2 className="text-xl font-bold">{sec.title}</h2>
                <p className="leading-relaxed">{sec.summary}</p>

                {sec.bullets && (
                  <ul className="space-y-2 list-disc pl-6">
                    {sec.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="overflow-x-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-sm">
                      <caption className="px-3.5 pt-3 text-left font-semibold">{sec.table.title}</caption>
                      <thead className="text-xs text-slate-500">
                        <tr>
                          {sec.table.headers.map((h, hIdx) => (
                            <th key={hIdx} scope="col" className="px-3.5 py-2.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-3 align-top border-t border-slate-200 dark:border-slate-800 ${cIdx === 0 ? 'font-bold' : ''}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <ul>
                  {sec.examples.map((ex, eIdx) => (
                    <li key={eIdx} className="flex items-start gap-4 py-4 border-t border-slate-200 dark:border-slate-800">
                      <button
                        onClick={() => speak(ex.de)}
                        className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border-2 border-slate-900 dark:border-slate-300 bg-white dark:bg-slate-900"
                        aria-label="Escuchar el ejemplo"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-lg font-semibold">
                          <German>{ex.de}</German>
                        </p>
                        <p className="text-slate-500">{ex.es}</p>
                        {ex.highlight && <p className="text-sm font-medium">{ex.highlight}</p>}
                        {state.settings.swissNotesVisible && ex.swiss && (
                          <p className="text-sm font-semibold text-swiss-600 dark:text-red-300">En Suiza: {ex.swiss}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                {state.settings.swissNotesVisible && sec.swissTip && <SwissNote>{sec.swissTip}</SwissNote>}
                {sec.check && <QuickCheck check={sec.check} />}
              </section>
            ))}

            {selectedUnit.writingTask && <WritingTaskBlock task={selectedUnit.writingTask} />}

            <UnitComprehension unitId={selectedUnit.id} onOpen={onOpenExercise} />

            {!isCompleted && (
              <p className="font-semibold">
                {canComplete
                  ? 'Ya tienes los aciertos que hacen falta. Puedes marcarla como hecha.'
                  : `Para completar la unidad, acierta ${unitTarget(selectedUnit.id)} ejercicios distintos. Llevas ${solvedCount(progress)}.`}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-6 border-t-2 border-slate-900 dark:border-slate-300">
              <button
                onClick={practice}
                className="h-[60px] px-7 inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold text-lg"
              >
                {practiceLabel} <ArrowRight className="w-5 h-5" />
              </button>
              {(isCompleted || canComplete) && (
                <button
                  onClick={() => {
                    markUnitStudied(selectedUnit.id, !isCompleted);
                    showToast(!isCompleted ? 'Unidad marcada como hecha' : 'Unidad desmarcada');
                  }}
                  aria-pressed={isCompleted}
                  className={`h-[60px] px-6 inline-flex items-center justify-center gap-2 rounded-xl border-2 font-bold ${
                    isCompleted
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-slate-900 dark:border-slate-300'
                  }`}
                >
                  {isCompleted && <Check className="w-5 h-5" />}
                  {isCompleted ? 'Hecha' : 'Marcar como hecha'}
                </button>
              )}
            </div>
          </article>

          <aside className="lg:w-72 shrink-0 space-y-8 lg:sticky lg:top-10 lg:self-start">
            <button
              onClick={practice}
              className="hidden lg:flex w-full h-[56px] items-center justify-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold"
            >
              {practiceLabel} <ArrowRight className="w-5 h-5" />
            </button>
            <nav aria-label="En esta unidad" className="hidden lg:block">
              <p className="mb-1 font-bold">En esta unidad</p>
              {selectedUnit.sections.map((sec, idx) => (
                <button
                  key={idx}
                  onClick={() => document.getElementById(sectionId(idx))?.scrollIntoView()}
                  className="block w-full py-2 text-left text-slate-500 hover:underline underline-offset-4"
                >
                  {sec.title}
                </button>
              ))}
            </nav>
            {selectedUnit.commonErrors && selectedUnit.commonErrors.length > 0 && (
              <section className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
                <h2 className="text-lg font-bold">Fallos típicos en español</h2>
                {selectedUnit.commonErrors.map((err, i) => (
                  <div key={i} className="space-y-1">
                    <p lang="de" className="text-rose-600 dark:text-rose-300 line-through">
                      {err.wrong}
                    </p>
                    <p className="font-semibold">
                      <German>{err.right}</German>
                    </p>
                    <p className="text-sm text-slate-500">{err.tip}</p>
                  </div>
                ))}
              </section>
            )}
          </aside>
        </div>
      </div>
    );
  }

  const a1Stats = levelCounts(GRAMMAR_A1_UNITS);
  const a2Stats = levelCounts(GRAMMAR_A2_UNITS);
  const b1Stats = levelCounts(GRAMMAR_B1_UNITS);

  const visibleUnits =
    courseTab === 'A1' ? GRAMMAR_A1_UNITS : courseTab === 'A2' ? GRAMMAR_A2_UNITS : GRAMMAR_B1_UNITS;

  const activeStats = courseTab === 'A1' ? a1Stats : courseTab === 'A2' ? a2Stats : b1Stats;
  const nextUnit = visibleUnits.find((u) => !state.unitProgress[u.id]?.completed && !isUnitSkipped(state, u.id));

  return (
    <div className="space-y-7 animate-fade-up">
      <h1 className="text-3xl font-bold">Curso</h1>

      <div className="flex gap-5 sm:gap-8 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800">
        {(
          [
            ['A1', 'A1', a1Stats],
            ['A2', 'A2', a2Stats],
            ['B1', 'B1', b1Stats],
            ['fundamentals', 'Fundamentos', null]
          ] as const
        ).map(([id, label, stats]) => (
          <button
            key={id}
            onClick={() => setCourseTab(id)}
            aria-current={courseTab === id ? 'page' : undefined}
            className={`shrink-0 min-h-[48px] border-b-4 ${
              courseTab === id ? 'border-sign font-bold' : 'border-transparent font-medium text-slate-500'
            }`}
          >
            {label}
            {stats && <span className="ml-1.5 text-sm font-medium">{stats.done}/{stats.total}</span>}
          </button>
        ))}
      </div>

      {courseTab === 'fundamentals' ? (
        <FundamentalsView onOpenSettings={onOpenSettings} />
      ) : (
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-4">
            <span
              role="img"
              aria-label={`${activeStats.done} de ${activeStats.total} unidades hechas o superadas en la prueba de nivel`}
              className="flex-1 h-2.5 bg-slate-200 dark:bg-slate-800"
            >
              <span className="block h-full bg-emerald-600" style={{ width: `${activeStats.pct}%` }} />
            </span>
            <strong>{activeStats.pct}%</strong>
          </div>

          {courseTab !== 'B1' && (
            <button onClick={onOpenPlacement} className="min-h-[44px] font-semibold underline underline-offset-4">
              {activePlacement(state) ? 'Repetir la prueba de nivel' : '¿Ya sabes algo? Haz la prueba de nivel'}
            </button>
          )}

          <ol>
            {visibleUnits.map((unit) => {
              const done = Boolean(state.unitProgress[unit.id]?.completed);
              const skipped = isUnitSkipped(state, unit.id);
              const next = unit.id === nextUnit?.id;
              const reviewNow = isReviewPending(state, unit.id);
              const status = [
                next && 'siguiente',
                done && 'hecha',
                reviewNow && 'toca repasarla',
                skipped && 'ya la dominas',
                !done && unitPlacement(state, unit.id) === 'review' && 'para repasar'
              ].filter(Boolean);
              return (
                <li key={unit.id} className="flex items-stretch gap-4 sm:gap-5">
                  {/* Sendero con una marca por unidad */}
                  <span className="relative w-10 shrink-0 flex justify-center" aria-hidden="true">
                    <span className="absolute inset-y-0 w-[3px] bg-slate-200 dark:bg-slate-800" />
                    <span
                      className={`relative mt-6 h-10 w-10 flex items-center justify-center ${
                        next
                          ? 'waymark'
                          : done
                            ? 'rounded-full bg-emerald-600 text-white'
                            : skipped
                              ? 'rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-600 text-emerald-600' : 'rounded-full bg-slate-200 dark:bg-slate-800'
                      }`}
                    >
                      {(done || skipped) && <Check className="w-5 h-5" />}
                    </span>
                  </span>
                  <div className="flex-1 min-w-0 flex items-center gap-3 border-b border-slate-200 dark:border-slate-800">
                    <button onClick={() => setSelectedId(unit.id)} className="group flex-1 min-w-0 py-5 text-left space-y-1">
                      <span className="block text-sm text-slate-500">
                        {[unit.code, `${unit.estimatedMin} min`, ...status].join(', ')}
                      </span>
                      <strong className="block text-lg group-hover:underline underline-offset-4">{unit.title}</strong>
                      <span className="block text-sm text-slate-500">{unit.subtitle}</span>
                    </button>
                    <button
                      onClick={() => onDrillUnit(unit.id, unit.level, unit.recommendedDrillMode)}
                      aria-label={`${reviewNow ? 'Repasar' : 'Practicar'} ${unit.code}`}
                      className="shrink-0 min-h-[44px] px-2 font-semibold underline underline-offset-4"
                    >
                      {reviewNow ? 'Repasar' : 'Practicar'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}

function SwissNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-3">
      <span className="shrink-0 mt-0.5 w-6 h-6 bg-swiss-600 text-white flex items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 10 10" className="w-4 h-4" fill="currentColor">
          <path d="M4 1h2v3h3v2H6v3H4V6H1V4h3z" />
        </svg>
      </span>
      <span>
        <strong>En Suiza: </strong>
        {children}
      </span>
    </p>
  );
}
