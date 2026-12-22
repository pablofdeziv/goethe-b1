import type { VocabEntry, VocabTopic } from '../types';
import type { VocabRow } from './vocabExtra';
import { B1_NEW_ROWS } from './vocabB1New';
import { B1_TOPIC_ROWS } from './vocabB1Topics';
import { B1_TOPIC_ROWS_2 } from './vocabB1Topics2';

export const B1_TOPICS: VocabTopic[] = [
  {
    id: 't24-describir',
    number: 24,
    title: 'Describir personas, cosas y situaciones',
    shortTitle: 'Describir',
    description: 'Adjetivos y adverbios frecuentes, con sus contrarios.',
    entries: []
  },
  {
    id: 't25-naturaleza',
    number: 25,
    title: 'Naturaleza, animales y tiempo',
    shortTitle: 'Naturaleza',
    description: 'Paisaje, plantas, animales y el parte meteorológico.',
    entries: []
  },
  {
    id: 't26-tiempo-lugar',
    number: 26,
    title: 'Cuándo, dónde y cuánto',
    shortTitle: 'Tiempo y lugar',
    description: 'Momentos, frecuencia, posición y cantidades.',
    entries: []
  },
  {
    id: 't27-comunicacion',
    number: 27,
    title: 'Hablar, llamar y escribir',
    shortTitle: 'Comunicación',
    description: 'Teléfono, correo y verbos para pedir, contar y aclarar.',
    entries: []
  },
  {
    id: 't28-sucesos',
    number: 28,
    title: 'Sucesos, normas y emergencias',
    shortTitle: 'Sucesos',
    description: 'Accidentes, delitos, policía y avisos.',
    entries: []
  }
];

const ROWS: Record<string, VocabRow[]> = { ...B1_TOPIC_ROWS, ...B1_TOPIC_ROWS_2, ...B1_NEW_ROWS };

/** Las notas de uso en Suiza empiezan por «CH». */
const noteField = (note: string): Partial<VocabEntry> =>
  /^CH\b/.test(note) ? { regionNote: note } : { collocationOrAntonym: note };

/** Palabras de la lista oficial del Goethe B1 que faltaban en cada tema, con ids estables según su posición. */
export function officialEntries(topicId: string): VocabEntry[] {
  const topicNumber = topicId.match(/^t(\d+)/)?.[1];
  return (ROWS[topicId] || []).map(([kind, level, word, meaning, de, es, quizTarget, note], i) => ({
    id: `vb${topicNumber}-${i + 1}`,
    topicId,
    kind,
    level,
    word,
    meaning,
    quizTarget,
    examples: [{ de, es }],
    ...(note && (kind === 'verb' && note.includes('·') ? { verbForms: note } : noteField(note)))
  }));
}
