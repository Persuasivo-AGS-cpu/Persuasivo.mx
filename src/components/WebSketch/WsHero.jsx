import React from 'react';
import { Ink, Morph, PinStage, FixedStage } from './stage';
import { Say } from './parts';
import { webHero, webMoments, webName, WEB_WA } from '../../data/webSketch';

const Line = ({ parts: [a, m, b] }) => <>{a}{m && <span className="ws-mark">{m}</span>}{b}</>;

// Tramos de cada cambio. Van uno tras otro: líneas, título, botón (ver webMoments.hero).
const LINES = [0.46, 0.59];
const TITLE = 0.635;
const SUB = [0.735, 0.78];
const BUTTON = [0.81, 0.9];

// `copy`: la hoja en miniatura del resumen; se ve igual pero no lleva título ni enlaces reales.
export function HeroSheet({ copy = false }) {
  const H = copy ? 'div' : 'h1';
  const A = copy ? 'span' : 'a';
  const link = copy ? {} : { href: WEB_WA, target: '_blank', rel: 'noopener noreferrer' };
  return (
    <div className="ws-sheet ws-hero">
      <div className="ws-paper" aria-hidden="true" />
      <div className="ws-hero-in">
        <div className="ws-bar" data-f="menu">
          <Ink seed={11} w={LINES} width={2.4} />
          <Morph className="ws-logo" w={LINES} a={webName} b={webName} />
          <div className="ws-nav" aria-hidden="true">
            {['Servicios', 'Casos', 'Contacto'].map((t) => <Morph key={t} w={LINES} a={t} b={t} />)}
          </div>
          <A className="ws-btn ws-btn--sm" {...link}>
            <Ink kind="oval" seed={12} w={LINES} width={2.4} fill />
            <Morph as="span" w={LINES} a="Cotizar" b="Cotizar" />
          </A>
        </div>

        <div className="ws-main">
          <Ink seed={21} w={LINES} width={3} />
          <div className="ws-copy">
            <div data-f="titulo">
              <H className="ws-h1">
                {webHero.lines.map((parts, k) => (
                  <Morph as="span" key={k} className="ws-caret" w={[TITLE + k * 0.025, TITLE + 0.025 + k * 0.025]} a={<><Line parts={parts} />{' '}</>} b={parts.filter(Boolean).join('')} />
                ))}
              </H>
              <Morph as="p" className="ws-sub" w={SUB} a={webHero.sub} b={webHero.sub} />
            </div>
            <A className="ws-btn ws-btn--lg" data-f="boton" {...link}>
              <Ink kind="oval" seed={22} w={BUTTON} width={3.2} fill />
              <Morph as="span" w={BUTTON} a={webHero.cta} b={webHero.cta} />
            </A>
          </div>
          <div className="ws-ph" data-f="imagen">
            <Ink seed={23} w={LINES} width={2.6} />
            <Ink kind="cross" seed={24} w={LINES} />
            <Morph as="span" className="ws-ph-label" w={LINES} a={webHero.box} b={webHero.box} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WsHero() {
  return (
    <PinStage id="boceto" name="hero" className="ws-stage--hero" rest={0} hold={215} moments={webMoments.hero}>
      <Say sec="hero" />
      <div className="ws-view"><HeroSheet /></div>
    </PinStage>
  );
}

export const HeroStill = ({ p }) => <FixedStage p={p}><HeroSheet copy /></FixedStage>;
