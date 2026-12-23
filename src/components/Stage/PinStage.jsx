import React, { createContext, useContext, useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './stage.css';

export const clamp = (v) => Math.max(0, Math.min(1, v));
const StageCtx = createContext(null);
export const useStage = () => useContext(StageCtx);

// Etapa que no se mueve (hojas del cierre).
export function FixedStage({ p, children }) {
  const stage = useMemo(() => ({ p, subs: new Set() }), [p]);
  return <StageCtx.Provider value={stage}><div style={{ '--p': p }}>{children}</div></StageCtx.Provider>;
}

/**
 * Sección que se queda fija mientras cambia de aspecto.
 * `rest`: aspecto sin movimiento (0 = el de llegada, 1 = el ya transformado).
 * `moments`: qué se ilumina en cada tramo (ver webMoments y searchMoments). La guía lee el mismo dato (data-m), así nunca se desfasan.
 */
export function PinStage({ id, className = '', hold = 150, rest = 0, from = 0, to = 1, moments, name, children }) {
  const wrap = useRef(null);
  const pin = useRef(null);
  const reduce = useReducedMotion();
  const stage = useMemo(() => ({ p: rest, subs: new Set() }), [rest]);

  useEffect(() => {
    const el = wrap.current;
    const box = pin.current;
    const aim = (p) => {
      if (!moments || reduce) return;
      let m = 0;
      moments.forEach((x, i) => { if (p >= x.at) m = i; });
      if (el.dataset.m === String(m)) return;
      el.dataset.m = m;
      const { focus } = moments[m];
      box.querySelectorAll('[data-f]').forEach((x) => { x.dataset.s = !focus ? '' : x.dataset.f === focus ? 'on' : 'off'; });
      window.dispatchEvent(new Event('ws-moment'));
    };
    const paint = (p) => {
      stage.p = p;
      el.style.setProperty('--p', p.toFixed(4));
      aim(p);
      stage.subs.forEach((fn) => fn(p));
    };
    if (reduce) { paint(rest); return undefined; }
    let raf = 0;
    let cur = null;
    let h = 0;
    const size = () => {
      h = box.offsetHeight;
      el.style.setProperty('--h', `${h}px`);
      cur = null;
      ask();
    };
    const target = () => {
      const r = el.getBoundingClientRect();
      const top = Math.min(0, window.innerHeight - h);
      return clamp(((top - r.top) / Math.max(1, r.height - h) - from) / (to - from));
    };
    const tick = () => {
      raf = 0;
      const t = target();
      if (cur === null) cur = t;
      else cur += (t - cur) * 0.2;
      if (Math.abs(t - cur) < 0.0008) cur = t;
      if (cur !== stage.p) paint(cur);
      if (cur !== t) ask();
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(tick); };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(box);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', size);
    };
  }, [reduce, stage, rest, from, to, moments]);

  return (
    <StageCtx.Provider value={stage}>
      <section ref={wrap} id={id} data-sec={name} className={`ws-stage ${className}`} style={{ '--p': rest, '--hold': `${hold}svh` }}>
        <div ref={pin} className="ws-pin">{children}</div>
      </section>
    </StageCtx.Provider>
  );
}
