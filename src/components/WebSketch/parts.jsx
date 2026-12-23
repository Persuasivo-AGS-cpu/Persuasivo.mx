import React from 'react';
import { Morph } from './stage';

// Rótulo de la etapa: en qué paso va la página y qué se hace en él.
export function StepTag({ stage, next, i = 0 }) {
  const body = (s) => <><b>{s.name}.</b> {s.text}</>;
  return next
    ? <Morph as="p" className="ws-step" i={i} a={body(stage)} b={body(next)} />
    : <p className="ws-step"><span>{body(stage)}</span></p>;
}

// La nota al margen: a mano en el boceto, comentario de diseño después.
export function Note({ n, side, i = 0, top = 0, children }) {
  return (
    <aside className={`ws-note ws-note--${side}`} style={{ '--top': `${top}rem` }}>
      <Morph
        i={i}
        a={<>{children}<svg className="ws-arrow" width="92" height="46" viewBox="0 0 92 46" aria-hidden="true"><path d="M5 7C24 33 52 41 85 29M85 29c-5-1-10-3-14-7M85 29c-4 3-7 7-9 12" /></svg></>}
        b={<Comment n={n}>{children}</Comment>}
      />
    </aside>
  );
}

export const Comment = ({ n, children }) => (
  <span className="ws-comment"><i aria-hidden="true">{n}</i><span>{children}</span></span>
);

export const Cross = () => (
  <svg className="ws-cross" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" /></svg>
);

export const Handles = () => <span className="ws-handles" aria-hidden="true"><i /><i /><i /><i /></span>;

export const Cursor = ({ name, className = '' }) => (
  <span className={`ws-cursor ${className}`} aria-hidden="true">
    <svg width="20" height="22" viewBox="0 0 20 22"><path d="M2 1.5l15.5 8.2-7 1.9-3.6 6.6z" /></svg><b>{name}</b>
  </span>
);
