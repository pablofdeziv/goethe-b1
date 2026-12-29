import { useCallback, useEffect, useState } from 'react';

export type ExamModuleId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

const DRAFT_PREFIX = 'goethe_b1_pro_draft_';

function draftKey(examId: string, module: ExamModuleId): string {
  return `${DRAFT_PREFIX}${examId}_${module}`;
}

function readDraft<T extends object>(key: string): Partial<T> | null {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(key) || 'null');
    return parsed && typeof parsed === 'object' ? (parsed as Partial<T>) : null;
  } catch {
    return null;
  }
}

export function hasExamDraft(examId: string, module: ExamModuleId): boolean {
  return readDraft(draftKey(examId, module)) !== null;
}

/** El intento se finalizó a mano y solo queda guardado para verlo o corregirlo. */
export function isExamDraftFinished(examId: string, module: ExamModuleId): boolean {
  return readDraft<{ finished: boolean }>(draftKey(examId, module))?.finished === true;
}

/** Borra los simulacros a medias de un examen, o todos si no se indica ninguno. */
export function clearExamDrafts(examId?: string): void {
  try {
    const prefix = examId ? `${DRAFT_PREFIX}${examId}_` : DRAFT_PREFIX;
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith(prefix))
      .forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Almacenamiento no disponible
  }
}

/**
 * Estado de un módulo que se guarda en este dispositivo mientras está a medias.
 * `isInProgress` decide si hay algo que guardar; cuando deja de haberlo, el borrador se borra.
 */
export function useExamDraft<T extends object>(
  examId: string,
  module: ExamModuleId,
  initial: T,
  isInProgress: (draft: T) => boolean
): [T, (patch: Partial<T> | ((prev: T) => Partial<T>)) => void, () => void] {
  const key = draftKey(examId, module);
  const [draft, setDraft] = useState<T>(() => ({ ...initial, ...(readDraft<T>(key) || {}) }));

  useEffect(() => {
    try {
      if (isInProgress(draft)) window.localStorage.setItem(key, JSON.stringify(draft));
      else window.localStorage.removeItem(key);
    } catch {
      // Almacenamiento lleno o navegación privada
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, key]);

  const update = useCallback((patch: Partial<T> | ((prev: T) => Partial<T>)) => {
    setDraft((prev) => ({ ...prev, ...(typeof patch === 'function' ? patch(prev) : patch) }));
  }, []);

  const restart = () => setDraft(initial);

  return [draft, update, restart];
}

/** Descuenta un segundo mientras `running`; al salir del módulo el tiempo queda en pausa. */
export function useCountdown<T extends { secondsLeft: number }>(
  running: boolean,
  update: (patch: (prev: T) => Partial<T>) => void
): void {
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(
      () => update((prev) => ({ secondsLeft: Math.max(0, prev.secondsLeft - 1) }) as Partial<T>),
      1000
    );
    return () => window.clearInterval(id);
  }, [running, update]);
}
