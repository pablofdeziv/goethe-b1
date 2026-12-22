import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { playLines, stopPlayback } from '../../services/naturalVoice';
import type { AudioLine } from '../../types';

interface PlayOptions {
  /** Velocidad distinta de la de Ajustes, por ejemplo para repetir despacio. */
  rate?: number;
  onStart?: () => void;
}

/** Reproduce diálogos con la voz elegida en Ajustes y los corta al salir de la pantalla. */
export function useLinePlayer() {
  const { state, showToast } = useAppStore();
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeLine, setActiveLine] = useState(-1);
  const signalRef = useRef({ cancelled: false });
  const { audioRate, preferredVoiceURI, geminiApiKey, naturalVoices } = state.settings;

  const stop = useCallback(() => {
    signalRef.current.cancelled = true;
    stopPlayback();
    setPlayingId(null);
    setLoading(false);
    setActiveLine(-1);
  }, []);

  useEffect(
    () => () => {
      signalRef.current.cancelled = true;
      stopPlayback();
    },
    []
  );

  const play = useCallback(
    (id: string, lines: AudioLine[], options: PlayOptions = {}) => {
      stop();
      const signal = { cancelled: false };
      signalRef.current = signal;
      setPlayingId(id);
      setLoading(true);
      playLines(lines, {
        apiKey: geminiApiKey,
        natural: naturalVoices !== false,
        rate: options.rate ?? audioRate,
        preferredVoiceURI,
        signal,
        onStart: () => {
          setLoading(false);
          options.onStart?.();
        },
        onLineChange: setActiveLine,
        onFallback: () => showToast('Voz de Gemini no disponible: uso la del navegador'),
        onDone: () => {
          setPlayingId(null);
          setActiveLine(-1);
        }
      });
    },
    [stop, geminiApiKey, naturalVoices, audioRate, preferredVoiceURI, showToast]
  );

  return { play, stop, playingId, loading, activeLine };
}
