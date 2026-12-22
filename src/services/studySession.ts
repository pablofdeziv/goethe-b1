const KEY = 'goethe_b1_pro_session_v1';
/** Sin actividad durante este rato, la sesión se da por terminada. */
const MAX_PAUSE_MS = 30 * 60_000;

export interface StudySession {
  /** Segundos contados desde que se empezó. */
  seconds: number;
  lastActive: number;
}

// Sin almacenamiento disponible, la sesión vive mientras la página esté abierta.
let memory: StudySession | null = null;

/** La sesión en marcha, también tras recargar la página o en otra pestaña. */
export function currentSession(now = Date.now()): StudySession | null {
  let session = memory;
  try {
    const raw = window.localStorage.getItem(KEY);
    session = raw ? (JSON.parse(raw) as StudySession) : null;
  } catch {
    // Vale la copia en memoria.
  }
  return session && now - session.lastActive < MAX_PAUSE_MS ? session : null;
}

export function saveSession(session: StudySession | null): void {
  memory = session;
  try {
    if (session) window.localStorage.setItem(KEY, JSON.stringify(session));
    else window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

export const isStudying = (): boolean => currentSession() !== null;
