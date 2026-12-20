import type { SRSState, SRSRating } from '../types';

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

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
      lastReviewedAt: now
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
    dueAt: now + nextIntervalDays * DAY,
    lastReviewedAt: now
  };
}

export function previewNextIntervalLabel(prev: SRSState | undefined, rating: SRSRating): string {
  const next = computeNextSRS('preview', prev, rating, 0);
  if (next.intervalDays === 0) return '1m';
  return `${next.intervalDays}d`;
}

export function isCardDue(state: SRSState | undefined, now = Date.now()): boolean {
  if (!state) return true; // new card is due immediately
  return state.dueAt <= now;
}

export function isCardMastered(state: SRSState | undefined): boolean {
  return Boolean(state && state.intervalDays >= 7 && state.reps >= 1);
}
