import React from 'react';
import { webPlans } from '../../data/webSketch';

export default function WbPricing() {
  return (
    <section>
      <h2 className="wb-h2">Cuánto cuesta y cuánto tarda.</h2>
      <div className="wb-plans">
        {webPlans.map((p) => (
          <div key={p.name} className="wb-plan">
            <h3>{p.name}</h3>
            <p className="wb-plan-what">{p.what}</p>
            <p className="wb-price"><span>Desde</span> {p.price} <span>MXN</span></p>
            <p className="wb-time">Entrega en {p.time}</p>
            <p>{p.fit}</p>
            <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
            <a className="wb-btn" href={p.wa} target="_blank" rel="noopener noreferrer">Cotizar {p.name.toLowerCase()}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
