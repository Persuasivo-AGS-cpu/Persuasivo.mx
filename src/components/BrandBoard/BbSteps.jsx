import React from 'react';
import { brandLooks, brandSteps as s } from '../../data/brandBoard';
import { Lockup, Symbol } from './BbLockup';

// El mismo nombre en cada etapa: preguntas, caminos posibles, logo y piezas.
export default function BbSteps({ look, name }) {
  const pics = [
    <svg viewBox="0 0 260 180">{s.questions.map((q, i) => <g key={q} transform={`translate(${[14, 44, 22][i]} ${16 + i * 52}) rotate(${[-2, 1.5, -1][i]})`}><rect width="196" height="42" rx="21" fill="#fff" stroke="#1b1d21" strokeWidth="1.5" /><text x="98" y="27" textAnchor="middle" fontSize="17" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#1b1d21">{q}</text></g>)}</svg>,
    <svg viewBox="0 0 260 180">{brandLooks.map((l, i) => <g key={l.id} opacity={l.id === look.id ? 1 : 0.5}><Symbol look={l} name={name} x={16 + i * 80} y={56} size={66} fill={l.id === look.id ? look.main : '#a9aeb3'} ink="#fff" />{l.id === look.id && <ellipse cx={49 + i * 80} cy="90" rx="45" ry="50" fill="none" stroke={look.accent} strokeWidth="4" transform={`rotate(-8 ${49 + i * 80} 90)`} />}</g>)}</svg>,
    <svg viewBox="0 0 260 180"><rect width="260" height="180" fill={look.main} /><Lockup look={look} name={name} x={24} y={58} w={212} h={64} color="#fff" /></svg>,
    <svg viewBox="0 0 260 180">
      <g transform="rotate(-6 100 90)"><rect x="18" y="34" width="156" height="94" rx="5" fill="#fff" /><rect x="18" y="34" width="156" height="94" rx="5" fill="none" stroke="#1b1d21" strokeOpacity="0.18" /><Lockup look={look} name={name} x={30} y={50} w={132} h={34} color={look.main} fill={look.main} ink={look.accent} /><path d="M34 102H100M34 113H82" stroke="#a9aeb3" strokeWidth="4" /></g>
      <rect x="168" y="22" width="78" height="142" rx="12" fill="#1b1d21" /><rect x="174" y="30" width="66" height="126" rx="6" fill={look.accent} /><Symbol look={look} name={name} x={187} y={50} size={40} fill={look.main} ink={look.accent} /><path d="M184 108H230M184 120H220" stroke={look.main} strokeWidth="5" /><rect x="184" y="132" width="46" height="14" rx="7" fill={look.main} />
    </svg>,
  ];
  return (
    <section>
      <h2 className="bb-h2">{s.title}</h2>
      <ol className="bb-steps">
        {s.items.map(([t, d], i) => <li key={t}><div aria-hidden="true">{pics[i]}</div><h3>{i + 1}. {t}</h3><p>{d}</p></li>)}
      </ol>
    </section>
  );
}
