import type { AudioLine, ComprehensionBlock, ComprehensionExercise, ComprehensionItem } from '../../types';

/** Atajos para escribir las prácticas. `quote` es siempre un trozo literal del texto o del audio. */

export const rf = (answer: 'R' | 'F', question: string, quote: string, why: string): ComprehensionItem => ({
  kind: 'choice',
  question,
  options: ['Richtig', 'Falsch'],
  answer: answer === 'R' ? 'Richtig' : 'Falsch',
  quote,
  why
});

export const mc = (
  answer: 'a' | 'b' | 'c',
  question: string,
  options: [string, string, string],
  quote: string,
  why: string
): ComprehensionItem => ({ kind: 'list', question, options, answer: options['abc'.indexOf(answer)], quote, why });

/** Lesen Teil 3: la letra del anuncio o '0' si ninguno sirve; en ese caso no hay cita. */
export const match = (answer: string, letters: string, question: string, quote: string, why: string): ComprehensionItem => ({
  kind: 'choice',
  question,
  options: [...letters, '0'],
  answer,
  ...(quote ? { quote } : {}),
  why
});

/** Hören Teil 4: quién lo dice. */
export const who =
  (speakers: string[]) =>
  (answer: string, question: string, quote: string, why: string): ComprehensionItem => ({
    kind: 'choice',
    question,
    options: speakers,
    answer,
    quote,
    why
  });

/** Lesen Teil 4: una opinión con su pregunta de sí o no. */
export const opinion = (person: string, text: string, answer: 'Ja' | 'Nein', quote: string, why: string): ComprehensionBlock => ({
  title: person,
  text,
  items: [{ kind: 'choice', question: '', options: ['Ja', 'Nein'], answer, quote, why }]
});

export const ads = (list: [title: string, text: string][]): ComprehensionBlock[] =>
  list.map(([title, text], i) => ({ label: 'ABCDEFGHI'[i], title, text }));

export const line = (speaker: AudioLine['speaker'], speakerName: string, text: string): AudioLine => ({ speaker, speakerName, text });

/** Diálogo escrito como guion: cada línea empieza por la voz (A, B o C). */
export const dialogue = (names: Partial<Record<'A' | 'B' | 'C', string>>, script: string): AudioLine[] =>
  script
    .trim()
    .split('\n')
    .map((row) => {
      const speaker = row[0] as 'A' | 'B' | 'C';
      return line(speaker, names[speaker]!, row.slice(2).trim());
    });

type Extra = Pick<ComprehensionExercise, 'words'> & Partial<Pick<ComprehensionExercise, 'items' | 'question'>>;

const exercise =
  (skill: ComprehensionExercise['skill']) =>
  (unitId: string, part: ComprehensionExercise['part'], title: string, blocks: ComprehensionBlock[], extra: Extra): ComprehensionExercise => ({
    id: `${unitId}-${skill}-${part}`,
    unitId,
    skill,
    part,
    title,
    blocks,
    items: [],
    ...extra
  });

export const lesen = exercise('lesen');
export const hoeren = exercise('hoeren');
