import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { videoHero, videoClips, VIDEO_WA } from '../../data/videoStudio';
import { useBeats } from './useBeats';
import VsPiece from './VsPiece';

const pad = (n) => String(n).padStart(2, '0');
const demo = videoClips.find((c) => c.id === videoHero.clip);

export default function VsHero() {
  const reduce = useReducedMotion();
  const [s, setS] = useState(0);
  const { ref, ...play } = useBeats();
  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setS((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [reduce]);
  const [a, b] = videoHero.title;

  return (
    <section className="vs-hero">
      <div>
        <span className="vs-rec" aria-hidden="true"><i />REC <time>{pad(Math.floor(s / 60))}:{pad(s % 60)}</time></span>
        <div><span className="vs-kicker">{videoHero.kicker}</span></div>
        <h1 className="vs-h1">{a}<em>{b}</em></h1>
        <p className="vs-lead">{videoHero.sub}</p>
        <div className="vs-actions">
          <a className="vs-btn" href={VIDEO_WA} target="_blank" rel="noopener noreferrer">{videoHero.cta}</a>
          <a className="vs-link" href="#como-funciona">{videoHero.more}</a>
        </div>
      </div>
      <div className="vs-set" ref={ref}>
        <div className="vs-phone"><VsPiece piece={demo} uid="hero" beat={play.beat} playing={play.playing} on={play.on} onToggle={play.toggle} /></div>
        <div className="vs-clap" aria-hidden="true">
          <div className="vs-clap-arm" />
          <div className="vs-clap-top" />
          <div className="vs-clap-body">
            <p><span>Tu empresa</span></p>
            <p><b>Toma</b><span>01</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
