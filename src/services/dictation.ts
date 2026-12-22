import { VOCAB_TOPICS } from '../data/vocabTopics';
import { shuffle } from './drillUtils';

export type DictationLevel = 'A2' | 'B1';

export interface DictationSentence {
  de: string;
  es: string;
}

export type WordStatus = 'ok' | 'case' | 'wrong' | 'missing' | 'extra';

export interface WordResult {
  status: WordStatus;
  expected: string;
  typed: string;
}

/** Frases del vocabulario con una longitud cómoda para retenerlas de oído. */
export function pickDictation(level: DictationLevel, count = 5): DictationSentence[] {
  const [min, max] = level === 'A2' ? [4, 8] : [8, 13];
  const pool = VOCAB_TOPICS.flatMap((t) => t.entries)
    .filter((e) => (level === 'A2' ? e.level !== 'B1' : e.level !== 'A1'))
    .map((e) => e.examples[0])
    .filter((ex) => {
      const words = ex.de.split(/\s+/).length;
      return words >= min && words <= max && !/[„“()/—·\d]/.test(ex.de);
    });
  return shuffle(pool).slice(0, count);
}

function toWords(text: string): string[] {
  return text
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w));
}

/** En Suiza no se usa la ß, así que «ss» también vale. */
const spelling = (word: string) => word.replace(/ß/g, 'ss');
const loose = (word: string) => spelling(word).toLowerCase();

/** Compara palabra a palabra, alineando las dos frases aunque falte o sobre alguna. */
export function compareDictation(expectedText: string, typedText: string): WordResult[] {
  const expected = toWords(expectedText);
  const typed = toWords(typedText);
  const cost = (i: number, j: number) => (loose(expected[i]) === loose(typed[j]) ? 0 : 1);

  const dist: number[][] = Array.from({ length: expected.length + 1 }, (_, i) =>
    Array.from({ length: typed.length + 1 }, (__, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= expected.length; i += 1) {
    for (let j = 1; j <= typed.length; j += 1) {
      dist[i][j] = Math.min(dist[i - 1][j - 1] + cost(i - 1, j - 1), dist[i - 1][j] + 1, dist[i][j - 1] + 1);
    }
  }

  const result: WordResult[] = [];
  let i = expected.length;
  let j = typed.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dist[i][j] === dist[i - 1][j - 1] + cost(i - 1, j - 1)) {
      const [e, t] = [expected[i - 1], typed[j - 1]];
      // La mayúscula inicial de la frase no se exige.
      const firstWord = i === 1;
      const status = spelling(e) === spelling(t) || (firstWord && loose(e) === loose(t)) ? 'ok' : loose(e) === loose(t) ? 'case' : 'wrong';
      result.unshift({ status, expected: e, typed: t });
      i -= 1;
      j -= 1;
    } else if (i > 0 && dist[i][j] === dist[i - 1][j] + 1) {
      result.unshift({ status: 'missing', expected: expected[i - 1], typed: '' });
      i -= 1;
    } else {
      result.unshift({ status: 'extra', expected: '', typed: typed[j - 1] });
      j -= 1;
    }
  }
  return result;
}
