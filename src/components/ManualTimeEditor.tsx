import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { formatDuration } from '../services/studyStats';
import type { ManualTimeKind } from '../types';

const KINDS: { id: ManualTimeKind; label: string }[] = [
  { id: 'class', label: 'Clase' },
  { id: 'talk', label: 'Conversación' },
  { id: 'write', label: 'Escribir' },
  { id: 'book', label: 'Libro o ejercicios' },
  { id: 'other', label: 'Otra práctica activa' }
];
const MINUTES = [15, 30, 45, 60, 90];
const MAX_MINUTES = 600;

const chip = (active: boolean) =>
  `min-h-[44px] px-3 rounded-xl border-2 font-semibold ${
    active ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
  }`;

/** Tiempo de estudio hecho fuera de la app en un día: verlo, añadirlo y borrarlo. */
export function ManualTimeEditor({ day }: { day: string }) {
  const { state, addManualTime, deleteManualTime, showToast } = useAppStore();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<ManualTimeKind>('class');
  const [minutes, setMinutes] = useState('60');
  const entries = (state.manualTime || []).filter((m) => m.day === day);
  const value = Number(minutes);
  const valid = Number.isInteger(value) && value > 0 && value <= MAX_MINUTES;

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!valid) return;
    addManualTime({ day, minutes: value, kind });
    showToast(`Añadido: ${formatDuration(value * 60)}`);
    setOpen(false);
  };

  return (
    <div className="space-y-3">
      {entries.length > 0 && (
        <ul>
          {entries.map((entry) => {
            const label = `${KINDS.find((k) => k.id === entry.kind)?.label}, ${formatDuration(entry.minutes * 60)}`;
            return (
              <li key={entry.id} className="flex items-center justify-between gap-2">
                <span>{label} fuera de la app</span>
                <button
                  onClick={() => deleteManualTime(entry.id)}
                  aria-label={`Borrar ${label}`}
                  className="shrink-0 w-11 h-11 flex items-center justify-center text-slate-500"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {open ? (
        <form onSubmit={save} className="space-y-4">
          <div role="group" aria-label="Actividad" className="flex flex-wrap gap-2">
            {KINDS.map((k) => (
              <button key={k.id} type="button" onClick={() => setKind(k.id)} aria-pressed={kind === k.id} className={chip(kind === k.id)}>
                {k.label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Minutos habituales" className="flex flex-wrap gap-2">
            {MINUTES.map((m) => (
              <button key={m} type="button" onClick={() => setMinutes(String(m))} aria-pressed={value === m} className={chip(value === m)}>
                {m}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3">
            Minutos
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_MINUTES}
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="w-28 min-h-[48px] px-3 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
            />
          </label>
          <p className="text-sm text-slate-500">Series, música o pódcast de fondo ayudan, pero no los apuntes aquí.</p>
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={!valid} className="min-h-[48px] px-5 rounded-xl bg-brand-600 text-white font-bold disabled:opacity-40">
              Guardar
            </button>
            <button type="button" onClick={() => setOpen(false)} className="min-h-[48px] px-3 font-semibold underline underline-offset-4">
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="min-h-[48px] inline-flex items-center gap-2 px-4 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold"
        >
          <Plus className="w-5 h-5" /> Añadir tiempo
        </button>
      )}
    </div>
  );
}
