import { TALK_LESSONS } from '../data/talk';
import { COURSE_UNITS } from '../data/units';
import type { TalkLesson, TalkLine, TalkPiece, TalkRecord, TalkSpeech, TalkSwap, UserPersistedState } from '../types';
import { shuffle } from './drillUtils';
import { isUnitSkipped } from './placement';
import { daysUntil } from './studySchedule';
import { todayISODate } from './sync';

/** Marca de la práctica en el registro del día y en el plan. */
export const TALK_TASK_ID = 'talk';
export const TALK_SHORT_MINUTES = 5;
const TALK_MINUTES = 10;
/** En B1 la respuesta larga entrena la presentación del examen. */
const TALK_MINUTES_B1 = 15;

/** Segundos para empezar a contestar: menos cada vez que la conversación sale bien. */
const START_SECONDS = [5, 4, 3];
/** Respuestas que tienen que salir para dar la práctica por buena. */
const PASS_RATE = 0.6;
/** Cada conversación se hace dos sesiones seguidas; si no sale, una más, y después espera como las demás. */
const FIRST_ROUNDS = 2;
const MAX_FIRST_TRIES = 3;
const SECOND_WAIT_DAYS = 7;
const LATER_WAIT_DAYS = 30;
/** Preguntas de otras unidades que se mezclan al repetir. */
const MIXED_QUESTIONS = 2;

export const talkLesson = (unitId: string): TalkLesson =>
  TALK_LESSONS.find((l) => l.unitId === unitId) || TALK_LESSONS[0];

const levelOf = (unitId: string) => COURSE_UNITS.find((u) => u.id === unitId)?.cefrLevel;
const isB1 = (unitId: string) => levelOf(unitId) === 'B1';

export const talkMinutes = (unitId: string): number => (isB1(unitId) ? TALK_MINUTES_B1 : TALK_MINUTES);

/** Prácticas de una unidad anteriores a `today`, de la más antigua a la más reciente. */
function pastRecords(state: UserPersistedState, unitId: string, today: string): TalkRecord[] {
  return (state.talkLog || [])
    .filter((r) => r.unitId === unitId && r.day < today)
    .sort((a, b) => a.day.localeCompare(b.day));
}

/** Veces que la conversación ha salido bien otros días. */
export const talkRound = (state: UserPersistedState, unitId: string, today = todayISODate()): number =>
  pastRecords(state, unitId, today).filter((r) => r.ok / r.total >= PASS_RATE).length;

export const startSeconds = (round: number): number => START_SECONDS[Math.min(round, START_SECONDS.length - 1)];

/**
 * Unidad de la que toca hablar: primero se repite la última conversación, luego la unidad del día,
 * y después se alternan las que llevan tiempo sin salir y las ya superadas que aún no se han hablado, la más reciente antes.
 */
export function pickTalkUnit(state: UserPersistedState, unitsToday: string[] = [], today = todayISODate()): string {
  const doneToday = (state.talkLog || []).filter((r) => r.day === today).pop();
  if (doneToday) return doneToday.unitId;

  const practiced = TALK_LESSONS.map(({ unitId }) => {
    const records = pastRecords(state, unitId, today);
    const [previous, last] = [records[records.length - 2]?.day, records[records.length - 1]?.day || ''];
    return {
      unitId,
      tries: records.length,
      round: talkRound(state, unitId, today),
      last,
      /** La última vez se retomó después de la espera. */
      wasReview: !!previous && daysUntil(last, previous) >= SECOND_WAIT_DAYS
    };
  }).filter((l) => l.tries > 0);
  const oldestFirst = [...practiced].sort((a, b) => a.last.localeCompare(b.last));
  const isRepeating = (l: (typeof practiced)[number]) => l.round < FIRST_ROUNDS && l.tries < MAX_FIRST_TRIES;

  const repeating = oldestFirst.filter(isRepeating).pop();
  if (repeating) return repeating.unitId;

  const lastWasReview = oldestFirst[oldestFirst.length - 1]?.wasReview;
  const isNew = (unitId: string) => !practiced.some((l) => l.unitId === unitId);
  const fresh = unitsToday.filter(isNew).pop();
  if (fresh) return fresh;

  const waiting = oldestFirst.find(
    (l) => daysUntil(today, l.last) >= (l.round > FIRST_ROUNDS ? LATER_WAIT_DAYS : SECOND_WAIT_DAYS)
  );
  const passed = COURSE_UNITS.filter((u) => state.unitProgress[u.id]?.completed || isUnitSkipped(state, u.id)).map((u) => u.id);
  // En B1 ya no se vuelve a las de A1 que quedaron sin hablar: ese tiempo es para las del examen.
  const inB1 = practiced.some((l) => isB1(l.unitId));
  const pending = passed.filter((id) => isNew(id) && !(inB1 && levelOf(id) === 'A1')).pop();
  // Se alternan, para que las unidades superadas sin hablar no se queden siempre para después.
  if (waiting && !(pending && lastWasReview)) return waiting.unitId;
  return pending || oldestFirst[0]?.unitId || TALK_LESSONS[0].unitId;
}

export type TalkStep =
  | { kind: 'repeat'; piece: TalkPiece }
  | { kind: 'swap'; piece: TalkPiece; swap: TalkSwap }
  | { kind: 'question'; line: TalkLine }
  /** `cue`: qué hay que decir, cuando el diálogo es el de la unidad y no vale cualquier respuesta. */
  | { kind: 'turn'; line: TalkLine; scene: string; cue?: string }
  | { kind: 'speech'; speech: TalkSpeech };

/** Frase sin asteriscos y, si se da un cambio, con esa parte cambiada. */
export const pieceText = (piece: TalkPiece, swap?: TalkSwap): string =>
  swap ? piece.de.replace(/\*[^*]+\*/, swap[3] || swap[1]) : piece.de.replace(/\*/g, '');

/** El diálogo con el que se abre la unidad: la otra persona empieza y se contesta con el segundo papel. */
function unitDialogueSteps(unitId: string): TalkStep[] {
  const dialogue = COURSE_UNITS.find((u) => u.id === unitId)?.dialogue;
  if (!dialogue) return [];
  const { lines, scene } = dialogue;
  return lines.flatMap((line, i): TalkStep[] => {
    const answer = lines[i + 1];
    if (i % 2 !== 0 || !answer) return [];
    return [{ kind: 'turn', scene, cue: answer.es, line: { de: line.de, es: line.es, model: answer.de, modelEs: answer.es } }];
  });
}

/** Pasos de una práctica. Al repetirla no se leen antes las frases, cambian las preguntas y se mezclan de otras unidades. */
export function buildTalkSteps(state: UserPersistedState, unitId: string, short: boolean): TalkStep[] {
  const lesson = talkLesson(unitId);
  const round = talkRound(state, unitId);
  const repeats: TalkStep[] = round === 0 ? lesson.pieces.map((piece) => ({ kind: 'repeat', piece })) : [];

  const perPiece = short ? 1 : 2;
  const swapRounds = Array.from({ length: perPiece }, (_, i) =>
    lesson.pieces.map((piece): TalkStep => ({ kind: 'swap', piece, swap: piece.swaps[(round * perPiece + i) % piece.swaps.length] }))
  );
  const swaps = round === 0 ? swapRounds.flat() : shuffle(swapRounds.flat());

  const others = TALK_LESSONS.filter((l) => l.unitId !== unitId && (state.talkLog || []).some((r) => r.unitId === l.unitId));
  const mixed = round === 0 ? [] : shuffle(others.flatMap((l) => l.questions)).slice(0, MIXED_QUESTIONS);
  const questions = short
    ? []
    : [...shuffle(lesson.questions).slice(0, lesson.questions.length - mixed.length), ...mixed].map(
        (line): TalkStep => ({ kind: 'question', line })
      );

  // La tercera vez, y después una de cada dos, se hace el diálogo de la unidad.
  const fromUnit = round >= 2 && round % 2 === 0 ? unitDialogueSteps(unitId) : [];
  const turns =
    fromUnit.length > 0
      ? fromUnit
      : lesson.turns.map((turn): TalkStep => ({ kind: 'turn', scene: lesson.scene, line: (round > 0 && turn.alt) || turn }));
  const speech: TalkStep[] = lesson.speech ? [{ kind: 'speech', speech: lesson.speech }] : [];

  if (!short) return [...repeats, ...swaps, ...shuffle(questions), ...turns, ...speech];
  // Con poco tiempo se alternan la conversación y la respuesta larga.
  return [...repeats, ...swaps, ...(round % 2 === 1 && speech.length > 0 ? speech : turns)];
}
