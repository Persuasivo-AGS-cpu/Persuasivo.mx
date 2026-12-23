import React from 'react';
import { StepTag } from './parts';
import { webFaq, webStages } from '../../data/webSketch';

export function FaqSheet({ copy = false }) {
  const H = copy ? 'div' : 'h2';
  return (
    <div className="ws-sheet ws-faq">
      <div className="ws-wide ws-faq-in">
        <div>
          {!copy && <StepTag stage={webStages[3]} />}
          <H className="ws-h2">Lo que <em>todos preguntan</em></H>
        </div>
        <div className="ws-faq-list">
          {webFaq.map((f) => (copy
            ? <div key={f.question} className="ws-q">{f.question}</div>
            : <details key={f.question}><summary className="ws-q">{f.question}</summary><p>{f.answer}</p></details>))}
        </div>
      </div>
    </div>
  );
}

export default function WsFaq() {
  return <section id="final"><FaqSheet /></section>;
}
