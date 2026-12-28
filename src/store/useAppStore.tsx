import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ManualTime,
  AppSettings,
  ArticleContextDrill,
  AuthUserInfo,
  DeckId,
  DrillItem,
  ErrorCategory,
  ErrorLogEntry,
  ExamAttempt,
  ExamModel,
  Flashcard,
  PlanTask,
  SRSRating,
  StudyPlan,
  SyncStatus,
  TalkRecord,
  ComprehensionRecord,
  UnitLevelResult,
  UnitReview,
  UserPersistedState,
  VocabEntry
} from '../types';
import { PRELOADED_FLASHCARDS } from '../data/flashcards';
import { STATIC_EXAMS } from '../data/examModels';
import {
  createDefaultState,
  fetchAndMergeCloudState,
  loadLocalState,
  mergeStates,
  pushStateToCloud,
  saveLocalState,
  subscribeCloudState,
  todayISODate
} from '../services/sync';
import { clearExamDrafts } from '../services/examDrafts';
import { placementLevel, savePlacementDraft } from '../services/placement';
import { isFirebaseConfigured, signOutFirebase, subscribeAuth } from '../services/firebase';
import { VOCAB_TOPICS } from '../data/vocabTopics';
import { buildCardQueue, computeNextSRS, knownCardState } from '../services/srs';
import {
  buildNewCards,
  hasVocabCard,
  introducedVocabCards,
  newCardPace,
  vocabCard,
  vocabCardId,
  type NewCardPace
} from '../services/newCards';
import { buildVocabHints, withVocabHint } from '../services/vocabHints';
import { speakGerman as audioSpeak } from '../services/audio';
import { ERROR_REVIEW_DAYS, isErrorDue } from '../services/errorReview';
import { buildDailyPlan } from '../services/studyPlan';
import { deviceId } from '../services/deviceId';
import { isStudying } from '../services/studySession';
import { MIN_DAY_SECONDS, keepsStreak, nextSchedule, recordedDays, scheduleOf, scheduleSince, secondsOn, studiedDays } from '../services/studySchedule';
import { TALK_TASK_ID } from '../services/talk';
import { COMPREHENSION_TASK_ID } from '../services/comprehension';
import { unitTarget } from '../services/unitGate';
import { MIXED_TASK_ID, isReviewPassed, isUnitReviewDue, reviewTaskId } from '../services/unitReview';

/** Apunta el borrado para que la sincronización no recupere el elemento desde otro dispositivo. */
function markDeleted(prev: UserPersistedState, id: string): Pick<UserPersistedState, 'deletedAt'> {
  return { deletedAt: { ...(prev.deletedAt || {}), [id]: Date.now() } };
}

function addToDailyLog(prev: UserPersistedState, taskId: string): Record<string, string[]> {
  const today = todayISODate();
  const done = prev.dailyLog?.[today] || [];
  return { ...prev.dailyLog, [today]: done.includes(taskId) ? done : [...done, taskId] };
}

function withToday(prev: UserPersistedState, today: string): string[] {
  return prev.studyDays?.includes(today) ? prev.studyDays : Array.from(new Set([...recordedDays(prev), today])).sort();
}

/** Las repeticiones vencen a medianoche, no 24 horas después, para que entren en la sesión del día. */
function nextReviewDate(days: number): number {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date.getTime();
}

export type UnitReviewResult = Pick<UnitReview, 'unitId' | 'ok' | 'total'>;

interface AppContextValue {
  state: UserPersistedState;
  user: AuthUserInfo | null;
  syncStatus: SyncStatus;
  firebaseReady: boolean;
  allCards: Flashcard[];
  allExams: ExamModel[];
  /** Tarjetas de hoy, en orden: repasos y las nuevas que caben. */
  dueCards: Flashcard[];
  /** Tarjetas sin ver, en el orden en que saldrán. */
  newCards: Flashcard[];
  newPace: NewCardPace;
  toast: string | null;
  showToast: (msg: string) => void;
  speak: (text: string, onEnd?: () => void) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  reviewCard: (cardId: string, rating: SRSRating) => void;
  markCardKnown: (cardId: string) => void;
  addCustomCards: (cards: Flashcard[]) => void;
  deleteCustomCard: (cardId: string) => void;
  addAIDrills: (drills: DrillItem[]) => void;
  deleteAIDrill: (drillId: string) => void;
  addAIExam: (exam: ExamModel) => void;
  deleteAIExam: (examId: string) => void;
  logError: (entry: Omit<ErrorLogEntry, 'id' | 'createdAt'>) => void;
  resolveError: (errorId: string) => void;
  reviewError: (errorId: string, ok: boolean) => void;
  dueErrors: ErrorLogEntry[];
  setStudyPlan: (plan: Omit<StudyPlan, 'updatedAt'>) => void;
  /** Guarda la prueba de nivel y ajusta el nivel del plan. Sin unidades, se vuelve al nivel elegido a mano. */
  setPlacement: (units: Record<string, UnitLevelResult>) => void;
  /** Cambia a mano el resultado de una unidad. */
  setUnitPlacement: (unitId: string, result: UnitLevelResult) => void;
  recordPractice: (taskId: string) => void;
  addStudyTime: (seconds: number) => void;
  addManualTime: (entry: Pick<ManualTime, 'day' | 'minutes' | 'kind'>) => void;
  deleteManualTime: (id: string) => void;
  togglePlanTask: (taskId: string) => void;
  todayPlan: PlanTask[];
  deleteError: (errorId: string) => void;
  convertErrorToCard: (errorId: string, deckId?: DeckId) => void;
  markUnitStudied: (unitId: string, completed?: boolean, drillScore?: number) => void;
  /** Guarda un ejercicio propio acertado; al llegar al mínimo, la unidad queda hecha. */
  recordUnitSolved: (unitId: string, drillId: string) => void;
  /** Guarda el resultado de un repaso, de una unidad o mezclado. */
  recordReview: (results: UnitReviewResult[], mixed: boolean) => void;
  recordDrillSeen: (drillId: string) => void;
  /** Guarda una práctica de conversación terminada. */
  recordTalk: (result: Pick<TalkRecord, 'unitId' | 'ok' | 'total'>) => void;
  recordComprehension: (result: Pick<ComprehensionRecord, 'exerciseId' | 'ok' | 'total'>) => void;
  recordExamAttempt: (attempt: Omit<ExamAttempt, 'id' | 'completedAt'>) => void;
  recordArticleAttempt: (nounKey: string, correct: boolean) => void;
  markVocabReviewed: (topicId: string, entryId: string) => void;
  recordVocabQuizScore: (topicId: string, pct: number) => void;
  addAIVocabEntries: (entries: VocabEntry[]) => void;
  deleteAIVocabEntry: (entryId: string) => void;
  addAIArticleDrills: (drills: ArticleContextDrill[]) => void;
  addVocabToFlashcards: (entries: VocabEntry[]) => void;
  replaceState: (next: UserPersistedState) => void;
  resetAllProgress: () => void;
  signOut: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserPersistedState>(() => loadLocalState());
  const [user, setUser] = useState<AuthUserInfo | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(isFirebaseConfigured ? 'local' : 'local');
  const [toast, setToast] = useState<string | null>(null);
  const pushTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const uidRef = useRef<string | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Apply dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state.settings.darkMode]);

  // Persist locally on change + debounced push to Firestore if logged in
  const schedulePersist = useCallback((next: UserPersistedState) => {
    saveLocalState(next);
    if (!uidRef.current || !isFirebaseConfigured) return;

    setSyncStatus(navigator.onLine ? 'syncing' : 'offline');
    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    pushTimerRef.current = window.setTimeout(async () => {
      pushTimerRef.current = null;
      const uid = uidRef.current;
      if (!uid) return;
      try {
        await pushStateToCloud(uid, stateRef.current);
        setSyncStatus('synced');
      } catch (err) {
        console.warn('Cloud push failed:', err);
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
      }
    }, 650);
  }, []);

  const mutateState = useCallback(
    (updater: (prev: UserPersistedState) => UserPersistedState) => {
      setState((prev) => {
        const next = updater(prev);
        const stamped: UserPersistedState = {
          ...next,
          updatedAt: Date.now()
        };
        schedulePersist(stamped);
        return stamped;
      });
    },
    [schedulePersist]
  );

  // Firebase auth subscription + initial merge + real-time listener
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    let unsubscribeSnapshot: (() => void) | null = null;

    const unsubAuth = subscribeAuth(async (fbUser) => {
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
        unsubscribeSnapshot = null;
      }

      uidRef.current = fbUser?.uid ?? null;
      if (!fbUser) {
        setUser(null);
        setSyncStatus('local');
        return;
      }

      const info: AuthUserInfo = {
        uid: fbUser.uid,
        email: fbUser.email,
        displayName: fbUser.displayName,
        photoURL: fbUser.photoURL
      };
      setUser(info);
      setSyncStatus('syncing');

      try {
        const start = stateRef.current;
        const merged = await fetchAndMergeCloudState(fbUser.uid, start);
        if (uidRef.current !== fbUser.uid) return;
        setState((prev) => {
          if (prev === start) return merged;
          // Se ha estudiado mientras se descargaba: se conserva y se vuelve a subir.
          const next = { ...mergeStates(prev, merged), updatedAt: Date.now() };
          schedulePersist(next);
          return next;
        });
        setSyncStatus('synced');
        showToast('Progreso sincronizado en la nube');
      } catch (err) {
        console.warn('Error sincronizando estado inicial:', err);
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
      }

      if (uidRef.current !== fbUser.uid) return;
      unsubscribeSnapshot = subscribeCloudState(
        fbUser.uid,
        (remote) => {
          setState((prev) => {
            if (remote.updatedAt === prev.updatedAt) return prev;
            const merged = mergeStates(prev, remote);
            if (!merged.settings.syncApiKeyToCloud && prev.settings.geminiApiKey) {
              merged.settings.geminiApiKey = prev.settings.geminiApiKey;
            }
            // Si aquí hay cambios que la nube no tiene, se sube la mezcla para que nadie los pierda.
            if (pushTimerRef.current || prev.updatedAt > remote.updatedAt) {
              merged.updatedAt = Math.max(prev.updatedAt, remote.updatedAt) + 1;
              schedulePersist(merged);
            } else {
              saveLocalState(merged);
            }
            return merged;
          });
          setSyncStatus('synced');
        },
        () => setSyncStatus('offline')
      );
    });

    return () => {
      unsubAuth();
      if (unsubscribeSnapshot) unsubscribeSnapshot();
    };
  }, [showToast, schedulePersist]);

  // Network online/offline badge refresh
  useEffect(() => {
    const onOffline = () => {
      if (user) setSyncStatus('offline');
    };
    const onOnline = () => {
      if (user) {
        setSyncStatus('syncing');
        pushStateToCloud(user.uid, stateRef.current)
          .then(() => setSyncStatus('synced'))
          .catch(() => setSyncStatus('error'));
      }
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, [user]);

  /** Fuera de una sesión se guarda lo aprendido, pero no cuenta como día de estudio ni para la racha. */
  const bumpStudyStats = (prev: UserPersistedState, amount = 1): Partial<UserPersistedState> =>
    isStudying() ? countStudy(prev, amount) : {};

  const countStudy = (prev: UserPersistedState, amount: number) => {
    const today = todayISODate();
    if (prev.lastStudyDate === today) {
      return {
        streakDays: Math.max(1, prev.streakDays),
        lastStudyDate: today,
        todayReviewed: prev.todayReviewed + amount,
        studyDays: withToday(prev, today)
      };
    }
    const continues = keepsStreak(prev.lastStudyDate, prev.studyPlan, today);
    return {
      streakDays: continues ? prev.streakDays + 1 : 1,
      lastStudyDate: today,
      todayReviewed: amount,
      studyDays: withToday(prev, today)
    };
  };

  const speak = useCallback(
    (text: string, onEnd?: () => void) => {
      audioSpeak(text, {
        rate: stateRef.current.settings.audioRate,
        preferredVoiceURI: stateRef.current.settings.preferredVoiceURI,
        onEnd
      });
    },
    []
  );

  const updateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      mutateState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch }
      }));
    },
    [mutateState]
  );

  const reviewCard = useCallback(
    (cardId: string, rating: SRSRating) => {
      mutateState((prev) => {
        const nextSrs = computeNextSRS(cardId, prev.srsStates[cardId], rating);
        const stats = bumpStudyStats(prev, 1);
        return {
          ...prev,
          ...stats,
          srsStates: {
            ...prev.srsStates,
            [cardId]: nextSrs
          }
        };
      });
    },
    [mutateState]
  );

  const markCardKnown = useCallback(
    (cardId: string) => {
      mutateState((prev) => ({
        ...prev,
        ...bumpStudyStats(prev, 1),
        srsStates: { ...prev.srsStates, [cardId]: knownCardState(cardId) }
      }));
    },
    [mutateState]
  );

  const addCustomCards = useCallback(
    (cards: Flashcard[]) => {
      mutateState((prev) => {
        const existing = new Set(prev.customCards.map((c) => c.id));
        const unique = cards.filter((c) => !existing.has(c.id));
        return {
          ...prev,
          customCards: [...unique, ...prev.customCards]
        };
      });
    },
    [mutateState]
  );

  const deleteCustomCard = useCallback(
    (cardId: string) => {
      mutateState((prev) => {
        const nextSrs = { ...prev.srsStates };
        delete nextSrs[cardId];
        return {
          ...prev,
          ...markDeleted(prev, cardId),
          customCards: prev.customCards.filter((c) => c.id !== cardId),
          srsStates: nextSrs
        };
      });
    },
    [mutateState]
  );

  const addAIDrills = useCallback(
    (drills: DrillItem[]) => {
      mutateState((prev) => ({
        ...prev,
        aiDrills: [...drills, ...prev.aiDrills].slice(0, 400)
      }));
    },
    [mutateState]
  );

  const deleteAIDrill = useCallback(
    (drillId: string) => {
      mutateState((prev) => ({
        ...prev,
        ...markDeleted(prev, drillId),
        aiDrills: prev.aiDrills.filter((d) => d.id !== drillId)
      }));
    },
    [mutateState]
  );

  const addAIExam = useCallback(
    (exam: ExamModel) => {
      mutateState((prev) => ({
        ...prev,
        aiExams: [exam, ...prev.aiExams].slice(0, 20)
      }));
    },
    [mutateState]
  );

  const deleteAIExam = useCallback(
    (examId: string) => {
      clearExamDrafts(examId);
      mutateState((prev) => ({
        ...prev,
        ...markDeleted(prev, examId),
        aiExams: prev.aiExams.filter((e) => e.id !== examId)
      }));
    },
    [mutateState]
  );

  const logError = useCallback(
    (entry: Omit<ErrorLogEntry, 'id' | 'createdAt'>) => {
      mutateState((prev) => {
        // Repetir un fallo que sigue activo lo devuelve al principio del repaso, sin duplicarlo.
        const repeated = prev.errorLog.find(
          (e) => !e.resolved && e.prompt === entry.prompt && e.correctAnswer === entry.correctAnswer
        );
        const newEntry: ErrorLogEntry = {
          ...entry,
          id: `err-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          createdAt: Date.now()
        };
        const stats = bumpStudyStats(prev, 0);
        return {
          ...prev,
          ...stats,
          errorLog: repeated
            ? [
                { ...repeated, ...entry, reviewStep: 0, nextReviewAt: 0, reviewedAt: Date.now() },
                ...prev.errorLog.filter((e) => e.id !== repeated.id)
              ]
            : [newEntry, ...prev.errorLog].slice(0, 250)
        };
      });
    },
    [mutateState]
  );

  const resolveError = useCallback(
    (errorId: string) => {
      mutateState((prev) => ({
        ...prev,
        errorLog: prev.errorLog.map((e) =>
          e.id === errorId ? { ...e, resolved: !e.resolved, reviewStep: 0, nextReviewAt: 0, reviewedAt: Date.now() } : e
        )
      }));
    },
    [mutateState]
  );

  const reviewError = useCallback(
    (errorId: string, ok: boolean) => {
      mutateState((prev) => ({
        ...prev,
        ...bumpStudyStats(prev, 1),
        dailyLog: addToDailyLog(prev, 'errors'),
        errorLog: prev.errorLog.map((e) => {
          if (e.id !== errorId) return e;
          const step = ok ? (e.reviewStep || 0) + 1 : 0;
          const reviewed = { ...e, reviewStep: step, reviewedAt: Date.now() };
          if (step >= ERROR_REVIEW_DAYS.length) return { ...reviewed, resolved: true };
          return { ...reviewed, nextReviewAt: ok ? nextReviewDate(ERROR_REVIEW_DAYS[step]) : 0 };
        })
      }));
    },
    [mutateState]
  );

  const setStudyPlan = useCallback(
    (plan: Omit<StudyPlan, 'updatedAt' | 'levelSince' | 'scheduleSince'>) => {
      mutateState((prev) => {
        const sameLevel = !prev.studyPlan || prev.studyPlan.startLevel === plan.startLevel;
        const levelSince = sameLevel ? prev.studyPlan?.levelSince : todayISODate();
        return {
          ...prev,
          studyPlan: {
            ...plan,
            ...nextSchedule(prev.studyPlan, scheduleOf(plan as StudyPlan)),
            ...(levelSince ? { levelSince } : {}),
            updatedAt: Date.now()
          }
        };
      });
    },
    [mutateState]
  );

  const setPlacement = useCallback(
    (units: Record<string, UnitLevelResult>) => {
      mutateState((prev) => {
        const placement = { units, updatedAt: Date.now() };
        const startLevel = Object.keys(units).length > 0 ? placementLevel(units) : prev.studyPlan?.startLevel;
        if (!prev.studyPlan || !startLevel || startLevel === prev.studyPlan.startLevel) return { ...prev, placement };
        return {
          ...prev,
          placement,
          studyPlan: {
            ...prev.studyPlan,
            startLevel,
            levelSince: todayISODate(),
            scheduleSince: scheduleSince(prev.studyPlan),
            updatedAt: Date.now()
          }
        };
      });
    },
    [mutateState]
  );

  const setUnitPlacement = useCallback(
    (unitId: string, result: UnitLevelResult) => {
      mutateState((prev) => ({
        ...prev,
        placement: { units: { ...prev.placement?.units, [unitId]: result }, updatedAt: Date.now() }
      }));
    },
    [mutateState]
  );

  const recordPractice = useCallback(
    (taskId: string) => {
      mutateState((prev) => ({
        ...prev,
        ...bumpStudyStats(prev, 1),
        dailyLog: addToDailyLog(prev, taskId)
      }));
    },
    [mutateState]
  );

  const addStudyTime = useCallback(
    (seconds: number) => {
      mutateState((prev) => {
        const today = todayISODate();
        const device = deviceId();
        const day = prev.studyTime?.[today] || {};
        const total = secondsOn(prev, today) + seconds;
        return {
          ...prev,
          ...(total >= MIN_DAY_SECONDS ? countStudy(prev, 0) : {}),
          studyTime: { ...prev.studyTime, [today]: { ...day, [device]: (day[device] || 0) + seconds } }
        };
      });
    },
    [mutateState]
  );

  const addManualTime = useCallback(
    (entry: Pick<ManualTime, 'day' | 'minutes' | 'kind'>) => {
      mutateState((prev) => {
        const createdAt = Date.now();
        const next: UserPersistedState = {
          ...prev,
          manualTime: [...(prev.manualTime || []), { ...entry, id: `time-${createdAt}-${entry.minutes}`, createdAt }]
        };
        // Un día posterior al último estudiado alarga la racha, igual que una sesión en la app.
        if (entry.day <= prev.lastStudyDate || !studiedDays(next).has(entry.day)) return next;
        const continues = keepsStreak(prev.lastStudyDate, prev.studyPlan, entry.day);
        return { ...next, streakDays: continues ? prev.streakDays + 1 : 1, lastStudyDate: entry.day, todayReviewed: 0 };
      });
    },
    [mutateState]
  );

  const deleteManualTime = useCallback(
    (id: string) => {
      mutateState((prev) => {
        const next: UserPersistedState = {
          ...prev,
          ...markDeleted(prev, id),
          manualTime: (prev.manualTime || []).filter((m) => m.id !== id)
        };
        const days = studiedDays(next);
        if (!prev.lastStudyDate || days.has(prev.lastStudyDate)) return next;
        // Ese día solo contaba por lo que se acaba de borrar.
        return {
          ...next,
          streakDays: Math.max(0, prev.streakDays - 1),
          lastStudyDate: Array.from(days).sort().pop() || '',
          todayReviewed: 0
        };
      });
    },
    [mutateState]
  );

  const togglePlanTask = useCallback(
    (taskId: string) => {
      mutateState((prev) => {
        const today = todayISODate();
        const done = prev.dailyLog?.[today] || [];
        return {
          ...prev,
          dailyLog: done.includes(taskId)
            ? { ...prev.dailyLog, [today]: done.filter((id) => id !== taskId) }
            : addToDailyLog(prev, taskId)
        };
      });
    },
    [mutateState]
  );

  const deleteError = useCallback(
    (errorId: string) => {
      mutateState((prev) => ({
        ...prev,
        ...markDeleted(prev, errorId),
        errorLog: prev.errorLog.filter((e) => e.id !== errorId)
      }));
    },
    [mutateState]
  );

  const convertErrorToCard = useCallback(
    (errorId: string, deckId?: DeckId) => {
      const err = stateRef.current.errorLog.find((e) => e.id === errorId);
      if (!err) return;
      const inferredDeck: DeckId =
        deckId ||
        (err.category === 'E'
          ? 'connectors'
          : err.category === 'G'
            ? 'verb_prep'
            : 'traps');
      const card: Flashcard = {
        id: `from-err-${Date.now()}`,
        deckId: inferredDeck,
        level: 'B1',
        front: err.prompt,
        frontHint: `Error [${err.category}] · ${err.source}`,
        back: `${err.correctAnswer}\n(Evita: ${err.userAnswer})`,
        audioText: err.correctAnswer,
        grammarNote: err.explanation,
        isCustom: true,
        createdAt: Date.now()
      };
      mutateState((prev) => ({
        ...prev,
        customCards: [card, ...prev.customCards],
        errorLog: prev.errorLog.map((e) =>
          e.id === errorId ? { ...e, convertedToCard: true } : e
        )
      }));
      showToast('Fallo convertido en flashcard');
    },
    [mutateState, showToast]
  );

  const markUnitStudied = useCallback(
    (unitId: string, completed?: boolean, drillScore?: number) => {
      mutateState((prev) => {
        const cur = prev.unitProgress[unitId];
        const done = completed ?? cur?.completed ?? false;
        const stats = bumpStudyStats(prev, 1);
        return {
          ...prev,
          ...stats,
          unitProgress: {
            ...prev.unitProgress,
            [unitId]: {
              unitId,
              ...(cur?.solvedDrills ? { solvedDrills: cur.solvedDrills } : {}),
              completed: done,
              ...(done ? { completedAt: cur?.completed ? cur.completedAt || cur.lastStudiedAt : Date.now() } : {}),
              drillScore: Math.max(cur?.drillScore ?? 0, drillScore ?? 0),
              lastStudiedAt: Date.now()
            }
          }
        };
      });
    },
    [mutateState]
  );

  const recordUnitSolved = useCallback(
    (unitId: string, drillId: string) => {
      const cur = stateRef.current.unitProgress[unitId];
      const known = cur?.solvedDrills || [];
      const isNew = !known.includes(drillId);
      // Solo se completa al cruzar el mínimo, para respetar a quien la desmarque después.
      const passes = isNew && !cur?.completed && known.length + 1 === unitTarget(unitId);
      mutateState((prev) => {
        const old = prev.unitProgress[unitId];
        const solved = old?.solvedDrills || [];
        const now = Date.now();
        return {
          ...prev,
          ...bumpStudyStats(prev, 1),
          unitProgress: {
            ...prev.unitProgress,
            [unitId]: {
              ...old,
              unitId,
              completed: Boolean(old?.completed) || passes,
              ...(passes ? { completedAt: now } : {}),
              solvedDrills: solved.includes(drillId) ? solved : [...solved, drillId],
              drillScore: 100,
              lastStudiedAt: now
            }
          }
        };
      });
      if (passes) showToast('Unidad completada');
    },
    [mutateState, showToast]
  );

  const recordReview = useCallback(
    (results: UnitReviewResult[], mixed: boolean) => {
      mutateState((prev) => {
        const day = todayISODate();
        // En el mezclado, una unidad que aún no tocaba solo cuenta si ha salido mal: así vuelve antes.
        const counted = results.filter((r) => !isReviewPassed(r) || isUnitReviewDue(prev, r.unitId, day));
        const reviews: UnitReview[] = counted.map((r) => ({ ...r, id: `${r.unitId}:${day}`, day }));
        const ids = [...counted.map((r) => reviewTaskId(r.unitId)), ...(mixed ? [MIXED_TASK_ID] : [])];
        return {
          ...prev,
          unitReviews: [...(prev.unitReviews || []).filter((r) => !reviews.some((n) => n.id === r.id)), ...reviews],
          dailyLog: { ...prev.dailyLog, [day]: Array.from(new Set([...(prev.dailyLog?.[day] || []), ...ids])) }
        };
      });
    },
    [mutateState]
  );

  const recordDrillSeen = useCallback(
    (drillId: string) => {
      mutateState((prev) => ({ ...prev, drillSeen: { ...prev.drillSeen, [drillId]: Date.now() } }));
    },
    [mutateState]
  );

  const recordTalk = useCallback(
    (result: Pick<TalkRecord, 'unitId' | 'ok' | 'total'>) => {
      mutateState((prev) => {
        const day = todayISODate();
        const record: TalkRecord = { ...result, id: `${result.unitId}:${day}`, day };
        return {
          ...prev,
          ...bumpStudyStats(prev, result.total),
          talkLog: [...(prev.talkLog || []).filter((r) => r.id !== record.id), record],
          dailyLog: addToDailyLog(prev, TALK_TASK_ID)
        };
      });
    },
    [mutateState]
  );

  /** Los fallos no van a la lista de errores: sin el texto delante no se entienden. El ejercicio vuelve otro día. */
  const recordComprehension = useCallback(
    (result: Pick<ComprehensionRecord, 'exerciseId' | 'ok' | 'total'>) => {
      mutateState((prev) => {
        const day = todayISODate();
        const record: ComprehensionRecord = { ...result, id: `${result.exerciseId}:${day}`, day };
        return {
          ...prev,
          ...bumpStudyStats(prev, result.total),
          comprehensionLog: [...(prev.comprehensionLog || []).filter((r) => r.id !== record.id), record],
          dailyLog: addToDailyLog(prev, COMPREHENSION_TASK_ID)
        };
      });
    },
    [mutateState]
  );

  const recordExamAttempt = useCallback(
    (attempt: Omit<ExamAttempt, 'id' | 'completedAt'>) => {
      mutateState((prev) => {
        const stats = bumpStudyStats(prev, 1);
        return {
          ...prev,
          ...stats,
          examHistory: [
            { ...attempt, id: `ex-${Date.now()}`, completedAt: Date.now() },
            ...prev.examHistory
          ].slice(0, 100)
        };
      });
    },
    [mutateState]
  );

  const recordArticleAttempt = useCallback(
    (nounKey: string, correct: boolean) => {
      mutateState((prev) => {
        const map = { ...(prev.articleMastery || {}) };
        const cur = map[nounKey] || { correct: 0, wrong: 0, lastSeenAt: 0 };
        map[nounKey] = {
          correct: cur.correct + (correct ? 1 : 0),
          wrong: cur.wrong + (correct ? 0 : 1),
          lastSeenAt: Date.now()
        };
        const stats = bumpStudyStats(prev, 1);
        return { ...prev, ...stats, articleMastery: map };
      });
    },
    [mutateState]
  );

  const markVocabReviewed = useCallback(
    (topicId: string, entryId: string) => {
      mutateState((prev) => {
        const map = { ...(prev.vocabTopicProgress || {}) };
        const cur = map[topicId] || { reviewedIds: [], quizBestPct: 0, lastStudiedAt: 0 };
        const reviewedSet = new Set(cur.reviewedIds);
        reviewedSet.add(entryId);
        map[topicId] = {
          ...cur,
          reviewedIds: Array.from(reviewedSet),
          lastStudiedAt: Date.now()
        };
        return { ...prev, vocabTopicProgress: map };
      });
    },
    [mutateState]
  );

  const recordVocabQuizScore = useCallback(
    (topicId: string, pct: number) => {
      mutateState((prev) => {
        const map = { ...(prev.vocabTopicProgress || {}) };
        const cur = map[topicId] || { reviewedIds: [], quizBestPct: 0, lastStudiedAt: 0 };
        map[topicId] = {
          ...cur,
          quizBestPct: Math.max(cur.quizBestPct || 0, pct),
          lastStudiedAt: Date.now()
        };
        const stats = bumpStudyStats(prev, 1);
        return { ...prev, ...stats, vocabTopicProgress: map };
      });
    },
    [mutateState]
  );

  const addAIVocabEntries = useCallback(
    (entries: VocabEntry[]) => {
      mutateState((prev) => ({
        ...prev,
        aiVocabEntries: [...entries, ...(prev.aiVocabEntries || [])].slice(0, 600)
      }));
    },
    [mutateState]
  );

  const deleteAIVocabEntry = useCallback(
    (entryId: string) => {
      mutateState((prev) => ({
        ...prev,
        ...markDeleted(prev, entryId),
        aiVocabEntries: (prev.aiVocabEntries || []).filter((e) => e.id !== entryId)
      }));
    },
    [mutateState]
  );

  const addAIArticleDrills = useCallback(
    (drills: ArticleContextDrill[]) => {
      mutateState((prev) => ({
        ...prev,
        aiArticleDrills: [...drills, ...(prev.aiArticleDrills || [])].slice(0, 120)
      }));
    },
    [mutateState]
  );

  const addVocabToFlashcards = useCallback(
    (entries: VocabEntry[]) => {
      const fresh = entries.filter((e) => !hasVocabCard(stateRef.current, e.id));
      if (fresh.length === 0) {
        showToast('Esta palabra ya está en tus tarjetas');
        return;
      }
      addCustomCards(fresh.map(vocabCard));
      showToast(fresh.length === 1 ? 'Añadida a tus tarjetas' : `${fresh.length} palabras añadidas a tus tarjetas`);
    },
    [addCustomCards, showToast]
  );

  const replaceState = useCallback(
    (next: UserPersistedState) => {
      const stamped = { ...next, updatedAt: Date.now() };
      setState(stamped);
      schedulePersist(stamped);
      showToast('Copia restaurada correctamente');
    },
    [schedulePersist, showToast]
  );

  const resetAllProgress = useCallback(() => {
    const now = Date.now();
    const fresh: UserPersistedState = {
      ...createDefaultState(),
      updatedAt: now,
      resetAt: now,
      studyPlan: stateRef.current.studyPlan,
      settings: { ...stateRef.current.settings }
    };
    clearExamDrafts();
    savePlacementDraft({});
    setState(fresh);
    schedulePersist(fresh);
    showToast('Progreso reiniciado');
  }, [schedulePersist, showToast]);

  const signOut = useCallback(async () => {
    await signOutFirebase();
    uidRef.current = null;
    setUser(null);
    setSyncStatus('local');
    showToast('Sesión cerrada (modo local activo)');
  }, [showToast]);

  const vocabHints = useMemo(() => {
    const entries = [...VOCAB_TOPICS.flatMap((topic) => topic.entries), ...(state.aiVocabEntries || [])];
    return new Map(Array.from(buildVocabHints(entries), ([id, hint]) => [vocabCardId(id), hint]));
  }, [state.aiVocabEntries]);

  const { srsStates, customCards, deletedAt, studyPlan } = state;
  const allCards = useMemo(
    () => [
      ...[...customCards, ...introducedVocabCards({ srsStates, customCards, deletedAt })].map((card) =>
        withVocabHint(card, vocabHints.get(card.id))
      ),
      ...PRELOADED_FLASHCARDS
    ],
    [srsStates, customCards, deletedAt, vocabHints]
  );

  const newCards = useMemo(
    () =>
      buildNewCards({ srsStates, customCards, deletedAt, studyPlan }, PRELOADED_FLASHCARDS).map((card) =>
        withVocabHint(card, vocabHints.get(card.id))
      ),
    [srsStates, customCards, deletedAt, studyPlan, vocabHints]
  );

  const allExams = useMemo(
    () => [...STATIC_EXAMS, ...state.aiExams],
    [state.aiExams]
  );

  // Si la app se queda abierta de un día para otro, el plan y los repasos se renuevan al volver a ella.
  const [today, setToday] = useState(todayISODate());
  useEffect(() => {
    const refresh = () => setToday(todayISODate());
    document.addEventListener('visibilitychange', refresh);
    return () => document.removeEventListener('visibilitychange', refresh);
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const newPace = useMemo(() => newCardPace(state, newCards.length), [state, newCards.length, today]);

  const dueCards = useMemo(
    () => buildCardQueue(allCards, newCards, srsStates, newPace.leftToday),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [allCards, newCards, srsStates, newPace.leftToday, today]
  );

  const dueErrors = useMemo(() => {
    const now = Date.now();
    return state.errorLog.filter((e) => isErrorDue(e, now));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.errorLog, today]);

  const todayPlan = useMemo(
    () => buildDailyPlan(state, dueErrors.length, dueCards.length, today),
    [state, dueErrors.length, dueCards.length, today]
  );

  const value: AppContextValue = {
    state,
    user,
    syncStatus,
    firebaseReady: isFirebaseConfigured,
    allCards,
    allExams,
    dueCards,
    newCards,
    newPace,
    toast,
    showToast,
    speak,
    updateSettings,
    reviewCard,
    markCardKnown,
    addCustomCards,
    deleteCustomCard,
    addAIDrills,
    deleteAIDrill,
    addAIExam,
    deleteAIExam,
    logError,
    resolveError,
    reviewError,
    dueErrors,
    setStudyPlan,
    setPlacement,
    setUnitPlacement,
    recordPractice,
    addStudyTime,
    addManualTime,
    deleteManualTime,
    togglePlanTask,
    todayPlan,
    deleteError,
    convertErrorToCard,
    markUnitStudied,
    recordUnitSolved,
    recordReview,
    recordDrillSeen,
    recordTalk,
    recordComprehension,
    recordExamAttempt,
    recordArticleAttempt,
    markVocabReviewed,
    recordVocabQuizScore,
    addAIVocabEntries,
    deleteAIVocabEntry,
    addAIArticleDrills,
    addVocabToFlashcards,
    replaceState,
    resetAllProgress,
    signOut
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppProvider');
  return ctx;
}
