import React, { useMemo } from 'react';
import { markVerbs } from '../services/verbMark';

/** Texto en alemán con el verbo conjugado marcado en amarillo. */
export function German({ children }: { children: string }) {
  const pieces = useMemo(() => markVerbs(children), [children]);
  return (
    <span lang="de">
      {pieces.map((p, i) => (p.verb ? <span key={i} className="verb">{p.text}</span> : <React.Fragment key={i}>{p.text}</React.Fragment>))}
    </span>
  );
}
