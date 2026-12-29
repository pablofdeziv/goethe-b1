import { COURSE_UNITS } from '../data/units';
import type { CourseUnit, ExamAttempt, PlanTarget, PlanTask, StartLevel, StudyPlan, UserPersistedState } from '../types';
import { countSessions, daysUntil, scheduleOf, secondsOn, sessionsPerWeek, timedDays, toDate, todayStatus } from './studySchedule';
import { todayISODate } from './sync';
import { COMPREHENSION_TASK_ID, comprehensionDetail, comprehensionMinutes, pickComprehension, waitingComprehension } from './comprehension';
import { guideMinutes, guideTaskId, isFirstGuide } from './examGuide';
import { activePlacement, unitPlacement } from './placement';
import { TALK_SHORT_MINUTES, TALK_TASK_ID, pickTalkUnit, talkLesson, talkMinutes } from './talk';
import { MIXED_TASK_ID, completedDate, daysSinceMixed, dueUnits, mixedUnits, reviewTaskId } from './unitReview';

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
 * Horas de clase orientativas hasta el B1. El Goethe-Institut calcula 200–350 unidades de 45 min para el A2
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
export const FINAL_DAYS = 21;
/** Ritmo de repaso de tarjetas y parte de la sesión que se les dedica. */
export const CARDS_PER_MINUTE = 3;
const CARDS_SHARE = 1 / 4;
/** Texto corto semanal, aparte de los simulacros de Schreiben. */
const WRITING_MINUTES = 15;
const REVIEW_MINUTES = 10;
/** Repaso mezclado: uno por semana y, al final, más a menudo. */
const MIXED_EVERY = 7;
const MIXED_EVERY_FINAL = 4;
/** Unidad que la prueba de nivel deja en un repaso. */
const KNOWN_UNIT_MINUTES = 15;
/** A partir de este tiempo diario caben dos unidades, o un simulacro cada día al final. */
const PLENTY_MINUTES = 90;
/** Mínimo para aprobar cada módulo. */
const PASS_SCORE = 60;

const LEVELS: StartLevel[] = ['A1', 'A2', 'B1'];

/** Tarjetas que caben en una sesión sin quitar sitio a las unidades. */
export const cardCapacity = (minutesPerDay: number) =>
  Math.max(10, Math.round(minutesPerDay * CARDS_SHARE * CARDS_PER_MINUTE));

/** Unidades del camino: las que pide la prueba de nivel o, sin ella, desde el nivel elegido hasta el B1. */
function pathUnits(state: UserPersistedState, startLevel: StartLevel) {
  if (activePlacement(state)) return COURSE_UNITS.filter((u) => unitPlacement(state, u.id) !== 'skip');
  const levels = LEVELS.slice(LEVELS.indexOf(startLevel));
  return COURSE_UNITS.filter((u) => levels.includes(u.cefrLevel || 'B1'));
}

export function pendingUnits(state: UserPersistedState, startLevel: StartLevel) {
  return pathUnits(state, startLevel).filter((u) => !state.unitProgress[u.id]?.completed);
}

/** Reparto de unidades y sesiones: con cuántas unidades por sesión se llega a las últimas semanas. */
function unitCapacity(plan: StudyPlan, sessionsLeft: number) {
  const perWeek = sessionsPerWeek(scheduleOf(plan));
  const examEvery = Math.max(2, Math.round(perWeek));
  const perSession = plan.minutesPerDay >= PLENTY_MINUTES ? 2 : 1;
  const sessionsBeforeFinal = Math.max(0, sessionsLeft - (FINAL_DAYS / 7) * perWeek);
  const unitShare = examEvery === 2 ? 1 / 4 : Math.floor(examEvery / 2) / examEvery;
  return {
    /** Dejando sesiones libres para repasar y practicar. */
    relaxed: sessionsBeforeFinal * unitShare * perSession,
    /** Con unidades en todas las sesiones, salvo una por semana para el simulacro. */
    max: sessionsBeforeFinal * (1 - 1 / examEvery) * perSession
  };
}

export type UnitPace = 'holgado' | 'justo' | 'insuficiente';
export type PlanVerdict = 'acelerar' | 'reforzar' | 'faltan_datos' | 'justo' | 'buen_camino';

export interface PlanForecast {
  daysLeft: number;
  sessionsLeft: number;
  hoursAvailable: number;
  /** Horas de clase de referencia hasta el B1. No deciden el pronóstico. */
  hoursReference: [number, number];
  hoursDone: number;
  unitsLeft: number;
  /** De esas, las que la prueba de nivel deja en un repaso. */
  reviewsLeft: number;
  /** Unidades por semana para dejar libres las últimas tres semanas. */
  unitsPerWeek: number;
  pace: UnitPace;
  untestedModules: string[];
  weakModules: string[];
  verdict: PlanVerdict;
}

/** Dice si se llega por lo que lo demuestra: el ritmo de unidades y las notas de los cuatro módulos. */
export function forecastPlan(plan: StudyPlan, state: UserPersistedState, today = todayISODate()): PlanForecast {
  const daysLeft = Math.max(0, daysUntil(plan.examDate, today));
  const sessionsLeft = countSessions(plan, state, today);
  const pending = pendingUnits(state, plan.startLevel);
  const unitsLeft = pending.length;
  const weeksForUnits = Math.max(1, (daysLeft - FINAL_DAYS) / 7);
  const capacity = unitCapacity(plan, sessionsLeft);
  const pace: UnitPace =
    unitsLeft <= capacity.relaxed ? 'holgado' : unitsLeft <= capacity.max ? 'justo' : 'insuficiente';

  const scores = EXAM_MODULES.map((module) => ({ label: MODULE_LABELS[module], score: recentScore(state.examHistory, module) }));
  const untestedModules = scores.filter((m) => m.score === null).map((m) => m.label);
  const weakModules = scores.filter((m) => m.score !== null && m.score < PASS_SCORE).map((m) => m.label);

  return {
    daysLeft,
    sessionsLeft,
    hoursAvailable: Math.round((sessionsLeft * plan.minutesPerDay) / 60),
    hoursReference: HOURS_TO_B1[plan.startLevel],
    hoursDone:
      timedDays(state, today)
        .filter((day) => day >= (plan.levelSince || ''))
        .reduce((sum, day) => sum + secondsOn(state, day), 0) / 3600,
    unitsLeft,
    reviewsLeft: pending.filter((u) => unitPlacement(state, u.id) === 'review').length,
    unitsPerWeek: Math.ceil((unitsLeft / weeksForUnits) * 2) / 2,
    pace,
    untestedModules,
    weakModules,
    verdict:
      pace === 'insuficiente'
        ? 'acelerar'
        : weakModules.length > 0
          ? 'reforzar'
          : untestedModules.length > 0
            ? 'faltan_datos'
            : pace === 'justo'
              ? 'justo'
              : 'buen_camino'
  };
}

const RECENT_ATTEMPTS = 3;

/** Media de los últimos simulacros de un módulo; `null` si no hay ninguno. */
function recentScore(history: ExamAttempt[], module: ExamAttempt['module']): number | null {
  const recent = history
    .filter((a) => a.module === module)
    .sort((a, b) => b.completedAt - a.completedAt)
    .slice(0, RECENT_ATTEMPTS);
  return recent.length ? recent.reduce((sum, a) => sum + a.percentage, 0) / recent.length : null;
}

/** Módulos ordenados del más flojo al más fuerte; sin intentos cuenta como 0 %. */
export function modulesByWeakness(history: ExamAttempt[]): ExamAttempt['module'][] {
  const score = (module: ExamAttempt['module']) => recentScore(history, module) ?? 0;
  return [...EXAM_MODULES].sort((a, b) => score(a) - score(b));
}

/**
 * Lista ordenada de lo que toca hoy. Es estable durante el día: lo que se completa
 * sigue en la lista marcado como hecho. Los días de descanso está vacía.
 */
export function buildDailyPlan(state: UserPersistedState, dueErrors: number, dueCards: number, today = todayISODate()): PlanTask[] {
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
  // Las falladas siguen pendientes, así que no cuentan como hechas; marcar una palabra como sabida, tampoco.
  const cardsToday = Object.values(state.srsStates).filter((s) => !s.known && s.intervalDays > 0 && isToday(s.lastReviewedAt)).length;
  // Con pocos repasos y el tope de nuevas puede no haber tantas.
  const cardsGoal = Math.min(cardCapacity(plan.minutesPerDay), cardsToday + dueCards);
  add(
    'cards',
    'Repasa tus tarjetas',
    cardsGoal > 0 ? `${Math.min(cardsToday, cardsGoal)} de ${cardsGoal} tarjetas` : 'Al día',
    Math.ceil(cardsGoal / CARDS_PER_MINUTE),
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

  // Los días desde el último mezclado no cuentan el de hoy, para que la tarea siga en la lista al terminarla.
  const sinceMixed = daysSinceMixed(state, today) ?? 0;
  const mixedEvery = finalStretch ? MIXED_EVERY_FINAL : MIXED_EVERY;
  let mixedToday = false;
  let freeSession = false;
  let examModule: ExamAttempt['module'] | null = null;
  const unitsToday: string[] = [];
  // Tras un tiempo sin lectura ni audio se le guarda sitio, junto a la conversación corta: el repaso que no quepa
  // pasa a la próxima sesión.
  const waiting = waitingComprehension(state, today);
  const reserved = waiting ? comprehensionMinutes(waiting) + TALK_SHORT_MINUTES : 0;
  const mixedFits = () =>
    sinceMixed >= mixedEvery && left >= REVIEW_MINUTES && (left < reserved || left >= reserved + REVIEW_MINUTES);
  const addMixed = () => {
    mixedToday = true;
    add(MIXED_TASK_ID, 'Repaso mezclado', 'Frases de varias unidades, para no confundirlas', REVIEW_MINUTES, { view: 'review' });
  };

  if (!examToday) {
    if (writingToday) {
      add('writing', 'Escribe un texto corto', 'Un correo o una opinión, como en el examen', WRITING_MINUTES, { view: 'writing' });
    }

    const perSession = plenty ? 2 : 1;
    const doneToday = COURSE_UNITS.filter((u) => completedDate(state.unitProgress[u.id]) === today);
    const pending = pendingUnits(state, plan.startLevel);
    // Si hay margen, las unidades van en sesiones alternas y dejan sitio para repasar y practicar.
    const unitsToDo = pending.length + doneToday.length;
    const hasMargin = unitsToDo <= unitCapacity(plan, sessionsLeft).relaxed;
    const newUnits = hasMargin && practiceSession ? 0 : perSession;
    freeSession = newUnits === 0 || unitsToDo === 0;
    const unitMinutes = (unit: CourseUnit) =>
      unitPlacement(state, unit.id) === 'review' ? KNOWN_UNIT_MINUTES : Math.min(left >= 30 ? 30 : 25, unit.estimatedMin + 5);
    // El mezclado va en las sesiones sin unidad nueva, también en las de escritura en las que no cabe.
    const noUnit = freeSession || (writingToday && left < unitMinutes(doneToday[0] || pending[0]));
    if (noUnit && mixedFits()) addMixed();
    const units = [...doneToday, ...pending].slice(0, Math.max(newUnits, doneToday.length));
    units.forEach((unit) => {
      const review = unitPlacement(state, unit.id) === 'review';
      const minutes = unitMinutes(unit);
      // La escritura tiene prioridad: si no caben las dos, la unidad pasa a la próxima sesión.
      if (writingToday && left < minutes && !doneToday.includes(unit)) return;
      unitsToday.push(unit.id);
      add(
        `unit:${unit.id}`,
        `${unit.code} · ${unit.title}`,
        review ? 'Ya la conoces: mira lo que dudes y haz sus ejercicios' : 'Lee la unidad y haz sus ejercicios',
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
    examModule = module;
    const fullTime = left >= MODULE_MINUTES[module];
    // Antes del simulacro, cómo se hace ese módulo. Si el simulacro cabía entero, no se parte por el repaso:
    // la sesión se alarga lo que haga falta.
    const firstGuide = isFirstGuide(state, module, today);
    add(
      guideTaskId(module),
      `${firstGuide ? 'Aprende' : 'Repasa'} cómo se hace ${MODULE_LABELS[module]}`,
      firstGuide ? 'Qué piden, cómo repartir el tiempo y qué frases usar' : 'Estructura, frases y trampas, antes del simulacro',
      guideMinutes(firstGuide),
      { view: 'guide', module }
    );
    const examMinutes = Math.max(10, left);
    add(
      module,
      `Simulacro de ${MODULE_LABELS[module]}`,
      !fullTime
        ? 'Haz una parte hoy; se guarda para seguir en la próxima sesión'
        : extraTurn
          ? 'Es tu módulo más flojo'
          : 'Cada módulo se aprueba por separado',
      fullTime ? MODULE_MINUTES[module] : examMinutes,
      { view: 'simulator' },
      state.examHistory.some((a) => a.module === module && isToday(a.completedAt))
    );
  }

  if (examToday && sinceMixed >= mixedEvery && left >= REVIEW_MINUTES) addMixed();

  // 4. Repaso de unidades terminadas: vuelven a los 7, 21 y 60 días, o antes si no salió bien. Las del mezclado ya están.
  const inMixed = mixedToday ? mixedUnits(state, today) : [];
  const due = dueUnits(state, today).filter((id) => !inMixed.includes(id));
  // La que se ha repasado hoy desde el curso cuenta aunque no fuera la primera.
  const reviewIds = Array.from(new Set([...due.filter((id) => log.includes(reviewTaskId(id))), ...due]));
  const keepRoom = reserved > 0 && !examModule && left >= reserved;
  const reviewRoom = keepRoom ? left - reserved : left;
  // Sin unidad nueva caben dos, para que no se acumulen.
  const reviewsToday = reviewIds.slice(0, Math.min(freeSession ? 2 : 1, Math.max(0, Math.floor(reviewRoom / REVIEW_MINUTES))));

  // 5. Hablar, en todas las sesiones: entera si cabe con los repasos y, si no, la corta. Los días de simulacro, solo si sobra tiempo.
  const talkUnit = pickTalkUnit(state, unitsToday, today);
  const short = left - reviewsToday.length * REVIEW_MINUTES - (keepRoom ? reserved - TALK_SHORT_MINUTES : 0) < talkMinutes(talkUnit);
  if (examModule !== 'sprechen' && (!examModule || left >= TALK_SHORT_MINUTES)) {
    const { goal, unitId } = talkLesson(talkUnit);
    const code = COURSE_UNITS.find((u) => u.id === unitId)!.code;
    add(
      TALK_TASK_ID,
      `Habla: ${goal.charAt(0).toLowerCase()}${goal.slice(1)}`,
      short ? `Práctica corta de ${code}` : `Frases, preguntas y una conversación de ${code}`,
      short ? TALK_SHORT_MINUTES : talkMinutes(talkUnit),
      { view: 'talk', unitId, short }
    );
  }

  reviewsToday.forEach((id) => {
    const unit = COURSE_UNITS.find((u) => u.id === id)!;
    add(
      reviewTaskId(id),
      `Repaso de ${unit.code} · ${unit.title}`,
      'Cinco frases, sin releer antes la teoría',
      REVIEW_MINUTES,
      { view: 'review', unitId: id }
    );
  });

  // 6. Una lectura o un audio de lo ya visto, solo si cabe, para no alargar la sesión.
  const comprehension = pickComprehension(state, unitsToday, today);
  if (comprehension && left >= comprehensionMinutes(comprehension)) {
    add(
      COMPREHENSION_TASK_ID,
      `${comprehension.skill === 'lesen' ? 'Lee' : 'Escucha'}: ${comprehension.title}`,
      comprehensionDetail(comprehension),
      comprehensionMinutes(comprehension),
      { view: 'comprehension', exerciseId: comprehension.id }
    );
  }

  // 7. El resto del tiempo rota entre destrezas para no dejar ninguna atrás.
  const skills: [string, string, string, number, PlanTarget][] = [
    ['dictation', 'Dictado corto', 'Escucha y escribe 5 frases', 10, { view: 'dictation' }],
    ['vocab', 'Vocabulario por temas', 'Haz el test de un tema', 10, { view: 'vocab' }],
    ['gym', 'Practica frases', 'Haz 10 ejercicios', 10, { view: 'gym' }],
    ['swiss', 'Vida en Suiza', 'Haz una situación real', 10, { view: 'swiss' }]
  ];
  // Las sesiones libres suelen caer todas en par o todas en impar: así pasan por las cuatro en ambos casos.
  const offset = (Math.floor(sessionsLeft / 2) + (sessionsLeft % 2) * 2) % skills.length;
  for (let i = 0; i < skills.length && left >= 10; i += 1) {
    const [id, title, detail, minutes, target] = skills[(offset + i) % skills.length];
    add(id, title, detail, minutes, target);
  }
  return tasks;
}
