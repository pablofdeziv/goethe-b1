import type { DrillItem, ErrorCategory } from '../types';

export type Row = Omit<DrillItem, 'id' | 'level' | 'unitId'>;

const split = (sentence: string) => {
  const [before, after] = sentence.split('___');
  return [before, after];
};
/** Frase completa para escucharla, sin las pistas entre paréntesis. */
const fill = (sentence: string, word: string) => sentence.replace('___', word).replace(/\s*\([^)]*\)/g, '');

/** Elegir la palabra del hueco. */
export const pick = (
  errorCategory: ErrorCategory,
  prompt: string,
  sentence: string,
  answer: string,
  wrong: string[],
  explanation: string
): Row => ({
  mode: 'cloze',
  errorCategory,
  prompt,
  clozeParts: split(sentence),
  clozeAnswers: [answer],
  options: [answer, ...wrong],
  correctAnswer: answer,
  audioText: fill(sentence, answer),
  explanation
});

/** Escribir la palabra del hueco, sin opciones. */
export const write = (
  errorCategory: ErrorCategory,
  prompt: string,
  sentence: string,
  answer: string,
  explanation: string,
  acceptedAnswers: string[] = []
): Row => ({
  mode: 'type',
  errorCategory,
  prompt,
  clozeParts: split(sentence),
  correctAnswer: answer,
  acceptedAnswers,
  audioText: fill(sentence, answer),
  explanation
});

/** Escribir la frase entera a partir de otra. */
export const rewrite = (
  errorCategory: ErrorCategory,
  prompt: string,
  sourceSentence: string,
  answer: string,
  explanation: string,
  acceptedAnswers: string[] = []
): Row => ({
  mode: 'type',
  errorCategory,
  prompt,
  sourceSentence,
  correctAnswer: answer,
  acceptedAnswers,
  audioText: answer,
  explanation
});

/** Ordenar los bloques, separados por «|». */
export const order = (prompt: string, sentence: string, explanation: string, ...alternatives: string[]): Row => {
  const tokens = sentence.split('|');
  return {
    mode: 'order',
    errorCategory: 'E',
    prompt,
    tokens,
    answerTokens: tokens,
    ...(alternatives.length ? { altAnswers: alternatives.map((a) => a.split('|')) } : {}),
    audioText: tokens.join(' '),
    explanation
  };
};

/** Tocar la palabra equivocada, marcada con «*». */
export const hunt = (
  errorCategory: ErrorCategory,
  sentence: string,
  correctedWord: string,
  right: string,
  explanation: string
): Row => {
  const words = sentence.split(' ');
  return {
    mode: 'error_hunt',
    errorCategory,
    prompt: 'Toca la palabra que está mal',
    sentenceWords: words.map((w) => w.replace('*', '')),
    wrongIndex: words.findIndex((w) => w.startsWith('*')),
    correctedWord,
    audioText: right,
    explanation
  };
};
