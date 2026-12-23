import React from 'react';
import Img from '../Img';
import { webHero, webName } from '../../data/webSketch';

// La portada del boceto, ya terminada. Mismo menú, mismos renglones, mismo botón.
export default function WsHeroFinal() {
  return (
    <div className="ws-sheet ws-fin">
      <div className="ws-fin-bar"><b>{webName}</b><span>Servicios</span><span>Casos</span><span>Contacto</span><i className="ws-cta">Cotizar</i></div>
      <div className="ws-fin-main">
        <div>
          <div className="ws-fin-h1">{webHero.lines.map(([a, m, b], k) => <span key={k}>{a}{m && <em>{m}</em>}{b}</span>)}</div>
          <p>{webHero.sub}</p>
          <i className="ws-cta">{webHero.cta}</i>
        </div>
        <div className="ws-fin-art">
          <Img src="/showcase/w-elypse.webp" alt="" sizes="40vw" />
          <Img src="/showcase/w-monterrey.webp" alt="" sizes="50vw" />
          <Img src="/showcase/p-aph2.webp" alt="" sizes="14vw" />
        </div>
      </div>
    </div>
  );
}
