import { VOCAB_BY_FREQUENCY } from '../data/vocabPriority';
import { VOCAB_TOPICS } from '../data/vocabTopics';
import type { Flashcard, UserPersistedState, VocabEntry } from '../types';
import { isCardDue, startOfDay } from './srs';
import { countSessions, daysUntil, scheduleOf, sessionsPerWeek } from './studySchedule';
import { CARDS_PER_MINUTE, FINAL_DAYS, cardCapacity } from './studyPlan';
import { toISODate } from './sync';

const VOCAB_ENTRIES = VOCAB_TOPICS.flatMap((topic) => topic.entries);
const RANK = new Map(VOCAB_BY_FREQUENCY.map((id, i) => [id, i]));
const LEVELS = ['A1', 'A2', 'B1'];
/** Tarjetas de serie (conectores, frases de examen…): una por cada tantas palabras. */
const WORDS_PER_PRELOADED = 2;

/** Sin plan de estudio no hay fecha ni tiempo con los que calcular. */
export const DEFAULT_NEW_PER_DAY = 3;
const MAX_NEW_PER_DAY = 30;

const VOCAB_PREFIX = 'from-vocab-';
export const vocabCardId = (entryId: string) => `${VOCAB_PREFIX}${entryId}`;
const ENTRY_BY_CARD = new Map(VOCAB_ENTRIES.map((entry) => [vocabCardId(entry.id), entry]));

/** Una palabra está en las tarjetas si se añadió a mano o si ya salió como nueva. */
export const hasVocabCard = (state: UserPersistedState, entryId: string) =>
  Boolean(state.srsStates[vocabCardId(entryId)]) || state.customCards.some((c) => c.id === vocabCardId(entryId));

export function vocabCard(entry: VocabEntry): Flashcard {
  const ex = entry.examples[0];
  const back = [entry.word, entry.verbForms, entry.collocationOrAntonym, ex?.de && `Ejemplo: ${ex.de}`];
  return {
    id: vocabCardId(entry.id),
    deckId: entry.kind === 'verb' ? 'verb_prep' : 'vocab_b1',
    level: entry.level === 'B1' ? 'B1' : 'A1-A2',
    front: entry.meaning,
    frontHint: `${entry.level} · ${entry.kind === 'noun' ? 'Artículo + Plural' : entry.kind}`,
    back: back.filter(Boolean).join('\n'),
    audioText: ex?.de ? `${entry.word}. ${ex.de}` : entry.word,
    swissNote: entry.regionNote,
    isCustom: true,
    createdAt: Date.now()
  };
}

/** «warten auf + Akk → Ich…» o «die Frist, -en\n…» se quedan en la palabra. */
const headword = (text: string) => text.split(/ → |\n|,|\(|\+|;| \/ /)[0].trim();

const rankOf = (cardId: string) => RANK.get(cardId.slice(VOCAB_PREFIX.length)) ?? RANK.size;

/** Vocabulario que puede salir solo, por frecuencia. Las filas con varias palabras («WG · EG») sirven de consulta, no de tarjeta. */
const WORD_CARDS = VOCAB_ENTRIES.filter((entry) => !entry.word.includes('·'))
  .map((entry) => ({ level: LEVELS.indexOf(entry.level), headword: headword(entry.word), card: vocabCard(entry) }))
  .sort((a, b) => rankOf(a.card.id) - rankOf(b.card.id));

type CardState = Pick<UserPersistedState, 'srsStates' | 'customCards' | 'deletedAt'>;

/** Palabras que salieron solas: basta con su repaso guardado, la tarjeta se vuelve a crear. */
export function introducedVocabCards({ srsStates, customCards, deletedAt }: CardState): Flashcard[] {
  const own = new Set(customCards.map((c) => c.id));
  return Object.keys(srsStates).flatMap((id) => {
    const entry = ENTRY_BY_CARD.get(id);
    return entry && !own.has(id) && !deletedAt?.[id] ? [vocabCard(entry)] : [];
  });
}

/**
 * Tarjetas sin ver, en el orden en que saldrán: las propias, las palabras añadidas a mano y el resto del
 * vocabulario desde el nivel de partida, de más a menos frecuente, con las de serie intercaladas.
 */
export function buildNewCards(state: CardState & Pick<UserPersistedState, 'studyPlan'>, preloaded: Flashcard[]): Flashcard[] {
  const { srsStates, customCards, deletedAt, studyPlan } = state;
  const unseen = customCards.filter((c) => !srsStates[c.id]);
  const isVocab = (c: Flashcard) => c.id.startsWith(VOCAB_PREFIX);
  const added = unseen.filter(isVocab).sort((a, b) => rankOf(a.id) - rankOf(b.id));

  const own = new Set(customCards.map((c) => c.id));
  const covered = new Set(preloaded.filter((c) => c.deckId !== 'irregular_verbs').map((c) => headword(c.back)));
  const firstLevel = LEVELS.indexOf(studyPlan?.startLevel || 'A1');
  const words = WORD_CARDS.filter(
    ({ level, headword: word, card: { id } }) =>
      level >= firstLevel && !srsStates[id] && !own.has(id) && !deletedAt?.[id] && !covered.has(word)
  ).map(({ card }) => card);

  const fixed = preloaded.filter((c) => !srsStates[c.id]);
  const mixed: Flashcard[] = [];
  for (let i = 0; i * WORDS_PER_PRELOADED < words.length || i < fixed.length; i += 1) {
    mixed.push(...words.slice(i * WORDS_PER_PRELOADED, (i + 1) * WORDS_PER_PRELOADED), ...fixed.slice(i, i + 1));
  }
  return [...unseen.filter((c) => !isVocab(c)), ...added, ...mixed];
}

/**
 * Tarjetas por sesión que acaba suponiendo cada nueva diaria al cabo de tantos días.
 * Simulado con los intervalos de srs.ts y un 85 % de aciertos.
 */
const LOAD_BY_DAYS: [number, number][] = [[0, 1], [7, 1.6], [15, 2.9], [30, 4.1], [60, 5.7], [90, 6.7], [120, 7.8], [165, 8.6], [240, 10.1], [300, 11.4]];

function loadFactor(days: number): number {
  const next = LOAD_BY_DAYS.findIndex(([d]) => d >= days);
  if (next < 0) return LOAD_BY_DAYS[LOAD_BY_DAYS.length - 1][1];
  if (next === 0) return LOAD_BY_DAYS[0][1];
  const [d0, f0] = LOAD_BY_DAYS[next - 1];
  const [d1, f1] = LOAD_BY_DAYS[next];
  return f0 + ((days - d0) / (d1 - d0)) * (f1 - f0);
}

export interface NewCardPace {
  automatic: boolean;
  /** Nuevas por día de estudio. */
  perDay: number;
  /** Las que aún caben hoy. */
  leftToday: number;
  /** Se han recortado las de hoy porque los repasos llenan la sesión. */
  busyToday: boolean;
  /** Tarjetas por sesión a las que se llega cerca del examen. */
  load: number;
  /** Datos hasta el examen; `null` sin plan o con el examen pasado. */
  goal: {
    /** Quedan menos de tres semanas: en automático, solo repasos. */
    finalStretch: boolean;
    /** Tarjetas sin ver, descontando las que seguramente ya se saben. */
    remaining: number;
    /** De esas, las que da tiempo a ver. */
    fits: number;
    /** Minutos de tarjetas por sesión para verlas todas. */
    minutesForAll: number;
  } | null;
}

/** Con menos tarjetas vistas, la parte de conocidas aún no dice nada. */
const MIN_SEEN_FOR_SHARE = 20;

export function newCardPace(state: UserPersistedState, unseen: number, now = Date.now()): NewCardPace {
  const today = startOfDay(now);
  const cards = Object.values(state.srsStates);
  const seenToday = cards.filter((s) => (s.firstReviewedAt || 0) >= today).length;
  const manual = state.settings.newCardsPerDay || undefined;
  const plan = state.studyPlan;
  const iso = toISODate(new Date(now));
  const daysLeft = plan ? daysUntil(plan.examDate, iso) : 0;

  if (!plan || daysLeft <= 0) {
    const perDay = manual ?? DEFAULT_NEW_PER_DAY;
    return {
      automatic: manual === undefined,
      perDay,
      leftToday: Math.max(0, perDay - seenToday),
      busyToday: false,
      load: Math.round(perDay * loadFactor(150)),
      goal: null
    };
  }

  const known = cards.filter((s) => s.known).length;
  const judged = known + cards.filter((s) => s.firstReviewedAt).length;
  const remaining = Math.round((unseen + seenToday) * (1 - (judged >= MIN_SEEN_FOR_SHARE ? known / judged : 0)));

  const finalStretch = daysLeft <= FINAL_DAYS;
  const perWeek = sessionsPerWeek(scheduleOf(plan));
  const sessions = Math.max(1, countSessions(plan, state, iso) - (FINAL_DAYS / 7) * perWeek);
  const factor = loadFactor(daysLeft);
  const capacity = cardCapacity(plan.minutesPerDay);
  const needed = Math.ceil(remaining / sessions);
  const affordable = Math.max(1, Math.round(capacity / factor));
  const perDay = manual ?? (finalStretch ? 0 : Math.min(needed, affordable, MAX_NEW_PER_DAY));

  // Los repasos van antes: si llenan la sesión, hoy salen menos nuevas. Los ya hechos cuentan, para que no cambie a mitad de día.
  const reviews = cards.filter(
    (s) => !s.known && (s.firstReviewedAt || 0) < today && (isCardDue(s, now) || (s.lastReviewedAt || 0) >= today)
  ).length;
  const allowance = manual ?? Math.min(perDay, Math.max(0, capacity - reviews));

  return {
    automatic: manual === undefined,
    perDay,
    leftToday: Math.max(0, allowance - seenToday),
    busyToday: allowance < perDay,
    load: Math.round(perDay * factor),
    goal: {
      finalStretch,
      remaining,
      fits: finalStretch && manual === undefined ? 0 : Math.min(remaining, Math.round(perDay * sessions)),
      minutesForAll: Math.ceil((needed * factor) / CARDS_PER_MINUTE)
    }
  };
}
