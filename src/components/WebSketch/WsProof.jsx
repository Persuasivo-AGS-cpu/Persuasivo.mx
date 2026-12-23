import React from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img';
import { FixedStage, Morph, PinStage } from './stage';
import { Comment, Cross, Cursor, Handles, StepTag } from './parts';
import { caseStudies } from '../../data/caseStudiesData';
import { webNotes, webProof, webStages } from '../../data/webSketch';

export const PROOF_STEPS = 11;
const cases = webProof.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(Boolean);

export function ProofSheet({ copy = false }) {
  const H = copy ? 'div' : 'h2';
  const H3 = copy ? 'span' : 'h3';
  return (
    <div className="ws-sheet ws-proof">
      <div className="ws-canvas" aria-hidden="true" />
      <div className="ws-wide">
        {!copy && <StepTag stage={webStages[1]} next={webStages[2]} />}
        <div className="ws-board">
          <span className="ws-board-name" aria-hidden="true">Escritorio · 1280</span>
          <H className="ws-h2">
            <Morph as="span" i={0.5} read="b" a="Sitios que ya están en línea" b={<>Sitios que ya están <em>en línea</em></>} />
          </H>
          <div className="ws-proof-grid">
            {cases.map((c, k) => {
              const Tag = copy ? 'span' : Link;
              return (
                <Tag key={c.slug} {...(copy ? {} : { to: `/work/${c.slug}` })} className={`ws-case ws-case--${k}`}>
                  <span className="ws-shot">
                    <Morph
                      as="span" i={2 + k * 2.4} read="b"
                      a={<span className="ws-box"><Cross /><small>Captura del sitio</small></span>}
                      b={<Img src={c.wide} alt={copy ? '' : `Sitio web de ${c.title}`} sizes={k ? '(max-width: 700px) 90vw, 380px' : '(max-width: 700px) 90vw, 700px'} loading="lazy" />}
                    />
                    {k === 0 && <Handles />}
                  </span>
                  <H3 className="ws-case-name"><Morph as="span" i={3.4 + k * 2.4} read="b" a={c.title} b={c.title} /></H3>
                  <Morph as="span" className="ws-case-text" i={4 + k * 2.4} read="b" a={c.metric} b={c.metric} />
                </Tag>
              );
            })}
          </div>
        </div>
        {!copy && <div className="ws-proof-note"><Comment n="4">{webNotes.proof}</Comment></div>}
        {!copy && <Cursor name="Diseño" className="ws-cursor--proof" />}
      </div>
    </div>
  );
}

export default function WsProof() {
  return <PinStage id="mockup" className="ws-stage--proof" n={PROOF_STEPS} rest={1} hold={190}><ProofSheet /></PinStage>;
}
export const ProofStill = () => <FixedStage p={1} n={PROOF_STEPS}><ProofSheet copy /></FixedStage>;
