import type {
  DeckId,
  DrillItem,
  DrillMode,
  ExamModel,
  Flashcard,
  LevelFilter,
  SchreibenEvaluation,
  SchreibenTask,
  SprechenEvaluation
} from '../types';

const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

async function callGemini(
  apiKey: string,
  model: string,
  parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }>,
  expectJson = true
): Promise<string> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) {
    throw new Error('Pega primero tu API Key gratuita de Google Gemini en Ajustes.');
  }

  const endpoint = `${GEMINI_BASE}/${model || 'gemini-2.5-flash'}:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const body: Record<string, unknown> = {
    contents: [{ role: 'user', parts }],
    generationConfig: {
      temperature: 0.7,
      // Force valid JSON responses whenever structured output is expected
      ...(expectJson ? { responseMimeType: 'application/json' } : {})
    }
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    if (res.status === 400 || res.status === 403) {
      throw new Error('API Key de Gemini inválida o sin permisos. Revísala en Ajustes.');
    }
    if (res.status === 429) {
      throw new Error('Límite gratuito de Gemini alcanzado temporalmente. Espera un minuto.');
    }
    throw new Error(`Error de Gemini (${res.status}): ${errText.slice(0, 140)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini no devolvió contenido. Inténtalo de nuevo.');
  }
  return text;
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

export async function generateAIDrillsBatch(params: {
  apiKey: string;
  model: string;
  mode: DrillMode;
  level: LevelFilter;
  topicHint?: string;
}): Promise<DrillItem[]> {
  const { apiKey, model, mode, level, topicHint } = params;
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
      "clozeParts": ["parte antes del hueco", "parte después del hueco"] (o 3 partes si hay 2 huecos),
      "clozeAnswers": ["respuesta1"] (o 2 respuestas),
      "options": ["opción correcta", "distractor1", "distractor2", "distractor3"],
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

  const raw = await callGemini(apiKey, model, [{ text: prompt }], true);
  const items = parseJsonSafe<Partial<DrillItem>[]>(raw);
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Gemini no devolvió una lista válida de ejercicios. Inténtalo de nuevo.');
  }
  const ts = Date.now();
  return items.slice(0, 15).map((item, idx) => ({
    ...item,
    id: `ai-drill-${mode}-${ts}-${idx}`,
    mode,
    level: level === 'A1-A2' ? 'A1-A2' : 'B1',
    errorCategory: item.errorCategory || (mode === 'order' || mode === 'transform' ? 'E' : 'G'),
    prompt: item.prompt || 'Completa la estructura',
    explanation: item.explanation || 'Revisa el orden verbal y el caso.',
    isAI: true
  }));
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

  const raw = await callGemini(apiKey, model, [{ text: prompt }], true);
  const cards = parseJsonSafe<Partial<Flashcard>[]>(raw);
  if (!Array.isArray(cards) || cards.length === 0) {
    throw new Error('Gemini no devolvió una lista válida de flashcards. Inténtalo de nuevo.');
  }
  const ts = Date.now();
  return cards.slice(0, 20).map((c, idx) => ({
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

Devuelve ÚNICAMENTE este JSON (los comentarios y summary en español):
{
  "totalScore": 0,
  "maxScore": ${maxTotal},
  "passed": true,
  "criteria": {
    "erfuellung": { "score": 0, "max": ${Math.round(maxTotal * 0.28)}, "comment": "..." },
    "kohaerenz": { "score": 0, "max": ${Math.round(maxTotal * 0.24)}, "comment": "..." },
    "wortschatz": { "score": 0, "max": ${Math.round(maxTotal * 0.24)}, "comment": "..." },
    "strukturen": { "score": 0, "max": ${maxTotal - Math.round(maxTotal * 0.28) - Math.round(maxTotal * 0.24) - Math.round(maxTotal * 0.24)}, "comment": "..." }
  },
  "correctedText": "Versión B1 natural corregida en alemán",
  "keyMistakes": [
    { "original": "trozo con error", "fix": "corrección", "reason": "explicación breve en español", "category": "E|G|V|I|C" }
  ],
  "summary": "Resumen directo y accionable en español (2-3 frases)"
}`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }], true);
  return parseJsonSafe<SchreibenEvaluation>(raw);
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

  const raw = await callGemini(apiKey, model, [{ text: prompt }], true);
  return parseJsonSafe(raw);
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

  const raw = await callGemini(apiKey, model, parts, true);
  return parseJsonSafe<SprechenEvaluation>(raw);
}

export async function generateAIExamModel(params: {
  apiKey: string;
  model: string;
  baseTemplate: ExamModel;
  themeHint?: string;
}): Promise<ExamModel> {
  const { apiKey, model, baseTemplate, themeHint } = params;
  const prompt = `Genera un NUEVO modelo compacto del examen Goethe-Zertifikat B1 (con temas cotidianos de Alemania y Suiza${themeHint ? `, enfocado en: ${themeHint}` : ''}).
Respeta EXACTAMENTE la misma estructura JSON que el ejemplo de referencia, pero con textos, anuncios, diálogos, tareas de Schreiben y temas de Sprechen 100% NUEVOS.
Devuelve ÚNICAMENTE un objeto JSON válido con las claves: title, description, lesen, hoeren, schreiben, sprechen.
Referencia abreviada:
- lesen.t1: 6 ítems R/F; lesen.t2: article1 (3 ítems a/b/c) y article2 (3 ítems a/b/c); lesen.t3: 10 ads (a..j) y 7 items (answer a..j o "0"); lesen.t4: 7 opinions (Ja/Nein); lesen.t5: 4 ítems a/b/c.
- hoeren.t1: 5 clips (rfItem + mcItem); hoeren.t2: 5 ítems a/b/c; hoeren.t3: 7 ítems R/F; hoeren.t4: 8 ítems a/b/c.
- schreiben: 3 tareas (40, 40, 20 pts; 80, 80, 40 palabras).
- sprechen: t1 (situation, 4 bullets, constraints), t2Topics (2 temas con 5 slides), t3ReversePresentation.
Ejemplo de esquema (solo usa la forma, inventa todo el contenido):
${JSON.stringify({
  title: 'Modelltest B1 (IA)',
  description: '...',
  lesen: {
    durationMin: 65,
    t1: baseTemplate.lesen.t1.items.slice(0, 1),
    t2: baseTemplate.lesen.t2.article1.items.slice(0, 1),
    t3: { ads: baseTemplate.lesen.t3.ads.slice(0, 1), items: baseTemplate.lesen.t3.items.slice(0, 1) },
    t4: { question: '...', items: baseTemplate.lesen.t4.items.slice(0, 1) },
    t5: baseTemplate.lesen.t5.items.slice(0, 1)
  },
  hoeren: {
    durationMin: 40,
    t1: baseTemplate.hoeren.t1.slice(0, 1),
    t2: { title: '...', lines: baseTemplate.hoeren.t2.lines.slice(0, 1), items: baseTemplate.hoeren.t2.items.slice(0, 1) },
    t3: { title: '...', lines: baseTemplate.hoeren.t3.lines.slice(0, 2), items: baseTemplate.hoeren.t3.items.slice(0, 1) },
    t4: { title: '...', speakers: baseTemplate.hoeren.t4.speakers, lines: baseTemplate.hoeren.t4.lines.slice(0, 2), items: baseTemplate.hoeren.t4.items.slice(0, 1) }
  },
  schreiben: baseTemplate.schreiben.slice(0, 1),
  sprechen: baseTemplate.sprechen
})}`;

  const raw = await callGemini(apiKey, model, [{ text: prompt }], true);
  const generated = parseJsonSafe<Partial<ExamModel>>(raw);
  const ts = Date.now();
  return {
    id: `ai-exam-${ts}`,
    title: generated.title || `Modelltest IA #${String(ts).slice(-4)}`,
    description: generated.description || 'Modelo B1 generado por Gemini IA',
    createdAt: ts,
    isAI: true,
    lesen: generated.lesen?.t1?.items?.length ? (generated.lesen as ExamModel['lesen']) : baseTemplate.lesen,
    hoeren: generated.hoeren?.t1?.length ? (generated.hoeren as ExamModel['hoeren']) : baseTemplate.hoeren,
    schreiben: generated.schreiben?.length === 3 ? generated.schreiben : baseTemplate.schreiben,
    sprechen: generated.sprechen?.t2Topics?.length ? generated.sprechen : baseTemplate.sprechen
  };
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

  const raw = await callGemini(apiKey, model, [{ text: prompt }], true);
  return parseJsonSafe(raw);
}
