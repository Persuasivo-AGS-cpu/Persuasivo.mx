import React from 'react';
import { feedComments } from '../../data/feedPage';

export default function FpComments() {
  return (
    <section>
      <h2 className="fp-h2">{feedComments.title}</h2>
      <dl className="fp-thread">
        {feedComments.items.map(([q, a]) => (
          <div key={q}>
            <dt>{q}</dt>
            <dd><span className="fp-avatar" aria-hidden="true">P</span><p>{a}</p></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
