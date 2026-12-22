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
  if (!texts(d.options, 2) || new Set(d.options).size !== d.options.length) return false;
  if (!d.correctAnswer || !d.options.includes(d.correctAnswer)) return false;
  if (d.mode === 'transform') return Boolean(d.sourceSentence);
  return texts(d.clozeParts, 2) && d.clozeParts.length === 2 && texts(d.clozeAnswers, 1);
}
