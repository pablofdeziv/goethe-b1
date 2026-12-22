import type { AudioLine, HoerenT1Clip, HoerenT4Item, LesenT1Item, LesenT2Item, LesenT3Ad, LesenT3Item, LesenT4Item } from '../types';

/**
 * Atajos para escribir exámenes. Los ids se dejan vacíos porque los pone
 * `assignExamIds`, que es quien garantiza que no se repitan.
 */

export const rf = (answer: 'R' | 'F', statement: string, explanation: string): LesenT1Item => ({
  id: '',
  statement,
  answer,
  explanation
});

export const mc = (
  answer: 'a' | 'b' | 'c',
  question: string,
  [a, b, c]: [string, string, string],
  explanation: string
): LesenT2Item => ({ id: '', question, options: { a, b, c }, answer, explanation });

/** Anuncios de Lesen Teil 3, con las letras de la a a la j. */
export const ads = (rows: [title: string, body: string][]): LesenT3Ad[] =>
  rows.map(([title, body], i) => ({ letter: 'abcdefghij'[i], title, body }));

export const match = (answer: string, situation: string, explanation: string): LesenT3Item => ({
  id: '',
  situation,
  answer,
  explanation
});

export const opinion = (
  answer: 'Ja' | 'Nein',
  name: string,
  ageCity: string,
  text: string,
  explanation: string
): LesenT4Item => ({ id: '', name, ageCity, text, answer, explanation });

export const line = (speaker: AudioLine['speaker'], speakerName: string, text: string): AudioLine => ({
  speaker,
  speakerName,
  text
});

export const clip = (title: string, audio: AudioLine, rfItem: LesenT1Item, mcItem: LesenT2Item): HoerenT1Clip => ({
  id: '',
  title,
  lines: [audio],
  rfItem: { statement: rfItem.statement, answer: rfItem.answer, explanation: rfItem.explanation },
  mcItem: { question: mcItem.question, options: mcItem.options, answer: mcItem.answer, explanation: mcItem.explanation }
});

export const said = (answer: 'a' | 'b' | 'c', statement: string, explanation: string): HoerenT4Item => ({
  id: '',
  statement,
  answer,
  explanation
});
