import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { feedHero, feedModes, feedGeneric, FEED_WA } from '../../data/feedPage';
import FpSectors from './FpSectors';
import FpTile from './FpTile';

export default function FpProfile({ sector, onSector }) {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState(null); // lo que elige la persona manda sobre el cambio automático
  const [auto, setAuto] = useState('antes');
  const profile = useRef(null);
  useEffect(() => {
    // Espera a que el perfil se vea: en celular queda debajo del titular.
    let id;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      id = setTimeout(() => setAuto('despues'), 1600);
    }, { threshold: 0.6 });
    io.observe(profile.current);
    return () => { io.disconnect(); clearTimeout(id); };
  }, []);
  const mode = picked ?? (reduce ? 'despues' : auto);
  const after = mode === 'despues';

  return (
    <section className="fp-hero">
      <div>
        <p className="fp-kicker">{feedHero.kicker}</p>
        <h1 className="fp-h1">{feedHero.title}</h1>
        <p className="fp-lead">{feedHero.sub} <strong>{feedHero.price}</strong></p>
        <div className="fp-actions">
          <a className="fp-btn" href={FEED_WA} target="_blank" rel="noopener noreferrer">{feedHero.cta}</a>
          <a className="fp-link" href="#calendario">{feedHero.more}</a>
        </div>
      </div>

      <div className="fp-demo">
        <div className="fp-switch" role="group" aria-label="Compara el perfil" data-mode={mode}>
          {Object.entries(feedModes).map(([id, m]) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => setPicked(id)}>{m.label}</button>
          ))}
        </div>
        <div ref={profile} className="fp-profile" data-mode={mode}>
          <div className="fp-profile-head">
            <span className="fp-avatar" data-sector={after ? sector.id : undefined} aria-hidden="true">{sector.name[0]}</span>
            <p><strong>{sector.user}</strong><span>Perfil de ejemplo</span></p>
          </div>
          <ul className="fp-grid">
            {sector.posts.map((p, i) => (
              <li key={i} style={{ '--i': i }}>
                <span className="fp-face" aria-hidden={after}><span className={`fp-gen fp-gen--${i % 5}`}>{feedGeneric.tiles[i]}</span></span>
                <span className="fp-face fp-face--back" aria-hidden={!after}><FpTile post={p} sector={sector.id} alt={i % 2 === 0} /></span>
              </li>
            ))}
          </ul>
        </div>
        <FpSectors value={sector.id} onChange={onSector} />
        <p className="fp-hint" aria-live="polite">{feedModes[mode].hint}</p>
      </div>
    </section>
  );
}
