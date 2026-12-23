import React from 'react';
import { feedEnd, feedProfile, FEED_WA_MSG } from '../../data/feedPage';

export default function FpEnd() {
  return (
    <section className="fp-end">
      <h2 className="fp-h2">{feedEnd.title}</h2>
      <p className="fp-p">{feedEnd.text}</p>
      <a className="fp-btn" href={FEED_WA_MSG} target="_blank" rel="noopener noreferrer">{feedProfile.ask}</a>
    </section>
  );
}
