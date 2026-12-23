import React from 'react';
import { feedCta, FEED_WA } from '../../data/feedPage';

export default function FpCta() {
  return (
    <section className="fp-cta">
      <h2 className="fp-h2">{feedCta.title}</h2>
      <ol className="fp-steps">
        {feedCta.steps.map(([t, d], i) => (
          <li key={t}><b>{i + 1}</b><div><strong>{t}</strong><span>{d}</span></div></li>
        ))}
      </ol>
      <div className="fp-price">
        <p><strong>{feedCta.price}</strong><span>{feedCta.priceNote}</span></p>
        <a className="fp-btn" href={FEED_WA} target="_blank" rel="noopener noreferrer">{feedCta.button}</a>
      </div>
    </section>
  );
}
