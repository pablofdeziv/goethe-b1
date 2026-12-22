import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, Copy, Loader2, Minus, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { GEMINI_CHECKS, HEAVY_CHECK, checkGemini, type CheckId, type CheckResult } from '../services/geminiCheck';
import { resolveGeminiModel } from '../services/geminiModels';

const BASIC_CHECKS = GEMINI_CHECKS.map((c) => c.id).filter((id) => id !== HEAVY_CHECK);

type Results = Partial<Record<CheckId, CheckResult>>;

const ICONS = {
  ok: { Icon: Check, color: 'text-emerald-600 dark:text-emerald-400', label: 'Funciona' },
  warn: { Icon: AlertTriangle, color: 'text-amber-700 dark:text-amber-400', label: 'Funciona a medias' },
  fail: { Icon: X, color: 'text-rose-600 dark:text-rose-400', label: 'Falla' },
  skipped: { Icon: Minus, color: 'text-slate-500', label: 'Sin probar' }
};

function AudioSample({ audio }: { audio: Blob }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    const next = URL.createObjectURL(audio);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [audio]);
  return url ? <audio controls src={url} className="w-full h-11 mt-2" /> : null;
}

/** Prueba con la clave del usuario cada función de la web que usa Gemini. */
export function GeminiCheck() {
  const { state, showToast } = useAppStore();
  const { geminiApiKey, geminiModel } = state.settings;
  const [results, setResults] = useState<Results>({});
  const [running, setRunning] = useState<CheckId | null>(null);
  const runId = useRef(0);

  // Al cerrar Ajustes o cambiar la clave o el modelo, lo anterior deja de valer.
  useEffect(() => {
    setResults({});
    setRunning(null);
    return () => {
      runId.current += 1;
    };
  }, [geminiApiKey, geminiModel]);

  const run = async (ids: CheckId[], previous: Results) => {
    runId.current += 1;
    const current = runId.current;
    const next: Results = { ...previous };
    ids.forEach((id) => delete next[id]);
    setResults({ ...next });
    for (let i = 0; i < ids.length; i += 1) {
      setRunning(ids[i]);
      const voice = next.voice && 'audio' in next.voice ? next.voice.audio : undefined;
      const result = await checkGemini(ids[i], geminiApiKey, geminiModel, voice);
      if (runId.current !== current) return;
      next[ids[i]] = result;
      if (result.status === 'fail' && result.stop) {
        ids.slice(i + 1).forEach((id) => {
          next[id] = { status: 'skipped', detail: 'Sin probar hasta que se arregle la clave.' };
        });
        i = ids.length;
      }
      setResults({ ...next });
    }
    setRunning(null);
  };

  const done = GEMINI_CHECKS.filter((c) => results[c.id]);
  const good = done.filter((c) => results[c.id]!.status === 'ok').length;
  const failed = done.map((c) => c.id).filter((id) => results[id]!.status === 'fail' || results[id]!.status === 'skipped');

  const copyReport = async () => {
    const lines = done.map((c) => `${ICONS[results[c.id]!.status].label}: ${c.label}. ${results[c.id]!.detail}`);
    try {
      await navigator.clipboard.writeText([`Modelo: ${resolveGeminiModel(geminiModel)}`, ...lines].join('\n'));
      showToast('Resultado copiado, sin tu clave');
    } catch {
      showToast('No se pudo copiar');
    }
  };

  return (
    <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-700">
      <button
        onClick={() => run(BASIC_CHECKS, {})}
        disabled={!geminiApiKey || running !== null}
        className="w-full min-h-[48px] px-4 rounded-xl bg-brand-600 text-white font-semibold disabled:opacity-50"
      >
        {running ? 'Probando…' : 'Probar las funciones de IA'}
      </button>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {geminiApiKey
          ? 'Hace 11 peticiones reales con tu clave y puede tardar varios minutos. Deja esta ventana abierta. El examen completo se prueba aparte porque gasta más. No cambia tu progreso ni guarda lo que genera.'
          : 'Pega tu clave para poder probarla.'}
      </p>

      {(running || done.length > 0) && (
        <>
          <ul className="divide-y divide-slate-200 dark:divide-slate-700" aria-live="polite">
            {GEMINI_CHECKS.map(({ id, label }) => {
              const result = results[id];
              const icon = result && ICONS[result.status];
              return (
                <li key={id} className="flex gap-3 py-3">
                  <span className={`shrink-0 w-5 pt-0.5 ${icon?.color || 'text-slate-500'}`}>
                    {icon ? (
                      <icon.Icon className="w-5 h-5" aria-label={icon.label} />
                    ) : running === id ? (
                      <Loader2 className="w-5 h-5 animate-spin" aria-label="Probando" />
                    ) : null}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{label}</p>
                    {result && <p className="text-sm text-slate-600 dark:text-slate-400 break-words">{result.detail}</p>}
                    {result && 'audio' in result && result.audio && <AudioSample audio={result.audio} />}
                    {!running && (result ? result.status !== 'ok' : id === HEAVY_CHECK) && (
                      <button
                        onClick={() => run([id], results)}
                        className="min-h-[44px] text-sm font-semibold underline underline-offset-4"
                      >
                        {result ? 'Repetir esta prueba' : 'Probar también el examen'}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          {!running && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold">
                Funcionan {good} de {done.length}
              </p>
              {failed.length > 1 && (
                <button
                  onClick={() => run(failed, results)}
                  className="min-h-[44px] px-4 rounded-xl bg-brand-600 text-white text-sm font-semibold"
                >
                  Repetir las {failed.length} que faltan
                </button>
              )}
              <button
                onClick={copyReport}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-xl border-2 border-slate-900 dark:border-slate-300 text-sm font-semibold"
              >
                <Copy className="w-4 h-4" />
                Copiar resultado
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
