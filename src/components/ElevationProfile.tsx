import React from 'react';

interface Props {
  units: { code: string; done: boolean }[];
  /** Unidad por la que va el alumno; sin ella, el camino está terminado. */
  currentCode?: string;
}

const W = 960;
const H = 150;
const TOP = 18;

/** Altura del sendero: sube en tres tramos, uno por nivel. */
const heightAt = (t: number) => H - (H - TOP) * (0.12 + 0.88 * (t + 0.035 * Math.sin(t * Math.PI * 6)));

const pathTo = (end: number) => {
  const points = Array.from({ length: 61 }, (_, i) => (i / 60) * end);
  return points.map((t) => `${(t * W).toFixed(1)},${heightAt(t).toFixed(1)}`).join(' L');
};

/** Perfil de etapa, como en los carteles de montaña: del A1 a la cima del B1. */
export function ElevationProfile({ units, currentCode }: Props) {
  const index = currentCode ? units.findIndex((u) => u.code === currentCode) : units.length;
  const at = Math.min(Math.max(index, 0) / units.length, 1);
  const x = at * 100;
  const y = (heightAt(at) / H) * 100;

  return (
    <div>
      <div className="relative mt-12">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="block w-full h-[110px] sm:h-[150px]"
          role="img"
          aria-label={currentCode ? `Vas por la unidad ${currentCode}` : 'Has completado todas las unidades'}
        >
          <path d={`M0,${H} L${pathTo(1)} L${W},${H} Z`} className="fill-slate-200 dark:fill-slate-800" />
          {at > 0 && <path d={`M0,${H} L${pathTo(at)} L${at * W},${H} Z`} className="fill-emerald-600" />}
          <path
            d={`M${pathTo(1)}`}
            fill="none"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            className="stroke-slate-900 dark:stroke-slate-300"
          />
          {[1 / 3, 2 / 3].map((t) => (
            <line
              key={t}
              x1={t * W}
              x2={t * W}
              y1={heightAt(t)}
              y2={H}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              className="stroke-slate-50 dark:stroke-slate-950"
            />
          ))}
        </svg>
        <span className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
          <span className="waymark absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6" />
          <span
            className={`absolute bottom-8 whitespace-nowrap font-bold ${
              x > 80 ? 'right-0' : x < 15 ? 'left-0' : '-translate-x-1/2'
            }`}
          >
            {currentCode ? `Estás aquí: ${currentCode}` : 'En la cima'}
          </span>
        </span>
      </div>
      <div className="grid grid-cols-3 mt-2 font-bold">
        <span>A1</span>
        <span>A2</span>
        <span>B1</span>
      </div>
    </div>
  );
}
