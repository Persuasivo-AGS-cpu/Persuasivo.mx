import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { makeStrokes, strokesPath, fillPath } from '../Sketch/ribbon';
import grafito from '../../assets/grafito.webp';

const clamp = (v) => Math.max(0, Math.min(1, v));
const StageCtx = createContext(null);
export const useStage = () => useContext(StageCtx);

// Avance de un bloque dentro de su tramo w = [inicio, fin]. Misma cuenta que --q en webSketch.css.
const stepAt = (p, [a, z]) => clamp((p - a) / (z - a));
const span = ([a, z]) => ({ '--a': a, '--z': z });

// Etapa que no se mueve (hojas del cierre).
export function FixedStage({ p, children }) {
  const stage = useMemo(() => ({ p, subs: new Set() }), [p]);
  return <StageCtx.Provider value={stage}><div style={{ '--p': p }}>{children}</div></StageCtx.Provider>;
}

/**
 * Sección que se queda fija mientras cambia de aspecto.
 * `rest`: aspecto sin movimiento (0 = el de llegada, 1 = el ya transformado).
 * `moments`: qué se ilumina en cada tramo (ver webMoments). La guía lee el mismo dato (data-m), así nunca se desfasan.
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

// Un bloque con dos aspectos. Una línea lo recorre y lo que deja atrás ya está en el siguiente.
// Solo uno se lee; el otro es copia visual y, si es texto simple, lo pinta el CSS para no repetirlo en el HTML.
const Side = ({ name, real, children }) => (real || typeof children !== 'string'
  ? <span className={name} aria-hidden={real ? undefined : true}>{children}</span>
  : <span className={name} aria-hidden="true" data-t={children} />);

export function Morph({ w, as: Tag = 'div', className = '', a, b, read = 'a' }) {
  return (
    <Tag className={`ws-morph ${className}`} style={span(w)}>
      <Side name="ws-a" real={read === 'a'}>{a}</Side>
      <Side name="ws-b" real={read === 'b'}>{b}</Side>
    </Tag>
  );
}

// Marco a lápiz que se endereza con la etapa. Ocupa el elemento que lo contiene.
export function Ink({ kind = 'rect', seed = 1, w: when, width, fill = false }) {
  const stage = useStage();
  const reduce = useReducedMotion();
  const svg = useRef(null);
  const [size, setSize] = useState([0, 0]);

  useLayoutEffect(() => {
    const host = svg.current.parentElement;
    const measure = () => setSize([host.offsetWidth, host.offsetHeight]);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  const [w, h] = size;
  const strokes = useMemo(() => (w && h ? makeStrokes(kind, w, h, seed, { width }) : null), [kind, w, h, seed, width]);
  const drawn = useRef(false);
  const [from, to] = when;

  useLayoutEffect(() => {
    if (!strokes) return undefined;
    const [marker, pencil, exact] = svg.current.querySelectorAll('path');
    let draw = drawn.current || reduce || stage.p > 0 ? 1 : 0;
    let lastK = -1;
    const paint = () => {
      const k = stepAt(stage.p, [from, to]);
      if (k === lastK && draw === 1) return;
      if (draw === 1) lastK = k;
      const e = k * k * (3 - 2 * k);
      const d = strokesPath(strokes, e, draw);
      pencil.setAttribute('d', d);
      exact.setAttribute('d', e > 0 ? d : '');
      pencil.style.opacity = 1 - e;
      exact.style.opacity = e;
      if (fill) { marker.setAttribute('d', fillPath(strokes[0], e)); marker.style.opacity = draw; }
    };
    paint();
    stage.subs.add(paint);
    let raf = 0;
    if (draw < 1) {
      const start = performance.now() + (seed % 7) * 90;
      const run = (now) => {
        draw = clamp((now - start) / 900);
        paint();
        if (draw < 1) raf = requestAnimationFrame(run); else drawn.current = true;
      };
      raf = requestAnimationFrame(run);
    }
    return () => { stage.subs.delete(paint); cancelAnimationFrame(raf); };
  }, [strokes, stage, from, to, fill, reduce, seed]);

  return (
    <svg ref={svg} className="ws-ink" width={w} height={h} aria-hidden="true" style={span(when)}>
      <path className="ws-ink-marker" /><path fill="url(#ws-grafito)" /><path className="ws-ink-exact" />
    </svg>
  );
}

export const Graphite = () => (
  <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
    <defs>
      <pattern id="ws-grafito" width="170" height="170" patternUnits="userSpaceOnUse"><image href={grafito} width="170" height="170" /></pattern>
    </defs>
  </svg>
);
