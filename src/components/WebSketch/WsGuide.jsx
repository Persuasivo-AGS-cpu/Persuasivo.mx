import React, { useEffect, useState } from 'react';
import { webMoments, webStages } from '../../data/webSketch';

const secs = () => [...document.querySelectorAll('[data-sec]')];
// Adónde saltar para ver cada etapa ya formada: sección y punto de su pausa.
const jumps = [['hero', 0], ['hero', 0.97], ['proof', 0.95], ['price', 1]];
const jump = (i) => {
  const [name, f] = jumps[i];
  const el = document.querySelector(`[data-sec="${name}"]`);
  const h = el.firstElementChild.offsetHeight;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: f ? top + Math.max(0, h - window.innerHeight) + (el.offsetHeight - h) * f : 0 });
};

// La voz de Persuasivo: siempre en el mismo lugar y con el mismo aspecto, fuera de la página que se construye.
export default function WsGuide() {
  const [now, setNow] = useState({ sec: 'hero', m: 0 });

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const list = secs();
      const mid = window.innerHeight * 0.55;
      const cur = list.filter((el) => el.getBoundingClientRect().top < mid).pop() || list[0];
      const next = { sec: cur.dataset.sec, m: Number(cur.dataset.m || 0) };
      setNow((v) => (v.sec === next.sec && v.m === next.m ? v : next));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(run); };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('ws-moment', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('ws-moment', ask); };
  }, []);

  const { stage, look, out } = webMoments[now.sec][now.m];
  const s = webStages[stage];
  const start = now.sec === 'hero' && now.m === 0;
  return (
    <div className="ws-guide-col">
      <aside className="ws-guide" data-out={out || undefined} aria-label="Guía: cómo se construye esta página">
        <p className="ws-g-live">Estás viendo cómo se construye esta página</p>
        <div className="ws-g-stage" aria-live="polite">
          <p key={stage}><small>{stage + 1} de {webStages.length}</small><b>{s.name}</b></p>
        </div>
        <p className="ws-g-what">{s.text}</p>
        <p className="ws-g-look" key={look[0]}><b>{look[0]}</b> {look[1]}</p>
        {start && <svg className="ws-g-down" width="26" height="40" viewBox="0 0 26 40" aria-hidden="true"><path d="M13 2v34M3 26l10 10 10-10" /></svg>}
        <nav className="ws-g-steps" aria-label="Etapas">
          {webStages.map((x, i) => (
            <button key={x.id} type="button" onClick={() => jump(i)} aria-current={i === stage ? 'step' : undefined} data-done={i <= stage || undefined}>
              <i aria-hidden="true" /><span>{x.name}</span>
            </button>
          ))}
        </nav>
      </aside>
    </div>
  );
}
