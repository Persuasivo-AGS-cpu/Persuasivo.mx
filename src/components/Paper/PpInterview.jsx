import React from 'react';
import PpReveal from './PpReveal';
import { paperInterview as t } from '../../data/aboutPaper';

export default function PpInterview() {
  return (
    <article className="pp-col pp-col--why">
      <PpReveal delay={0.2}>
        <p className="pp-kicker">{t.label}</p>
        <h2 className="pp-h2">{t.title}</h2>
        <dl className="pp-qa">
          {t.items.map(([q, a]) => <React.Fragment key={q}><dt>{q}</dt><dd>{a}</dd></React.Fragment>)}
        </dl>
        <blockquote className="pp-quote">“{t.quote}”</blockquote>
      </PpReveal>
    </article>
  );
}
