import React from 'react';
import { PinStage } from './stage';
import { Comment, Cursor, Handles, StepTag } from './parts';
import { webNotes, webPlans, webStages, WEB_WA } from '../../data/webSketch';
import { waLink } from '../../data/contact';

const links = [WEB_WA, waLink('Hola, quiero cotizar un sitio corporativo')];

export function PricingSheet({ copy = false }) {
  const H = copy ? 'div' : 'h2';
  const H3 = copy ? 'div' : 'h3';
  return (
    <div className="ws-sheet ws-price">
      <div className="ws-wide">
        <H className="ws-h2">Cuánto <em>cuesta</em></H>
        <div className="ws-plans">
          {webPlans.map((p, i) => {
            const [from, amount, unit] = p.price.split(' ');
            return (
              <div key={p.name} className={`ws-planc ws-planc--${i}`}>
                <H3 className="ws-h3">{p.name}</H3>
                <p className="ws-amount"><small>{from}</small> <b>{amount}</b> <small>{unit}</small></p>
                <p className="ws-time">Entrega: {p.time}</p>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                {copy ? <span className="ws-cta">Cotizar</span>
                  : <a className="ws-cta" href={links[i]} target="_blank" rel="noopener noreferrer" aria-label={`Cotizar ${p.name.toLowerCase()}`}>Cotizar</a>}
                {!copy && i === 1 && <Handles />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const layers = ['Menú', 'Portada', 'Beneficios', 'Sitios en línea', 'Precios', 'Preguntas'];

// El diseño vive dentro del programa; al avanzar crece hasta ser la ventana completa.
export default function WsPricing() {
  return (
    <PinStage className="ws-stage--price" n={1} rest={1} hold={170} from={0.16} to={0.8}>
      <div className="ws-tool">
        <div className="ws-tool-top" aria-hidden="true"><b>Mi página web</b><span>Mockup</span><i>Publicar</i></div>
        <div className="ws-tool-left" aria-hidden="true">
          <b>Capas</b>{layers.map((l) => <span key={l} className={l === 'Precios' ? 'is-on' : undefined}>{l}</span>)}
        </div>
        <div className="ws-tool-right" aria-hidden="true">
          <b>Color</b><div className="ws-swatches"><i /><i /><i /><i /></div>
          <b>Letra</b><span className="ws-type-a">Títulos</span><span className="ws-type-b">Textos</span>
          <Comment n="5">{webNotes.pricing}</Comment>
        </div>
        <div className="ws-artboard">
          <span className="ws-board-name" aria-hidden="true">Precios · 1280</span>
          <PricingSheet />
        </div>
        <Cursor name="Desarrollo" className="ws-cursor--tool" />
        <div className="ws-tool-step"><StepTag stage={webStages[2]} /></div>
      </div>
    </PinStage>
  );
}
