import { COURSE_UNITS } from '../data/units';
import type { ExamAttempt, PlanTarget, PlanTask, StartLevel, StudyPlan, UserPersistedState } from '../types';
import { countSessions, daysUntil, scheduleOf, sessionsPerWeek, toDate, todayStatus } from './studySchedule';
import { todayISODate } from './sync';
import { completedDate, isUnitReviewDue, nextUnitReview, reviewTaskId } from './unitReview';

export interface ExamSession {
  date: string;
  label: string;
  registration: string;
}

/** Convocatorias B1 del Instituto de Idiomas de la Universidad de Sevilla (consultadas el 22/12/2026). */
export const SEVILLA_SESSIONS: ExamSession[] = [
  { date: '2027-02-03', label: '3 de febrero de 2027', registration: 'Matrícula: del 7 al 28 de enero' },
  { date: '2027-06-14', label: '14 de junio de 2027', registration: 'Matrícula: del 3 al 24 de mayo' },
  { date: '2027-09-08', label: '8 de septiembre de 2027', registration: 'Matrícula: del 21 de junio al 19 de julio' }
];

/**
 * Horas orientativas hasta el B1. El Goethe-Institut calcula 200–350 unidades de 45 min para el A2
 * y 350–650 para el B1; aquí se usa la diferencia. Para quien ya está en B1 es una estimación propia.
 */
const HOURS_TO_B1: Record<StartLevel, [number, number]> = {
  A1: [200, 340],
  A2: [115, 225],
  B1: [30, 60]
};

const EXAM_MODULES: ExamAttempt['module'][] = ['lesen', 'hoeren', 'schreiben', 'sprechen'];
/** Orden de los simulacros: alterna comprensión y producción. */
const EXAM_ROTATION: ExamAttempt['module'][] = ['lesen', 'schreiben', 'hoeren', 'sprechen'];
const MODULE_LABELS: Record<ExamAttempt['module'], string> = {
  lesen: 'Lesen',
  hoeren: 'Hören',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen'
};
const MODULE_MINUTES: Record<ExamAttempt['module'], number> = { lesen: 65, hoeren: 40, schreiben: 60, sprechen: 15 };

/** Últimas semanas dedicadas a simulacros. */
const FINAL_DAYS = 21;
const CARDS_PER_DAY = 20;
const CARDS_WHEN_SPACED = 30;
/** Texto corto semanal, aparte de los simulacros de Schreiben. */
const WRITING_MINUTES = 15;
const REVIEW_MINUTES = 10;
/** A partir de este tiempo diario caben dos unidades, o un simulacro cada día al final. */
const PLENTY_MINUTES = 90;

const LEVELS: StartLevel[] = ['A1', 'A2', 'B1'];

/** Unidades del camino: desde el nivel de partida hasta el B1. */
function pathUnits(startLevel: StartLevel) {
  const levels = LEVELS.slice(LEVELS.indexOf(startLevel));
  return COURSE_UNITS.filter((u) => levels.includes(u.cefrLevel || 'B1'));
}

function pendingUnits(state: UserPersistedState, startLevel: StartLevel) {
  return pathUnits(startLevel).filter((u) => !state.unitProgress[u.id]?.completed);
}

export interface PlanForecast {
  daysLeft: number;
  sessionsLeft: number;
  hoursAvailable: number;
  hoursNeeded: [number, number];
  unitsLeft: number;
  /** Unidades por semana para dejar libres las últimas tres semanas. */
  unitsPerWeek: number;
  verdict: 'realista' | 'justo' | 'muy_justo';
  /** Minutos por sesión para llegar al mínimo orientativo. */
  minutesNeeded: number;
}

export function forecastPlan(plan: StudyPlan, state: UserPersistedState, today = todayISODate()): PlanForecast {
  const daysLeft = Math.max(0, daysUntil(plan.examDate, today));
  const sessionsLeft = countSessions(plan, state, today);
  const hoursAvailable = Math.round((sessionsLeft * plan.minutesPerDay) / 60);
  // Las horas necesarias bajan a medida que se completan unidades del camino.
  const [min, max] = HOURS_TO_B1[plan.startLevel];
  const unitsLeft = pendingUnits(state, plan.startLevel).length;
  const totalUnits = pathUnits(plan.startLevel).length;
  const share = 0.3 + 0.7 * (unitsLeft / totalUnits);
  const hoursNeeded: [number, number] = [Math.round(min * share), Math.round(max * share)];
  const weeksForUnits = Math.max(1, (daysLeft - FINAL_DAYS) / 7);
  return {
    daysLeft,
    sessionsLeft,
    hoursAvailable,
    hoursNeeded,
    unitsLeft,
    unitsPerWeek: Math.ceil((unitsLeft / weeksForUnits) * 2) / 2,
    verdict:
      hoursAvailable >= (hoursNeeded[0] + hoursNeeded[1]) / 2
        ? 'realista'
        : hoursAvailable >= hoursNeeded[0]
          ? 'justo'
          : 'muy_justo',
    minutesNeeded: sessionsLeft > 0 ? Math.ceil((hoursNeeded[0] * 60) / sessionsLeft / 5) * 5 : 0
  };
}

/** Módulos ordenados del más flojo al más fuerte; sin intentos cuenta como 0 %. */
export function modulesByWeakness(history: ExamAttempt[]): ExamAttempt['module'][] {
  const score = (module: ExamAttempt['module']) => {
    const recent = history.filter((a) => a.module === module).slice(0, 3);
    return recent.length ? recent.reduce((sum, a) => sum + a.percentage, 0) / recent.length : 0;
  };
  return [...EXAM_MODULES].sort((a, b) => score(a) - score(b));
}

/**
 * Lista ordenada de lo que toca hoy. Es estable durante el día: lo que se completa
 * sigue en la lista marcado como hecho. Los días de descanso está vacía.
 */
export function buildDailyPlan(state: UserPersistedState, dueErrors: number, today = todayISODate()): PlanTask[] {
  const plan = state.studyPlan;
  if (!plan) return [];
  const daysLeft = daysUntil(plan.examDate, today);
  if (daysLeft <= 0 || todayStatus(state, today).rest) return [];
  const perWeek = sessionsPerWeek(scheduleOf(plan));
  // Las rotaciones cuentan sesiones y no días: con días alternos, los días darían siempre par o siempre impar.
  const sessionsLeft = countSessions(plan, state, today);

  const log = state.dailyLog?.[today] || [];
  const isToday = (ts?: number) => Boolean(ts) && ts! >= toDate(today).getTime();
  const tasks: PlanTask[] = [];
  let left = plan.minutesPerDay;
  const add = (
    id: string,
    title: string,
    detail: string,
    minutes: number,
    target: PlanTarget,
    autoDone = false
  ) => {
    tasks.push({ id, title, detail, minutes, target, done: autoDone || log.includes(id) });
    left -= minutes;
  };

  // 1. Lo que caduca: errores y tarjetas.
  const errorsReviewed = log.includes('errors');
  if (dueErrors > 0 || errorsReviewed) {
    tasks.push({
      id: 'errors',
      title: 'Repasa tus errores',
      detail: dueErrors > 0 ? `${dueErrors} por repasar` : 'Al día',
      minutes: 5,
      target: { view: 'errors' },
      done: dueErrors === 0
    });
    left -= 5;
  }
  // Con menos sesiones se juntan más tarjetas en cada una.
  const cardsGoal = perWeek <= 4 && plan.minutesPerDay >= 45 ? CARDS_WHEN_SPACED : CARDS_PER_DAY;
  const cardsToday = Object.values(state.srsStates).filter((s) => isToday(s.lastReviewedAt)).length;
  add(
    'cards',
    'Repasa tus tarjetas',
    `${Math.min(cardsToday, cardsGoal)} de ${cardsGoal} tarjetas`,
    cardsGoal / 2,
    { view: 'flashcards' },
    cardsToday >= cardsGoal
  );

  // 2. Reparto de sesiones: una de simulacro por ciclo, una con escritura y el resto entre unidades y repaso.
  const finalStretch = daysLeft <= FINAL_DAYS;
  const plenty = plan.minutesPerDay >= PLENTY_MINUTES;
  // Un simulacro por semana: los domingos si se estudia a diario; si no, cada tantas sesiones.
  const examEvery = Math.max(2, Math.round(perWeek));
  const cycle = Math.floor(sessionsLeft / examEvery);
  const position = perWeek === 7 ? toDate(today).getDay() : sessionsLeft % examEvery;
  const examToday = finalStretch ? plenty || sessionsLeft % 2 === 0 : position === 0;
  // Con dos sesiones por semana o menos, la sesión libre alterna entre unidad y práctica.
  const practiceSession = examEvery === 2 ? cycle % 2 === 1 : position % 2 === 0;
  const writingToday = !examToday && practiceSession && position <= 2;

  if (!examToday) {
    if (writingToday) {
      add('writing', 'Escribe un texto corto', 'Un correo o una opinión, como en el examen', WRITING_MINUTES, { view: 'writing' });
    }

    const perSession = plenty ? 2 : 1;
    const doneToday = COURSE_UNITS.filter((u) => completedDate(state.unitProgress[u.id]) === today);
    const pending = pendingUnits(state, plan.startLevel);
    // Si hay margen, las unidades van en sesiones alternas y dejan sitio para repasar y practicar.
    const unitShare = examEvery === 2 ? 1 / 4 : Math.floor(examEvery / 2) / examEvery;
    const sessionsBeforeFinal = sessionsLeft - (FINAL_DAYS / 7) * perWeek;
    const hasMargin = pending.length + doneToday.length <= sessionsBeforeFinal * unitShare * perSession;
    const newUnits = hasMargin && practiceSession ? 0 : perSession;
    const units = [...doneToday, ...pending].slice(0, Math.max(newUnits, doneToday.length));
    units.forEach((unit) => {
      const minutes = Math.min(left >= 30 ? 30 : 25, unit.estimatedMin + 5);
      // La escritura tiene prioridad: si no caben las dos, la unidad pasa a la próxima sesión.
      if (writingToday && left < minutes && !doneToday.includes(unit)) return;
      add(
        `unit:${unit.id}`,
        `${unit.code} · ${unit.title}`,
        'Lee la unidad y haz sus ejercicios',
        minutes,
        { view: 'unit', unitId: unit.id },
        doneToday.includes(unit)
      );
    });
  }

  // 3. Simulacro: los cuatro módulos por turno, porque se aprueban por separado, y un quinto turno para el más flojo.
  // El orden se calcula sin los intentos de hoy, para que la tarea no cambie al terminarla.
  if (examToday && left >= 10) {
    const past = state.examHistory.filter((a) => !isToday(a.completedAt));
    const turn = finalStretch ? Math.floor(sessionsLeft / (plenty ? 1 : 2)) : cycle;
    const extraTurn = turn % (EXAM_MODULES.length + 1) === EXAM_MODULES.length;
    const module = extraTurn ? modulesByWeakness(past)[0] : EXAM_ROTATION[turn % (EXAM_MODULES.length + 1)];
    const fullTime = left >= MODULE_MINUTES[module];
    add(
      module,
      `Simulacro de ${MODULE_LABELS[module]}`,
      !fullTime
        ? 'Haz una parte hoy; se guarda para seguir en la próxima sesión'
        : extraTurn
          ? 'Es tu módulo más flojo'
          : 'Cada módulo se aprueba por separado',
      fullTime ? MODULE_MINUTES[module] : left,
      { view: 'simulator' },
      state.examHistory.some((a) => a.module === module && isToday(a.completedAt))
    );
  }

  // 4. Repaso de unidades terminadas: vuelven a los 7, 21 y 60 días, primero la que más tiempo lleva esperando.
  if (left >= REVIEW_MINUTES) {
    const due = COURSE_UNITS.filter((u) => isUnitReviewDue(state, u.id, today)).sort((a, b) =>
      nextUnitReview(state, a.id, today)!.localeCompare(nextUnitReview(state, b.id, today)!)
    );
    // La que se ha repasado hoy desde el curso cuenta aunque no fuera la primera.
    const [unit] = [...due.filter((u) => log.includes(reviewTaskId(u.id))), ...due];
    if (unit) {
      add(
        reviewTaskId(unit.id),
        `Repaso de ${unit.code} · ${unit.title}`,
        'Relee la unidad y repite sus ejercicios',
        REVIEW_MINUTES,
        { view: 'unit', unitId: unit.id }
      );
    }
  }

  // 5. El resto del tiempo rota entre destrezas para no dejar ninguna atrás.
  const skills: [string, string, string, number, PlanTarget][] = [
    ['dictation', 'Dictado corto', 'Escucha y escribe 5 frases', 10, { view: 'dictation' }],
    ['speaking', 'Habla un minuto', 'Grábate con el tema del día', 10, { view: 'speaking' }],
    ['vocab', 'Vocabulario por temas', 'Haz el test de un tema', 10, { view: 'vocab' }],
    ['gym', 'Practica frases', 'Haz 10 ejercicios', 10, { view: 'gym' }],
    ['swiss', 'Vida en Suiza', 'Haz una situación real', 10, { view: 'swiss' }]
  ];
  const offset = ((sessionsLeft * 2) % skills.length + skills.length) % skills.length;
  for (let i = 0; i < skills.length && left >= 10; i += 1) {
    const [id, title, detail, minutes, target] = skills[(offset + i) % skills.length];
    add(id, title, detail, minutes, target);
  }
  return tasks;
}
