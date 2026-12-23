import React from 'react';
import { Link } from 'react-router-dom';
import { searchClose, SEARCH_WA } from '../../data/searchPage';

// El final: un banner normal, sin efectos de scroll.
export default function SrClose() {
  const [a, mark, b] = searchClose.title;
  return (
    <section className="sr-close">
      <h2>{a}<em>{mark}</em>{b}</h2>
      <p>{searchClose.text}</p>
      <div>
        <a className="sr-btn" href={SEARCH_WA} target="_blank" rel="noopener noreferrer">{searchClose.cta}</a>
        <Link to="/proyectos">{searchClose.more}</Link>
      </div>
    </section>
  );
}
