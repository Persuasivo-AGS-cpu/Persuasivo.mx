import React from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img';
import { getProjectBySlug } from '../../data/caseStudiesData';
import { brandIncluded as inc, brandCases, brandFaq, brandCta, brandHero, brandWa } from '../../data/brandBoard';
import { Lockup, Symbol } from './BbLockup';

export function BbManual({ look, name }) {
  return (
    <section className="bb-manual">
      <svg viewBox="0 0 380 480" aria-hidden="true">
        <path d="M352 26L372 34V474L352 466Z" fill="#d9d6cf" /><path d="M24 466H352L372 474H44Z" fill="#c5c1b8" />
        <rect x="8" y="10" width="344" height="456" rx="4" fill={look.main} /><rect x="8" y="10" width="22" height="456" fill="#000" opacity="0.22" />
        <clipPath id="bb-cover"><rect x="30" y="10" width="322" height="456" /></clipPath>
        <g opacity="0.14" clipPath="url(#bb-cover)"><Symbol look={look} name={name} x={118} y={196} size={330} fill="#fff" ink={look.main} /></g>
        <Lockup look={look} name={name} x={54} y={70} w={270} h={72} color="#fff" />
        <text x="54" y="432" fontSize="19" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#fff">{inc.cover}</text>
      </svg>
      <div>
        <h2 className="bb-h2">{inc.title}</h2>
        <p className="bb-lead">{inc.text}</p>
        <dl>{inc.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div>
    </section>
  );
}

export function BbCases() {
  return (
    <section>
      <h2 className="bb-h2">{brandCases.title}</h2>
      <ul className="bb-cases">{brandCases.slugs.map(getProjectBySlug).filter(Boolean).map((c) => <li key={c.id}><Link to={`/work/${c.slug}`}><Img src={c.wide} alt="" width="1280" height="800" loading="lazy" sizes="(min-width: 800px) 370px, 90vw" /><strong>{c.title}</strong><span>{c.industry}</span><i aria-hidden="true">→</i></Link></li>)}</ul>
    </section>
  );
}

export function BbFaq() {
  return (
    <section className="bb-faq">
      <h2 className="bb-h2">Lo que todos preguntan.</h2>
      <div>{brandFaq.map(([q, a, link], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p>{link && <Link to={link[0]}>{link[1]}</Link>}</details>)}</div>
    </section>
  );
}

export function BbCta({ look, name }) {
  return (
    <section className="bb-cta">
      <svg viewBox="0 0 420 70" aria-hidden="true"><Lockup look={look} name={name} w={420} h={70} color={look.main} fill={look.main} ink={look.accent} /></svg>
      <h2 className="bb-h2">{brandCta.title[0]} <span>{brandCta.title[1]}</span></h2>
      <p>{brandCta.text}</p>
      <a className="bb-btn" href={brandWa(name, look)} target="_blank" rel="noopener noreferrer">{brandHero.cta}</a>
    </section>
  );
}
