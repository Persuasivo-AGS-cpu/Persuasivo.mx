import React from 'react';
import { webMoments, webStages } from '../../data/webSketch';

export const Cross = () => (
  <svg className="ws-cross" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" /></svg>
);

// La voz de la guía cuando no hay movimiento: un letrero fijo al inicio de cada sección.
export function Say({ sec, m = 0 }) {
  const { stage } = webMoments[sec][m];
  const s = webStages[stage];
  return (
    <div className="ws-say">
      <p><small>{stage + 1} de {webStages.length}</small> <b>{s.name}</b></p>
      <p>{stage === 0 && 'Así se construye esta página. '}{s.text}</p>
    </div>
  );
}
