import React from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img';
import { FixedStage, Morph, PinStage } from './stage';
import { Cross, Say } from './parts';
import { caseStudies } from '../../data/caseStudiesData';
import { webMoments, webProof } from '../../data/webSketch';

const cases = webProof.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(Boolean);

// Primero el sitio grande; después, juntos, los otros dos.
const shot = (k) => (k ? [0.56, 0.74] : [0.18, 0.4]);
const text = (k) => (k ? [0.74, 0.82] : [0.4, 0.48]);

export function ProofSheet({ copy = false }) {
  const H = copy ? 'div' : 'h2';
  const H3 = copy ? 'span' : 'h3';
  const card = (c, k) => {
    const Tag = copy ? 'span' : Link;
    return (
      <Tag key={c.slug} {...(copy ? {} : { to: `/work/${c.slug}` })} className={`ws-case ws-case--${k}`}>
        <span className="ws-shot">
          <Morph
            as="span" className="ws-caret" w={shot(k)} read="b"
            a={<span className="ws-box"><Cross /></span>}
            b={<Img src={c.wide} alt={copy ? '' : `Sitio web de ${c.title}`} sizes={k ? '(max-width: 700px) 90vw, 380px' : '(max-width: 700px) 90vw, 700px'} loading="lazy" />}
          />
        </span>
        <H3 className="ws-case-name"><Morph as="span" w={text(k)} read="b" a={c.title} b={c.title} /></H3>
        <Morph as="span" className="ws-case-text" w={text(k)} read="b" a={c.metric} b={c.metric} />
      </Tag>
    );
  };
  return (
    <div className="ws-sheet ws-proof">
      <div className="ws-canvas" aria-hidden="true" />
      <div className="ws-wide">
        <div className="ws-board">
          <H className="ws-h2" data-f="titulo">
            <Morph as="span" w={[0.14, 0.2]} read="b" a="Sitios que ya están en línea" b={<>Sitios que ya están <em>en línea</em></>} />
          </H>
          <div className="ws-proof-grid">
            <div data-f="sitio">{cases.slice(0, 1).map(card)}</div>
            <div className="ws-proof-side" data-f="sitios">{cases.slice(1).map((c, k) => card(c, k + 1))}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WsProof() {
  return (
    <PinStage id="mockup" name="proof" className="ws-stage--proof" rest={1} hold={140} moments={webMoments.proof}>
      <Say sec="proof" m={3} />
      <div className="ws-view"><ProofSheet /></div>
    </PinStage>
  );
}
export const ProofStill = () => <FixedStage p={1}><ProofSheet copy /></FixedStage>;
