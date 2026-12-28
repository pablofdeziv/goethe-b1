import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { getFirebaseDb } from './firebase';
import { DEFAULT_GEMINI_MODEL, resolveGeminiModel } from './geminiModels';
import { recordedDays, restoreRhythm } from './studySchedule';
import type {
  ManualTime,
  UserPersistedState,
  SRSState,
  Flashcard,
  DrillItem,
  ExamModel,
  ErrorLogEntry,
  ExamAttempt,
  ArticleMasteryEntry,
  VocabTopicProgress,
  VocabEntry,
  ArticleContextDrill,
  UnitProgress
} from '../types';

const STORAGE_KEY = 'goethe_b1_pro_state_v1';
const LOCAL_GEMINI_KEY = 'goethe_b1_pro_gemini_key';

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayISODate(): string {
  return toISODate(new Date());
}

export function createDefaultState(): UserPersistedState {
  const savedKey = safeGetLocal(LOCAL_GEMINI_KEY) || '';
  return {
    version: 1,
    // 0 = sin datos propios: los ajustes de la nube tienen prioridad en un dispositivo nuevo.
    updatedAt: 0,
    streakDays: 0,
    lastStudyDate: '',
    todayReviewed: 0,
    studyDays: [],
    unitProgress: {},
    srsStates: {},
    customCards: [],
    aiDrills: [],
    aiExams: [],
    errorLog: [],
    examHistory: [],
    articleMastery: {},
    vocabTopicProgress: {},
    aiVocabEntries: [],
    aiArticleDrills: [],
    settings: {
      darkMode: false,
      audioRate: 0.9,
      preferredVoiceURI: '',
      geminiApiKey: savedKey,
      geminiModel: DEFAULT_GEMINI_MODEL,
      syncApiKeyToCloud: true,
      dailyGoalCards: 25,
      swissNotesVisible: true
    }
  };
}

function safeGetLocal(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetLocal(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage quota or private browsing
  }
}

export function loadLocalState(): UserPersistedState {
  const raw = safeGetLocal(STORAGE_KEY);
  const defaults = createDefaultState();
  if (!raw) return defaults;
  try {
    const parsed = JSON.parse(raw) as Partial<UserPersistedState>;
    const merged: UserPersistedState = {
      ...defaults,
      ...parsed,
      settings: {
        ...defaults.settings,
        ...(parsed.settings || {}),
        geminiApiKey: parsed.settings?.geminiApiKey || defaults.settings.geminiApiKey,
        geminiModel: resolveGeminiModel(parsed.settings?.geminiModel)
      },
      unitProgress: parsed.unitProgress || {},
      srsStates: parsed.srsStates || {},
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
      aiDrills: Array.isArray(parsed.aiDrills) ? parsed.aiDrills : [],
      aiExams: Array.isArray(parsed.aiExams) ? parsed.aiExams : [],
      errorLog: Array.isArray(parsed.errorLog) ? parsed.errorLog : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      articleMastery: parsed.articleMastery && typeof parsed.articleMastery === 'object' ? parsed.articleMastery : {},
      vocabTopicProgress: parsed.vocabTopicProgress && typeof parsed.vocabTopicProgress === 'object' ? parsed.vocabTopicProgress : {},
      aiVocabEntries: Array.isArray(parsed.aiVocabEntries) ? parsed.aiVocabEntries : [],
      aiArticleDrills: Array.isArray(parsed.aiArticleDrills) ? parsed.aiArticleDrills : []
    };
    // Desde aquí los días solo se añaden con una sesión en marcha.
    return restoreRhythm({
      ...merged,
      studyDays: Array.from(new Set(recordedDays({ ...merged, studyDays: parsed.studyDays }))).sort()
    });
  } catch {
    return defaults;
  }
}

function safeRemoveLocal(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function saveLocalState(state: UserPersistedState): void {
  safeSetLocal(STORAGE_KEY, JSON.stringify(state));
  if (state.settings.geminiApiKey) {
    safeSetLocal(LOCAL_GEMINI_KEY, state.settings.geminiApiKey);
  } else {
    safeRemoveLocal(LOCAL_GEMINI_KEY);
  }
}

const MAX_DELETED_MARKS = 1000;
/** Un año: de aquí salen también los repasos de las unidades. */
const MAX_LOG_DAYS = 365;

function mergeDailyLog(
  a: Record<string, string[]> = {},
  b: Record<string, string[]> = {}
): Record<string, string[]> {
  const days = Array.from(new Set([...Object.keys(a), ...Object.keys(b)])).sort().slice(-MAX_LOG_DAYS);
  return Object.fromEntries(
    days.map((day) => [day, Array.from(new Set([...(a[day] || []), ...(b[day] || [])]))])
  );
}

function mergeStudyTime(
  a: Record<string, Record<string, number>> = {},
  b: Record<string, Record<string, number>> = {}
): Record<string, Record<string, number>> {
  const merged = { ...a };
  Object.entries(b).forEach(([day, devices]) => {
    merged[day] = { ...merged[day] };
    Object.entries(devices).forEach(([device, seconds]) => {
      merged[day][device] = Math.max(merged[day][device] || 0, seconds);
    });
  });
  return merged;
}

function mergeSeen(a: Record<string, number> = {}, b: Record<string, number> = {}): Record<string, number> {
  const merged = { ...a };
  Object.entries(b).forEach(([id, time]) => {
    merged[id] = Math.max(merged[id] || 0, time);
  });
  return merged;
}

function newest<T extends { updatedAt: number }>(a?: T, b?: T): T | undefined {
  if (!a || !b) return a || b;
  return a.updatedAt >= b.updatedAt ? a : b;
}

/** Une ambas listas; si un id se repite, gana la versión de `b`. */
function dedupeById<T extends { id: string }>(a: T[], b: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of a) map.set(item.id, item);
  for (const item of b) map.set(item.id, item);
  return Array.from(map.values());
}

/**
 * Intelligent merge between local guest progress and remote Firestore state.
 * Preserves the most recent SRS review per card, all unique AI/custom content,
 * error logs, and exam history.
 */
const mergeSolved = (a?: UnitProgress, b?: UnitProgress): string[] => [
  ...new Set([...(a?.solvedDrills || []), ...(b?.solvedDrills || [])])
];

export function mergeStates(local: UserPersistedState, remote: UserPersistedState): UserPersistedState {
  // Lo anterior a un «Reiniciar progreso» hecho en otro dispositivo se descarta.
  if ((local.resetAt || 0) > remote.updatedAt) return { ...local, settings: { ...local.settings } };
  if ((remote.resetAt || 0) > local.updatedAt) {
    return {
      ...remote,
      settings: { ...remote.settings, geminiApiKey: remote.settings.geminiApiKey || local.settings.geminiApiKey }
    };
  }

  const [older, newer] = local.updatedAt >= remote.updatedAt ? [remote, local] : [local, remote];

  const deletedAt = Object.fromEntries(
    Object.entries({ ...(older.deletedAt || {}), ...(newer.deletedAt || {}) })
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_DELETED_MARKS)
  );
  // Un elemento vuelto a crear después de borrarlo se conserva.
  const mergeItems = <T extends { id: string; createdAt?: number }>(a: T[] | undefined, b: T[] | undefined): T[] =>
    dedupeById(a || [], b || []).filter((item) => !deletedAt[item.id] || (item.createdAt || 0) > deletedAt[item.id]);

  const srsStates: Record<string, SRSState> = { ...remote.srsStates };
  for (const [cardId, localSrs] of Object.entries(local.srsStates)) {
    const remSrs = srsStates[cardId];
    if (!remSrs || (localSrs.lastReviewedAt || 0) > (remSrs.lastReviewedAt || 0)) {
      srsStates[cardId] = localSrs;
    }
  }

  const unitProgress = { ...remote.unitProgress };
  for (const [unitId, localUnit] of Object.entries(local.unitProgress)) {
    const remUnit = unitProgress[unitId];
    if (!remUnit || localUnit.lastStudiedAt > remUnit.lastStudiedAt) {
      unitProgress[unitId] = {
        ...localUnit,
        completed: localUnit.completed || Boolean(remUnit?.completed),
        ...(localUnit.solvedDrills || remUnit?.solvedDrills
          ? { solvedDrills: mergeSolved(localUnit, remUnit) }
          : {}),
        ...(localUnit.completedAt || remUnit?.completedAt
          ? { completedAt: localUnit.completedAt || remUnit?.completedAt }
          : {}),
        drillScore: Math.max(localUnit.drillScore, remUnit?.drillScore || 0)
      };
    } else if (localUnit.solvedDrills) {
      unitProgress[unitId] = { ...remUnit, solvedDrills: mergeSolved(localUnit, remUnit) };
    }
  }

  const customCards = mergeItems<Flashcard>(older.customCards, newer.customCards);
  const aiDrills = mergeItems<DrillItem>(older.aiDrills, newer.aiDrills);
  const aiExams = mergeItems<ExamModel>(older.aiExams, newer.aiExams);
  const aiVocabEntries = mergeItems<VocabEntry>(older.aiVocabEntries, newer.aiVocabEntries);
  const aiArticleDrills = mergeItems<ArticleContextDrill>(older.aiArticleDrills, newer.aiArticleDrills);

  // Merge optional articleMastery
  const articleMastery: Record<string, ArticleMasteryEntry> = { ...(remote.articleMastery || {}) };
  for (const [k, loc] of Object.entries(local.articleMastery || {})) {
    const rem = articleMastery[k];
    if (!rem || loc.lastSeenAt >= rem.lastSeenAt) {
      articleMastery[k] = {
        correct: Math.max(loc.correct, rem?.correct || 0),
        wrong: Math.max(loc.wrong, rem?.wrong || 0),
        lastSeenAt: Math.max(loc.lastSeenAt, rem?.lastSeenAt || 0)
      };
    }
  }

  // Merge optional vocabTopicProgress
  const vocabTopicProgress: Record<string, VocabTopicProgress> = { ...(remote.vocabTopicProgress || {}) };
  for (const [topicId, loc] of Object.entries(local.vocabTopicProgress || {})) {
    const rem = vocabTopicProgress[topicId];
    const reviewedSet = new Set([...(rem?.reviewedIds || []), ...(loc.reviewedIds || [])]);
    vocabTopicProgress[topicId] = {
      reviewedIds: Array.from(reviewedSet),
      quizBestPct: Math.max(loc.quizBestPct || 0, rem?.quizBestPct || 0),
      lastStudiedAt: Math.max(loc.lastStudiedAt || 0, rem?.lastStudiedAt || 0)
    };
  }
  const olderErrors = new Map(older.errorLog.map((e) => [e.id, e]));
  const errorLog = mergeItems<ErrorLogEntry>(older.errorLog, newer.errorLog)
    .map((e) => {
      const other = olderErrors.get(e.id);
      return other && (other.reviewedAt || 0) > (e.reviewedAt || 0) ? other : e;
    })
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 300);
  const examHistory = dedupeById<ExamAttempt>(remote.examHistory, local.examHistory)
    .sort((a, b) => b.completedAt - a.completedAt)
    .slice(0, 100);

  const geminiApiKey =
    newer.settings.geminiApiKey || remote.settings.geminiApiKey || local.settings.geminiApiKey;

  const today = todayISODate();
  const todayReviewed =
    local.lastStudyDate === today && remote.lastStudyDate === today
      ? Math.max(local.todayReviewed, remote.todayReviewed)
      : local.lastStudyDate === today
        ? local.todayReviewed
        : remote.lastStudyDate === today
          ? remote.todayReviewed
          : 0;

  return restoreRhythm({
    version: 1,
    updatedAt: Math.max(local.updatedAt, remote.updatedAt),
    streakDays:
      local.lastStudyDate === remote.lastStudyDate
        ? Math.max(local.streakDays, remote.streakDays)
        : local.lastStudyDate > remote.lastStudyDate
          ? local.streakDays
          : remote.streakDays,
    lastStudyDate:
      local.lastStudyDate >= remote.lastStudyDate ? local.lastStudyDate : remote.lastStudyDate,
    todayReviewed,
    unitProgress,
    srsStates,
    customCards,
    aiDrills,
    aiExams,
    errorLog,
    examHistory,
    articleMastery,
    vocabTopicProgress,
    aiVocabEntries,
    aiArticleDrills,
    settings: {
      ...newer.settings,
      geminiApiKey,
      geminiModel: resolveGeminiModel(newer.settings.geminiModel)
    },
    deletedAt,
    studyPlan: newest(local.studyPlan, remote.studyPlan),
    dailyLog: mergeDailyLog(local.dailyLog, remote.dailyLog),
    studyDays: Array.from(new Set([...recordedDays(local), ...recordedDays(remote)])).sort(),
    studyTime: mergeStudyTime(local.studyTime, remote.studyTime),
    manualTime: mergeItems<ManualTime>(older.manualTime, newer.manualTime),
    placement: newest(local.placement, remote.placement),
    unitReviews: dedupeById(older.unitReviews || [], newer.unitReviews || []),
    talkLog: dedupeById(older.talkLog || [], newer.talkLog || []),
    comprehensionLog: dedupeById(older.comprehensionLog || [], newer.comprehensionLog || []),
    drillSeen: mergeSeen(local.drillSeen, remote.drillSeen),
    resetAt: Math.max(local.resetAt || 0, remote.resetAt || 0)
  });
}

function sanitizeForFirestore(state: UserPersistedState): UserPersistedState {
  // Respect user choice if they prefer not to sync Gemini API key to cloud
  const cloned = JSON.parse(JSON.stringify(state)) as UserPersistedState;
  if (!cloned.settings.syncApiKeyToCloud) {
    cloned.settings.geminiApiKey = '';
  }
  return cloned;
}

export async function pushStateToCloud(uid: string, state: UserPersistedState): Promise<void> {
  const db = getFirebaseDb();
  if (!db) return;
  const payload = sanitizeForFirestore(state);
  const ref = doc(db, 'users', uid, 'app', 'state');
  await setDoc(ref, payload, { merge: false });
}

export async function fetchAndMergeCloudState(
  uid: string,
  localState: UserPersistedState
): Promise<UserPersistedState> {
  const db = getFirebaseDb();
  if (!db) return localState;
  const ref = doc(db, 'users', uid, 'app', 'state');
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await pushStateToCloud(uid, localState);
    return localState;
  }
  const remote = snap.data() as UserPersistedState;
  const merged = mergeStates(localState, remote);
  // Restore local key if cloud syncing key is disabled
  if (!merged.settings.syncApiKeyToCloud && localState.settings.geminiApiKey) {
    merged.settings.geminiApiKey = localState.settings.geminiApiKey;
  }
  saveLocalState(merged);
  await pushStateToCloud(uid, merged);
  return merged;
}

export function subscribeCloudState(
  uid: string,
  onRemoteState: (remote: UserPersistedState) => void,
  onError?: (err: unknown) => void
): () => void {
  const db = getFirebaseDb();
  if (!db) return () => {};
  const ref = doc(db, 'users', uid, 'app', 'state');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists() && !snap.metadata.hasPendingWrites) {
        onRemoteState(snap.data() as UserPersistedState);
      }
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export function exportStateAsJSON(state: UserPersistedState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `goethe-b1-backup-${todayISODate()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function parseImportedJSON(file: File): Promise<UserPersistedState> {
  const text = await file.text();
  const parsed = JSON.parse(text) as Partial<UserPersistedState>;
  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error('Archivo JSON no válido.');
  }
  const defaults = createDefaultState();
  return {
    ...defaults,
    ...parsed,
    // Las copias antiguas no lo traen: se deduce de lo hecho.
    studyDays: parsed.studyDays,
    updatedAt: Date.now(),
    settings: {
      ...defaults.settings,
      ...(parsed.settings || {}),
      geminiModel: resolveGeminiModel(parsed.settings?.geminiModel)
    },
    unitProgress: parsed.unitProgress || {},
    srsStates: parsed.srsStates || {},
    customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
    aiDrills: Array.isArray(parsed.aiDrills) ? parsed.aiDrills : [],
    aiExams: Array.isArray(parsed.aiExams) ? parsed.aiExams : [],
    errorLog: Array.isArray(parsed.errorLog) ? parsed.errorLog : [],
    examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    articleMastery: parsed.articleMastery && typeof parsed.articleMastery === 'object' ? parsed.articleMastery : {},
    vocabTopicProgress: parsed.vocabTopicProgress && typeof parsed.vocabTopicProgress === 'object' ? parsed.vocabTopicProgress : {},
    aiVocabEntries: Array.isArray(parsed.aiVocabEntries) ? parsed.aiVocabEntries : [],
    aiArticleDrills: Array.isArray(parsed.aiArticleDrills) ? parsed.aiArticleDrills : []
  };
}
