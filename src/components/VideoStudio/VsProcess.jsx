import React, { useEffect, useRef, useState } from 'react';
import { videoProcess, videoSteps, videoTake } from '../../data/videoStudio';
import { useBeats } from './useBeats';
import VsPiece from './VsPiece';
import VsScene from './VsScenes';

function Notes() {
  return (
    <div className="vs-notes">
      <p className="vs-notes-h">Ideas para el video</p>
      <dl>{videoProcess.notes.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div>
  );
}

function Board({ uid }) {
  return (
    <div className="vs-board">
      <VsScene scene="producto" shot={videoTake.shots[0]} uid={uid} variant="boceto" />
      <p className="vs-board-t">Toma 2 · plano medio</p>
      <p className="vs-board-n">{videoProcess.board}</p>
    </div>
  );
}

function Finder({ uid }) {
  return (
    <div className="vs-finder">
      <VsScene scene="producto" shot={videoTake.shots[0]} uid={uid} variant="visor" />
      <span className="vs-finder-rec"><i />REC</span><span className="vs-finder-tc">Toma 02</span>
      <span className="vs-finder-c" /><span className="vs-finder-focus" />
      <span className="vs-finder-audio">{[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} />)}</span>
    </div>
  );
}

function Final({ uid, active }) {
  const { ref, ...play } = useBeats({ active });
  return <div className="vs-final" ref={ref}><VsPiece piece={videoTake} uid={uid} beat={play.beat} playing={play.playing} on={play.on} onToggle={play.toggle} /></div>;
}

const layers = [Notes, Board, Finder, Final];

export default function VsProcess() {
  const [now, setNow] = useState(0);
  const list = useRef(null);

  // El paso que cruza el centro de la pantalla decide qué se ve en la imagen fija (solo escritorio).
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setNow(Number(e.target.dataset.i)); }), { rootMargin: '-50% 0px -50% 0px' });
    [...list.current.children].forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="vs-process">
      <h2 className="vs-h2">{videoProcess.title}</h2>
      <p className="vs-lead">{videoProcess.text}</p>
      <div className="vs-making">
        <div className="vs-stage">
          <div className="vs-stage-box">
            {layers.map((Layer, i) => (
              <div className="vs-wipe" key={i} data-on={i <= now} inert={i !== now}><div><Layer uid={`st${i}`} active={now === i} /></div></div>
            ))}
          </div>
        </div>
        <ol className="vs-steps" ref={list}>
          {videoSteps.map(([n, t, d], i) => {
            const Layer = layers[i];
            return (
              <li key={n} data-i={i} data-now={i === now}>
                <div className="vs-step-img"><Layer uid={`in${i}`} active /></div>
                <span className="vs-num">{n}</span>
                <h3 className="vs-h3">{t}</h3>
                <p className="vs-p">{d}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
