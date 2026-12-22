import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useAppStore } from './useAppStore';

const TICK_MS = 5_000;
/** Sin tocar nada durante este rato, se entiende que ya no se está estudiando. */
const IDLE_MS = 3 * 60_000;
const SAVE_EVERY_S = 60;
const INPUTS = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchmove'] as const;

const isListening = () => 'speechSynthesis' in window && window.speechSynthesis.speaking;

/** Suma tiempo de estudio mientras `studying`, con la app a la vista y en uso. */
export function useStudyTimer(studying: boolean): void {
  const { addStudyTime } = useAppStore();

  useEffect(() => {
    if (!studying) return;
    let lastInput = Date.now();
    let lastTick = Date.now();
    let pendingMs = 0;

    const onInput = () => {
      lastInput = Date.now();
    };
    const tick = () => {
      const now = Date.now();
      // Si el dispositivo se durmió, el hueco no cuenta.
      const elapsed = Math.min(Math.max(0, now - lastTick), TICK_MS * 2);
      lastTick = now;
      if (now - lastInput < IDLE_MS || isListening()) pendingMs += elapsed;
    };
    const save = () => {
      const seconds = Math.floor(pendingMs / 1000);
      if (seconds <= 0) return;
      pendingMs -= seconds * 1000;
      addStudyTime(seconds);
    };
    const onTimer = () => {
      if (document.visibilityState !== 'visible') return;
      tick();
      if (pendingMs >= SAVE_EVERY_S * 1000) save();
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        lastTick = Date.now();
        lastInput = lastTick;
        return;
      }
      // Al salir puede que no haya otra ocasión: se guarda antes de que el navegador cierre la página.
      tick();
      flushSync(save);
    };

    const timer = window.setInterval(onTimer, TICK_MS);
    INPUTS.forEach((name) => window.addEventListener(name, onInput, { passive: true, capture: true }));
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      INPUTS.forEach((name) => window.removeEventListener(name, onInput, { capture: true }));
      document.removeEventListener('visibilitychange', onVisibility);
      if (document.visibilityState === 'visible') tick();
      save();
    };
  }, [studying, addStudyTime]);
}
