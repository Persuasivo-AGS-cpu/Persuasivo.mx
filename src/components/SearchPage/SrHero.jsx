import React, { useState } from 'react';
import { adsHero, adPresets, adWa } from '../../data/searchPage';
import SrScene from './SrScene';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function SrHero({ what, where, ad, onChange }) {
  const [run, setRun] = useState(0); // repite la entrada del anuncio al elegir una muestra
  const pick = (p) => { onChange(p.what, p.where); setRun((r) => r + 1); };
  return (
    <section className="sr-hero">
      <div className="sr-copy">
        <p className="sr-kicker">{adsHero.kicker}</p>
        <h1 className="sr-h1">{adsHero.title[0]} <span>{adsHero.title[1]}</span></h1>
        <p className="sr-lead">{adsHero.sub}</p>
        <form className="sr-form" onSubmit={(e) => { e.preventDefault(); setRun((r) => r + 1); document.activeElement?.blur(); }}>
          <label><span>{adsHero.what}</span><input value={what} maxLength={36} autoComplete="off" enterKeyHint="done" placeholder={adPresets[0].what} onFocus={(e) => e.target.select()} onChange={(e) => onChange(e.target.value, where)} /></label>
          <label><span>{adsHero.where}</span><input value={where} maxLength={24} autoComplete="off" enterKeyHint="done" placeholder={adPresets[0].where} onFocus={(e) => e.target.select()} onChange={(e) => onChange(what, e.target.value)} /></label>
          <button type="submit" className="sr-vh" tabIndex={-1}>Ver mi anuncio</button>
        </form>
        <div className="sr-chips" role="group" aria-label={adsHero.try}>
          <span aria-hidden="true">{adsHero.try}</span>
          {adPresets.map((p) => <button key={p.what} type="button" aria-pressed={ad.what.toLowerCase() === p.what} onClick={() => pick(p)}>{cap(p.what)}</button>)}
        </div>
      </div>

      <div className="sr-stage" role="group" aria-label="Ejemplo de tus anuncios">
        <figure className="sr-google">
          <figcaption>En Google, cuando te buscan <span>Ejemplo</span></figcaption>
          <div className="sr-win">
            <p className="sr-query"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" /><path d="M13 13L18 18" /></svg><span>{ad.what.toLowerCase()} en {ad.where}</span></p>
            <div className="sr-ad" key={run}>
              <p className="sr-tag">Anuncio</p>
              <p className="sr-site"><b aria-hidden="true">T</b>Tu negocio</p>
              <p className="sr-title">{cap(ad.what)} en {ad.where} | Tu negocio</p>
              <p className="sr-desc">{ad.desc}</p>
            </div>
            <div className="sr-ghost" aria-hidden="true">{[0, 1].map((i) => <div key={i}><i /><i /><i /></div>)}</div>
          </div>
        </figure>
        <figure className="sr-insta">
          <figcaption>En Instagram, antes de que te busquen <span>Ejemplo</span></figcaption>
          <div className="sr-phone">
            <div className="sr-feed" key={run}>
              <p className="sr-user"><b aria-hidden="true">T</b><span><strong>tunegocio</strong>Publicidad</span></p>
              <div className="sr-pic"><SrScene name={ad.scene} /><p className={`sr-hook sr-hook--${ad.scene}`}>{ad.hook}</p></div>
              <p className="sr-more">Enviar mensaje <span aria-hidden="true">›</span></p>
              <p className="sr-cap">{ad.caption}</p>
            </div>
          </div>
        </figure>
      </div>

      <div className="sr-act">
        <a className="sr-btn" href={adWa(ad)} target="_blank" rel="noopener noreferrer">{adsHero.cta}</a>
        <p className="sr-note">{adsHero.note}</p>
      </div>
    </section>
  );
}
