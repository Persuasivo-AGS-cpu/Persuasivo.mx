import { rng } from './sketchPath.js';

// Trazo de lápiz con grosor variable que se puede enderezar.
// Cada trazo guarda dos versiones con los mismos puntos: `a` (a mano) y `b` (exacta).
// k = 0 dibuja la de mano, k = 1 la exacta, y en medio la línea se va enderezando.

const mix = (a, b, k) => a + (b - a) * k;

function wave(r) {
  const [p1, p2, p3] = [r(), r(), r()];
  return (t) => Math.sin((t * 0.9 + p1) * 6.283) * 0.6 + Math.sin((t * 2.3 + p2) * 6.283) * 0.3 + Math.sin((t * 5.1 + p3) * 6.283) * 0.12;
}

function line(r, x1, y1, x2, y2, { width = 2.6, over = 6 } = {}) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
  const n = Math.max(10, Math.min(30, Math.round(len / 18)));
  const amp = Math.min(3.4, 0.8 + len * 0.006);
  const drift = wave(r);
  const press = wave(r);
  const [o1, o2] = [r() * over, r() * over];
  const [j1, j2] = [(r() - 0.5) * 4, (r() - 0.5) * 4];
  const a = []; const b = []; const w = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const s = -o1 + t * (len + o1 + o2);
    const off = drift(t) * amp + mix(j1, j2, t);
    a.push([x1 + ux * s - uy * off, y1 + uy * s + ux * off]);
    b.push([mix(x1, x2, t), mix(y1, y2, t)]);
    const ends = Math.min(1, t * 9 + 0.35, (1 - t) * 6 + 0.2);
    w.push(width * (0.82 + press(t) * 0.34) * ends);
  }
  return { a, b, w };
}

function oval(r, w, h, turns, width) {
  const n = 76;
  const drift = wave(r);
  const press = wave(r);
  const grow = 2 + r() * 3;
  const a = []; const b = []; const ws = [];
  const p = 2 / 14;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const g = t * turns * Math.PI * 2 - Math.PI * 0.62;
    const [c, s] = [Math.cos(g), Math.sin(g)];
    const e = drift(t) * 2.2 + (t - 0.5) * grow * 2;
    a.push([w / 2 + (w / 2 + e) * c, h / 2 + (h / 2 + e * 0.8) * s]);
    b.push([w / 2 + (w / 2) * Math.sign(c) * Math.abs(c) ** p, h / 2 + (h / 2) * Math.sign(s) * Math.abs(s) ** p]);
    ws.push(width * (0.85 + press(t) * 0.35) * Math.min(1, t * 12 + 0.3, (1 - t) * 9 + 0.2));
  }
  return { a, b, w: ws };
}

export function makeStrokes(kind, w, h, seed, opts = {}) {
  const r = rng(seed);
  const { width = 2.6, passes = 2 } = opts;
  if (kind === 'oval') return [oval(r, w, h, 1.06, width)];
  if (kind === 'cross') return [line(r, 0, 0, w, h, { width: 1.7, over: 0 }), line(r, w, 0, 0, h, { width: 1.7, over: 0 })];
  const out = [];
  for (let p = 0; p < passes; p++) {
    const o = { width: p ? width * 0.55 : width, over: p ? 11 : 6 };
    out.push(line(r, 0, 0, w, 0, o), line(r, w, 0, w, h, o), line(r, w, h, 0, h, o), line(r, 0, h, 0, 0, o));
  }
  return out;
}

export function strokesPath(strokes, k, draw = 1, thin = 1.2) {
  let d = '';
  const total = strokes.length;
  strokes.forEach((s, si) => {
    const part = Math.max(0, Math.min(1, draw * total - si));
    const last = Math.floor((s.a.length - 1) * part);
    if (last < 1) return;
    const left = []; const right = [];
    const at = (i) => [mix(s.a[i][0], s.b[i][0], k), mix(s.a[i][1], s.b[i][1], k)];
    for (let i = 0; i <= last; i++) {
      const [x, y] = at(i);
      const [px, py] = at(Math.max(0, i - 1));
      const [nx, ny] = at(Math.min(s.a.length - 1, i + 1));
      const l = Math.hypot(nx - px, ny - py) || 1;
      const hw = mix(s.w[i], thin, k) / 2;
      const [ox, oy] = [(-(ny - py) / l) * hw, ((nx - px) / l) * hw];
      left.push(`${(x + ox).toFixed(1)} ${(y + oy).toFixed(1)}`);
      right.push(`${(x - ox).toFixed(1)} ${(y - oy).toFixed(1)}`);
    }
    d += `M${left.join('L')}L${right.reverse().join('L')}Z`;
  });
  return d;
}

// Contorno cerrado para rellenar (el marcador del botón), con el mismo enderezado.
export function fillPath(stroke, k) {
  return `M${stroke.a.map((p, i) => `${mix(p[0], stroke.b[i][0], k).toFixed(1)} ${mix(p[1], stroke.b[i][1], k).toFixed(1)}`).join('L')}Z`;
}
