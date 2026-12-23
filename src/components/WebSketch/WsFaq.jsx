import React from 'react';
import { webFaq } from '../../data/webSketch';

export function FaqSheet({ copy = false }) {
  const H = copy ? 'div' : 'h2';
  return (
    <div className="ws-sheet ws-faq">
      <div className="ws-wide ws-faq-in">
        <div>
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
  return <section><FaqSheet /></section>;
}
