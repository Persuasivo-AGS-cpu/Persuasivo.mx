import React from 'react';
import { videoPlans, videoFactors, videoPlansNote } from '../../data/videoStudio';

export default function VsPlans() {
  return (
    <section>
      <h2 className="vs-h2">Elige cuántos videos necesitas al mes.</h2>
      <div className="vs-grid">
        {videoPlans.map((p) => (
          <div className="vs-plan" key={p.name}>
            <h3 className="vs-h3">{p.name}</h3>
            <p className="vs-plan-n">{p.n} <span>videos al mes</span></p>
            <div className="vs-dots" aria-hidden="true">{Array.from({ length: p.n }, (_, i) => <i key={i} />)}</div>
            <p className="vs-p"><strong>Ideal si</strong> {p.text}</p>
            <p className="vs-plan-sub">Compromiso inicial de 3 meses</p>
          </div>
        ))}
      </div>
      <div className="vs-factors">
        <div>
          <h3 className="vs-h3">Qué mueve la inversión</h3>
          <p className="vs-p">{videoPlansNote}</p>
        </div>
        <dl>{videoFactors.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </section>
  );
}
