import React, { useEffect, useRef, useState } from 'react';
import { webStages } from '../../data/webSketch';

// Dónde empieza cada etapa y a qué punto conviene saltar para verla ya formada.
const at = (sel, extra = 0) => {
  const r = document.querySelector(sel)?.getBoundingClientRect();
  return r ? r.top + window.scrollY + extra : 0;
};
const points = () => {
  const vh = window.innerHeight;
  const hero = document.getElementById('boceto');
  const proof = document.getElementById('mockup');
  const run = (el) => el.offsetHeight - el.firstElementChild.offsetHeight;
  const pin = (el) => Math.max(0, el.firstElementChild.offsetHeight - vh);
  // Sin movimiento no hay pausas: la etapa cambia al llegar a su sección.
  const turn = (el, sel) => (run(el) > 9 ? at(`#${el.id}`) + pin(el) + run(el) * 0.5 : at(sel) - vh * 0.5);
  return {
    jump: [0, at('#wireframe'), at('#mockup') + pin(proof) + run(proof) * 0.9, at('#final') - 1],
    start: [0, turn(hero, '#wireframe'), turn(proof, '#mockup'), at('#final') - vh * 1.1],
    end: at('.ws-stage--end'),
  };
};

export default function WsRail() {
  const root = useRef(null);
  const [on, setOn] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const { start, end } = points();
      const y = window.scrollY;
      let i = 0;
      start.forEach((s, k) => { if (y >= s) i = k; });
      setOn(i);
      setOut(y > end);
      const next = i === 3 ? end : start[i + 1];
      root.current?.style.setProperty('--at', (i + Math.min(1, (y - start[i]) / Math.max(1, next - start[i]))).toFixed(3));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(run); };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  return (
    <nav ref={root} className={`ws-rail${out ? ' is-out' : ''}`} aria-label="Etapas de la página" inert={out}>
      {webStages.map((s, i) => (
        <button key={s.id} type="button" aria-current={on === i ? 'step' : undefined} style={{ '--k': i }}
          onClick={() => window.scrollTo({ top: points().jump[i] })}>
          <span>{s.name}</span><i aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
}
