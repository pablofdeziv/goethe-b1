import type { Flashcard, SRSState, SRSRating } from '../types';

const MINUTE = 60 * 1000;

/** Medianoche local del día de `ts`, `days` días después. */
export function startOfDay(ts: number, days = 0): number {
  const date = new Date(ts);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date.getTime();
}

/**
 * Simple, rock-solid Anki-inspired SRS algorithm tailored for B1 fast retention.
 * Initial intervals match requested buttons:
 *   Otra vez: 1 min | Difícil: 1 d | Bien: 3 d | Fácil: 7 d
 * Subsequent reviews scale through: 1d -> 3d -> 7d -> 14d -> 30d+
 */
export function computeNextSRS(
  cardId: string,
  prev: SRSState | undefined,
  rating: SRSRating,
  now = Date.now()
): SRSState {
  // Acertar antes de tiempo no demuestra que se recuerde a la larga: el repaso sigue en su fecha.
  if (prev && rating !== 'again' && isEarlyReview(prev, now)) return prev;

  const firstReviewedAt = prev ? prev.firstReviewedAt : now;
  // Firestore no admite valores undefined.
  const first = firstReviewedAt ? { firstReviewedAt } : {};
  const ease = prev?.ease ?? 2.5;
  const reps = prev?.reps ?? 0;
  const lapses = prev?.lapses ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;

  if (rating === 'again') {
    return {
      cardId,
      intervalDays: 0,
      ease: Math.max(1.3, ease - 0.2),
      reps: 0,
      lapses: lapses + 1,
      dueAt: now + 1 * MINUTE,
      lastReviewedAt: now,
      ...first
    };
  }

  let nextIntervalDays = 1;
  let nextEase = ease;

  if (rating === 'hard') {
    nextIntervalDays = prevInterval <= 0 ? 1 : prevInterval === 1 ? 2 : Math.round(prevInterval * 1.25);
    nextEase = Math.max(1.3, ease - 0.12);
  } else if (rating === 'good') {
    if (reps === 0 || prevInterval <= 0) nextIntervalDays = 3;
    else if (prevInterval < 3) nextIntervalDays = 3;
    else if (prevInterval < 7) nextIntervalDays = 7;
    else if (prevInterval < 14) nextIntervalDays = 14;
    else if (prevInterval < 30) nextIntervalDays = 30;
    else nextIntervalDays = Math.min(90, Math.round(prevInterval * ease * 0.7));
  } else {
    // easy
    if (reps === 0 || prevInterval <= 0) nextIntervalDays = 7;
    else if (prevInterval < 7) nextIntervalDays = 14;
    else if (prevInterval < 14) nextIntervalDays = 30;
    else nextIntervalDays = Math.min(120, Math.round(prevInterval * ease));
    nextEase = Math.min(3.0, ease + 0.12);
  }

  return {
    cardId,
    intervalDays: nextIntervalDays,
    ease: nextEase,
    reps: reps + 1,
    lapses,
    dueAt: startOfDay(now, nextIntervalDays),
    lastReviewedAt: now,
    ...first
  };
}

export function previewNextIntervalLabel(prev: SRSState | undefined, rating: SRSRating, now = Date.now()): string {
  const next = computeNextSRS('preview', prev, rating, now);
  if (next === prev) return 'sin cambios';
  if (next.intervalDays === 0) return '1m';
  return `${next.intervalDays}d`;
}

export function isCardDue(state: SRSState | undefined, now = Date.now()): boolean {
  if (!state) return true; // new card is due immediately
  // Las falladas vuelven al minuto; las demás, en cualquier momento de su día.
  return (state.intervalDays > 0 ? startOfDay(state.dueAt) : state.dueAt) <= now;
}

/** Repaso voluntario de una tarjeta que aún no toca. */
function isEarlyReview(state: SRSState, now: number): boolean {
  return state.intervalDays > 0 && !isCardDue(state, now);
}

/** Una palabra que ya se sabía: se comprueba una vez a los dos meses, en días repartidos. */
export function knownCardState(cardId: string, now = Date.now()): SRSState {
  const intervalDays = 45 + Math.floor(Math.random() * 31);
  return {
    cardId,
    intervalDays,
    ease: 2.5,
    reps: 2,
    lapses: 0,
    dueAt: startOfDay(now, intervalDays),
    lastReviewedAt: now,
    known: true
  };
}

/**
 * Tarjetas de hoy: los repasos, primero los más atrasados; después las nuevas que caben,
 * y al final las recién falladas, para no terminar sin haberlas acertado.
 * `newCards` son las que están sin ver, en el orden en que deben salir.
 */
export function buildCardQueue(
  cards: Flashcard[],
  newCards: Flashcard[],
  srsStates: Record<string, SRSState>,
  newLeft: number,
  now = Date.now()
): Flashcard[] {
  const seen = cards.filter((c) => srsStates[c.id]).sort((a, b) => srsStates[a.id].dueAt - srsStates[b.id].dueAt);
  const due = seen.filter((c) => isCardDue(srsStates[c.id], now));
  const fresh = newCards.slice(0, newLeft);
  const failed = seen.filter((c) => srsStates[c.id].intervalDays === 0 && !isCardDue(srsStates[c.id], now));
  return [...due, ...fresh, ...failed];
}

/** Dominada: acertada al menos dos veces, en días distintos. Un «Fácil» el primer día no basta. */
export function isCardMastered(state: SRSState | undefined): boolean {
  return Boolean(state && state.intervalDays >= 7 && state.reps >= 2);
}
