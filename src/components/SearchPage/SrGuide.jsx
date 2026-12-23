import React, { useEffect, useRef, useState } from 'react';
import { clamp, useStage } from '../Stage/PinStage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { searchMoments, searchStages } from '../../data/searchPage';

const FIRST = searchStages[0].query;

// Lo escrito en la búsqueda según el avance: borra la pregunta anterior y escribe la que sigue.
function typedAt(p) {
  let i = 0;
  searchStages.forEach((s, k) => { if (p >= s.at) i = k; });
  if (i === 0) return FIRST;
  const d = (p - searchStages[i].at) / 0.05;
  const old = searchStages[i - 1].query;
  if (d < 0.35) return old.slice(0, Math.round(old.length * (1 - d / 0.35)));
  const q = searchStages[i].query;
  return q.slice(0, Math.round(q.length * clamp((d - 0.35) / 0.65)));
}

// La ventana del navegador es la guía: pestañas = etapas, búsqueda = la pregunta, recuadro = qué mirar.
export default function SrGuide() {
  const stage = useStage();
  const reduce = useReducedMotion();
  const root = useRef(null);
  const text = useRef(null);
  const [m, setM] = useState(0);

  useEffect(() => {
    const read = () => setM(Number(root.current.closest('[data-sec]').dataset.m || 0));
    read();
    window.addEventListener('ws-moment', read);
    return () => window.removeEventListener('ws-moment', read);
  }, []);

  useEffect(() => {
    if (reduce) return undefined;
    const el = text.current;
    let n = stage.p > 0 ? FIRST.length : 0; // la primera se escribe sola al llegar
    const show = (p) => { const t = p < 0.25 ? FIRST.slice(0, n) : typedAt(p); if (el.textContent !== t) el.textContent = t; };
    const id = setInterval(() => { n += 1; show(stage.p); if (n >= FIRST.length) clearInterval(id); }, 38);
    stage.subs.add(show);
    show(stage.p);
    return () => { clearInterval(id); stage.subs.delete(show); };
  }, [stage, reduce]);

  const jump = (i) => {
    const sec = root.current.closest('[data-sec]');
    const h = sec.firstElementChild.offsetHeight;
    window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY + (sec.offsetHeight - h) * searchStages[i].jump });
  };

  const { stage: now, look } = searchMoments[m];
  return (
    <aside ref={root} className="sr-guide" aria-label="Guía: cómo trabaja tu anuncio">
      <div className="sr-tabs">
        <span className="sr-dots" aria-hidden="true"><i /><i /><i /></span>
        <p className="sr-now" aria-live="polite"><small>{now + 1} de {searchStages.length}</small><b>{searchStages[now].tab}</b></p>
        <nav aria-label="Etapas">
          {searchStages.map((s, i) => (
            <button key={s.id} type="button" onClick={() => jump(i)} aria-current={i === now ? 'step' : undefined} data-done={i <= now || undefined}>
              <i aria-hidden="true">{i + 1}</i><span>{s.tab}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="sr-tool">
        <div className="sr-bar" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <span className="sr-bar-text"><span ref={text}>{FIRST}</span><i className="sr-caret" /></span>
          <small>Búsqueda de ejemplo</small>
        </div>
        <p className="sr-look" key={look[0]}><span><b>{look[0]}</b> {look[1]}</span></p>
      </div>
    </aside>
  );
}
