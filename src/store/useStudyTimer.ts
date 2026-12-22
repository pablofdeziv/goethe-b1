import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { currentSession, saveSession } from '../services/studySession';
import { formatDuration } from '../services/studyStats';
import { useAppStore } from './useAppStore';

const TICK_MS = 5_000;
/** Sin tocar nada durante este rato, el tiempo deja de contar hasta que se vuelva a usar la app. */
const IDLE_MS = 3 * 60_000;
const SAVE_EVERY_S = 60;
const INPUTS = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchmove'] as const;

const isListening = () => 'speechSynthesis' in window && window.speechSynthesis.speaking;

interface StudyTimerValue {
  studying: boolean;
  paused: boolean;
  seconds: number;
  start: () => void;
  stop: () => void;
}

const StudyTimerContext = createContext<StudyTimerValue | null>(null);

/** Sesión de estudio: se empieza a propósito, y solo entonces cuentan el tiempo, los días y la racha. */
export function StudyTimerProvider({ children }: { children: ReactNode }) {
  const { addStudyTime, showToast } = useAppStore();
  const [studying, setStudying] = useState(() => currentSession() !== null);
  const [seconds, setSeconds] = useState(() => currentSession()?.seconds || 0);
  const [paused, setPaused] = useState(false);
  const finishRef = useRef<() => void>(() => undefined);

  const start = useCallback(() => {
    saveSession({ seconds: 0, lastActive: Date.now() });
    setSeconds(0);
    setPaused(false);
    setStudying(true);
  }, []);
  const stop = useCallback(() => finishRef.current(), []);

  useEffect(() => {
    if (!studying) return;
    let lastInput = Date.now();
    let lastTick = Date.now();
    let pendingMs = 0;

    const save = () => {
      const whole = Math.floor(pendingMs / 1000);
      if (whole <= 0) return;
      pendingMs -= whole * 1000;
      addStudyTime(whole);
    };
    const end = () => {
      save();
      saveSession(null);
      setStudying(false);
    };
    const tick = () => {
      const now = Date.now();
      const session = currentSession(now);
      // Terminada en otra pestaña o tras mucho rato sin actividad.
      if (!session) {
        end();
        return;
      }
      // Si el dispositivo se durmió, el hueco no cuenta.
      const elapsed = Math.min(Math.max(0, now - lastTick), TICK_MS * 2);
      lastTick = now;
      const active = now - lastInput < IDLE_MS || isListening();
      setPaused(!active);
      if (!active) return;
      pendingMs += elapsed;
      const total = session.seconds + elapsed / 1000;
      saveSession({ seconds: total, lastActive: now });
      setSeconds(total);
    };
    const onInput = () => {
      lastInput = Date.now();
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
        tick();
        return;
      }
      // Al salir puede que no haya otra ocasión: se guarda antes de que el navegador cierre la página.
      flushSync(() => {
        tick();
        save();
      });
    };
    finishRef.current = () => {
      tick();
      const total = currentSession()?.seconds || 0;
      end();
      showToast(total >= 60 ? `Sesión terminada: ${formatDuration(total)}` : 'Sesión terminada');
    };

    const timer = window.setInterval(onTimer, TICK_MS);
    INPUTS.forEach((name) => window.addEventListener(name, onInput, { passive: true, capture: true }));
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      INPUTS.forEach((name) => window.removeEventListener(name, onInput, { capture: true }));
      document.removeEventListener('visibilitychange', onVisibility);
      save();
    };
  }, [studying, addStudyTime, showToast]);

  const value = useMemo(
    () => ({ studying, paused, seconds, start, stop }),
    [studying, paused, seconds, start, stop]
  );
  return createElement(StudyTimerContext.Provider, { value }, children);
}

export function useStudyTimer(): StudyTimerValue {
  const value = useContext(StudyTimerContext);
  if (!value) throw new Error('useStudyTimer debe usarse dentro de StudyTimerProvider');
  return value;
}
