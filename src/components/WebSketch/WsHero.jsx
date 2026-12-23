import React from 'react';
import { Ink, Morph, PinStage, FixedStage } from './stage';
import { StepTag, Note } from './parts';
import { webHero, webKicker, webNotes, webStages, WEB_WA } from '../../data/webSketch';

export const HERO_STEPS = 12;

const Line = ({ parts: [a, m, b] }) => <>{a}{m && <span className="ws-mark">{m}</span>}{b}</>;

// `copy`: la hoja en miniatura del cierre; se ve igual pero no lleva título ni enlaces reales.
export function HeroSheet({ copy = false }) {
  const H = copy ? 'div' : 'h1';
  const A = copy ? 'span' : 'a';
  const link = copy ? {} : { href: WEB_WA, target: '_blank', rel: 'noopener noreferrer' };
  return (
    <div className="ws-sheet ws-hero">
      <div className="ws-paper" aria-hidden="true" />
      <div className="ws-grid" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="ws-hero-in">
        <div className="ws-hero-top">
          <StepTag stage={webStages[0]} next={webStages[1]} />
          <p className="ws-kicker"><Morph as="span" i={0} a={webKicker} b="Las líneas se enderezan: ahora es un plano." /></p>
        </div>

        <div className="ws-bar">
          <Ink seed={11} i={0} width={2.4} />
          <Morph className="ws-logo" i={1} a="tuempresa" b="tuempresa" />
          <div className="ws-nav" aria-hidden="true">
            {['Servicios', 'Casos', 'Contacto'].map((t, k) => <Morph key={t} i={1.3 + k * 0.4} a={t} b={t} />)}
          </div>
          <A className="ws-btn ws-btn--sm" {...link}>
            <Ink kind="oval" seed={12} i={2.4} width={2.4} fill />
            <Morph as="span" i={2.4} a="Cotizar" b="Cotizar" />
          </A>
        </div>

        <div className="ws-main">
          <Ink seed={21} i={2} width={3} />
          <div className="ws-copy">
            <H className="ws-h1">
              {webHero.lines.map((parts, k) => (
                <Morph as="span" key={k} i={3 + k} a={<><Line parts={parts} />{' '}</>} b={parts.filter(Boolean).join('')} />
              ))}
            </H>
            <Morph as="p" className="ws-sub" i={7.5} a={webHero.sub} b={webHero.sub} />
            <A className="ws-btn ws-btn--lg" {...link}>
              <Ink kind="oval" seed={22} i={9} width={3.2} fill />
              <Morph as="span" i={9} a={webHero.cta} b={webHero.cta} />
            </A>
          </div>
          <div className="ws-ph">
            <Ink seed={23} i={6} width={2.6} />
            <Ink kind="cross" seed={24} i={6.6} />
            <Morph as="span" className="ws-ph-label" i={8} a={webHero.box} b="Imagen" />
          </div>
          <span className="ws-dim ws-dim--w" aria-hidden="true"><b>860</b></span>
        </div>

        <Note n="1" side="left" i={3} top={2}>{webNotes.header}</Note>
        <Note n="2" side="right" i={6} top={9}>{webNotes.hero}</Note>
      </div>
    </div>
  );
}

export default function WsHero() {
  return <PinStage id="boceto" className="ws-stage--hero" n={HERO_STEPS} rest={0} hold={190}><HeroSheet /></PinStage>;
}

export const HeroStill = ({ p }) => <FixedStage p={p} n={HERO_STEPS}><HeroSheet copy /></FixedStage>;
