import type { AudioLine } from '../types';

export interface VoiceOption {
  uri: string;
  name: string;
  lang: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

// Keep strong reference to active utterances so Safari iOS never garbage-collects onend mid-speech.
let currentUtterance: SpeechSynthesisUtterance | null = null;
let speechUnlocked = false;

export function getGermanVoices(): VoiceOption[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices();
  const german = all.filter((v) => v.lang.toLowerCase().startsWith('de'));
  const list = german.length > 0 ? german : all;
  return list.map((v) => ({
    uri: v.voiceURI,
    name: v.name,
    lang: v.lang
  }));
}

/**
 * Safari iOS requires the first speechSynthesis call to happen synchronously inside a user onClick.
 */
export function unlockSpeechForIOS(): void {
  if (speechUnlocked || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const empty = new SpeechSynthesisUtterance(' ');
    empty.volume = 0;
    empty.lang = 'de-DE';
    window.speechSynthesis.speak(empty);
    speechUnlocked = true;
  } catch {
    // ignore on restricted environments
  }
}

export function stopSpeaking(): void {
  currentUtterance = null;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

function getSortedGermanVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return [];

  const german = voices.filter((v) => v.lang.toLowerCase().startsWith('de'));
  const pool = german.length > 0 ? german : voices;

  return [...pool].sort((a, b) => {
    const score = (v: SpeechSynthesisVoice) => {
      let s = 0;
      if (v.lang.toLowerCase() === 'de-de') s += 4;
      if (v.lang.toLowerCase() === 'de-ch') s += 3;
      if (v.lang.toLowerCase() === 'de-at') s += 2;
      if (/anna|helena|petra|markus|martin|yannick|katja|conrad|vicki|google deutsch/i.test(v.name)) s += 3;
      if (v.localService) s += 1;
      return s;
    };
    return score(b) - score(a);
  });
}

function findVoice(preferredURI?: string, speakerIndex = 0): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const all = window.speechSynthesis.getVoices();
  if (!all.length) return null;

  if (preferredURI && speakerIndex === 0) {
    const exact = all.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }

  const sorted = getSortedGermanVoices();
  if (!sorted.length) return null;
  return sorted[speakerIndex % sorted.length] || null;
}

export interface SpeakerProfile {
  voiceLabel: string;
  pitch: number;
  rateDelta: number;
}

/**
 * Returns deterministic voice/pitch profile per character for Hören Teil 3 & 4.
 * Even when Safari iOS exposes only 1 German voice, pitch & rate clearly differentiate each speaker.
 */
export function getSpeakerProfile(speaker: AudioLine['speaker']): SpeakerProfile {
  const germanVoices = getSortedGermanVoices();
  const hasMulti = germanVoices.length >= 2;
  const v = (idx: number) => (germanVoices.length ? germanVoices[idx % germanVoices.length].name : 'de-DE');

  const map: Record<AudioLine['speaker'], SpeakerProfile> = {
    Narrator: { voiceLabel: hasMulti ? v(0) : 'Voz estándar', pitch: 0.96, rateDelta: -0.02 },
    A: { voiceLabel: hasMulti ? v(0) : 'Tono medio-grave', pitch: hasMulti ? 0.98 : 0.86, rateDelta: 0.0 },
    B: { voiceLabel: hasMulti ? v(1) : 'Tono agudo', pitch: hasMulti ? 1.08 : 1.18, rateDelta: 0.03 },
    C: { voiceLabel: hasMulti ? v(2) : 'Tono grave', pitch: hasMulti ? 0.86 : 0.74, rateDelta: -0.04 }
  };
  return map[speaker] || map.A;
}

/**
 * MUST be invoked directly inside a user onClick handler (required by Safari iOS).
 */
export function speakGerman(
  text: string,
  options?: { rate?: number; preferredVoiceURI?: string; pitch?: number; onEnd?: () => void }
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }
  stopSpeaking();
  unlockSpeechForIOS();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'de-DE';
  utter.rate = Math.max(0.65, Math.min(1.3, options?.rate ?? 0.92));
  utter.pitch = Math.max(0.5, Math.min(1.6, options?.pitch ?? 1.0));

  const voice = findVoice(options?.preferredVoiceURI, 0);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang || 'de-DE';
  }

  utter.onend = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };
  utter.onerror = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };

  currentUtterance = utter;
  window.speechSynthesis.speak(utter);
}

/**
 * Multi-voice dialogue playback for Hören Teil 3 & 4 (and Teil 1/2).
 * MUST be started synchronously from a user onClick handler (Safari iOS requirement).
 * Chains directly inside onend (no setTimeout) and assigns distinct de-DE voices/pitches per speaker.
 */
export function speakDialogue(
  lines: AudioLine[],
  options: {
    rate?: number;
    preferredVoiceURI?: string;
    onLineChange?: (index: number) => void;
    onDone?: () => void;
    signal?: { cancelled: boolean };
  }
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !lines.length) {
    options.onDone?.();
    return;
  }
  stopSpeaking();
  unlockSpeechForIOS();

  const baseRate = options.rate ?? 0.92;
  const speakerVoiceIndex: Record<AudioLine['speaker'], number> = {
    Narrator: 0,
    A: 0,
    B: 1,
    C: 2
  };

  let idx = 0;

  const playNext = () => {
    if (options.signal?.cancelled) {
      currentUtterance = null;
      return;
    }
    if (idx >= lines.length) {
      currentUtterance = null;
      options.onLineChange?.(-1);
      options.onDone?.();
      return;
    }

    const currentIdx = idx;
    const line = lines[currentIdx];
    options.onLineChange?.(currentIdx);

    const profile = getSpeakerProfile(line.speaker);
    const utter = new SpeechSynthesisUtterance(line.text);
    utter.lang = 'de-DE';
    utter.rate = Math.max(0.65, Math.min(1.3, baseRate + profile.rateDelta));
    utter.pitch = profile.pitch;

    const voiceIdx = speakerVoiceIndex[line.speaker] ?? 0;
    const voice =
      line.speaker === 'A' && options.preferredVoiceURI
        ? findVoice(options.preferredVoiceURI, 0)
        : findVoice(undefined, voiceIdx);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || 'de-DE';
    }

    utter.onend = () => {
      if (options.signal?.cancelled) {
        currentUtterance = null;
        return;
      }
      idx += 1;
      // Chain immediately inside onend so Safari iOS keeps playback unlocked.
      playNext();
    };
    utter.onerror = () => {
      if (options.signal?.cancelled) {
        currentUtterance = null;
        return;
      }
      idx += 1;
      playNext();
    };

    currentUtterance = utter;
    window.speechSynthesis.speak(utter);
  };

  // First utterance runs synchronously inside user's onClick gesture.
  playNext();
}

/**
 * Dynamically detects the best supported MediaRecorder MIME type.
 * Prefers audio/webm where supported (Chrome/Android/Desktop) and falls back to audio/mp4 on Safari iOS.
 */
export function getBestRecorderMimeType(): string {
  if (typeof window === 'undefined' || typeof MediaRecorder === 'undefined') return '';
  if (typeof MediaRecorder.isTypeSupported !== 'function') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/aac'
  ];
  for (const type of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(type)) return type;
    } catch {
      // continue probing
    }
  }
  return '';
}

export function isSpeechRecognitionAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition
  );
}

export const ONE_DAY_MS = DAY_MS;
