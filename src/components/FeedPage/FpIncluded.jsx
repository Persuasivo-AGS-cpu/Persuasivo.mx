import React, { useState } from 'react';
import { feedIncluded, feedPoll } from '../../data/feedPage';

export default function FpIncluded() {
  const [sel, setSel] = useState(0);
  return (
    <section className="fp-two">
      <div>
        <h2 className="fp-h2">{feedIncluded.title}</h2>
        <dl className="fp-inc">{feedIncluded.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div>
      <div className="fp-poll">
        <h3 className="fp-h3">{feedPoll.question}</h3>
        <div className="fp-opts" role="group" aria-label={feedPoll.question}>
          {feedPoll.options.map((o, i) => (
            <button key={o.label} type="button" className="fp-opt" aria-pressed={sel === i} onClick={() => setSel(i)}>{o.label}</button>
          ))}
        </div>
        <p className="fp-answer" aria-live="polite">{feedPoll.options[sel].answer}</p>
      </div>
    </section>
  );
}
