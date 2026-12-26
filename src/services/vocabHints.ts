import type { Flashcard, VocabEntry } from '../types';

/** Traducciones sueltas de un significado: «el piso / apartamento (CH)» → «piso», «apartamento». */
function meaningKeys(meaning: string): string[] {
  return meaning
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .split(/[/,;·]/)
    .map((part) => part.trim().replace(/^(el|la|los|las|un|una)\s+/, '').replace(/\s+/g, ' '))
    .filter(Boolean);
}

/** Forma corta para la pista: sin plural ni aclaraciones. */
const shortWord = (word: string) => word.replace(/\s*\([^)]*\)/g, '').split(',')[0].trim();

/** Los adverbios están repartidos entre adjetivos y expresiones. */
const wordClass = (entry: VocabEntry) => (entry.kind === 'adj' ? 'expr' : entry.kind);

/** «der Friede» y «der Frieden» son la misma palabra. */
const isSameWord = (a: string, b: string) => a === b || a === `${b}n` || b === `${a}n`;

/** «abfahren / ankommen» delataría la respuesta en la tarjeta de «ankommen». */
const sharesWord = (a: string, b: string) => a.split(' / ').some((x) => b.split(' / ').some((y) => isSameWord(x, y)));

/**
 * Pista para las palabras cuya traducción vale también para otras: la frase de ejemplo en español
 * y las que no son. Así acordarse de un sinónimo no cuenta como fallo.
 */
export function buildVocabHints(entries: VocabEntry[]): Map<string, string> {
  const byMeaning = new Map<string, VocabEntry[]>();
  for (const entry of entries) {
    // Las filas con varias palabras («WG · EG · OG») no son sinónimos de nada.
    if (entry.word.includes('·')) continue;
    for (const key of new Set(meaningKeys(entry.meaning))) {
      byMeaning.set(key, [...(byMeaning.get(key) || []), entry]);
    }
  }
  const hints = new Map<string, string>();
  for (const entry of entries) {
    const own = shortWord(entry.word);
    const others = new Set(
      meaningKeys(entry.meaning)
        .flatMap((key) => byMeaning.get(key) || [])
        .filter((other) => wordClass(other) === wordClass(entry))
        .map((other) => shortWord(other.word))
        .filter((word) => !sharesWord(word, own))
    );
    if (others.size === 0) continue;
    const sentence = entry.examples[0]?.es;
    const exclude = `No es: ${[...others].slice(0, 4).join(', ')}.`;
    hints.set(entry.id, sentence ? `«${sentence}» ${exclude}` : exclude);
  }
  return hints;
}

/** Añade la pista al mostrar la tarjeta, sin tocar la guardada: también sirve para las que ya existían. */
export function withVocabHint(card: Flashcard, hint: string | undefined): Flashcard {
  return hint ? { ...card, contextHint: hint } : card;
}
