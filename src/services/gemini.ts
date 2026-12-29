import { ERROR_CATEGORY_LABELS } from '../types';
import type {
  ArticleContextDrill,
  DeckId,
  DrillItem,
  DrillMode,
  ErrorCategory,
  ExamModel,
  Flashcard,
  LevelFilter,
  SchreibenEvaluation,
  SpeakingFeedback,
  SchreibenTask,
  SprechenEvaluation,
  VocabEntry
} from '../types';
import {
  assignExamIds,
  isValidHoeren,
  isValidLesen,
  isValidSchreiben,
  isValidSprechen
} from './examValidation';
import { isPlayableDrill, shuffle } from './drillUtils';
import { GeminiError, readGeminiError } from './geminiErrors';
import { GEMINI_MODELS, LIGHT_GEMINI_MODEL, resolveGeminiModel } from './geminiModels';

const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

const REQUEST_TIMEOUT_MS = 90_000;
/** Si todos los modelos están en pausa, se espera como mucho esto antes del segundo intento. */
const MAX_WAIT_MS = 65_000;

/** Modelos sin cuota, saturados o retirados, y hasta cuándo no volver a probarlos. */
const paused = new Map<string, { until: number; error: GeminiError }>();
let pausedKey = '';
let lastModel = '';

/** Último modelo que ha contestado: puede no ser el elegido en Ajustes. */
export function lastGeminiModel(): string {
  return lastModel;
}

type GeminiPart = { text?: string; inlineData?: { mimeType: string; data: string } };

async function requestModel(apiKey: string, model: string, parts: GeminiPart[]): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let res: Response;
  let data;
  try {
    res = await fetch(`${GEMINI_BASE}/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: { responseMimeType: 'application/json' }
      }),
      signal: controller.signal
    });
    if (res.ok) data = await res.json();
  } catch {
    if (controller.signal.aborted) {
      throw new GeminiError('Gemini ha tardado demasiado en responder. Inténtalo de nuevo.', 'other', 2 * REQUEST_TIMEOUT_MS);
    }
    throw new GeminiError('No se pudo conectar con Gemini. Revisa tu conexión a internet.');
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) throw await readGeminiError(res);

  const answerParts: Array<{ text?: string; thought?: boolean }> = data?.candidates?.[0]?.content?.parts || [];
  const text = answerParts
    .filter((p) => !p.thought)
    .map((p) => p.text || '')
    .join('');
  if (!text) {
    throw new Error('Gemini no devolvió contenido. Inténtalo de nuevo.');
  }
  return text;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Pide la respuesta al modelo elegido. Si está saturado o sin cuota, prueba con los demás,
 * empezando por el ligero; si fallan todos, espera un poco y hace una segunda ronda.
 */
async function callGemini(apiKey: string, model: string, parts: GeminiPart[]): Promise<string> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) {
    throw new Error('Pega primero tu API Key gratuita de Google Gemini en Ajustes.');
  }
  if (cleanKey !== pausedKey) {
    paused.clear(); // la cuota va con la clave
    pausedKey = cleanKey;
  }

  const candidates = Array.from(
    new Set([resolveGeminiModel(model), LIGHT_GEMINI_MODEL, ...GEMINI_MODELS.map((m) => m.id).reverse()])
  );
  for (let round = 1; ; round += 1) {
    for (const candidate of candidates) {
      if ((paused.get(candidate)?.until ?? 0) > Date.now()) continue;
      try {
        const text = await requestModel(cleanKey, candidate, parts);
        paused.delete(candidate);
        lastModel = candidate;
        return text;
      } catch (err) {
        if (!(err instanceof GeminiError) || err.pauseMs === undefined) throw err;
        paused.set(candidate, { until: Date.now() + err.pauseMs, error: err });
      }
    }
    // Todos en pausa: se espera al que vuelva antes.
    const next = candidates.map((c) => paused.get(c)!).reduce((a, b) => (b.until < a.until ? b : a));
    const waitMs = Math.max(0, next.until - Date.now());
    if (round === 2 || waitMs > MAX_WAIT_MS) throw next.error;
    await wait(waitMs);
  }
}

function parseJsonSafe<T>(raw: string): T {
  const stripFences = (input: string) =>
    input
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/```$/i, '')
      .trim();

  // Attempt 1: strip outer markdown fences and parse directly
  try {
    return JSON.parse(stripFences(raw)) as T;
  } catch {
    // Attempt 2: extract content inside any ```json ... ``` fenced block anywhere in text
    const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch?.[1]) {
      try {
        return JSON.parse(fenceMatch[1].trim()) as T;
      } catch {
        // fall through to bracket extraction
      }
    }

    // Attempt 3: extract outermost JSON array or object
    const firstBracket = raw.search(/[\[{]/);
    const lastSquare = raw.lastIndexOf(']');
    const lastCurly = raw.lastIndexOf('}');
    const lastEnd = Math.max(lastSquare, lastCurly);
    if (firstBracket !== -1 && lastEnd > firstBracket) {
      const candidate = raw.slice(firstBracket, lastEnd + 1);
      try {
        return JSON.parse(candidate) as T;
      } catch {
        // fall through to friendly error
      }
    }

    throw new Error('Gemini devolvió un formato JSON inválido. Pulsa de nuevo para reintentar.');
  }
}

function toErrorCategory(value: unknown, fallback: ErrorCategory): ErrorCategory {
  return typeof value === 'string' && value in ERROR_CATEGORY_LABELS ? (value as ErrorCategory) : fallback;
}

/** Recalcula total y aprobado a partir de los criterios: el modelo a veces suma mal. */
function scoreCriteria<K extends string>(
  raw: unknown,
  maxByKey: Record<K, number>
): {
  criteria: Record<K, { score: number; max: number; comment: string }>;
  totalScore: number;
  maxScore: number;
  passed: boolean;
} {
  const source = (raw || {}) as Record<string, { score?: unknown; comment?: unknown } | undefined>;
  const criteria = {} as Record<K, { score: number; max: number; comment: string }>;
  let totalScore = 0;
  let maxScore = 0;
  for (const key of Object.keys(maxByKey) as K[]) {
    const max = maxByKey[key];
    const value = Number(source[key]?.score);
    if (!Number.isFinite(value)) {
      throw new Error('Gemini devolvió una evaluación incompleta. Pulsa de nuevo para reintentar.');
    }
    const score = Math.max(0, Math.min(max, Math.round(value)));
    criteria[key] = { score, max, comment: String(source[key]?.comment || '') };
    totalScore += score;
    maxScore += max;
  }
  return { criteria, totalScore, maxScore, passed: totalScore >= maxScore * 0.6 };
}

export async function generateAIDrillsBatch(params: {
  apiKey: string;
  model: string;
  mode: DrillMode;
  level: LevelFilter;
  topicHint?: string;
  unitId?: string;
}): Promise<DrillItem[]> {
  const { apiKey, model, mode, level, topicHint, unitId } = params;
  const levelLabel = level === 'A1-A2' ? 'Bases A1-A2' : level === 'B1' ? 'Goethe B1' : 'A2-B1 mixto';

  const modeSchemaDesc: Record<DrillMode, string> = {
    order: `{
      "prompt": "Traducción o intención en español",
      "tokens": ["palabra1", "palabra2", "..."] (en orden aleatorio),
      "answerTokens": ["palabra1", "palabra2", "..."] (orden exacto correcto),
      "errorCategory": "E",
      "explanation": "Explicación de 1 línea en español (regla V2 / verbo final)",
      "audioText": "Frase completa correcta en alemán"
    }`,
    cloze: `{
      "prompt": "Instrucción corta o contexto en español",
      "clozeParts": ["parte antes del hueco", "parte después del hueco"] (exactamente un hueco),
      "clozeAnswers": ["opción correcta"],
      "options": ["opción correcta", "distractor1", "distractor2", "distractor3"],
      "correctAnswer": "opción correcta",
      "errorCategory": "V",
      "explanation": "Explicación en 1 línea",
      "audioText": "Frase completa correcta en alemán"
    }`,
    transform: `{
      "prompt": "Qué transformar (ej. Usa 'trotzdem' manteniendo el sentido)",
      "sourceSentence": "Frase original en alemán",
      "targetCue": "Empieza con: ... / Pista",
      "options": ["opción correcta", "distractor1", "distractor2"],
      "correctAnswer": "opción correcta",
      "errorCategory": "E",
      "explanation": "Regla breve en 1 línea",
      "audioText": "Frase transformada correcta"
    }`,
    error_hunt: `{
      "prompt": "Toca la palabra con el error típico de hispanohablante",
      "sentenceWords": ["Ich", "denke,", "dass", "er", "kommt", "heute."],
      "wrongIndex": 4,
      "correctedWord": "heute kommt",
      "errorCategory": "G",
      "explanation": "Por qué está mal en 1 línea",
      "audioText": "Frase corregida en alemán"
    }`,
    type: `{
      "prompt": "Instrucción en español; incluye la pista necesaria para que solo haya una respuesta (ej. «machen, en Präteritum»)",
      "clozeParts": ["Gestern ", " wir nichts."],
      "correctAnswer": "machten",
      "acceptedAnswers": [] (otras respuestas también correctas),
      "errorCategory": "T",
      "explanation": "Regla breve en 1 línea",
      "audioText": "Frase completa en alemán"
    }`,
    verb_prep: `{
      "prompt": "Completa preposición + caso",
      "verbBase": "sich bewerben + ?",
      "clozeParts": ["Ich bewerbe mich ", " die Stelle."],
      "clozeAnswers": ["um"],
      "options": ["um (+ Akk)", "für (+ Akk)", "an (+ Dat)", "über (+ Akk)"],
      "correctAnswer": "um (+ Akk)",
      "errorCategory": "G",
      "explanation": "Régimen y ejemplo con da-/wo-",
      "audioText": "Ich bewerbe mich um die Stelle."
    }`
  };

  const prompt = `Eres profesor experto de Goethe-Zertifikat B1 para hispanohablantes (con contexto ocasional de vida en Suiza).
Genera exactamente 15 ejercicios NUEVOS y variados de tipo "${mode}" para nivel "${levelLabel}"${topicHint ? ` enfocados en: ${topicHint}` : ''}.
Devuelve ÚNICAMENTE un array JSON de 15 objetos con esta estructura exacta:
${modeSchemaDesc[mode]}
Asegúrate de que las frases sean 100% naturales, correctas gramaticalmente, y que no haya ambigüedad en las opciones.`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }]);
  const items = parseJsonSafe<Partial<DrillItem>[]>(raw);
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Gemini no devolvió una lista válida de ejercicios. Inténtalo de nuevo.');
  }
  const ts = Date.now();
  const drills = items
    .slice(0, 15)
    .map(
      (item, idx): DrillItem => ({
        ...item,
        id: `ai-drill-${mode}-${ts}-${idx}`,
        mode,
        unitId,
        level: level === 'A1-A2' ? 'A1-A2' : 'B1',
        errorCategory: toErrorCategory(item.errorCategory, mode === 'order' || mode === 'transform' ? 'E' : 'G'),
        tokens: item.answerTokens,
        correctAnswer: item.correctAnswer || item.clozeAnswers?.[0],
        prompt: item.prompt || 'Completa la estructura',
        explanation: item.explanation || 'Revisa el orden verbal y el caso.',
        isAI: true
      })
    )
    .filter(isPlayableDrill);
  if (drills.length === 0) {
    throw new Error('Los ejercicios de Gemini no eran válidos. Inténtalo de nuevo.');
  }
  return drills;
}

export async function generateAIFlashcardsBatch(params: {
  apiKey: string;
  model: string;
  deckId: DeckId;
  deckTitle: string;
  level: LevelFilter;
  topicHint?: string;
}): Promise<Flashcard[]> {
  const { apiKey, model, deckId, deckTitle, level, topicHint } = params;
  const levelTarget = level === 'A1-A2' ? 'A1-A2' : 'B1';

  const prompt = `Eres profesor de alemán Goethe B1 para hispanohablantes (con notas de Suiza cuando aplique, ej. Velo, Trottoir, Gemeinde, Permit).
Genera exactamente 20 flashcards situacionales de alto impacto para el mazo "${deckTitle}" (id: ${deckId}), nivel ${levelTarget}${topicHint ? `, tema: ${topicHint}` : ''}.
Para vocabulario incluye siempre artículo + plural + frase corta. Para conectores indica patrón (V2 o verbo final). Para verbos fuertes incluye Infinitiv - Präteritum - Perfekt (haben/sein).
Devuelve ÚNICAMENTE un array JSON de 20 objetos:
[{
  "front": "Intención en español o frase con hueco en alemán",
  "frontHint": "Pista corta opcional (ej. V2 / Akk / Formal)",
  "back": "Bloque completo en alemán (y traducción breve si el anverso es hueco)",
  "audioText": "Texto limpio en alemán para leer en voz alta",
  "grammarNote": "Nota gramatical muy breve (1 línea)",
  "swissNote": "Opcional: equivalente en Suiza si es relevante, o vacío"
}]`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }]);
  const cards = parseJsonSafe<Partial<Flashcard>[]>(raw);
  if (!Array.isArray(cards) || cards.length === 0) {
    throw new Error('Gemini no devolvió una lista válida de flashcards. Inténtalo de nuevo.');
  }
  const ts = Date.now();
  return cards.slice(0, 20).filter((c) => c.front && c.back).map((c, idx) => ({
    id: `ai-card-${deckId}-${ts}-${idx}`,
    deckId,
    level: levelTarget,
    front: c.front || 'Expresión B1',
    frontHint: c.frontHint || undefined,
    back: c.back || '',
    audioText: c.audioText || c.back || '',
    grammarNote: c.grammarNote || undefined,
    swissNote: c.swissNote || undefined,
    isAI: true,
    createdAt: ts
  }));
}

export async function evaluateSchreiben(params: {
  apiKey: string;
  model: string;
  task: SchreibenTask;
  userText: string;
}): Promise<SchreibenEvaluation> {
  const { apiKey, model, task, userText } = params;
  const maxTotal = task.maxPoints;
  // Reparto oficial: 10 por criterio en las tareas de 40 puntos y 4, 4, 6 y 6 en la de 20.
  const maxByKey =
    maxTotal === 40
      ? { erfuellung: 10, kohaerenz: 10, wortschatz: 10, strukturen: 10 }
      : { erfuellung: 4, kohaerenz: 4, wortschatz: 6, strukturen: 6 };
  const prompt = `Evalúa esta redacción del Goethe-Zertifikat B1 (Schreiben Aufgabe ${task.number}, máximo ${maxTotal} puntos) como examinador oficial del Goethe-Institut para un hispanohablante.

Consigna:
${task.prompt}
Puntos obligatorios:
${task.bullets.map((b, i) => `${i + 1}. ${b}`).join('\n')}
Registro esperado: ${task.register} | Palabras objetivo: ~${task.targetWords}

Texto del estudiante:
"""
${userText}
"""

El texto tiene ${userText.trim().split(/\s+/).length} palabras. Puntúa con el rigor del examen real, sin regalar puntos: si falta un punto obligatorio o el texto se queda claramente corto, baja "erfuellung" y dilo en su comentario. Si tiene menos de la mitad de las palabras pedidas o no trata el tema, los cuatro criterios valen 0, como en el examen. Señala en keyMistakes todos los errores, no solo algunos.

Devuelve ÚNICAMENTE este JSON (los comentarios y summary en español):
{
  "totalScore": 0,
  "maxScore": ${maxTotal},
  "passed": true,
  "criteria": {
    "erfuellung": { "score": 0, "max": ${maxByKey.erfuellung}, "comment": "..." },
    "kohaerenz": { "score": 0, "max": ${maxByKey.kohaerenz}, "comment": "..." },
    "wortschatz": { "score": 0, "max": ${maxByKey.wortschatz}, "comment": "..." },
    "strukturen": { "score": 0, "max": ${maxByKey.strukturen}, "comment": "..." }
  },
  "correctedText": "Versión B1 natural corregida en alemán",
  "keyMistakes": [
    { "original": "trozo con error", "fix": "corrección", "reason": "explicación breve en español", "category": "E|G|V|I|C" }
  ],
  "summary": "Resumen directo y accionable en español (2-3 frases)"
}`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }]);
  const result = parseJsonSafe<Partial<SchreibenEvaluation>>(raw);
  return {
    ...scoreCriteria(result.criteria, maxByKey),
    correctedText: result.correctedText || '',
    keyMistakes: (Array.isArray(result.keyMistakes) ? result.keyMistakes : [])
      .filter((m) => m?.original && m.fix)
      .map((m) => ({ ...m, reason: m.reason || '', category: toErrorCategory(m.category, 'G') })),
    summary: result.summary || ''
  };
}

export async function nextSprechenPartnerTurn(params: {
  apiKey: string;
  model: string;
  scenario: string;
  bullets: string[];
  partnerName: string;
  constraints: string[];
  history: { role: 'user' | 'partner'; text: string }[];
}): Promise<{ replyGerman: string; tipSpanish: string; coveredPoints: number }> {
  const { apiKey, model, scenario, bullets, partnerName, constraints, history } = params;
  const transcript = history
    .map((h) => `${h.role === 'user' ? 'Candidato' : partnerName}: ${h.text}`)
    .join('\n');

  const prompt = `Actúas como compañero/a de examen en Goethe-Zertifikat B1 Sprechen Teil 1 (Gemeinsam planen). Te llamas ${partnerName}.
Situación: ${scenario}
Puntos a acordar: ${bullets.join('; ')}
Posibles restricciones realistas que puedes introducir una vez para entrenar negociación: ${constraints.join('; ')}

Conversación hasta ahora:
${transcript}

Responde en alemán B1 natural (2-3 frases cortas, estilo oral). Reacciona a lo que propuso el candidato, acepta o negocia con una restricción si aún no la has sacado, y haz una pregunta para avanzar al siguiente punto.
Devuelve ÚNICAMENTE este JSON:
{
  "replyGerman": "...",
  "tipSpanish": "Consejo rápido de 1 línea en español (gramática o estrategia)",
  "coveredPoints": 1
}`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }]);
  const turn = parseJsonSafe<{ replyGerman?: string; tipSpanish?: string; coveredPoints?: number }>(raw);
  if (!turn.replyGerman) throw new Error('Gemini no ha contestado nada. Inténtalo de nuevo.');
  return { replyGerman: turn.replyGerman, tipSpanish: turn.tipSpanish || '', coveredPoints: turn.coveredPoints || 0 };
}

export async function evaluateSprechen(params: {
  apiKey: string;
  model: string;
  topic: string;
  notesOrTranscript: string;
  audioBase64?: string;
  audioMimeType?: string;
}): Promise<SprechenEvaluation> {
  const { apiKey, model, topic, notesOrTranscript, audioBase64, audioMimeType } = params;
  const prompt = `Eres examinador oficial del Goethe-Zertifikat B1 Sprechen. Evalúa la presentación/intervención sobre el tema: "${topic}".
${notesOrTranscript ? `Notas / transcripción del candidato:\n"""${notesOrTranscript}"""` : 'Evalúa directamente a partir del audio adjunto.'}
Usa la rúbrica oficial B1 (100 pts totales):
- planung (28 pts): planificación, estructura de las 5 láminas
- praesentation (40 pts): desarrollo claro, vocabulario y gramática B1
- fragen (16 pts): capacidad de interacción / cierre
- aussprache (16 pts): pronunciación, ritmo y fluidez (si no hay audio, estima por claridad de texto)
Puntúa con el rigor del examen real, sin regalar puntos. La presentación completa dura unos 3 minutos y tiene 5 láminas: introducción, experiencia propia, situación en su país, ventajas y desventajas con opinión, y cierre.
Si solo hay unas pocas frases o faltan la mayoría de las láminas, planung, praesentation y fragen no pueden llegar a la mitad de sus puntos y el total debe quedar por debajo de 60. Di en los comentarios qué falta.

Devuelve ÚNICAMENTE este JSON (en español salvo followUpQuestions en alemán):
{
  "totalScore": 0,
  "maxScore": 100,
  "passed": true,
  "criteria": {
    "planung": { "score": 0, "max": 28, "comment": "..." },
    "praesentation": { "score": 0, "max": 40, "comment": "..." },
    "fragen": { "score": 0, "max": 16, "comment": "..." },
    "aussprache": { "score": 0, "max": 16, "comment": "..." }
  },
  "strengths": ["...", "..."],
  "improvements": ["...", "..."],
  "summary": "Feedback breve y motivador en español",
  "followUpQuestions": ["Pregunta 1 en alemán sobre su presentación", "Pregunta 2 en alemán"]
}`;

  const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [
    { text: prompt }
  ];
  if (audioBase64 && audioMimeType) {
    parts.push({
      inlineData: {
        mimeType: audioMimeType,
        data: audioBase64
      }
    });
  }

  const raw = await callGemini(apiKey, model, parts);
  const result = parseJsonSafe<Partial<SprechenEvaluation>>(raw);
  return {
    ...scoreCriteria(result.criteria, { planung: 28, praesentation: 40, fragen: 16, aussprache: 16 }),
    strengths: Array.isArray(result.strengths) ? result.strengths : [],
    improvements: Array.isArray(result.improvements) ? result.improvements : [],
    summary: result.summary || '',
    followUpQuestions: Array.isArray(result.followUpQuestions) ? result.followUpQuestions : []
  };
}

/** Pide un bloque del examen con un ejemplo completo y lo reintenta una vez si no respeta el formato. */
async function generateExamBlock<T>(params: {
  apiKey: string;
  model: string;
  label: string;
  rules: string;
  example: T;
  isValid: (value: unknown) => value is T;
}): Promise<T> {
  const { apiKey, model, label, rules, example, isValid } = params;
  const prompt = `Eres autor de exámenes Goethe-Zertifikat B1. Crea el bloque "${label}" de un modelo de examen NUEVO, con temas cotidianos de Alemania y Suiza.
${rules}
Los textos, diálogos y preguntas van en alemán natural de nivel B1. Las explicaciones ("explanation") van en español.
Cada pregunta debe tener una sola respuesta correcta, que se pueda justificar con el texto. Reparte las respuestas correctas entre las distintas opciones.
Devuelve ÚNICAMENTE JSON con exactamente la misma estructura, las mismas claves y el mismo número de elementos que este ejemplo. Escribe contenido 100% nuevo: no copies ni sus temas ni sus frases.
${JSON.stringify(example)}`;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const raw = await callGemini(apiKey, model, [{ text: prompt }]);
    let block: unknown;
    try {
      block = parseJsonSafe<unknown>(raw);
    } catch {
      continue;
    }
    if (isValid(block)) return block;
  }
  throw new Error(`Gemini no ha generado bien la parte de ${label}. No se ha guardado nada; inténtalo de nuevo.`);
}

export async function generateAIExamModel(params: {
  apiKey: string;
  model: string;
  baseTemplate: ExamModel;
}): Promise<ExamModel> {
  const { apiKey, model, baseTemplate } = params;
  const [lesen, hoeren, schreiben, sprechen] = await Promise.all([
    generateExamBlock({
      apiKey,
      model,
      label: 'Lesen',
      rules:
        't1: 6 frases R/F. t2: 2 artículos con 3 preguntas a/b/c cada uno. t3: 10 anuncios (letras a-j) y 7 situaciones; cada anuncio se usa como máximo una vez y exactamente una situación tiene la respuesta "0". t4: 7 opiniones Ja/Nein. t5: un reglamento con 4 preguntas a/b/c.',
      example: baseTemplate.lesen,
      isValid: isValidLesen
    }),
    generateExamBlock({
      apiKey,
      model,
      label: 'Hören',
      rules:
        't1: 5 audios cortos, cada uno con rfItem y mcItem. t2: un monólogo con 5 preguntas a/b/c. t3: una conversación entre 2 personas (A y B) con 7 frases R/F. t4: un debate entre 3 personas con 8 frases; en las respuestas a, b y c son las personas que hablan como A, B y C.',
      example: baseTemplate.hoeren,
      isValid: isValidHoeren
    }),
    generateExamBlock({
      apiKey,
      model,
      label: 'Schreiben',
      rules:
        'Un array de 3 tareas: correo personal (40 puntos, 80 palabras), opinión en un foro (40 puntos, 80 palabras) y mensaje formal corto (20 puntos, 40 palabras).',
      example: baseTemplate.schreiben,
      isValid: isValidSchreiben
    }),
    generateExamBlock({
      apiKey,
      model,
      label: 'Sprechen',
      rules:
        't1: planificar algo en pareja. t2Topics: 2 temas con 5 láminas cada uno. t3ReversePresentation: una presentación corta de otra persona. Los títulos y las instrucciones de las láminas van en español.',
      example: baseTemplate.sprechen,
      isValid: isValidSprechen
    })
  ]);

  const ts = Date.now();
  return assignExamIds({
    id: `ai-exam-${ts}`,
    title: `Modelltest IA · ${lesen.t1.title}`,
    description: 'Modelo B1 generado por Gemini IA',
    createdAt: ts,
    isAI: true,
    lesen: { ...lesen, durationMin: baseTemplate.lesen.durationMin },
    hoeren: { ...hoeren, durationMin: baseTemplate.hoeren.durationMin },
    // La puntuación, la extensión y el registro son fijos en el formato oficial.
    schreiben: schreiben.map((task, i) => {
      const { number, maxPoints, targetWords, minWordsWarning, register } = baseTemplate.schreiben[i];
      return { ...task, number, maxPoints, targetWords, minWordsWarning, register };
    }),
    sprechen
  });
}

export async function generateReversePresentationFeedback(params: {
  apiKey: string;
  model: string;
  presentationText: string;
  userCommentAndQuestion: string;
}): Promise<{ feedbackSpanish: string; improvedGerman: string; score: number }> {
  const { apiKey, model, presentationText, userCommentAndQuestion } = params;
  const prompt = `Goethe-Zertifikat B1 Sprechen Teil 3 (modo inverso).
Presentación que escuchó el estudiante:
"""${presentationText}"""

Respuesta del estudiante (comentario + pregunta):
"""${userCommentAndQuestion}"""

Evalúa si agradeció/comentó un detalle concreto y formuló una pregunta pertinente. Devuelve ÚNICAMENTE JSON:
{
  "score": 85,
  "feedbackSpanish": "Comentario breve en español (1-2 frases)",
  "improvedGerman": "Versión más natural B1 en alemán"
}`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }]);
  const res = parseJsonSafe<{ feedbackSpanish?: string; improvedGerman?: string; score?: number }>(raw);
  const score = Number(res.score);
  if (!res.feedbackSpanish || !res.improvedGerman || !Number.isFinite(score)) {
    throw new Error('Gemini devolvió una corrección incompleta. Pulsa de nuevo para reintentar.');
  }
  return {
    feedbackSpanish: res.feedbackSpanish,
    improvedGerman: res.improvedGerman,
    score: Math.max(0, Math.min(100, Math.round(score)))
  };
}

export async function generateAIVocabBatch(params: {
  apiKey: string;
  model: string;
  topicId: string;
  topicTitle: string;
  level?: 'A1' | 'A2' | 'B1' | 'mixed';
}): Promise<VocabEntry[]> {
  const { apiKey, model, topicId, topicTitle, level = 'B1' } = params;
  const levelHint = level === 'mixed' ? 'A1, A2 y B1 variados' : level;
  const prompt = `Eres profesor experto de alemán Goethe-Zertifikat B1 para hispanohablantes (con notas de uso en Suiza CH cuando aplique).
Genera exactamente 15 entradas de vocabulario NUEVAS y reales para el tópico "${topicTitle}", nivel ${levelHint}.
Mezcla sustantivos (siempre "der/die/das + Palabra, + Plural"), verbos (con er/sie/es, Präteritum, Perfekt y preposición+caso) y adjetivos/expresiones (con antónimo o colocación).
Devuelve ÚNICAMENTE un array JSON de 15 objetos con esta forma:
[{
  "kind": "noun" | "verb" | "adj" | "expr",
  "level": "A1" | "A2" | "B1",
  "word": "der Termin, die Termine",
  "meaning": "la cita",
  "verbForms": "opcional para verbos: lädt ein · lud ein · hat eingeladen (+ Akk)",
  "collocationOrAntonym": "opcional para adj/expr: pünktlich ↔ unpünktlich",
  "regionNote": "opcional: CH: Velo / D: Fahrrad",
  "quizTarget": "palabra exacta que aparece en examples[0].de para hueco",
  "examples": [
    { "de": "Frase completa natural en alemán.", "es": "Traducción fiel al español." }
  ]
}]`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }]);
  const items = parseJsonSafe<Partial<VocabEntry>[]>(raw);
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Gemini no devolvió una lista válida de vocabulario. Inténtalo de nuevo.');
  }
  const ts = Date.now();
  return items.slice(0, 15).map((item, idx) => ({
    id: `ai-vocab-${topicId}-${ts}-${idx}`,
    topicId,
    kind: item.kind === 'verb' || item.kind === 'adj' || item.kind === 'expr' || item.kind === 'abbr' ? item.kind : 'noun',
    level: item.level === 'A1' || item.level === 'A2' ? item.level : 'B1',
    word: item.word || 'der Begriff, die Begriffe',
    meaning: item.meaning || 'expresión',
    verbForms: item.verbForms || undefined,
    collocationOrAntonym: item.collocationOrAntonym || undefined,
    regionNote: item.regionNote || undefined,
    quizTarget: item.quizTarget || undefined,
    examples: Array.isArray(item.examples) && item.examples.length > 0
      ? item.examples.slice(0, 2)
      : [{ de: item.word || '', es: item.meaning || '' }],
    isAI: true
  }));
}

export async function generateAIArticleContextDrills(params: {
  apiKey: string;
  model: string;
}): Promise<ArticleContextDrill[]> {
  const { apiKey, model } = params;
  const prompt = `Genera exactamente 10 ejercicios de declinación de artículos alemanes EN CONTEXTO (Nominativ, Akkusativ, Dativ, Genitiv) para hispanohablantes nivel A2–B1 (con situaciones de vida cotidiana y Suiza).
Devuelve ÚNICAMENTE un array JSON de 10 objetos:
[{
  "before": "Texto antes del hueco (ej. Ich verschiebe )",
  "after": "Texto después del hueco (ej.  Termin auf Freitag.)",
  "answer": "den",
  "options": ["der", "den", "dem", "des"],
  "caseLabel": "Akkusativ",
  "reason": "Explicación de 1 línea en español",
  "audioText": "Frase completa correcta en alemán."
}]`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }]);
  const items = parseJsonSafe<Partial<ArticleContextDrill>[]>(raw);
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Gemini no devolvió casos válidos. Inténtalo de nuevo.');
  }
  const ts = Date.now();
  const drills = items
    .slice(0, 10)
    .filter(
      (it) =>
        typeof it.before === 'string' &&
        typeof it.after === 'string' &&
        it.answer &&
        Array.isArray(it.options) &&
        it.options.includes(it.answer)
    )
    .map((it, idx): ArticleContextDrill => ({
      id: `ai-art-${ts}-${idx}`,
      before: it.before!,
      after: it.after!,
      answer: it.answer!,
      options: shuffle(Array.from(new Set(it.options))),
      caseLabel: it.caseLabel === 'Nominativ' || it.caseLabel === 'Dativ' || it.caseLabel === 'Genitiv' ? it.caseLabel : 'Akkusativ',
      reason: it.reason || 'Revisa el caso que rige el verbo o la preposición.',
      audioText: it.audioText || `${it.before}${it.answer}${it.after}`,
      isAI: true
    }));
  if (drills.length === 0) {
    throw new Error('Gemini no devolvió casos válidos. Inténtalo de nuevo.');
  }
  return drills;
}

export async function evaluateSpeakingMinute(params: {
  apiKey: string;
  model: string;
  topic: string;
  audioBase64: string;
  audioMimeType: string;
}): Promise<SpeakingFeedback> {
  const prompt = `Eres profesor de alemán. Un hispanohablante de nivel A2-B1 ha grabado hasta un minuto respondiendo a: "${params.topic}".
Escucha el audio y corrígelo. Sé amable pero concreto y no inventes: transcribe solo lo que se oye, con sus errores.
Devuelve SOLO JSON con esta forma:
{
  "transcript": "transcripción literal en alemán, con los errores",
  "correctedText": "la misma respuesta en alemán correcto y natural, nivel B1, sin añadir ideas nuevas",
  "score": 0-100 (claridad, fluidez y corrección para el nivel B1),
  "strengths": "una o dos frases en español: qué hace bien y qué mejorar primero",
  "pronunciationTips": [{"word": "palabra alemana que se ha oído mal pronunciada", "tip": "en español, cómo colocar la boca o a qué suena"}],
  "mistakes": [{"original": "fragmento dicho", "fix": "fragmento correcto", "reason": "explicación breve en español", "category": "E|G|V|P"}]
}
Máximo 4 pronunciationTips y 5 mistakes; listas vacías si no hay nada que corregir.
Si no se oye a nadie hablando alemán, deja "transcript" vacío.`;
  const raw = await callGemini(params.apiKey, params.model, [
    { text: prompt },
    { inlineData: { mimeType: params.audioMimeType, data: params.audioBase64 } }
  ]);
  return toSpeakingFeedback(raw);
}

/** Corrige de una vez todas las respuestas de una práctica de conversación. */
export async function evaluateTalk(params: {
  apiKey: string;
  model: string;
  level: string;
  scene: string;
  answers: { question: string; audioBase64: string; audioMimeType: string }[];
}): Promise<SpeakingFeedback> {
  const prompt = `Eres profesor de alemán. Un hispanohablante de nivel ${params.level} practica conversación. Situación: "${params.scene}".
Después de cada pregunta va el audio de su respuesta. Escúchalos todos y corrígelos. Sé amable pero concreto y no inventes: transcribe solo lo que se oye, con sus errores.
Valora si contesta a lo que se le pregunta. Una respuesta corta y correcta está bien: no exijas más de lo propio del nivel ${params.level}, ni corrijas lo que ya es correcto.
Devuelve SOLO JSON con esta forma:
{
  "transcript": "transcripción literal de sus respuestas en alemán, con los errores, una por línea",
  "correctedText": "las mismas respuestas en alemán correcto y natural de nivel ${params.level}, una por línea, sin añadir ideas nuevas",
  "score": 0-100 (si se le entiende, si contesta a lo que se pregunta y si es correcto para su nivel),
  "strengths": "una o dos frases en español: qué hace bien y qué mejorar primero",
  "pronunciationTips": [{"word": "palabra alemana que se ha oído mal pronunciada", "tip": "en español, cómo colocar la boca o a qué suena"}],
  "mistakes": [{"original": "fragmento dicho", "fix": "fragmento correcto", "reason": "explicación breve en español", "category": "E|G|V|P"}]
}
Máximo 3 pronunciationTips y 4 mistakes, los más importantes; listas vacías si no hay nada que corregir.
Si no se oye a nadie hablando alemán, deja "transcript" vacío.`;
  const raw = await callGemini(params.apiKey, params.model, [
    { text: prompt },
    ...params.answers.flatMap((a, i) => [
      { text: `Pregunta ${i + 1}: ${a.question}` },
      { inlineData: { mimeType: a.audioMimeType, data: a.audioBase64 } }
    ])
  ]);
  return toSpeakingFeedback(raw);
}

function toSpeakingFeedback(raw: string): SpeakingFeedback {
  const parsed = parseJsonSafe<Partial<SpeakingFeedback>>(raw);
  if (!parsed.transcript?.trim() || !parsed.correctedText) {
    throw new Error('No se ha entendido la grabación. Acércate al micrófono y prueba otra vez.');
  }
  return {
    transcript: parsed.transcript,
    correctedText: parsed.correctedText,
    score: Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0))),
    strengths: parsed.strengths || '',
    pronunciationTips: (Array.isArray(parsed.pronunciationTips) ? parsed.pronunciationTips : []).filter((t) => t?.word && t.tip),
    mistakes: (Array.isArray(parsed.mistakes) ? parsed.mistakes : [])
      .filter((m) => m?.original && m.fix)
      .map((m) => ({ original: m.original, fix: m.fix, reason: m.reason || '', category: toErrorCategory(m.category, 'G') }))
  };
}
