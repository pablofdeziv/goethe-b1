import type { ErrorLogEntry } from '../types';

/** Días de espera antes de cada repaso: al fallar vuelve enseguida; después, a los 1 y 4 días. */
export const ERROR_REVIEW_DAYS = [0, 1, 4];

export function isErrorDue(entry: ErrorLogEntry, now = Date.now()): boolean {
  return !entry.resolved && (entry.nextReviewAt || 0) <= now;
}

/** Primero los que más se resisten y, a igualdad, los más antiguos. */
export function pickErrorsToReview(due: ErrorLogEntry[], limit: number): ErrorLogEntry[] {
  return [...due]
    .sort((a, b) => (a.reviewStep || 0) - (b.reviewStep || 0) || a.createdAt - b.createdAt)
    .slice(0, limit);
}
