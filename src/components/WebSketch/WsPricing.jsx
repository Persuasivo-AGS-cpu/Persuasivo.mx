import React from 'react';
import { PinStage } from './stage';
import { Say } from './parts';
import { webMoments, webPlans, WEB_WA } from '../../data/webSketch';
import { waLink } from '../../data/contact';

const links = [WEB_WA, waLink('Hola, quiero cotizar un sitio corporativo')];

export function PricingSheet({ copy = false }) {
  const H = copy ? 'div' : 'h2';
  const H3 = copy ? 'div' : 'h3';
  return (
    <div className="ws-sheet ws-price">
      <div className="ws-wide">
        <H className="ws-h2">Cuánto <em>cuesta</em></H>
        <div className="ws-plans" data-f="precios">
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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// El diseño vive en el lienzo; al avanzar crece hasta ser la ventana completa y tapa la guía: ya es una página.
export default function WsPricing() {
  return (
    <PinStage id="final" name="price" className="ws-stage--price" rest={1} hold={130} moments={webMoments.price}>
      <Say sec="price" m={1} />
      <div className="ws-tool"><div className="ws-artboard"><PricingSheet /></div></div>
    </PinStage>
  );
}
