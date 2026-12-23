import React, { useEffect, useRef } from 'react';
import { PinStage, clamp, useStage } from '../Stage/PinStage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SrGuide from './SrGuide';
import { SrAdCard, SrPost } from './SrAdCard';
import SrPhones from './SrPhones';
import SrFilter from './SrFilter';
import SrPrice from './SrPrice';
import { searchMoments, searchStages } from '../../data/searchPage';

// Tramos de cada cambio dentro del recorrido.
const T = { rise: [0.05, 0.15], feed: [0.28, 0.38], filt: [0.5, 0.565], fly: [0.61, 0.73], price: [0.76, 0.83], open: [0.93, 0.99] };
const ease = (k) => k * k * (3 - 2 * k);
const mix = (a, b, k) => a + (b - a) * k;

// Posición de un elemento dentro de la escena, sin contar transformaciones.
const spot = (el, root) => {
  let x = 0; let y = 0; let e = el;
  while (e && e !== root) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; if (e && e !== root) { x += e.clientLeft; y += e.clientTop; } }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
};

const Ask = ({ i }) => <p className="sr-ask"><small>{i + 1} de {searchStages.length}</small> {searchStages[i].query}</p>;

function Scene() {
  const root = useRef(null);
  const stage = useStage();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;
    const el = root.current;
    const $ = (s) => el.querySelector(s);
    const ad = $('.sr-ad');
    const slot = $('.sr-slot');
    const small = $('.sr-small');
    const price = $('.sr-price');
    const msgs = [...el.querySelectorAll('.sr-msg')];
    let a; let b; let s; let q;

    let on = true;
    const measure = () => {
      if (!on) return;
      ad.style.width = ''; ad.style.height = '';
      a = spot(ad, el);
      el.style.setProperty('--adh', `${a.h + 34}px`);
      b = spot(slot, el);
      el.style.setProperty('--pw', `${b.w}px`); el.style.setProperty('--ph', `${b.h}px`); el.style.setProperty('--aw', `${a.w}px`);
      s = spot(small, el);
      q = spot(price, el);
      if (!s.w) s = { x: q.x + q.w * 0.12, y: q.y + q.h * 0.12, w: q.w * 0.76 }; // en celular crece desde el centro
      msgs.forEach((m) => {
        const o = spot(m, el);
        const t = spot(el.querySelector(m.dataset.to), el);
        const pass = m.dataset.ok;
        m.style.setProperty('--dx', `${pass ? t.x - o.x : (t.x + t.w / 2 - o.x - o.w / 2) * (t.y > o.y + 60 && el.offsetWidth < 760 ? 1 : 0.86)}px`);
        m.style.setProperty('--dy', `${pass ? t.y - o.y : t.y + t.h / 2 - o.y - o.h / 2}px`);
      });
      paint(stage.p);
    };
    const paint = (p) => {
      const k = {};
      Object.entries(T).forEach(([n, [x, z]]) => {
        k[n] = n === 'fly' ? clamp((p - x) / (z - x)) : ease(clamp((p - x) / (z - x)));
        el.parentElement.style.setProperty(`--${n}`, k[n].toFixed(4));
      });
      // el anuncio sale de los resultados y entra al celular: es el mismo objeto
      if (k.feed > 0) {
        ad.style.width = `${mix(a.w, b.w, k.feed)}px`; ad.style.height = `${mix(a.h, b.h, k.feed)}px`;
        ad.style.transform = `translate(${(b.x - a.x) * k.feed}px, ${(b.y - a.y) * k.feed}px)`;
      } else { ad.style.width = ''; ad.style.height = ''; ad.style.transform = ''; }
      ad.dataset.side = k.feed > 0.28 ? 'b' : 'a';
      // el panel lateral de los resultados crece hasta el centro
      const r = s.w / q.w;
      const e = k.price;
      price.style.transform = `translate(${(s.x - q.x) * (1 - e)}px, ${(s.y - q.y) * (1 - e)}px) scale(${mix(r, 1, e)})`;
      el.dataset.at = k.price > 0 ? 4 : k.filt > 0.38 ? 3 : k.feed > 0.5 ? 2 : 1;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    stage.subs.add(paint);
    return () => {
      on = false;
      ro.disconnect();
      stage.subs.delete(paint);
      [el, ad, price, ...msgs].forEach((x) => x.removeAttribute('style')); // al pasar a movimiento reducido no queda nada corrido
    };
  }, [stage, reduce]);

  return (
    <div ref={root} className="sr-scene" data-at="1">
      <div className="sr-l sr-l1">
        <Ask i={0} />
        <div className="sr-rows" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="sr-row" style={{ '--i': i }}><i /><i /><i /></div>)}</div>
        <div className="sr-small" aria-hidden="true" />
        <SrAdCard />
      </div>
      <div className="sr-l sr-l2"><Ask i={1} /><SrPhones post={<SrPost />} /></div>
      <div className="sr-l sr-l3"><Ask i={2} /><SrFilter /></div>
      <div className="sr-l sr-l4"><Ask i={3} /><SrPrice /></div>
    </div>
  );
}

export default function SrStory() {
  return (
    <PinStage id="busqueda" name="story" className="sr-story" hold={600} moments={searchMoments}>
      <div className="sr-win">
        <div className="sr-frame" aria-hidden="true" />
        <SrGuide />
        <Scene />
      </div>
    </PinStage>
  );
}
