import React from 'react';

const show = (look, s) => (look.upper ? s.toUpperCase() : s.charAt(0).toUpperCase() + s.slice(1));

// Ancho de cada letra, medido en el navegador: del espacio (32) a ~ (126), en pasos de 0.03 del tamaño.
const widths = {
  firme: '8;=MEOK7>>BD9D9?H=DEFEFBFF9:DDDCSHFIHDCJH:CFCNIKEKFEEGHSGFD=?=GI8DFEFE=DE::D:PEEFF>B?ECLDEA@:@D',
  elegante: '68=F>DD8<<?B8?89@9>=>=>=?>88BBB;F@@@B@>BC99A>GBB@BB>@B@FC@?;9;?=<>?<@<:>@88@8H@>??;;9@>D=><;9;B',
  cercana: '978C?DC4;;=?7;7;??????@???77???=FBB@DB@AD>;A?IEA@ACA@AAHBAB;;;??<??=><:=@78=6C@===<<<=<B<<;;;;?',
};
const measure = (look, s) => [...s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')]
  .reduce((n, c) => n + ((widths[look.id].charCodeAt(c.charCodeAt(0) - 32) || 80) - 48) * 0.03 - (look.upper ? 0.03 : 0), 0);

// Parte un nombre largo en dos renglones parejos.
const lines = (s) => {
  const w = s.split(/\s+/);
  if (s.length < 13 || w.length < 2) return [s];
  let best = null;
  for (let i = 1; i < w.length; i++) {
    const pair = [w.slice(0, i).join(' '), w.slice(i).join(' ')];
    const max = Math.max(pair[0].length, pair[1].length);
    if (!best || max < best.max) best = { pair, max };
  }
  return best.pair;
};

const shapes = {
  firme: 'M0 0H100V68L68 100H0Z',
  elegante: 'M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z',
  cercana: 'M52 1C82 -4 101 20 99 50C98 82 78 101 47 99C17 98 -3 78 1 47C4 20 24 4 52 1Z',
};

export function Symbol({ look, name, x = 0, y = 0, size = 100, fill = look.accent, ink = look.main }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`}>
      <path d={shapes[look.id]} fill={fill} />
      {look.id === 'elegante' && <circle cx="50" cy="50" r="43" fill="none" stroke={ink} strokeWidth="1.8" />}
      <text x={look.id === 'firme' ? 46 : 50} y="52" dy="0.34em" textAnchor="middle" fontSize={look.id === 'firme' ? 70 : 74} fontFamily={look.font} fontWeight={look.weight} fill={ink}>{show(look, name).charAt(0).toUpperCase()}</text>
    </g>
  );
}

// Símbolo + nombre, centrados y ajustados a la caja (w × h).
export function Lockup({ look, name, x = 0, y = 0, w, h, color = '#fff', fill, ink }) {
  const rows = lines(show(look, name));
  const longest = Math.max(...rows.map((r) => measure(look, r)));
  const n = rows.length;
  const size = Math.min(h / 1.05 / n, w / (longest + n * 1.31)); // 1.31 = símbolo (1.05) + separación
  const mark = size * n * 1.05;
  const gap = mark * 0.24;
  const text = longest * size;
  const left = x + Math.max(0, (w - mark - gap - text) / 2);
  return (
    <>
      <Symbol look={look} name={name} x={left} y={y + (h - mark) / 2} size={mark} fill={fill} ink={ink} />
      <text className="bb-name" fontFamily={look.font} fontWeight={look.weight} fontSize={size} fill={color} letterSpacing={look.upper ? '-0.03em' : 0}>
        {rows.map((r, i) => <tspan key={i} x={left + mark + gap} y={y + h / 2 + (i - (rows.length - 1) / 2) * size * 0.92} dy="0.34em">{r}</tspan>)}
      </text>
    </>
  );
}
