import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { getFirebaseDb } from './firebase';
import type {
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
  ArticleContextDrill
} from '../types';

const STORAGE_KEY = 'goethe_b1_pro_state_v1';
const LOCAL_GEMINI_KEY = 'goethe_b1_pro_gemini_key';

export function todayISODate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState(): UserPersistedState {
  const savedKey = safeGetLocal(LOCAL_GEMINI_KEY) || '';
  return {
    version: 1,
    updatedAt: Date.now(),
    streakDays: 0,
    lastStudyDate: '',
    todayReviewed: 0,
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
      geminiModel: 'gemini-2.5-flash',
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
        geminiApiKey: parsed.settings?.geminiApiKey || defaults.settings.geminiApiKey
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
    return merged;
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
export function mergeStates(local: UserPersistedState, remote: UserPersistedState): UserPersistedState {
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
        drillScore: Math.max(localUnit.drillScore, remUnit?.drillScore || 0)
      };
    }
  }

  const customCards = dedupeById<Flashcard>(remote.customCards, local.customCards);
  const aiDrills = dedupeById<DrillItem>(remote.aiDrills, local.aiDrills);
  const aiExams = dedupeById<ExamModel>(remote.aiExams, local.aiExams);
  const aiVocabEntries = dedupeById<VocabEntry>(
    Array.isArray(remote.aiVocabEntries) ? remote.aiVocabEntries : [],
    Array.isArray(local.aiVocabEntries) ? local.aiVocabEntries : []
  );
  const aiArticleDrills = dedupeById<ArticleContextDrill>(
    Array.isArray(remote.aiArticleDrills) ? remote.aiArticleDrills : [],
    Array.isArray(local.aiArticleDrills) ? local.aiArticleDrills : []
  );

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
  const errorLog = dedupeById<ErrorLogEntry>(remote.errorLog, local.errorLog)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 300);
  const examHistory = dedupeById<ExamAttempt>(remote.examHistory, local.examHistory)
    .sort((a, b) => b.completedAt - a.completedAt)
    .slice(0, 100);

  const newer = local.updatedAt >= remote.updatedAt ? local : remote;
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

  return {
    version: 1,
    updatedAt: Math.max(local.updatedAt, remote.updatedAt),
    streakDays: Math.max(local.streakDays, remote.streakDays),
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
      geminiApiKey
    }
  };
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
    updatedAt: Date.now(),
    settings: { ...defaults.settings, ...(parsed.settings || {}) },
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
