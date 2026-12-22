import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PLACEMENT_QUESTIONS, PLACEMENT_UNIT_IDS } from '../../data/placementTest';
import { COURSE_UNITS } from '../../data/units';
import { shuffle } from '../../services/drillUtils';
import {
  finishedUnits,
  loadPlacementDraft,
  nextQuestion,
  placementUnits,
  savePlacementDraft,
  type PlacementAnswers
} from '../../services/placement';
import { useAppStore } from '../../store/useAppStore';
import type { UnitLevelResult } from '../../types';
import { German } from '../German';
import { PracticeHeader } from './PracticeHeader';

const GROUPS: { result: UnitLevelResult; title: string; detail: string }[] = [
  { result: 'study', title: 'Para estudiar', detail: 'Entran completas en tu plan.' },
  { result: 'review', title: 'Para repasar', detail: 'Entran en tu plan con sesiones más cortas.' },
  { result: 'skip', title: 'Te las puedes saltar', detail: 'No entran en tu plan. Siguen en el curso por si quieres verlas.' }
];

const PRIMARY = 'min-h-[56px] px-6 inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-600 text-white font-bold';

export function PlacementView({ onBack }: { onBack: () => void }) {
  const { setPlacement } = useAppStore();
  const [answers, setAnswers] = useState<PlacementAnswers>(loadPlacementDraft);
  const [started, setStarted] = useState(false);
  const [units, setUnits] = useState<Record<string, UnitLevelResult> | null>(null);

  const resuming = Object.keys(answers).length > 0;
  const question = nextQuestion(answers);
  const options = useMemo(() => (question ? shuffle([question.answer, ...question.wrong]) : []), [question]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [started, units]);

  const answer = (ok: boolean) => {
    if (!question) return;
    const next = { ...answers, [question.id]: ok };
    setAnswers(next);
    if (nextQuestion(next)) {
      savePlacementDraft(next);
      return;
    }
    const result = placementUnits(next);
    savePlacementDraft({});
    setPlacement(result);
    setUnits(result);
  };

  if (units) {
    return <PlacementSummary units={units} answers={answers} onBack={onBack} />;
  }

  if (!started || !question) {
    return (
      <div className="max-w-2xl space-y-7 animate-fade-up">
        <PracticeHeader
          title="Prueba de nivel"
          detail="Dice qué unidades de A1 y A2 puedes saltarte y cuáles te conviene repasar."
          onBack={onBack}
        />
        <ul className="space-y-2 list-disc pl-6">
          <li>Son de 32 a 48 preguntas, unos 10 minutos. Si hay varias unidades seguidas que no conoces, termina antes.</li>
          <li>Si no sabes una, pulsa «No lo sé». Acertar por suerte te quitaría una unidad que necesitas.</li>
          <li>Puedes dejarla a medias y seguir otro día en este dispositivo.</li>
        </ul>
        <button onClick={() => setStarted(true)} className={PRIMARY}>
          {resuming ? 'Seguir la prueba' : 'Empezar la prueba'} <ArrowRight className="w-5 h-5" />
        </button>
        {resuming && (
          <button
            onClick={() => {
              setAnswers({});
              savePlacementDraft({});
              setStarted(true);
            }}
            className="block min-h-[44px] font-semibold underline underline-offset-4"
          >
            Empezar de nuevo
          </button>
        )}
      </div>
    );
  }

  const done = finishedUnits(answers);
  return (
    <div className="max-w-2xl space-y-7 animate-fade-up">
      <PracticeHeader title="Prueba de nivel" detail={`Unidad ${done + 1} de ${PLACEMENT_UNIT_IDS.length}`} onBack={onBack} />
      <span
        role="img"
        aria-label={`${done} de ${PLACEMENT_UNIT_IDS.length} unidades comprobadas`}
        className="block h-2.5 bg-slate-200 dark:bg-slate-800"
      >
        <span className="block h-full bg-emerald-600" style={{ width: `${(done / PLACEMENT_UNIT_IDS.length) * 100}%` }} />
      </span>
      <div key={question.id} className="space-y-5">
        <div className="space-y-2">
          <p className={question.de ? 'text-slate-600 dark:text-slate-300' : 'text-2xl font-bold'}>
            {question.ask || 'Completa la frase.'}
          </p>
          {question.de && (
            <p lang="de" className="text-2xl font-bold">
              {question.de}
            </p>
          )}
        </div>
        <div className="grid gap-2.5">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => answer(option === question.answer)}
              className="min-h-[56px] px-5 py-3 text-left text-lg font-semibold rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-900 dark:hover:border-slate-300"
            >
              {option}
            </button>
          ))}
          <button onClick={() => answer(false)} className="min-h-[52px] px-5 text-left font-semibold underline underline-offset-4">
            No lo sé
          </button>
        </div>
      </div>
    </div>
  );
}

function PlacementSummary({
  units,
  answers,
  onBack
}: {
  units: Record<string, UnitLevelResult>;
  answers: PlacementAnswers;
  onBack: () => void;
}) {
  const { state } = useAppStore();
  const count = (result: UnitLevelResult) => Object.values(units).filter((r) => r === result).length;
  const missed = PLACEMENT_UNIT_IDS.flatMap((id) => PLACEMENT_QUESTIONS[id]).filter((q) => answers[q.id] === false);

  return (
    <div className="max-w-2xl space-y-9 animate-fade-up">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">
          {count('skip') === 0
            ? 'Empieza por el principio'
            : count('skip') === PLACEMENT_UNIT_IDS.length
              ? 'Puedes ir directo al B1'
              : `Te saltas ${count('skip')} de ${PLACEMENT_UNIT_IDS.length} unidades`}
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          {state.studyPlan ? 'Tu plan ya usa este resultado.' : 'Cuando hagas tu plan de estudio, usará este resultado.'} Puedes
          cambiar cualquier unidad desde el curso.
        </p>
      </header>

      {GROUPS.map(({ result, title, detail }) => {
        const list = COURSE_UNITS.filter((u) => units[u.id] === result);
        if (list.length === 0) return null;
        return (
          <section key={result} className="space-y-2">
            <h2 className="text-xl font-bold">
              {title} ({list.length})
            </h2>
            <p className="text-slate-500">{detail}</p>
            <ul className="border-b border-slate-200 dark:border-slate-800">
              {list.map((u) => (
                <li key={u.id} className="py-3 border-t border-slate-200 dark:border-slate-800">
                  <strong>{u.code}</strong> {u.title}
                  {state.unitProgress[u.id]?.completed && <span className="text-slate-500">, ya hecha</span>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {missed.length > 0 && (
        <details className="space-y-4">
          <summary className="min-h-[44px] cursor-pointer font-semibold underline underline-offset-4">
            Ver las {missed.length} preguntas que fallaste
          </summary>
          <ul className="border-b border-slate-200 dark:border-slate-800">
            {missed.map((q) => (
              <li key={q.id} className="py-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
                {q.ask && <p>{q.ask}</p>}
                {q.de && (
                  <p lang="de" className="text-slate-500">
                    {q.de}
                  </p>
                )}
                <p className="text-lg font-semibold">
                  <German>{q.answer}</German>
                </p>
                <p className="text-slate-600 dark:text-slate-300">{q.why}</p>
              </li>
            ))}
          </ul>
        </details>
      )}

      <button onClick={onBack} className={PRIMARY}>
        Ver mi plan <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
