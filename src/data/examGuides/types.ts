import type { AudioLine, ExamAttempt } from '../../types';

export type ExamModuleId = ExamAttempt['module'];

export interface GuidePhrase {
  de: string;
  es: string;
}

/** Trozo de un texto o de una intervención de ejemplo, con la función que cumple. */
export interface GuideStep {
  /** Qué se hace en esta parte. */
  role: string;
  de: string;
  /** Otras formas de decirlo. */
  alt?: string[];
}

/** Línea de una plantilla general. Los huecos se escriben con «___» en los dos idiomas. */
export interface TemplateLine {
  role: string;
  de: string;
  es: string;
}

/** Plantilla para un tipo de encargo concreto. */
export interface GuideVariant {
  id: string;
  label: string;
  /** Con qué frecuencia sale; `tag` es la etiqueta corta del botón. */
  freq?: { tag: string; why: string };
  /** Cómo se reconoce en el enunciado. */
  clue: string;
  /** Palabras del enunciado que lo delatan. */
  asks: GuidePhrase;
  tip: string;
  lines: TemplateLine[];
  /** La misma plantilla rellena: una línea por cada una de `lines`. */
  example?: { task: GuidePhrase; lines: GuidePhrase[] };
}

/** Ejemplo pequeño de una trampa típica de Lesen o Hören. */
export interface GuideTrap {
  text?: string;
  audio?: AudioLine[];
  question: string;
  answer: string;
  why: string;
}

export interface GuidePart {
  id: string;
  name: string;
  title: string;
  minutes: string;
  points: number;
  /** Qué hay que hacer, en una o dos frases. */
  what: string;
  steps: string[];
  mistakes: string[];
  /** Enunciado del ejemplo resuelto. */
  task?: { prompt: string; bullets: string[] };
  /** Esqueleto que sirve para cualquier tema. */
  template?: { tip: string; lines: TemplateLine[] };
  /** Una plantilla por tipo de encargo. */
  variants?: GuideVariant[];
  structure?: GuideStep[];
  trap?: GuideTrap;
  phrases?: GuidePhrase[];
}

export interface GuideQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface ExamGuide {
  module: ExamModuleId;
  label: string;
  summary: string;
  facts: string[];
  scoring: { title: string; lines: string[] };
  timePlan: { minutes: string; task: string }[];
  parts: GuidePart[];
  finalCheck: string[];
  /** Consejos de quien ya se ha presentado o da clase, con su fuente. */
  voices: { text: string; source: string; url: string }[];
  /** Lo que se recuerda de memoria en el repaso previo al simulacro. */
  recall: GuidePhrase[];
  /** Idioma en el que se pregunta: en Lesen y Hören hay que reconocer el alemán; en los otros, producirlo. */
  recallFrom: 'de' | 'es';
  quiz: GuideQuestion[];
  sources: { label: string; url: string }[];
}
