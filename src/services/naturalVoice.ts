import type { AudioLine } from '../types';
import { speakDialogue, stopSpeaking, unlockSpeechForIOS } from './audio';
import { readGeminiError } from './geminiErrors';

/**
 * Voces de Gemini para Hören, dictados y diálogos. El audio generado se guarda en el
 * navegador, así que cada texto gasta cuota una sola vez. Sin clave o si algo falla,
 * suena la voz del navegador.
 */

const TTS_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const TTS_MODELS = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];
const CACHE_NAME = 'goethe-audio-v1';
const MAX_CACHED = 80;
const TIMEOUT_MS = 90_000;
/** Tras un fallo (cuota agotada, sin red…) no se vuelve a intentar durante un rato. */
const RETRY_AFTER_MS = 10 * 60_000;
const SHORT_TEXT = 200;
const STYLE = 'Muttersprachliches Hochdeutsch, natürlich und deutlich, normales Sprechtempo';
const SAMPLE_RATE = 24000;

const VOICES = { f: ['Kore', 'Aoede', 'Leda'], m: ['Charon', 'Puck', 'Orus'] };
const MALE_NAMES =
  /\b(Herr|Jan|Felix|Daniel|Lukas|Thomas|Markus|Paul|Tobias|Jonas|Max|Peter|David|Simon|Marco|Andreas|Stefan|Ben|Tim|Leon|Michael|Reto|Urs|Beat|Moderator|Sprecher|Vermieter|Arzt|Kunde|Verkäufer|Pablo)\b/;
const FEMALE_NAMES =
  /\b(Frau|Nina|Anna|Lena|Laura|Julia|Sarah|Sophie|Maria|Miriam|Claudia|Mia|Lea|Sandra|Petra|Eva|Clara|Regula)\b|(erin|orin|ärztin|leiterin)$/i;

interface Chunk {
  lines: AudioLine[];
  /** Posición de la primera línea dentro del diálogo completo. */
  start: number;
}

let player: HTMLAudioElement | null = null;
let blockedUntil = 0;
const inFlight = new Map<string, Promise<Blob>>();

/** Reparte una voz fija por personaje, distinta de las demás. */
export function assignVoices(lines: AudioLine[]): Record<string, string> {
  const used = { f: 0, m: 0 };
  const result: Record<string, string> = {};
  for (const line of lines) {
    if (result[line.speaker]) continue;
    const gender = FEMALE_NAMES.test(line.speakerName)
      ? 'f'
      : MALE_NAMES.test(line.speakerName)
        ? 'm'
        : line.speaker === 'A' || line.speaker === 'C'
          ? 'm'
          : 'f';
    result[line.speaker] = VOICES[gender][used[gender] % VOICES[gender].length];
    used[gender] += 1;
  }
  return result;
}

/** Gemini admite dos voces por petición: un diálogo a tres se pide en tramos. */
export function splitBySpeakers(lines: AudioLine[]): Chunk[] {
  const chunks: Chunk[] = [];
  lines.forEach((line, i) => {
    const last = chunks[chunks.length - 1];
    const speakers = new Set(last?.lines.map((l) => l.speaker));
    speakers.add(line.speaker);
    if (last && speakers.size <= 2) last.lines.push(line);
    else chunks.push({ lines: [line], start: i });
  });
  return chunks;
}

function buildBody(lines: AudioLine[], voices: Record<string, string>) {
  const speakers = Array.from(new Set(lines.map((l) => l.speaker)));
  const multi = speakers.length > 1;
  return {
    contents: [
      {
        role: 'user',
        parts: lines.map((l) => ({
          text: l.text,
          speech_metadata: multi ? { speaker: l.speaker, style: STYLE } : { style: STYLE }
        }))
      }
    ],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: multi
        ? {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: speakers.map((speaker) => ({
                speaker,
                voiceConfig: { prebuiltVoiceConfig: { voiceName: voices[speaker] } }
              }))
            }
          }
        : { voiceConfig: { voice: voices[speakers[0]] } }
    }
  };
}

/** La respuesta normal ya es un WAV; si llegara PCM sin cabecera, se la añade. */
export function toPlayable(base64: string): Blob {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  if (String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF') return new Blob([bytes], { type: 'audio/wav' });
  const header = new DataView(new ArrayBuffer(44));
  const text = (offset: number, value: string) =>
    Array.from(value).forEach((c, i) => header.setUint8(offset + i, c.charCodeAt(0)));
  text(0, 'RIFF');
  header.setUint32(4, 36 + bytes.length, true);
  text(8, 'WAVEfmt ');
  header.setUint32(16, 16, true);
  header.setUint16(20, 1, true); // PCM
  header.setUint16(22, 1, true); // mono
  header.setUint32(24, SAMPLE_RATE, true);
  header.setUint32(28, SAMPLE_RATE * 2, true);
  header.setUint16(32, 2, true);
  header.setUint16(34, 16, true);
  text(36, 'data');
  header.setUint32(40, bytes.length, true);
  return new Blob([header, bytes], { type: 'audio/wav' });
}

async function requestAudio(apiKey: string, model: string, body: unknown): Promise<Blob> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${TTS_BASE}/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    if (!res.ok) throw await readGeminiError(res);
    const data = await res.json();
    const parts: { inlineData?: { data?: string } }[] = data.candidates?.[0]?.content?.parts || [];
    const audio = parts.find((p) => p.inlineData?.data)?.inlineData?.data;
    if (!audio) throw new Error('Gemini no ha devuelto ningún audio.');
    return toPlayable(audio);
  } catch (err) {
    if (controller.signal.aborted) throw new Error('Gemini ha tardado demasiado en generar la voz.');
    if (err instanceof TypeError) throw new Error('No se pudo conectar con Gemini. Revisa tu conexión a internet.');
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function cacheKey(lines: AudioLine[], voices: Record<string, string>): Promise<string> {
  const source = JSON.stringify(lines.map((l) => [voices[l.speaker], l.text]));
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(source));
  const hex = Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('');
  return `${window.location.origin}/__audio/${hex}`;
}

async function readCached(key: string): Promise<Blob | null> {
  try {
    const hit = await (await caches.open(CACHE_NAME)).match(key);
    return hit ? await hit.blob() : null;
  } catch {
    return null;
  }
}

async function saveCached(key: string, audio: Blob): Promise<void> {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(key, new Response(audio, { headers: { 'Content-Type': 'audio/wav' } }));
    const keys = await cache.keys();
    await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_CACHED)).map((k) => cache.delete(k)));
  } catch {
    // Sin espacio o en modo privado: el audio suena igual, solo que no se guarda.
  }
}

/** Prueba los dos modelos de voz y dice si ha hecho falta el de reserva. */
async function generateAudio(
  apiKey: string,
  lines: AudioLine[],
  voices: Record<string, string>
): Promise<{ audio: Blob; usedBackup: boolean }> {
  const body = buildBody(lines, voices);
  // Las frases sueltas van al modelo ligero para reservar la cuota del otro a los diálogos.
  const isShort = lines.reduce((sum, l) => sum + l.text.length, 0) < SHORT_TEXT;
  const [main, backup] = isShort ? [...TTS_MODELS].reverse() : TTS_MODELS;
  try {
    return { audio: await requestAudio(apiKey, main, body), usedBackup: false };
  } catch {
    return { audio: await requestAudio(apiKey, backup, body), usedBackup: true };
  }
}

/** Para la prueba de Ajustes: pide un audio nuevo, sin usar los guardados ni la pausa tras un fallo. */
export async function checkVoice(apiKey: string, lines: AudioLine[]): Promise<{ audio: Blob; usedBackup: boolean }> {
  const result = await generateAudio(apiKey.trim(), lines, assignVoices(lines));
  const decoded = await new OfflineAudioContext(1, 1, SAMPLE_RATE)
    .decodeAudioData(await result.audio.arrayBuffer())
    .catch(() => null);
  if (!decoded || decoded.duration < 0.5) throw new Error('El audio de Gemini ha llegado vacío o dañado.');
  blockedUntil = 0; // la voz funciona: se vuelve a usar ya en el resto de la web
  return result;
}

async function loadChunk(apiKey: string, lines: AudioLine[], voices: Record<string, string>): Promise<Blob> {
  const key = await cacheKey(lines, voices);
  const cached = await readCached(key);
  if (cached) return cached;
  if (Date.now() < blockedUntil) throw new Error('Gemini TTS en pausa');

  const pending = inFlight.get(key);
  if (pending) return pending;
  const request = (async () => {
    try {
      const { audio } = await generateAudio(apiKey, lines, voices);
      await saveCached(key, audio);
      return audio;
    } catch (err) {
      blockedUntil = Date.now() + RETRY_AFTER_MS;
      throw err;
    }
  })();
  inFlight.set(key, request);
  try {
    return await request;
  } finally {
    inFlight.delete(key);
  }
}

/** Safari solo deja sonar un <audio> que arrancó con un toque: se activa con un silencio. */
function unlockPlayer(): HTMLAudioElement {
  if (!player) player = new Audio();
  player.src = URL.createObjectURL(toPlayable(btoa('\0'.repeat(480))));
  player.play().catch(() => {});
  return player;
}

function playBlob(
  audio: HTMLAudioElement,
  blob: Blob,
  rate: number,
  signal: { cancelled: boolean },
  onProgress: (fraction: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const finish = (done: () => void) => {
      audio.onended = audio.onerror = audio.ontimeupdate = audio.onpause = null;
      URL.revokeObjectURL(url);
      done();
    };
    audio.onended = () => finish(resolve);
    audio.onerror = () => finish(() => reject(new Error('No se pudo reproducir el audio')));
    audio.onpause = () => {
      if (signal.cancelled) finish(resolve);
    };
    audio.ontimeupdate = () => {
      if (audio.duration > 0) onProgress(audio.currentTime / audio.duration);
    };
    audio.src = url;
    audio.playbackRate = rate;
    audio.play().catch((err) => finish(() => reject(err)));
  });
}

export function stopPlayback(): void {
  player?.pause();
  stopSpeaking();
}

export interface PlaybackOptions {
  apiKey: string;
  /** Falso si se han desactivado las voces de Gemini en Ajustes. */
  natural: boolean;
  rate: number;
  preferredVoiceURI?: string;
  signal: { cancelled: boolean };
  /** El audio empieza a sonar (antes puede tardar unos segundos en generarse). */
  onStart?: () => void;
  onLineChange?: (index: number) => void;
  onDone?: () => void;
  /** No se pudo usar la voz de Gemini y suena la del navegador. */
  onFallback?: () => void;
}

/** Debe llamarse dentro del onClick, igual que `speakDialogue`. */
export function playLines(lines: AudioLine[], options: PlaybackOptions): void {
  const { apiKey, natural, rate, preferredVoiceURI, signal, onStart, onLineChange, onDone, onFallback } = options;
  stopPlayback();

  const speakFrom = (start: number) => {
    speakDialogue(lines.slice(start), {
      rate,
      preferredVoiceURI,
      signal,
      onLineChange: (i) => onLineChange?.(i < 0 ? i : i + start),
      onDone
    });
  };

  if (!apiKey || !natural) {
    onStart?.();
    speakFrom(0);
    return;
  }

  unlockSpeechForIOS();
  const audio = unlockPlayer();
  const voices = assignVoices(lines);
  const chunks = splitBySpeakers(lines);

  void (async () => {
    let started = false;
    const loads = chunks.map((chunk) => loadChunk(apiKey, chunk.lines, voices));
    loads.forEach((load) => load.catch(() => {})); // cada fallo se trata al llegar a su tramo
    for (let i = 0; i < chunks.length; i += 1) {
      const chunk = chunks[i];
      try {
        const blob = await loads[i];
        if (signal.cancelled) return;
        if (!started) onStart?.();
        started = true;
        // Gemini no da los tiempos de cada frase: se estiman por su longitud.
        const lengths = chunk.lines.map((l) => l.text.length);
        const total = lengths.reduce((a, b) => a + b, 0);
        let current = -1;
        const mark = (fraction: number) => {
          let sum = 0;
          const index = lengths.findIndex((len) => (sum += len) / total > fraction);
          const next = index < 0 ? lengths.length - 1 : index;
          if (next !== current) onLineChange?.(chunk.start + next);
          current = next;
        };
        mark(0);
        await playBlob(audio, blob, rate, signal, mark);
        if (signal.cancelled) return;
      } catch {
        if (signal.cancelled) return;
        if (!started) onStart?.();
        onFallback?.();
        speakFrom(chunk.start);
        return;
      }
    }
    onLineChange?.(-1);
    onDone?.();
  })();
}
