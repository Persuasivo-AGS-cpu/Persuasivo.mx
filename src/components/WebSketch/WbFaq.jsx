import React from 'react';
import { webFaq } from '../../data/webSketch';

export default function WbFaq() {
  return (
    <section className="wb-faq">
      <h2 className="wb-h2">Lo que todos preguntan.</h2>
      <div>{webFaq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
  );
}
