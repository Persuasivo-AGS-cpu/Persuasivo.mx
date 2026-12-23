import React, { useEffect, useRef, useState } from 'react';
import { webHero, webSteps, WEB_WA } from '../../data/webSketch';
import WbMock from './WbMock';

const skins = ['boceto', 'diseno', 'codigo', 'final'];
const stops = [0, 0.36, 0.66, 1]; // punto del recorrido en que cada etapa se ve completa
const stageOf = (p) => (p < 0.2 ? 0 : p < 0.5 ? 1 : p < 0.8 ? 2 : 3);

export default function WbHero() {
  const track = useRef(null);
  const stage = useRef(null);
  const range = useRef(null);
  const [now, setNow] = useState(0);

  const show = (p, jump = false) => {
    stage.current.dataset.jump = jump;
    stage.current.style.setProperty('--p', p);
    range.current.value = p * 100;
    setNow(stageOf(p));
  };

  // El scroll recorre las cuatro etapas; la barra y los botones hacen lo mismo a mano.
  useEffect(() => {
    let raf = 0;
    let last = -1;
    const read = () => {
      raf = 0;
      const room = track.current.offsetHeight - stage.current.offsetHeight;
      if (room < 40) return; // sin recorrido (movimiento reducido): solo a mano
      const top = parseFloat(getComputedStyle(stage.current).top) || 0;
      const p = Math.min(1, Math.max(0, (top - track.current.getBoundingClientRect().top) / room));
      if (Math.abs(p - last) > 0.001) { last = p; show(p); }
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  return (
    <section className="wb-hero">
      <div className="wb-copy">
        <p className="wb-kicker">{webHero.kicker}</p>
        <h1 className="wb-h1">{webHero.title}</h1>
        <p className="wb-lead">{webHero.sub} <strong>{webHero.price}</strong></p>
        <div className="wb-actions">
          <a className="wb-btn" href={WEB_WA} target="_blank" rel="noopener noreferrer">{webHero.cta}</a>
          <a className="wb-link" href="#en-linea">{webHero.more}</a>
        </div>
      </div>
      <div className="wb-track" ref={track}>
        <div className="wb-stage" ref={stage}>
          <div className="wb-frame" aria-hidden="true" data-now={now}>
            <div className="wb-bar"><i /><i /><i /><span>Página de ejemplo</span></div>
            <div className="wb-view">
              {skins.map((s, i) => <div key={s} className={`wb-layer wb-layer--${i}`}><WbMock skin={s} /></div>)}
              {[1, 2, 3].map((i) => <span key={i} className={`wb-seam wb-seam--${i}`} />)}
            </div>
          </div>
          <input ref={range} className="wb-range" type="range" min="0" max="100" defaultValue="0" aria-label="Avance de la página, del boceto al lanzamiento"
            aria-valuetext={webSteps[now].title} onChange={(e) => show(e.target.value / 100)} />
          <ol className="wb-steps">
            {webSteps.map((s, i) => (
              <li key={s.title} data-now={i === now}>
                <button type="button" aria-pressed={i === now} onClick={() => show(stops[i], true)}>{i + 1}. {s.title}</button>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
