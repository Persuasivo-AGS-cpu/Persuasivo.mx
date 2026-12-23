import React from 'react';
import { brandHero, brandLooks, brandVoice, brandWa, DEFAULT_NAME } from '../../data/brandBoard';
import { Lockup, Symbol } from './BbLockup';

const phrase = brandVoice.items.find((v) => v.id === 'publicar');

export default function BbHero({ raw, name, look, onName, onLook }) {
  const [a, b] = brandHero.title;
  return (
    <section className="bb-hero">
      <div className="bb-top">
        <div>
          <p className="bb-kicker">{brandHero.kicker}</p>
          <h1 className="bb-h1">{a}<em>{b}</em></h1>
          <p className="bb-lead">{brandHero.sub}</p>
        </div>
        <div className="bb-controls">
          <label className="bb-field"><span>{brandHero.label}</span>
            <input value={raw} maxLength={26} autoComplete="off" enterKeyHint="done" placeholder={DEFAULT_NAME} onChange={(e) => onName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
          </label>
          <div className="bb-looks" role="group" aria-label={brandHero.pick}>
            {brandLooks.map((l) => (
              <button key={l.id} type="button" aria-pressed={l.id === look.id} onClick={() => onLook(l)} style={{ fontFamily: l.font, fontWeight: l.weight }}>
                <i style={{ background: `linear-gradient(90deg, ${l.main} 50%, ${l.accent} 50%)` }} />{l.name}
              </button>
            ))}
          </div>
          <a className="bb-btn" href={brandWa(name, look)} target="_blank" rel="noopener noreferrer">{brandHero.cta}</a>
        </div>
      </div>

      <div className="bb-street" role="img" aria-label={`Ejemplo de la marca ${name} en una fachada, una camioneta y un anuncio`}>
        <svg className="bb-shop" viewBox="0 0 480 320">
          <path d="M14 18H466V320H14Z" fill="#fbfaf7" /><path d="M4 8H476V24H4Z" fill={look.main} />
          <rect x="30" y="42" width="420" height="92" rx="4" fill={look.accent} />
          <Lockup look={look} name={name} x={46} y={58} w={388} h={60} color={look.main} fill={look.main} ink={look.accent} />
          <rect x="30" y="154" width="256" height="128" fill={look.main} opacity="0.88" /><path d="M158 154V282" stroke="#fbfaf7" strokeWidth="6" />
          <g opacity="0.55"><Symbol look={look} name={name} x={64} y={188} size={60} fill="#fff" ink={look.main} /></g>
          <path d="M186 282V206H262V282" fill={look.accent} opacity="0.9" /><path d="M186 232H262M186 256H262" stroke={look.main} strokeWidth="4" />
          <rect x="324" y="154" width="104" height="166" fill={look.main} /><rect x="336" y="166" width="80" height="118" fill={look.soft} /><rect x="404" y="222" width="7" height="34" rx="3" fill={look.accent} />
          <rect x="352" y="196" width="48" height="26" rx="3" fill="#fff" /><text x="376" y="214" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="DM Sans, sans-serif" fill="#1b1d21">Abierto</text>
        </svg>
        <svg className="bb-van" key={look.id} viewBox="0 0 410 226">
          <ellipse cx="205" cy="214" rx="196" ry="9" fill="#000" opacity="0.28" />
          <path d="M14 186V124Q14 110 28 106L62 96L102 40Q110 28 126 28H378Q396 28 396 46V186Q396 192 390 192H20Q14 192 14 186Z" fill={look.main} />
          <path d="M76 98L110 50Q114 44 122 44H152V98Z" fill="#cfe3ea" /><path d="M164 30V190" stroke="#fff" strokeWidth="1.5" opacity="0.3" />
          <path d="M14 160H396V174H14Z" fill={look.accent} /><rect x="130" y="110" width="20" height="5" rx="2" fill="#fff" opacity="0.6" />
          <rect x="14" y="122" width="16" height="18" rx="5" fill="#fff3c4" />
          <Lockup look={look} name={name} x={174} y={62} w={212} h={70} color="#fff" />
          {[92, 312].map((x) => <g key={x}><circle cx={x} cy="190" r="31" fill="#121316" /><circle cx={x} cy="190" r="15" fill="#d6d9dc" /><path className="bb-wheel" d={`M${x} 178V202M${x - 12} 190H${x + 12}`} stroke="#8b9096" strokeWidth="4" /></g>)}
        </svg>
        <div className="bb-ad">
          <div><p style={{ fontFamily: look.font, fontWeight: look.weight }}>{phrase[look.id]}</p>
            <svg viewBox="0 0 220 34"><Lockup look={look} name={name} w={220} h={34} color="#fff" /></svg></div>
        </div>
      </div>
      <p className="bb-note">{brandHero.note}</p>
    </section>
  );
}
