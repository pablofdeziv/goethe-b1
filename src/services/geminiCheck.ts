import { DEFAULT_EXAM_MODEL } from '../data/examModels';
import type { AudioLine, SchreibenTask } from '../types';
import { blobToBase64 } from './audio';
import {
  evaluateSchreiben,
  evaluateSpeakingMinute,
  evaluateSprechen,
  generateAIArticleContextDrills,
  generateAIDrillsBatch,
  generateAIExamModel,
  generateAIFlashcardsBatch,
  generateAIVocabBatch,
  generateReversePresentationFeedback,
  lastGeminiModel,
  nextSprechenPartnerTurn
} from './gemini';
import { GeminiError } from './geminiErrors';
import { GEMINI_MODELS, LIGHT_GEMINI_MODEL, resolveGeminiModel } from './geminiModels';
import { checkVoice } from './naturalVoice';

export type CheckId =
  | 'voice'
  | 'dialogue'
  | 'writing'
  | 'speaking'
  | 'presentation'
  | 'partner'
  | 'question'
  | 'drills'
  | 'cards'
  | 'vocab'
  | 'articles'
  | 'exam';

export type CheckResult =
  | { status: 'ok' | 'warn'; detail: string; audio?: Blob }
  | { status: 'fail'; detail: string; /** Con la clave o la cuota mal, el resto fallaría igual. */ stop: boolean }
  | { status: 'skipped'; detail: string };

/** El examen se prueba aparte: son al menos cuatro peticiones largas. */
export const HEAVY_CHECK: CheckId = 'exam';

/** Contenido nuevo: aquí se prueba con el modelo ligero para no gastar la cuota diaria del elegido. */
const GENERATED: CheckId[] = ['drills', 'cards', 'vocab', 'articles'];

export const GEMINI_CHECKS: { id: CheckId; label: string }[] = [
  { id: 'voice', label: 'Voz de una frase' },
  { id: 'dialogue', label: 'Diálogo con dos voces' },
  { id: 'writing', label: 'Corrección de textos' },
  { id: 'speaking', label: 'Corrección de «Habla un minuto»' },
  { id: 'presentation', label: 'Nota de la presentación oral' },
  { id: 'partner', label: 'Compañero de Sprechen' },
  { id: 'question', label: 'Corrección de tu pregunta en Sprechen' },
  { id: 'drills', label: 'Ejercicios nuevos' },
  { id: 'cards', label: 'Tarjetas nuevas' },
  { id: 'vocab', label: 'Vocabulario nuevo' },
  { id: 'articles', label: 'Casos de artículos nuevos' },
  { id: 'exam', label: 'Examen completo nuevo' }
];

/** Lleva un error a propósito (habe por bin): sirve para ver si la corrección lo detecta. */
const SAMPLE_SPEECH = 'Am Samstag habe ich mit meiner Freundin nach Bern gefahren. Das Wetter war schön und wir haben viel gesehen.';
const PHRASE: AudioLine[] = [{ speaker: 'A', speakerName: 'Anna', text: SAMPLE_SPEECH }];
/** Pasa de 200 caracteres para que use el modelo de voz de los diálogos y no el de las frases sueltas. */
const DIALOGUE: AudioLine[] = [
  { speaker: 'A', speakerName: 'Anna', text: 'Guten Tag, ich habe Ihre Anzeige gelesen. Ist die Wohnung noch frei?' },
  { speaker: 'B', speakerName: 'Thomas', text: 'Ja, sie ist noch frei. Sie können sie morgen um zehn Uhr besichtigen.' },
  { speaker: 'A', speakerName: 'Anna', text: 'Das passt mir gut. Wie hoch ist die Miete, und sind die Nebenkosten schon inbegriffen?' }
];

const WRITING_TASK: SchreibenTask = {
  id: 'prueba',
  number: 1,
  title: 'Prueba',
  maxPoints: 40,
  targetWords: 80,
  minWordsWarning: 60,
  register: 'personal',
  prompt: 'Sie waren am Wochenende in Bern. Schreiben Sie einer Freundin eine E-Mail.',
  bullets: ['Beschreiben Sie den Ausflug.', 'Begründen Sie, was Ihnen gefallen hat.', 'Schlagen Sie ein Treffen vor.'],
  redemittel: []
};
const WRITING_SAMPLE = `Liebe Anna,
am Samstag habe ich nach Bern gefahren. Die Stadt ist sehr schön, weil es gibt viele alte Häuser.
Ich habe mit meine Schwester ein Kaffee getrunken. Hast du nächste Woche Zeit? Wir können zusammen essen.
Viele Grüße
Lucía`;

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Voz de la primera prueba: hace de grabación en las correcciones orales. */
async function recordedSample(voice: Blob | undefined): Promise<{ audioBase64: string; audioMimeType: string } | null> {
  return voice ? { audioBase64: await blobToBase64(voice), audioMimeType: 'audio/wav' } : null;
}

const NO_VOICE: CheckResult = { status: 'skipped', detail: 'Necesita la voz de la primera prueba, que no ha funcionado.' };

async function runCheck(id: CheckId, apiKey: string, model: string, voice?: Blob): Promise<CheckResult> {
  const access = { apiKey, model };
  const { sprechen } = DEFAULT_EXAM_MODEL;
  switch (id) {
    case 'voice':
    case 'dialogue': {
      const { audio, usedBackup } = await checkVoice(apiKey, id === 'voice' ? PHRASE : DIALOGUE);
      return usedBackup
        ? { status: 'warn', detail: 'Suena, pero con el modelo de voz de reserva: el principal ha fallado.', audio }
        : { status: 'ok', detail: 'Audio generado. Escúchalo para ver si te gusta.', audio };
    }
    case 'writing': {
      const res = await evaluateSchreiben({ ...access, task: WRITING_TASK, userText: WRITING_SAMPLE });
      if (!res.correctedText || res.keyMistakes.length === 0) {
        return { status: 'warn', detail: 'Responde, pero no ha señalado los errores del texto de prueba.' };
      }
      return {
        status: 'ok',
        detail: `Nota ${res.totalScore} de ${res.maxScore} y ${count(res.keyMistakes.length, 'error señalado', 'errores señalados')} en un texto con fallos.`
      };
    }
    case 'speaking': {
      const sample = await recordedSample(voice);
      if (!sample) return NO_VOICE;
      const res = await evaluateSpeakingMinute({ ...access, topic: 'Was hast du am Wochenende gemacht?', ...sample });
      return res.mistakes.length === 0
        ? { status: 'warn', detail: `Entiende el audio («${res.transcript}»), pero no ha señalado su error.` }
        : {
            status: 'ok',
            detail: `Ha entendido «${res.transcript}» y corrige «${res.mistakes[0].original}» por «${res.mistakes[0].fix}».`
          };
    }
    case 'presentation': {
      const sample = await recordedSample(voice);
      if (!sample) return NO_VOICE;
      const res = await evaluateSprechen({ ...access, topic: 'Mein Wochenende', notesOrTranscript: '', ...sample });
      const grade = `${res.totalScore} de ${res.maxScore} en un audio de dos frases`;
      return res.passed
        ? { status: 'warn', detail: `Responde, pero la nota es demasiado generosa: ${grade}.` }
        : { status: 'ok', detail: `Devuelve la nota por criterios: ${grade}, porque falta casi toda la presentación.` };
    }
    case 'partner': {
      const { t1 } = sprechen;
      const res = await nextSprechenPartnerTurn({
        ...access,
        scenario: t1.situation,
        bullets: t1.bullets,
        partnerName: t1.partnerName,
        constraints: t1.constraints,
        history: [{ role: 'user', text: 'Hallo! Wollen wir uns am Samstag um zehn Uhr treffen?' }]
      });
      return { status: 'ok', detail: `Te contesta: «${res.replyGerman}»` };
    }
    case 'question': {
      const res = await generateReversePresentationFeedback({
        ...access,
        presentationText: sprechen.t3ReversePresentation.text,
        userCommentAndQuestion: 'Danke für deine Präsentation. Das Thema ist interessant. Wie lange machst du das schon?'
      });
      return { status: 'ok', detail: `Nota ${res.score} de 100, con comentario y versión mejorada.` };
    }
    case 'drills': {
      const items = await generateAIDrillsBatch({ ...access, mode: 'cloze', level: 'B1' });
      return { status: items.length < 10 ? 'warn' : 'ok', detail: `${count(items.length, 'ejercicio válido', 'ejercicios válidos')} de 15.` };
    }
    case 'cards': {
      const items = await generateAIFlashcardsBatch({ ...access, deckId: 'schreiben', deckTitle: 'Schreiben', level: 'B1' });
      return { status: items.length < 15 ? 'warn' : 'ok', detail: `${count(items.length, 'tarjeta válida', 'tarjetas válidas')} de 20.` };
    }
    case 'vocab': {
      const items = await generateAIVocabBatch({ ...access, topicId: 'prueba', topicTitle: 'Wohnen' });
      return { status: items.length < 10 ? 'warn' : 'ok', detail: `${count(items.length, 'palabra', 'palabras')} de 15.` };
    }
    case 'articles': {
      const items = await generateAIArticleContextDrills(access);
      return { status: items.length < 7 ? 'warn' : 'ok', detail: `${count(items.length, 'caso válido', 'casos válidos')} de 10.` };
    }
    case 'exam': {
      await generateAIExamModel({ ...access, baseTemplate: DEFAULT_EXAM_MODEL });
      return { status: 'ok', detail: 'Lesen, Hören, Schreiben y Sprechen generados con el formato correcto.' };
    }
  }
}

/** Ejecuta la función real de la web con datos de ejemplo. No guarda nada en tu progreso. */
export async function checkGemini(id: CheckId, apiKey: string, model: string, voice?: Blob): Promise<CheckResult> {
  const requested = GENERATED.includes(id) ? LIGHT_GEMINI_MODEL : resolveGeminiModel(model);
  try {
    const result = await runCheck(id, apiKey, requested, voice);
    const answered = GEMINI_MODELS.find((m) => m.id === lastGeminiModel());
    if (id === 'voice' || id === 'dialogue' || result.status === 'skipped' || !answered || answered.id === requested) {
      return result;
    }
    const name = answered.label.replace(/ \(.*/, '');
    return { ...result, detail: `${result.detail} Ha contestado ${name}, porque el modelo elegido no estaba disponible.` };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error desconocido.';
    return {
      status: 'fail',
      detail: message.split(apiKey).join('(clave oculta)'),
      stop: err instanceof GeminiError && err.kind === 'key'
    };
  }
}
