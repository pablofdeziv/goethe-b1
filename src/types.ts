export type TabId =
  | 'home'
  | 'course'
  | 'gym'
  | 'vocab'
  | 'flashcards'
  | 'simulator'
  | 'guide'
  | 'dictation'
  | 'talk'
  | 'comprehension'
  | 'speaking'
  | 'writing'
  | 'swiss'
  | 'progress'
  | 'placement';

export type LevelFilter = 'A1-A2' | 'B1' | 'mixed';

export type ErrorCategory = 'C' | 'I' | 'T' | 'E' | 'G' | 'V' | 'P';

export const ERROR_CATEGORY_LABELS: Record<ErrorCategory, { short: string; label: string; color: string }> = {
  C: { short: 'C', label: 'Comprensión', color: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300' },
  I: { short: 'I', label: 'Instrucción', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300' },
  T: { short: 'T', label: 'Tiempo', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' },
  E: { short: 'E', label: 'Estructura / V2', color: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300' },
  G: { short: 'G', label: 'Gramática / Casos', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300' },
  V: { short: 'V', label: 'Vocabulario', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' },
  P: { short: 'P', label: 'Pronunciación / Interacción', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300' }
};

export type DeckId =
  | 'connectors'
  | 'schreiben'
  | 'sprechen'
  | 'traps'
  | 'verb_prep'
  | 'vocab_b1'
  | 'irregular_verbs';

export interface Flashcard {
  id: string;
  deckId: DeckId;
  level: 'A1-A2' | 'B1';
  front: string;
  frontHint?: string;
  /** Pista calculada al mostrarla, cuando la traducción vale para varias palabras. No se guarda. */
  contextHint?: string;
  back: string;
  audioText?: string;
  grammarNote?: string;
  swissNote?: string;
  isCustom?: boolean;
  isAI?: boolean;
  createdAt?: number;
}

export interface SRSState {
  cardId: string;
  intervalDays: number; // 0 = learning/minutes, 1, 3, 7, 14, 30...
  ease: number;
  reps: number;
  lapses: number;
  dueAt: number; // timestamp ms
  lastReviewedAt?: number;
  /** Primera vez que se vio, para el tope diario de nuevas. Falta en las anteriores a ese tope. */
  firstReviewedAt?: number;
  /** Marcada como ya sabida al salir nueva: no gasta tope y vuelve una vez para comprobarlo. */
  known?: boolean;
}

export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface ErrorLogEntry {
  id: string;
  category: ErrorCategory;
  source: string; // e.g., "Constructor V2", "Hören T1", "Schreiben"
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  createdAt: number;
  resolved?: boolean;
  convertedToCard?: boolean;
  // Ejercicio original, para repetirlo en el repaso de errores
  drill?: DrillItem;
  /** Aciertos seguidos en el repaso; al llegar a 3 el error queda dominado. */
  reviewStep?: number;
  nextReviewAt?: number;
  /** Último cambio en el repaso; decide qué versión vale al sincronizar. */
  reviewedAt?: number;
}

export type StartLevel = 'A1' | 'A2' | 'B1';

/** Qué hacer con una unidad de A1 o A2 según la prueba de nivel. */
export type UnitLevelResult = 'skip' | 'review' | 'study';

export interface PlacementResult {
  /** Vacío si después se eligió el nivel a mano. */
  units: Record<string, UnitLevelResult>;
  updatedAt: number;
}

/** Qué días se estudia. */
export type StudySchedule =
  | { kind: 'daily' }
  /** Un día sí y otro no, contando desde `startDate`. */
  | { kind: 'alternate'; startDate: string }
  /** Días fijos, como en `Date.getDay()`: 0 es domingo. */
  | { kind: 'weekdays'; days: number[] }
  /** Tantos días por semana, los que mejor vengan. */
  | { kind: 'flexible'; perWeek: number };

export interface StudyPlan {
  examDate: string; // YYYY-MM-DD
  /** Minutos de cada sesión, es decir, de cada día que toca estudiar. */
  minutesPerDay: number;
  /** Sin valor en los planes antiguos, que eran diarios. */
  schedule?: StudySchedule;
  /** Día desde el que vale `schedule`. Sin valor en los planes antiguos. */
  scheduleSince?: string;
  /** Falta en los planes de cuando adelantar o aplazar movía los días alternos. */
  fixedRhythm?: true;
  startLevel: StartLevel;
  /** Día en que se eligió otro nivel: las horas anteriores ya van incluidas en él. */
  levelSince?: string;
  updatedAt: number;
}

/** Lugar de la app al que lleva una tarea del plan. */
export type PlanTarget =
  | { view: 'errors' }
  | { view: TabId }
  | { view: 'unit'; unitId: string }
  /** Práctica de conversación de una unidad; la corta es para sesiones con poco tiempo. */
  | { view: 'talk'; unitId: string; short: boolean }
  /** Cómo se hace un módulo del examen. */
  | { view: 'guide'; module: ExamAttempt['module'] }
  /** Lectura o audio con preguntas de examen. */
  | { view: 'comprehension'; exerciseId: string }
  /** Repaso de una unidad o, sin `unitId`, el que mezcla varias. */
  | { view: 'review'; unitId?: string };

export interface PlanTask {
  id: string;
  title: string;
  detail: string;
  minutes: number;
  target: PlanTarget;
  done: boolean;
}

export type DrillMode = 'order' | 'cloze' | 'transform' | 'error_hunt' | 'verb_prep' | 'type';

export interface DrillItem {
  id: string;
  mode: DrillMode;
  level: 'A1-A2' | 'B1';
  unitId?: string;
  errorCategory: ErrorCategory;
  prompt: string; // Spanish instruction or source sentence
  audioText?: string;
  // order mode
  tokens?: string[];
  answerTokens?: string[];
  /** Otros órdenes igual de correctos. */
  altAnswers?: string[][];
  // cloze mode
  clozeParts?: string[]; // text chunks around blank(s), e.g., ["Meiner Meinung ", " ", " das sinnvoll."]
  clozeAnswers?: string[];
  options?: string[]; // choices for cloze, transform, or verb_prep
  // transform mode
  sourceSentence?: string;
  targetCue?: string;
  correctAnswer?: string;
  /** Modo type: otras respuestas escritas que también valen, además de `correctAnswer`. */
  acceptedAnswers?: string[];
  // error_hunt mode
  sentenceWords?: string[];
  wrongIndex?: number;
  correctedWord?: string;
  // verb_prep mode
  verbBase?: string;
  explanation: string;
  swissNote?: string;
  isAI?: boolean;
}

export interface UnitTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface UnitExample {
  de: string;
  es: string;
  highlight?: string;
  swiss?: string;
}

export interface UnitSection {
  title: string;
  summary: string;
  bullets?: string[];
  table?: UnitTable;
  examples: UnitExample[];
  swissTip?: string;
  /** Pregunta rápida para comprobar la regla antes de seguir. */
  check?: UnitCheck;
}

export interface UnitCheck {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface UnitDialogue {
  /** Dónde y con quién ocurre, en español. */
  scene: string;
  lines: { speaker: string; de: string; es: string }[];
}

/** Frases propias al final de la unidad, con un ejemplo para comparar. */
export interface UnitWritingTask {
  prompt: string;
  model: string;
}

export interface GrammarCommonError {
  wrong: string;
  right: string;
  tip: string;
}

export interface CourseUnit {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  level: 'A1-A2' | 'B1';
  cefrLevel?: 'A1' | 'A2' | 'B1';
  complete: boolean;
  estimatedMin: number;
  tags: string[];
  /** Diálogo corto que abre la unidad. */
  dialogue?: UnitDialogue;
  sections: UnitSection[];
  writingTask?: UnitWritingTask;
  commonErrors?: GrammarCommonError[];
  recommendedDrillMode?: DrillMode;
  swissHighlight?: string;
}

export interface UnitProgress {
  unitId: string;
  completed: boolean;
  /** Cuándo se completó; de ahí se cuentan los repasos. */
  completedAt?: number;
  /** Ejercicios propios de la unidad acertados alguna vez. */
  solvedDrills?: string[];
  drillScore: number;
  lastStudiedAt: number;
}

/** Resultado de un repaso. Solo vale si ese día sigue marcado en el registro. */
export interface UnitReview {
  /** Unidad y día: si se repite el mismo día, manda el último. */
  id: string;
  unitId: string;
  day: string; // YYYY-MM-DD
  ok: number;
  total: number;
}

// --- Práctica de conversación ---

/** Dibujo, palabra o idea en alemán que se muestra, su traducción y cómo queda en la frase si cambia. */
export type TalkSwap = [icon: string, cue: string, es: string, replacement?: string];

/** Frase hecha: lo que va entre asteriscos es la parte que se cambia. */
export interface TalkPiece {
  de: string;
  es: string;
  swaps: TalkSwap[];
}

/** Lo que dice la otra persona y una respuesta posible. */
export interface TalkLine {
  de: string;
  es: string;
  model: string;
  modelEs: string;
}

export interface TalkTurn extends TalkLine {
  /** Lo que dice la otra persona cuando la conversación se repite otro día. */
  alt?: TalkLine;
}

/** Respuesta larga, desde A2. */
export interface TalkSpeech extends TalkLine {
  /** Parte del Sprechen que entrena. */
  exam?: string;
  seconds: number;
  points: string[];
  starters: string[];
}

export interface TalkLesson {
  unitId: string;
  goal: string;
  pieces: TalkPiece[];
  questions: TalkLine[];
  scene: string;
  turns: TalkTurn[];
  speech?: TalkSpeech;
}

/** Práctica de conversación terminada: cuántas respuestas salieron, según quien estudia. */
export interface TalkRecord {
  /** Unidad y día: si se repite el mismo día, manda la última. */
  id: string;
  unitId: string;
  day: string; // YYYY-MM-DD
  ok: number;
  total: number;
}

// --- Lecturas y audios por unidad ---

export interface ComprehensionItem {
  /** `choice`: botones cortos en fila (Richtig/Falsch, letras, nombres); `list`: frases a), b), c). */
  kind: 'choice' | 'list';
  /** Vacía cuando la pregunta es la misma para todo el ejercicio. */
  question: string;
  options: string[];
  answer: string;
  /** Trozo literal del texto o del audio que da la respuesta. Falta si ningún anuncio sirve. */
  quote?: string;
  /** Explicación en español. */
  why: string;
}

/** Un texto, anuncio, opinión o audio, con sus preguntas si no son comunes a todo el ejercicio. */
export interface ComprehensionBlock {
  label?: string;
  title?: string;
  text?: string;
  lines?: AudioLine[];
  items?: ComprehensionItem[];
}

export interface ComprehensionExercise {
  id: string;
  unitId: string;
  skill: 'lesen' | 'hoeren';
  /** Parte del examen que imita. */
  part: 1 | 2 | 3 | 4 | 5;
  title: string;
  /** Pregunta común, en las opiniones de Lesen Teil 4. */
  question?: string;
  blocks: ComprehensionBlock[];
  items: ComprehensionItem[];
  words: [de: string, es: string][];
}

/** Lectura o audio terminado. */
export interface ComprehensionRecord {
  /** Ejercicio y día: si se repite el mismo día, manda el último. */
  id: string;
  exerciseId: string;
  day: string; // YYYY-MM-DD
  ok: number;
  total: number;
}

// --- Goethe B1 Exam Models ---

export interface LesenT1Item {
  id: string;
  statement: string;
  answer: 'R' | 'F';
  explanation: string;
}

export interface LesenT2Item {
  id: string;
  question: string;
  options: { a: string; b: string; c: string };
  answer: 'a' | 'b' | 'c';
  explanation: string;
}

export interface LesenT3Ad {
  letter: string; // a..j
  title: string;
  body: string;
}

export interface LesenT3Item {
  id: string;
  situation: string;
  answer: string; // a..j or '0'
  explanation: string;
}

export interface LesenT4Item {
  id: string;
  name: string;
  ageCity: string;
  text: string;
  answer: 'Ja' | 'Nein';
  explanation: string;
}

export interface LesenT5Item {
  id: string;
  question: string;
  options: { a: string; b: string; c: string };
  answer: 'a' | 'b' | 'c';
  explanation: string;
}

export interface LesenModule {
  durationMin: number;
  t1: { title: string; text: string; items: LesenT1Item[] };
  t2: {
    article1: { title: string; text: string; items: LesenT2Item[] };
    article2: { title: string; text: string; items: LesenT2Item[] };
  };
  t3: { ads: LesenT3Ad[]; items: LesenT3Item[] };
  t4: { question: string; items: LesenT4Item[] };
  t5: { title: string; text: string; items: LesenT5Item[] };
}

export interface AudioLine {
  speaker: 'A' | 'B' | 'C' | 'Narrator';
  speakerName: string;
  text: string;
}

export interface HoerenT1Clip {
  id: string;
  title: string;
  lines: AudioLine[];
  rfItem: { statement: string; answer: 'R' | 'F'; explanation: string };
  mcItem: {
    question: string;
    options: { a: string; b: string; c: string };
    answer: 'a' | 'b' | 'c';
    explanation: string;
  };
}

export interface HoerenT2Item {
  id: string;
  question: string;
  options: { a: string; b: string; c: string };
  answer: 'a' | 'b' | 'c';
  explanation: string;
}

export interface HoerenT3Item {
  id: string;
  statement: string;
  answer: 'R' | 'F';
  explanation: string;
}

export interface HoerenT4Item {
  id: string;
  statement: string;
  answer: 'a' | 'b' | 'c'; // a = Moderator, b = Gast 1, c = Gast 2
  explanation: string;
}

export interface HoerenModule {
  durationMin: number;
  t1: HoerenT1Clip[]; // 5 clips x 2 items = 10
  t2: { title: string; lines: AudioLine[]; items: HoerenT2Item[] }; // 5 items
  t3: { title: string; lines: AudioLine[]; items: HoerenT3Item[] }; // 7 items
  t4: {
    title: string;
    speakers: { a: string; b: string; c: string };
    lines: AudioLine[];
    items: HoerenT4Item[];
  }; // 8 items
}

export interface SchreibenTask {
  id: string;
  number: 1 | 2 | 3;
  title: string;
  maxPoints: number;
  targetWords: number;
  minWordsWarning: number;
  register: 'personal' | 'opinion' | 'formal';
  prompt: string;
  bullets: string[];
  redemittel: string[];
}

export interface SprechenModel {
  t1: {
    title: string;
    situation: string;
    bullets: string[];
    partnerName: string;
    openingLine: string;
    constraints: string[];
  };
  t2Topics: {
    id: string;
    title: string;
    introQuestion: string;
    slides: { title: string; prompt: string; redemittel: string[] }[];
  }[];
  t3ReversePresentation: {
    topic: string;
    speakerName: string;
    text: string;
    sampleQuestions: string[];
  };
}

export interface ExamModel {
  id: string;
  title: string;
  description: string;
  createdAt: number;
  isAI?: boolean;
  lesen: LesenModule;
  hoeren: HoerenModule;
  schreiben: SchreibenTask[];
  sprechen: SprechenModel;
}

export interface ExamAttempt {
  id: string;
  modelId: string;
  modelTitle: string;
  module: 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  durationSec: number;
  completedAt: number;
  feedbackSummary?: string;
}

export interface AppSettings {
  darkMode: boolean;
  audioRate: number; // 0.85 or 1.0
  preferredVoiceURI: string;
  geminiApiKey: string;
  geminiModel: string;
  syncApiKeyToCloud: boolean;
  dailyGoalCards: number;
  /** Tope de tarjetas nuevas al día elegido a mano; sin valor o con 0 se calcula según el examen. */
  newCardsPerDay?: number;
  swissNotesVisible: boolean;
  /** Voces de Gemini en Hören y dictados; sin clave se usa la voz del navegador. */
  naturalVoices?: boolean;
}

export interface SpeakingFeedback {
  transcript: string;
  correctedText: string;
  score: number;
  strengths: string;
  pronunciationTips: { word: string; tip: string }[];
  mistakes: { original: string; fix: string; reason: string; category: ErrorCategory }[];
}

export interface ArticleMasteryEntry {
  correct: number;
  wrong: number;
  lastSeenAt: number;
}

export interface VocabTopicProgress {
  reviewedIds: string[];
  quizBestPct: number;
  lastStudiedAt: number;
}

export type VocabWordKind = 'noun' | 'verb' | 'adj' | 'expr' | 'abbr';

export interface VocabExample {
  de: string;
  es: string;
}

export interface VocabEntry {
  id: string;
  topicId: string;
  kind: VocabWordKind;
  level: 'A1' | 'A2' | 'B1';
  // Display headline: e.g. "der Termin, die Termine" or "sich bewerben" or "zuverlässig"
  word: string;
  // Spanish meaning
  meaning: string;
  // Verbs: er/sie/es, Präteritum, Perfekt, preposición+caso
  verbForms?: string;
  // Adjectives/Expressions: antónimo o colocación típica
  collocationOrAntonym?: string;
  // Regional note (D/A/CH)
  regionNote?: string;
  // 1-2 real context sentences
  examples: VocabExample[];
  // Optional cloze target word inside examples[0].de for mini-quiz
  quizTarget?: string;
  isAI?: boolean;
}

export interface VocabTopic {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  badge?: string;
  swissFocus?: boolean;
  entries: VocabEntry[];
}

export interface ArticleContextDrill {
  id: string;
  before: string;
  after: string;
  answer: string;
  options: string[];
  caseLabel: 'Nominativ' | 'Akkusativ' | 'Dativ' | 'Genitiv';
  reason: string;
  audioText: string;
  isAI?: boolean;
}

export type ManualTimeKind = 'class' | 'talk' | 'write' | 'book' | 'other';

/** Estudio activo hecho fuera de la app y apuntado a mano. */
export interface ManualTime {
  id: string;
  day: string; // YYYY-MM-DD
  minutes: number;
  kind: ManualTimeKind;
  createdAt: number;
}

export interface UserPersistedState {
  version: number;
  updatedAt: number;
  /** Contador antiguo, se guarda por compatibilidad. Inicio usa `studyStreak`, que sale de los días estudiados. */
  streakDays: number;
  lastStudyDate: string; // YYYY-MM-DD
  todayReviewed: number;
  unitProgress: Record<string, UnitProgress>;
  srsStates: Record<string, SRSState>;
  customCards: Flashcard[];
  aiDrills: DrillItem[];
  aiExams: ExamModel[];
  errorLog: ErrorLogEntry[];
  examHistory: ExamAttempt[];
  settings: AppSettings;
  // Optional backward-compatible fields added in modular expansion
  articleMastery?: Record<string, ArticleMasteryEntry>;
  vocabTopicProgress?: Record<string, VocabTopicProgress>;
  aiVocabEntries?: VocabEntry[];
  aiArticleDrills?: ArticleContextDrill[];
  // Marcas para que la sincronización no recupere lo que se borró en otro dispositivo
  deletedAt?: Record<string, number>;
  resetAt?: number;
  studyPlan?: StudyPlan;
  /** Tareas del plan hechas cada día (YYYY-MM-DD → ids). */
  dailyLog?: Record<string, string[]>;
  /** Días en los que se ha estudiado (YYYY-MM-DD), para el calendario. */
  studyDays?: string[];
  /** Segundos de estudio por día y dispositivo; cada dispositivo solo suma en su casilla. */
  studyTime?: Record<string, Record<string, number>>;
  manualTime?: ManualTime[];
  placement?: PlacementResult;
  unitReviews?: UnitReview[];
  talkLog?: TalkRecord[];
  comprehensionLog?: ComprehensionRecord[];
  /** Última vez que salió cada ejercicio de una unidad, para que los repasos traigan otros. */
  drillSeen?: Record<string, number>;
}

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'offline' | 'error';

export interface AuthUserInfo {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface SchreibenEvaluation {
  totalScore: number;
  maxScore: number;
  passed: boolean;
  criteria: {
    erfuellung: { score: number; max: number; comment: string };
    kohaerenz: { score: number; max: number; comment: string };
    wortschatz: { score: number; max: number; comment: string };
    strukturen: { score: number; max: number; comment: string };
  };
  correctedText: string;
  keyMistakes: { original: string; fix: string; reason: string; category: ErrorCategory }[];
  summary: string;
}

export interface SprechenEvaluation {
  totalScore: number;
  maxScore: number;
  passed: boolean;
  criteria: {
    planung: { score: number; max: number; comment: string };
    praesentation: { score: number; max: number; comment: string };
    fragen: { score: number; max: number; comment: string };
    aussprache: { score: number; max: number; comment: string };
  };
  strengths: string[];
  improvements: string[];
  summary: string;
  followUpQuestions?: string[];
}
