import React from 'react';
import { webMock as t } from '../../data/webSketch';

// Cocina dibujada una sola vez: cada etapa la viste distinto desde webSketch.css.
function Kitchen() {
  return (
    <svg viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="360" fill="#e9dcc6" />
      <rect x="236" y="44" width="124" height="112" fill="#fffdf6" /><rect x="244" y="52" width="108" height="96" fill="#bfd9d6" />
      <path d="M244 122C268 96 290 112 308 104S340 92 352 100V148H244Z" fill="#7d9b7c" /><path d="M296 52H300V148H296Z" fill="#fffdf6" />
      <rect x="0" y="28" width="82" height="112" fill="#2f4a3c" /><rect x="82" y="28" width="6" height="112" fill="#24392e" /><rect x="88" y="28" width="82" height="112" fill="#2f4a3c" />
      <rect x="68" y="112" width="5" height="18" fill="#d5a648" /><rect x="97" y="112" width="5" height="18" fill="#d5a648" />
      <rect x="0" y="140" width="220" height="56" fill="#f7f0e2" /><path className="fine" d="M0 168H220M36 140V168M110 140V168M184 140V168M73 168V196M147 168V196" stroke="#d9ccb4" strokeWidth="2" fill="none" />
      <rect x="0" y="196" width="400" height="12" fill="#fbf7ee" /><rect x="0" y="208" width="400" height="92" fill="#2f4a3c" />
      <path className="fine" d="M88 208V300M170 208V300M290 208V300" stroke="#1f3228" strokeWidth="3" fill="none" />
      <rect y="300" width="400" height="60" fill="#b98a5c" /><path className="fine" d="M0 326H400M60 300L40 326M190 300L186 326M310 300L326 326" stroke="#9c7046" strokeWidth="2" fill="none" />
      <path d="M22 196V176H52V196Z" fill="#c8674a" /><path d="M36 176C18 166 20 150 24 144C34 150 38 160 37 176C38 156 46 148 56 146C58 160 50 170 37 176Z" fill="#5f8a62" />
      <path d="M150 196C140 196 134 188 134 180H170C170 188 164 196 154 196Z" fill="#fffdf6" /><circle cx="144" cy="176" r="7" fill="#e0a13d" /><circle cx="157" cy="175" r="8" fill="#d98236" />
      <path d="M262 196V172C262 160 280 160 280 172V178" stroke="#d5a648" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path className="fine" d="M150 0V58M262 0V40" stroke="#3a2c20" strokeWidth="2.5" fill="none" />
      <path d="M126 88C126 68 138 58 150 58S174 68 174 88Z" fill="#d5a648" /><path d="M238 70C238 50 250 40 262 40S286 50 286 70Z" fill="#d5a648" />
      <rect x="96" y="236" width="268" height="14" fill="#fbf7ee" /><rect x="112" y="250" width="236" height="92" fill="#8a5632" />
      <path className="fine" d="M171 250V342M230 250V342M289 250V342" stroke="#6b4024" strokeWidth="3" fill="none" />
      <path d="M296 236V214H318V236Z" fill="#cfe0dd" /><path d="M307 214C300 200 296 194 298 184M307 214C308 198 314 192 320 186" stroke="#5f8a62" strokeWidth="3" fill="none" /><circle cx="298" cy="183" r="6" fill="#fffdf6" /><circle cx="321" cy="185" r="6" fill="#fffdf6" />
    </svg>
  );
}

// La misma página en cuatro etapas: boceto, diseno, codigo y final.
export default function WbMock({ skin }) {
  return (
    <div className={`mk mk--${skin}`}>
      <div className="mk-nav" data-tag="nav"><b>{t.brand}</b><span className="mk-links">{t.nav.map((n) => <i key={n}>{n}</i>)}</span><span className="mk-btn mk-btn--s">{t.cta}</span></div>
      <div className="mk-hero">
        <div className="mk-text">
          <p className="mk-h" data-tag="h1"><span>{t.title}</span></p>
          <p className="mk-p" data-tag="p"><span>{t.sub}</span></p>
          <span className="mk-btn" data-tag="a">{t.button}</span>
        </div>
        <div className="mk-img" data-tag="img"><Kitchen /></div>
      </div>
      <div className="mk-cards">{t.cards.map((c, i) => <div key={c} data-tag="li"><b>{i + 1}</b><span>{c}</span></div>)}</div>
      {skin === 'boceto' && <><em className="mk-pen mk-pen--1">¿qué vendes?</em><em className="mk-pen mk-pen--2">¡una sola acción!</em></>}
      {skin === 'diseno' && <><div className="mk-cols">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div><div className="mk-swatch">{['#2f4a3c', '#8a5632', '#d5a648', '#f6eddd'].map((c) => <i key={c} style={{ background: c }} />)}<b>Aa</b></div></>}
      {skin === 'final' && <div className="mk-msg"><b>Nuevo mensaje</b>{t.message}</div>}
    </div>
  );
}
