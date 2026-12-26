import { useCallback, useEffect, useRef } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { speakGerman, stopSpeaking } from '../../services/audio';

/** Margen por si el navegador no avisa de que ha terminado de hablar o no tiene voz en alemán. */
const maxDuration = (text: string) => 4000 + text.length * 150;

/**
 * Voz del navegador para frases sueltas. No usa la de Gemini porque una práctica tiene más de veinte frases
 * y gastaría la cuota gratuita del día.
 */
export function useSay() {
  const { state } = useAppStore();
  const { audioRate, preferredVoiceURI } = state.settings;
  const current = useRef(0);
  const timer = useRef(0);

  const stop = useCallback(() => {
    current.current += 1;
    window.clearTimeout(timer.current);
    stopSpeaking();
  }, []);

  useEffect(() => stop, [stop]);

  const say = useCallback(
    (text: string, onEnd?: () => void, rate = audioRate) => {
      stop();
      const id = current.current;
      const finish = () => {
        if (current.current !== id) return;
        current.current += 1;
        window.clearTimeout(timer.current);
        onEnd?.();
      };
      timer.current = window.setTimeout(finish, maxDuration(text));
      speakGerman(text, { rate, preferredVoiceURI, onEnd: finish });
    },
    [stop, audioRate, preferredVoiceURI]
  );

  return { say, stop };
}
