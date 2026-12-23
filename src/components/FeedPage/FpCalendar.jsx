import React, { useState } from 'react';
import { feedCalendar as cal } from '../../data/feedPage';
import FpTile from './FpTile';

export default function FpCalendar({ sector }) {
  const [sel, setSel] = useState(4);
  const post = sector.posts[sel];
  const type = (id) => cal.types.find((t) => t.id === id);
  const day = cal.slots[sel];
  const when = (d) => `Semana ${Math.floor(d / 5) + 1}, ${cal.dayNames[d % 5]}`;

  return (
    <section id="calendario" className="fp-month">
      <h2 className="fp-h2">{cal.title}</h2>
      <p className="fp-lead">{cal.text}</p>
      <div className="fp-month-grid">
        <div>
          <div className="fp-cal" role="group" aria-label={`Calendario de ejemplo: ${sector.name}`}>
            {cal.dayHeads.map((h, i) => <span key={i} className="fp-cal-head" aria-hidden="true">{h}</span>)}
            {Array.from({ length: cal.weeks * 5 }, (_, d) => {
              const i = cal.slots.indexOf(d);
              if (i < 0) return <span key={d} className="fp-day" aria-hidden="true" />;
              const p = sector.posts[i];
              return (
                <button key={d} type="button" className={`fp-day fp-day--${p.t}`} aria-pressed={i === sel}
                  aria-label={`${when(d)}. ${type(p.t).label}: ${p.x}`} onClick={() => setSel(i)}>{type(p.t).label}</button>
              );
            })}
          </div>
          <ul className="fp-legend">
            {cal.types.map((t) => <li key={t.id}><i className={`fp-day--${t.id}`} /><b>{t.label}.</b> {t.desc}</li>)}
          </ul>
        </div>
        <article className="fp-post" aria-live="polite">
          <header><span className="fp-avatar" data-sector={sector.id} aria-hidden="true">{sector.name[0]}</span>
            <p><strong>{sector.user}</strong><span>{when(day)} · Ejemplo</span></p></header>
          <div className="fp-post-img" key={`${sector.id}${sel}`}><FpTile post={post} sector={sector.id} alt={sel % 2 === 0} /></div>
          <p className="fp-post-c"><strong>{sector.user}</strong> {post.c}</p>
        </article>
      </div>
    </section>
  );
}
