import React from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img';
import { getProjectBySlug } from '../../data/caseStudiesData';
import { webProof } from '../../data/webSketch';

export default function WbProof() {
  return (
    <section id="en-linea" className="wb-proof">
      <h2 className="wb-h2">{webProof.title}</h2>
      <p className="wb-lead">{webProof.text}</p>
      <ul>
        {webProof.items.map(({ slug, shot }, i) => {
          const c = getProjectBySlug(slug);
          return (
            <li key={slug}>
              <div className="wb-shot">
                <div className="wb-bar" aria-hidden="true"><i /><i /><i /></div>
                <Img src={shot} sizes={i ? '(max-width: 800px) 90vw, 420px' : '(max-width: 800px) 90vw, 760px'} width="1024" height="640" alt={`Página de inicio de ${c.title}`} loading="lazy" />
              </div>
              <h3>{c.title}</h3>
              <p>{c.metric}</p>
              <p className="wb-links"><a href={c.href} target="_blank" rel="noopener noreferrer">Visitar sitio<span className="wb-vh"> de {c.title}</span></a><Link to={`/work/${c.slug}`}>Cómo lo hicimos<span className="wb-vh">: {c.title}</span></Link></p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
