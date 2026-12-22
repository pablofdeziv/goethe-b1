import { useCallback, useEffect, useRef, useState } from 'react';
import { getBestRecorderMimeType } from '../../services/audio';

/** Graba el micrófono hasta `maxSec`, cierra el micrófono al terminar y libera el audio anterior. */
export function useRecorder(maxSec: number) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audio, setAudio] = useState<{ blob: Blob; url: string } | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const discardRef = useRef(false);
  const mountedRef = useRef(true);

  const stop = useCallback(() => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
    setRecording(false);
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      discardRef.current = true;
      if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
    };
  }, []);

  useEffect(() => {
    if (!audio) return;
    return () => URL.revokeObjectURL(audio.url);
  }, [audio]);

  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [recording]);

  useEffect(() => {
    if (recording && seconds >= maxSec) stop();
  }, [recording, seconds, maxSec, stop]);

  /** Lanza un error si no hay micrófono o no se ha dado permiso. */
  const start = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!mountedRef.current) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    const mimeType = getBestRecorderMimeType();
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    const chunks: Blob[] = [];
    discardRef.current = false;
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      if (discardRef.current) return;
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      setAudio({ blob, url: URL.createObjectURL(blob) });
    };
    recorderRef.current = recorder;
    setAudio(null);
    setSeconds(0);
    recorder.start();
    setRecording(true);
  }, []);

  const reset = useCallback(() => {
    discardRef.current = true;
    stop();
    setAudio(null);
    setSeconds(0);
  }, [stop]);

  return { recording, seconds, audio, start, stop, reset };
}
