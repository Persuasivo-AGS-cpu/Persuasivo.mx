import React, { useEffect, useRef } from 'react';
import VsScene from './VsScenes';

// Los *asteriscos* marcan las palabras resaltadas del subtítulo.
export const Marked = ({ text }) => text.split('*').map((t, i) => (i % 2 ? <mark key={i}>{t}</mark> : t));

// Una pieza vertical. Para usar un video real, agrega `src` (y `poster`) a la pieza en data/videoStudio.js.
export default function VsPiece({ piece, beat, playing, on, onToggle, onEnd, uid }) {
  const video = useRef(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => {}); else v.pause();
  }, [playing, piece.src]);

  return (
    <div className="vs-piece" data-playing={playing}>
      {piece.src ? (
        <video ref={video} src={piece.src} poster={piece.poster} muted playsInline preload="none" loop={!onEnd} onEnded={onEnd} aria-label={piece.title} />
      ) : (
        <>
          <VsScene scene={piece.track} shot={piece.shots[beat]} uid={uid} />
          <div className="vs-bars" aria-hidden="true">
            {piece.caps.map((c, i) => <i key={c} data-state={i < beat ? 'done' : i === beat ? 'now' : 'next'} />)}
          </div>
          <span className="vs-demo">Ejemplo animado</span>
          <p className="vs-cap" key={beat} aria-hidden="true"><span><Marked text={piece.caps[beat]} /></span></p>
          {piece.ad && beat === piece.caps.length - 1 && <span className="vs-ad" aria-hidden="true">Pedir cotización →</span>}
        </>
      )}
      {onToggle && (
        <button type="button" className="vs-pp" onClick={onToggle} aria-label={on ? 'Pausar ejemplo' : 'Reproducir ejemplo'}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d={on ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z'} /></svg>
        </button>
      )}
    </div>
  );
}
