import React from 'react';
import { searchPrice as p, SEARCH_WA } from '../../data/searchPage';

export default function SrPrice() {
  return (
    <section className="sr-price" id="precio" data-f="precio">
      <div>
        <h2>{p.title}</h2>
        <p className="sr-amount">{p.main[0]} <b>{p.main[1]}</b> {p.main[2]}</p>
      </div>
      <div>
        <p className="sr-google">{p.google}</p>
        <ol>{p.steps.map(([t, d]) => <li key={t}><b>{t}</b> {d}</li>)}</ol>
        <a className="sr-btn" href={SEARCH_WA} target="_blank" rel="noopener noreferrer">{p.cta}</a>
      </div>
    </section>
  );
}
