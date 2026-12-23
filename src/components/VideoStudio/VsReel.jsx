import React, { useState } from 'react';
import { videoReel } from '../../data/videoStudio';

// Videos reales. Nada se descarga hasta que el visitante le da reproducir.
export default function VsReel() {
  const [sel, setSel] = useState(0);
  const [chosen, setChosen] = useState(false);
  const v = videoReel.items[sel];
  return (
    <section id="videos">
      <h2 className="vs-h2">{videoReel.title}</h2>
      <p className="vs-lead">{videoReel.text}</p>
      <div className="vs-monitor vs-reel">
        <video key={v.id} className="vs-video" src={`/video/${v.id}.mp4`} poster={`/video/${v.id}.webp`} width="848" height="480"
          controls playsInline preload="none" autoPlay={chosen} aria-label={`${v.title}, video para ${videoReel.client}`}>
          <track default kind="captions" srcLang="es-MX" label="Español" src={`/video/${v.id}.vtt`} />
        </video>
        <div className="vs-reel-list" role="group" aria-label="Elige un video">
          {videoReel.items.map((x, i) => (
            <button key={x.id} type="button" className="vs-pick" aria-pressed={i === sel} onClick={() => { setChosen(true); setSel(i); }}>
              <img src={`/video/${x.id}.webp`} alt="" width="848" height="480" loading="lazy" />
              <span><b>{x.title}</b>{x.time}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
