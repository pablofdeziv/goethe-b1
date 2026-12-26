import React from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { COURSE_UNITS } from '../data/units';
import { addDays, toDate } from '../services/studySchedule';
import { todayISODate } from '../services/sync';
import { isReviewPassed, nextUnitReview } from '../services/unitReview';
import { useAppStore, type UnitReviewResult } from '../store/useAppStore';

interface Props {
  results: UnitReviewResult[];
  onOpenUnit: (unitId: string) => void;
  onDone: () => void;
}

const formatDay = (iso: string) => toDate(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });

/** Final de un repaso: qué ha salido bien, cuándo vuelve cada unidad y la teoría de las falladas. */
export function ReviewResult({ results, onOpenUnit, onDone }: Props) {
  const { state } = useAppStore();
  const ok = results.reduce((sum, r) => sum + r.ok, 0);
  const total = results.reduce((sum, r) => sum + r.total, 0);
  const allPassed = results.every(isReviewPassed);

  return (
    <div className="flex-1 flex flex-col gap-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">
          {ok} de {total} aciertos
        </h1>
        <p className="text-slate-500">
          {allPassed ? 'Lo recuerdas bien.' : 'Relee la teoría de lo que has fallado. Volverá en unos días con otras frases.'}
        </p>
      </div>

      <ul className="border-b border-slate-200 dark:border-slate-800">
        {results.map((result) => {
          const unit = COURSE_UNITS.find((u) => u.id === result.unitId);
          if (!unit) return null;
          const passed = isReviewPassed(result);
          const next = nextUnitReview(state, unit.id, addDays(todayISODate(), 1));
          return (
            <li key={unit.id} className="flex items-start gap-3 py-4 border-t border-slate-200 dark:border-slate-800">
              {passed ? (
                <CheckCircle2 className="shrink-0 w-6 h-6 mt-0.5 text-emerald-600" aria-label="Bien" />
              ) : (
                <XCircle className="shrink-0 w-6 h-6 mt-0.5 text-rose-600" aria-label="Para repasar" />
              )}
              <div className="min-w-0">
                <p className="font-bold">
                  {unit.code} · {unit.title}
                </p>
                <p className="text-slate-500">
                  {result.ok} de {result.total}.{' '}
                  {next ? `Vuelve el ${formatDay(next)}.` : 'Ya solo saldrá en los repasos mezclados.'}
                </p>
                {!passed && (
                  <button
                    onClick={() => onOpenUnit(unit.id)}
                    className="min-h-[44px] inline-flex items-center gap-2 font-semibold underline underline-offset-4"
                  >
                    Leer la teoría de {unit.code} <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <button
        onClick={onDone}
        className="w-full sm:w-auto sm:self-start sm:min-w-[240px] h-[60px] px-6 rounded-xl bg-brand-600 text-white font-bold text-lg"
      >
        Volver al inicio
      </button>
    </div>
  );
}
