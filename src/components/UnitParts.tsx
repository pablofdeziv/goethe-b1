import React, { useState } from 'react';
import { CheckCircle2, Play, Square, XCircle } from 'lucide-react';
import type { UnitCheck, UnitDialogue, UnitWritingTask } from '../types';
import { German } from './German';
import { useLinePlayer } from './practice/useLinePlayer';

/** Diálogo que abre la unidad: se escucha entero y la traducción se enseña al pedirla. */
export function DialogueBlock({ dialogue }: { dialogue: UnitDialogue }) {
  const { play, stop, playingId, activeLine } = useLinePlayer();
  const [showSpanish, setShowSpanish] = useState(false);
  const playing = playingId !== null;

  const start = () => {
    const [first] = dialogue.lines;
    play(
      'dialogue',
      dialogue.lines.map((l) => ({
        speaker: l.speaker === first.speaker ? 'A' : 'B',
        speakerName: l.speaker,
        text: l.de
      }))
    );
  };

  return (
    <section className="p-5 sm:p-6 space-y-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <div className="space-y-1">
        <h2 className="text-xl font-bold">Para empezar</h2>
        <p className="text-slate-500">{dialogue.scene}</p>
      </div>
      <ul className="space-y-3">
        {dialogue.lines.map((l, i) => (
          <li key={i} className={`pl-3 border-l-4 ${i === activeLine ? 'border-sign' : 'border-transparent'}`}>
            <p className="text-lg">
              <strong>{l.speaker}: </strong>
              <span lang="de">{l.de}</span>
            </p>
            {showSpanish && <p className="text-slate-500">{l.es}</p>}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={playing ? stop : start}
          className="h-12 px-5 inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold"
        >
          {playing ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {playing ? 'Parar' : 'Escuchar'}
        </button>
        <button
          onClick={() => setShowSpanish((v) => !v)}
          aria-pressed={showSpanish}
          className="h-12 px-2 font-semibold underline underline-offset-4"
        >
          {showSpanish ? 'Ocultar la traducción' : 'Ver la traducción'}
        </button>
      </div>
    </section>
  );
}

/** Pregunta de una sola regla; no cuenta como fallo ni como ejercicio. */
export function QuickCheck({ check }: { check: UnitCheck }) {
  const [picked, setPicked] = useState<string | null>(null);
  const ok = picked === check.answer;
  return (
    <div className="p-5 space-y-3 border-2 border-slate-200 dark:border-slate-800">
      <p className="font-bold">{check.question}</p>
      <div className="flex flex-wrap gap-2.5">
        {check.options.map((opt) => {
          const cls =
            picked === null
              ? 'border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-300'
              : opt === check.answer
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : opt === picked
                  ? 'border-rose-600 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                  : 'border-slate-200 dark:border-slate-800 opacity-60';
          return (
            <button
              key={opt}
              lang="de"
              disabled={picked !== null}
              onClick={() => setPicked(opt)}
              className={`min-h-[48px] px-4 py-2 rounded-xl border-2 text-left font-semibold ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p aria-live="polite" className="flex items-start gap-2">
          {ok ? (
            <CheckCircle2 className="shrink-0 w-5 h-5 mt-0.5 text-emerald-600" aria-label="Correcto" />
          ) : (
            <XCircle className="shrink-0 w-5 h-5 mt-0.5 text-rose-600" aria-label="No es correcto" />
          )}
          <span>{check.explanation}</span>
        </p>
      )}
    </div>
  );
}

/** Frases propias para cerrar la unidad. No se corrigen solas: se comparan con un ejemplo. */
export function WritingTaskBlock({ task }: { task: UnitWritingTask }) {
  const [text, setText] = useState('');
  const [showModel, setShowModel] = useState(false);
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Ahora tú</h2>
      <p className="leading-relaxed">{task.prompt}</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        lang="de"
        rows={4}
        aria-label="Tus frases en alemán"
        placeholder="Escribe en alemán"
        className="w-full p-4 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-lg"
      />
      {showModel ? (
        <div className="space-y-1">
          <p className="font-bold">Un ejemplo</p>
          <p className="text-lg">
            <German>{task.model}</German>
          </p>
          <p className="text-slate-500">Compara el sitio del verbo, los artículos y las mayúsculas.</p>
        </div>
      ) : (
        <button
          onClick={() => setShowModel(true)}
          disabled={text.trim().split(/\s+/).length < 5}
          className="h-12 px-5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-bold disabled:opacity-40"
        >
          Comparar con un ejemplo
        </button>
      )}
    </section>
  );
}
