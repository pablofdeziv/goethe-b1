import { PLACEMENT_QUESTIONS, PLACEMENT_UNIT_IDS, type PlacementQuestion } from '../data/placementTest';
import type { PlacementResult, StartLevel, UnitLevelResult, UserPersistedState } from '../types';

/** Acierto o fallo de cada pregunta ya respondida. */
export type PlacementAnswers = Record<string, boolean>;

const DRAFT_KEY = 'goethe_b1_pro_placement_draft';
/** Tras tantas unidades seguidas sin saberlas, el resto se da por no visto. */
const STOP_AFTER = 4;

const answersOf = (unitId: string, answers: PlacementAnswers) =>
  PLACEMENT_QUESTIONS[unitId].map((q) => answers[q.id]).filter((a) => a !== undefined);

/** Dos aciertos seguidos: se salta. Uno de dos: decide la tercera pregunta. Ninguno: se estudia. */
function unitResult(unitId: string, answers: PlacementAnswers): UnitLevelResult | null {
  const given = answersOf(unitId, answers);
  if (given.length < 2) return null;
  const right = given.filter(Boolean).length;
  if (given.length === 2) return right === 2 ? 'skip' : right === 0 ? 'study' : null;
  return right >= 2 ? 'review' : 'study';
}

function stopIndex(answers: PlacementAnswers): number {
  const results = PLACEMENT_UNIT_IDS.map((id) => unitResult(id, answers));
  for (let i = STOP_AFTER; i <= results.length; i += 1) {
    if (results.slice(i - STOP_AFTER, i).every((r) => r === 'study')) return i;
  }
  return results.length;
}

/** Siguiente pregunta, o `null` si la prueba ha terminado. */
export function nextQuestion(answers: PlacementAnswers): PlacementQuestion | null {
  const unitId = PLACEMENT_UNIT_IDS.slice(0, stopIndex(answers)).find((id) => unitResult(id, answers) === null);
  return unitId ? PLACEMENT_QUESTIONS[unitId][answersOf(unitId, answers).length] : null;
}

export const finishedUnits = (answers: PlacementAnswers) =>
  PLACEMENT_UNIT_IDS.filter((id) => unitResult(id, answers) !== null).length;

export const placementUnits = (answers: PlacementAnswers): Record<string, UnitLevelResult> =>
  Object.fromEntries(PLACEMENT_UNIT_IDS.map((id) => [id, unitResult(id, answers) || 'study']));

/** Nivel del que se parte: el primero en el que no se domina más de la mitad de las unidades. */
export function placementLevel(units: Record<string, UnitLevelResult>): StartLevel {
  const mastered = (level: string) => {
    const results = Object.entries(units).filter(([id]) => id.startsWith(level));
    return results.filter(([, r]) => r === 'skip').length > results.length / 2;
  };
  return !mastered('a1') ? 'A1' : !mastered('a2') ? 'A2' : 'B1';
}

/** El resultado guardado; vacío cuando se ha preferido elegir el nivel a mano. */
export function activePlacement(state: UserPersistedState): PlacementResult | null {
  return state.placement && Object.keys(state.placement.units).length > 0 ? state.placement : null;
}

export const unitPlacement = (state: UserPersistedState, unitId: string): UnitLevelResult | undefined =>
  activePlacement(state)?.units[unitId];

/** Superada en la prueba y todavía sin hacer: no entra en el plan. */
export const isUnitSkipped = (state: UserPersistedState, unitId: string) =>
  unitPlacement(state, unitId) === 'skip' && !state.unitProgress[unitId]?.completed;

export function loadPlacementDraft(): PlacementAnswers {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || 'null');
    return parsed && typeof parsed === 'object' ? (parsed as PlacementAnswers) : {};
  } catch {
    return {};
  }
}

/** La prueba a medias se guarda en este dispositivo; sin respuestas, se borra. */
export function savePlacementDraft(answers: PlacementAnswers): void {
  try {
    if (Object.keys(answers).length > 0) window.localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
    else window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Almacenamiento no disponible
  }
}
