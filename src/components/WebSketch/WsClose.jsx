import React from 'react';
import { Link } from 'react-router-dom';
import { webClose, WEB_WA } from '../../data/webSketch';

// El final: un banner normal, sin efectos de scroll. Aquí se acaba el recorrido.
export default function WsClose() {
  const [a, mark, b] = webClose.title;
  return (
    <section className="ws-close" data-end>
      <h2>{a}<em>{mark}</em>{b}</h2>
      <p>{webClose.text}</p>
      <div>
        <a className="ws-cta" href={WEB_WA} target="_blank" rel="noopener noreferrer">{webClose.cta}</a>
        <Link to="/proyectos">{webClose.more}</Link>
      </div>
    </section>
  );
}
