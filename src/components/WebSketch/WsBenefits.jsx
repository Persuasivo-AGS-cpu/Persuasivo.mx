import React from 'react';
import { Say } from './parts';
import { webBenefits } from '../../data/webSketch';

const bar = (w) => <i style={{ '--w': `${w}%` }} />;

// Cada argumento se demuestra con su propio plano, no con un icono.
const plans = {
  rapido: (
    <div className="ws-plan ws-plan--fast">
      <span className="ws-plan-bar" />
      <div className="ws-plan-pic" />
      {bar(82)}{bar(64)}{bar(38)}
    </div>
  ),
  vender: (
    <div className="ws-plan ws-plan--sell">
      {bar(56)}{bar(78)}
      <span className="ws-plan-cta">Cotizar</span>
      {bar(70)}{bar(44)}
      <svg viewBox="0 0 200 150" aria-hidden="true"><path d="M22 20C6 44 18 66 52 74M178 20c16 24 4 46-30 54M26 134c-10-18 0-36 28-44M174 134c10-18 0-36-28-44" /></svg>
    </div>
  ),
  google: (
    <div className="ws-plan ws-plan--find">
      <span className="ws-plan-search">lo que vendes en Monterrey</span>
      <div className="ws-plan-hit"><b>Tu empresa</b>{bar(88)}{bar(62)}</div>
      <div className="ws-plan-miss">{bar(46)}{bar(80)}</div>
    </div>
  ),
};

export function BenefitsSheet({ look, copy = false }) {
  const H = copy ? 'div' : 'h2';
  const H3 = copy ? 'div' : 'h3';
  return (
    <div className={`ws-sheet ws-ben ws-ben--${look}`}>
      <div className="ws-wide">
        <div className="ws-ben-head">
          <H className="ws-h2">Una web que trabaja <em>por ti</em></H>
        </div>
        <div className="ws-ben-grid">
          {webBenefits.map((b) => (
            <div key={b.id} className="ws-ben-item">
              <div aria-hidden="true">{plans[b.id]}</div>
              <H3 className="ws-h3">{b.title}</H3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WsBenefits() {
  return (
    <section id="wireframe" data-sec="benefits" className="ws-sec-wire">
      <Say sec="benefits" />
      <div className="ws-view"><BenefitsSheet look="wire" /></div>
    </section>
  );
}
