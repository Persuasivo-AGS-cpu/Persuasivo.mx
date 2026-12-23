import React from 'react';
import { webAnatomy as a } from '../../data/webSketch';

export default function WbAnatomy() {
  return (
    <section className="wb-anat">
      <div className="wb-anat-text">
        <h2 className="wb-h2">{a.title}</h2>
        <p className="wb-lead">{a.text}</p>
        <ol>{a.notes.map((n, i) => <li key={n.title}><b aria-hidden="true">{i + 1}</b><div><h3>{n.title}</h3><p>{n.text}</p></div></li>)}</ol>
      </div>
      <div className="wb-cel">
        <img src={a.shot} width="780" height="1560" alt={a.alt} loading="lazy" decoding="async" />
        {a.notes.map((n, i) => <span key={n.title} className="wb-pin" style={{ top: `${n.at}%` }} aria-hidden="true">{i + 1}</span>)}
      </div>
    </section>
  );
}
