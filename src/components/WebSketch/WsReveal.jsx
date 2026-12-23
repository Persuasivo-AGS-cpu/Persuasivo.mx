import React, { useEffect, useRef, useState } from 'react';
import { PinStage, useStage } from './stage';
import { HeroStill } from './WsHero';
import { BenefitsSheet } from './WsBenefits';
import { ProofStill } from './WsProof';
import { PricingSheet } from './WsPricing';
import { FaqSheet } from './WsFaq';
import WsHeroFinal from './WsHeroFinal';
import { webClose, webStages, WEB_WA } from '../../data/webSketch';

const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
const mix = (a, b, k) => a + (b - a) * k;

// Las cuatro versiones de esta misma página, cada una hasta donde había avanzado.
function Sheets() {
  const stage = useStage();
  const root = useRef(null);

  useEffect(() => {
    const box = root.current;
    const sheets = [...box.querySelectorAll('.ws-fan-sheet')];
    const labels = [...box.querySelectorAll('.ws-fan-label')];
    let m = null;
    const measure = () => {
      const W = box.offsetWidth; const V = box.offsetHeight;
      const phone = W < 760;
      const s = phone ? 0.205 : 0.186;
      const gap = W * (phone ? 0.03 : 0.022);
      const x0 = (W - (W * s * 4 + gap * 3)) / 2;
      const floor = V - (phone ? 108 : 34);
      const caps = phone ? [0.2, 0.3, 0.4, 0.47] : [0.4, 0.5, 0.64, 0.84];
      m = sheets.map((el, i) => {
        const h = Math.min(el.firstElementChild.offsetHeight, (V * caps[i]) / s);
        el.style.height = `${Math.max(h, i === 3 ? V : 0)}px`;
        return { x: x0 + i * (W * s + gap), y: floor - h * s, s, h, V };
      });
      paint(stage.p);
    };
    const paint = (p) => {
      if (!m) return;
      const last = m[3];
      const z = ease(p / 0.62);
      sheets.forEach((el, i) => {
        const t = m[i];
        if (i === 3) {
          // zoom geométrico: la cámara se aleja a velocidad pareja
          const s = Math.exp(mix(0, Math.log(t.s), z));
          const k = (1 - s) / (1 - t.s);
          el.style.transform = `translate(${t.x * k}px, ${t.y * k}px) scale(${s})`;
          el.style.height = `${mix(t.V, t.h, ease(p / 0.3))}px`;
          return;
        }
        const q = ease((p - 0.5 - (2 - i) * 0.09) / 0.3);
        const from = m[i + 1];
        el.style.transform = `translate(${mix(from.x, t.x, q)}px, ${mix(last.y + 40, t.y, q)}px) rotate(${(1 - q) * -5}deg) scale(${t.s})`;
        el.style.opacity = ease(q * 3);
      });
      labels.forEach((el, i) => {
        el.style.transform = `translate(${m[i].x}px, ${m[i].y - 28}px)`;
        el.style.opacity = ease((p - 0.72 - (3 - i) * 0.05) / 0.12);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    sheets.forEach((el) => ro.observe(el.firstElementChild));
    stage.subs.add(paint);
    return () => { ro.disconnect(); stage.subs.delete(paint); };
  }, [stage]);

  return (
    <div ref={root} className="ws-fan" aria-hidden="true" inert>
      <div className="ws-fan-sheet"><div><HeroStill p={0} /></div></div>
      <div className="ws-fan-sheet"><div><HeroStill p={1} /><BenefitsSheet look="wire" copy /></div></div>
      <div className="ws-fan-sheet"><div><WsHeroFinal /><BenefitsSheet look="final" copy /><ProofStill /></div></div>
      <div className="ws-fan-sheet ws-fan-sheet--last"><div>
        <WsHeroFinal /><BenefitsSheet look="final" copy /><ProofStill /><PricingSheet copy /><FaqSheet copy />
      </div></div>
      {webStages.map((s) => <span key={s.id} className="ws-fan-label">{s.name}</span>)}
    </div>
  );
}

export default function WsReveal() {
  const near = useRef(null);
  const [show, setShow] = useState(false);
  // Las hojas son decorativas y pesan: se montan al acercarse.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: '1800px 0px' });
    io.observe(near.current);
    return () => io.disconnect();
  }, []);
  const [a, mark, b] = webClose.title;
  return (
    <div ref={near}>
      <PinStage className="ws-stage--end" n={1} rest={1} hold={210} from={0.06} to={0.86}>
        <div className="ws-end">
          {show && <Sheets />}
          <div className="ws-end-copy">
            <h2 className="ws-end-title">{a}<em>{mark}</em>{b}</h2>
            <p>{webClose.text}</p>
            <a className="ws-cta" href={WEB_WA} target="_blank" rel="noopener noreferrer">{webClose.cta}</a>
          </div>
        </div>
      </PinStage>
    </div>
  );
}
