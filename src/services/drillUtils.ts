import type { DrillItem } from '../types';

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Mezcla opciones y bloques para que la respuesta no ocupe siempre el mismo lugar. */
export function shuffleDrill(drill: DrillItem): DrillItem {
  return {
    ...drill,
    options: drill.options && shuffle(drill.options),
    tokens: drill.tokens && shuffle(drill.tokens)
  };
}

/** Vale el orden de la solución y cualquier otro igual de correcto. */
export function isOrderCorrect(drill: DrillItem, given: string[]): boolean {
  return [drill.answerTokens || [], ...(drill.altAnswers || [])].some((answer) => answer.join(' ') === given.join(' '));
}

/** «ae», «oe», «ue» y «ss» son la forma oficial de escribir sin teclado alemán. */
const normalizeTyped = (text: string) =>
  text
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/Ä/g, 'Ae')
    .replace(/Ö/g, 'Oe')
    .replace(/Ü/g, 'Ue')
    .replace(/ß/g, 'ss');

export type TypedResult = 'ok' | 'case' | 'wrong';

/** Compara la respuesta escrita con todas las válidas. `case` es correcta, pero con una mayúscula mal puesta. */
export function checkTyped(drill: DrillItem, given: string): TypedResult {
  const typed = normalizeTyped(given);
  const accepted = [drill.correctAnswer || '', ...(drill.acceptedAnswers || [])].map(normalizeTyped);
  if (accepted.includes(typed)) return 'ok';
  return accepted.some((answer) => answer.toLowerCase() === typed.toLowerCase()) ? 'case' : 'wrong';
}

/** Descarta los ejercicios de IA que no se podrían responder o corregir bien. */
export function isPlayableDrill(d: Partial<DrillItem>): boolean {
  const texts = (v: unknown, min: number): v is string[] =>
    Array.isArray(v) && v.length >= min && v.every((x) => typeof x === 'string');
  if (!d.prompt || !d.explanation) return false;
  if (d.mode === 'order') return texts(d.answerTokens, 3);
  if (d.mode === 'error_hunt') {
    return (
      texts(d.sentenceWords, 3) &&
      Number.isInteger(d.wrongIndex) &&
      d.wrongIndex! >= 0 &&
      d.wrongIndex! < d.sentenceWords.length &&
      Boolean(d.correctedWord)
    );
  }
  if (d.mode === 'type') {
    const gapOk = d.clozeParts === undefined || (texts(d.clozeParts, 2) && d.clozeParts.length === 2);
    return Boolean(d.correctAnswer) && gapOk && (d.acceptedAnswers === undefined || texts(d.acceptedAnswers, 0));
  }
  if (!texts(d.options, 2) || new Set(d.options).size !== d.options.length) return false;
  if (!d.correctAnswer || !d.options.includes(d.correctAnswer)) return false;
  if (d.mode === 'transform') return Boolean(d.sourceSentence);
  return texts(d.clozeParts, 2) && d.clozeParts.length === 2 && texts(d.clozeAnswers, 1);
}
