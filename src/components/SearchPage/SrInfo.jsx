import React from 'react';
import { Link } from 'react-router-dom';
import { getProjectBySlug } from '../../data/caseStudiesData';
import { adCompare, adTimeline, adCases, adFaq, adCta, adWa } from '../../data/searchPage';

export function SrCompare() {
  return (
    <section>
      <h2 className="sr-h2">{adCompare.title}</h2>
      <div className="sr-compare">
        {adCompare.items.map((c) => (
          <div key={c.name}>
            <h3>{c.name}</h3>
            <p className="sr-head">{c.head}</p>
            <dl>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        ))}
      </div>
      <p className="sr-both">{adCompare.both}</p>
    </section>
  );
}

export function SrTimeline() {
  return (
    <section>
      <h2 className="sr-h2">{adTimeline.title}</h2>
      <p className="sr-lead">{adTimeline.text}</p>
      <ol className="sr-time">{adTimeline.steps.map((s) => <li key={s.title}><p>{s.at}</p><h3>{s.title}</h3><span>{s.text}</span></li>)}</ol>
    </section>
  );
}

export function SrCases() {
  return (
    <section>
      <h2 className="sr-h2">{adCases.title}</h2>
      <ul className="sr-cases">{adCases.slugs.map(getProjectBySlug).filter(Boolean).map((c) => <li key={c.id}><Link to={`/work/${c.slug}`}><strong>{c.title}</strong><span>{c.metric}</span><i aria-hidden="true">→</i></Link></li>)}</ul>
    </section>
  );
}

export function SrFaq() {
  return (
    <section className="sr-faq">
      <h2 className="sr-h2">Lo que todos preguntan.</h2>
      <div>{adFaq.map(([q, a, link], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p>{link && <Link to={link[0]}>{link[1]}</Link>}</details>)}</div>
    </section>
  );
}

export function SrCta({ ad }) {
  return (
    <section className="sr-cta">
      <h2 className="sr-h2">{adCta.title}</h2>
      <p>{adCta.text}</p>
      <a className="sr-btn" href={adWa(ad)} target="_blank" rel="noopener noreferrer">{adCta.cta}</a>
    </section>
  );
}
