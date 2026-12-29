import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import type { GuideVariant } from '../data/examGuides';

const ES = 'block text-base font-normal whitespace-pre-line text-slate-600 dark:text-slate-300';

/** Etiquetas que se resaltan: lo primero que conviene estudiar. */
const HIGHLIGHT = ['Muy común', 'Empieza por esta'];

/** Elegir el tipo de encargo y ver su plantilla, con huecos o rellena con un ejemplo. */
export function TemplatePicker({ variants }: { variants: GuideVariant[] }) {
  const { speak } = useAppStore();
  const [idx, setIdx] = useState(0);
  const [filled, setFilled] = useState(false);
  const variant = variants[idx];
  const example = filled ? variant.example : undefined;

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Tipo de encargo" className="flex flex-wrap items-start gap-2">
        {variants.map((v, i) => (
          <button
            key={v.id}
            onClick={() => setIdx(i)}
            aria-pressed={idx === i}
            className={`min-h-[44px] px-3.5 py-2 text-left rounded-xl border-2 text-sm font-semibold ${
              idx === i ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            {v.label}
            {v.freq && (
              <span className={`block w-fit mt-1 text-xs ${HIGHLIGHT.includes(v.freq.tag) ? 'px-1.5 rounded bg-sign text-ink font-bold' : 'font-medium opacity-75'}`}>
                {v.freq.tag}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {variant.freq && <p className="font-semibold">{variant.freq.why}</p>}
        <p>{variant.clue}</p>
        <div>
          <p className="text-sm font-semibold text-slate-500">Lo reconoces porque pone algo como:</p>
          <p>
            <span lang="de" className="font-semibold">
              {variant.asks.de}
            </span>
            <span className={ES}>{variant.asks.es}</span>
          </p>
        </div>
      </div>

      {variant.example && (
        <div role="group" aria-label="Plantilla o ejemplo" className="flex gap-6 border-b border-slate-200 dark:border-slate-800">
          {(
            [
              [false, 'Plantilla con huecos'],
              [true, 'Ejemplo completo']
            ] as const
          ).map(([value, label]) => (
            <button
              key={label}
              onClick={() => setFilled(value)}
              aria-pressed={filled === value}
              className={`min-h-[44px] border-b-4 ${filled === value ? 'border-sign font-bold' : 'border-transparent font-medium text-slate-500'}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {example ? (
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800">
          <p lang="de">{example.task.de}</p>
          <p className={`${ES} pt-1`}>{example.task.es}</p>
        </div>
      ) : (
        <p>{variant.tip}</p>
      )}

      <ol className="divide-y divide-slate-200 dark:divide-slate-800">
        {variant.lines.map((line, i) => {
          const shown = example ? example.lines[i] : line;
          return (
            <li key={line.role} className="py-3 space-y-1">
              <p className="text-sm font-semibold text-slate-500">{line.role}</p>
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <p lang="de" className="text-lg font-semibold whitespace-pre-line">
                    {shown.de}
                  </p>
                  <p className={ES}>{shown.es}</p>
                </div>
                {example && (
                  <button
                    onClick={() => speak(shown.de)}
                    aria-label={`Escuchar: ${line.role}`}
                    className="shrink-0 w-11 h-11 flex items-center justify-center rounded-xl border-2 border-slate-300 dark:border-slate-700"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
