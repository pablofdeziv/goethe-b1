import type { ExamModel, HoerenModule, LesenModule, SchreibenTask, SprechenModel } from '../types';

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const isTextList = (v: unknown): boolean => Array.isArray(v) && v.length > 0 && v.every(isText);

function listOf(v: unknown, count: number, check: (item: Obj) => boolean): boolean {
  return Array.isArray(v) && v.length === count && v.every((item) => isObj(item) && check(item));
}

const isChoice = (item: Obj): boolean =>
  isText(item.question) &&
  isObj(item.options) &&
  isText(item.options.a) &&
  isText(item.options.b) &&
  isText(item.options.c) &&
  ['a', 'b', 'c'].includes(item.answer as string) &&
  isText(item.explanation);

const isRightWrong = (item: Obj): boolean =>
  isText(item.statement) && ['R', 'F'].includes(item.answer as string) && isText(item.explanation);

const isLines = (v: unknown): boolean =>
  Array.isArray(v) &&
  v.length > 0 &&
  v.every(
    (line) =>
      isObj(line) &&
      ['A', 'B', 'C', 'Narrator'].includes(line.speaker as string) &&
      isText(line.speakerName) &&
      isText(line.text)
  );

export function isValidLesen(v: unknown): v is LesenModule {
  if (!isObj(v) || !isObj(v.t1) || !isObj(v.t2) || !isObj(v.t3) || !isObj(v.t4) || !isObj(v.t5)) return false;
  const isArticle = (a: unknown) => isObj(a) && isText(a.title) && isText(a.text) && listOf(a.items, 3, isChoice);
  const letters = Array.isArray(v.t3.ads) ? v.t3.ads.map((ad) => (isObj(ad) ? ad.letter : undefined)) : [];
  return (
    isText(v.t1.title) &&
    isText(v.t1.text) &&
    listOf(v.t1.items, 6, isRightWrong) &&
    isArticle(v.t2.article1) &&
    isArticle(v.t2.article2) &&
    listOf(v.t3.ads, 10, (ad) => isText(ad.title) && isText(ad.body)) &&
    letters.join('') === 'abcdefghij' &&
    listOf(
      v.t3.items,
      7,
      (it) =>
        isText(it.situation) &&
        (it.answer === '0' || letters.includes(it.answer)) &&
        isText(it.explanation)
    ) &&
    isText(v.t4.question) &&
    listOf(
      v.t4.items,
      7,
      (it) =>
        isText(it.name) &&
        isText(it.ageCity) &&
        isText(it.text) &&
        ['Ja', 'Nein'].includes(it.answer as string) &&
        isText(it.explanation)
    ) &&
    isText(v.t5.title) &&
    isText(v.t5.text) &&
    listOf(v.t5.items, 4, isChoice)
  );
}

export function isValidHoeren(v: unknown): v is HoerenModule {
  if (!isObj(v) || !isObj(v.t2) || !isObj(v.t3) || !isObj(v.t4)) return false;
  return (
    listOf(
      v.t1,
      5,
      (clip) =>
        isText(clip.title) &&
        isLines(clip.lines) &&
        isObj(clip.rfItem) &&
        isRightWrong(clip.rfItem) &&
        isObj(clip.mcItem) &&
        isChoice(clip.mcItem)
    ) &&
    isText(v.t2.title) &&
    isLines(v.t2.lines) &&
    listOf(v.t2.items, 5, isChoice) &&
    isText(v.t3.title) &&
    isLines(v.t3.lines) &&
    listOf(v.t3.items, 7, isRightWrong) &&
    isText(v.t4.title) &&
    isObj(v.t4.speakers) &&
    isText(v.t4.speakers.a) &&
    isText(v.t4.speakers.b) &&
    isText(v.t4.speakers.c) &&
    isLines(v.t4.lines) &&
    listOf(
      v.t4.items,
      8,
      (it) => isText(it.statement) && ['a', 'b', 'c'].includes(it.answer as string) && isText(it.explanation)
    )
  );
}

export function isValidSchreiben(v: unknown): v is SchreibenTask[] {
  return listOf(
    v,
    3,
    (t) => isText(t.title) && isText(t.prompt) && isTextList(t.bullets) && isTextList(t.redemittel)
  );
}

export function isValidSprechen(v: unknown): v is SprechenModel {
  if (!isObj(v) || !isObj(v.t1) || !isObj(v.t3ReversePresentation)) return false;
  return (
    isText(v.t1.title) &&
    isText(v.t1.situation) &&
    isTextList(v.t1.bullets) &&
    isText(v.t1.partnerName) &&
    isText(v.t1.openingLine) &&
    isTextList(v.t1.constraints) &&
    listOf(
      v.t2Topics,
      2,
      (tp) =>
        isText(tp.title) &&
        listOf(tp.slides, 5, (s) => isText(s.title) && isText(s.prompt) && isTextList(s.redemittel))
    ) &&
    isText(v.t3ReversePresentation.topic) &&
    isText(v.t3ReversePresentation.speakerName) &&
    isText(v.t3ReversePresentation.text)
  );
}

/** Los ids los asigna la app: la IA puede repetirlos y dos preguntas compartirían respuesta. */
export function assignExamIds(exam: ExamModel): ExamModel {
  const withIds = <T extends { id: string }>(items: T[], prefix: string): T[] =>
    items.map((item, i) => ({ ...item, id: `${exam.id}-${prefix}-${i + 1}` }));
  const { lesen, hoeren, sprechen } = exam;
  return {
    ...exam,
    lesen: {
      ...lesen,
      t1: { ...lesen.t1, items: withIds(lesen.t1.items, 'lt1') },
      t2: {
        article1: { ...lesen.t2.article1, items: withIds(lesen.t2.article1.items, 'lt2a') },
        article2: { ...lesen.t2.article2, items: withIds(lesen.t2.article2.items, 'lt2b') }
      },
      t3: { ...lesen.t3, items: withIds(lesen.t3.items, 'lt3') },
      t4: { ...lesen.t4, items: withIds(lesen.t4.items, 'lt4') },
      t5: { ...lesen.t5, items: withIds(lesen.t5.items, 'lt5') }
    },
    hoeren: {
      ...hoeren,
      t1: withIds(hoeren.t1, 'ht1'),
      t2: { ...hoeren.t2, items: withIds(hoeren.t2.items, 'ht2') },
      t3: { ...hoeren.t3, items: withIds(hoeren.t3.items, 'ht3') },
      t4: { ...hoeren.t4, items: withIds(hoeren.t4.items, 'ht4') }
    },
    schreiben: withIds(exam.schreiben, 'sch'),
    sprechen: { ...sprechen, t2Topics: withIds(sprechen.t2Topics, 't2') }
  };
}
