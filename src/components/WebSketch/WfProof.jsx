import React from 'react';
import Img from '../Img';
import { Link } from 'react-router-dom';
import WfRow from './WfRow';
import SketchBox from '../Sketch/SketchBox';
import { getProjectsByCategory } from '../../data/caseStudiesData';
import { webNotes } from '../../data/webSketch';

export default function WfProof() {
  const cases = getProjectsByCategory('ecosistemas').filter((c) => c.img).slice(0, 3);
  return (
    <WfRow note={webNotes.proof}>
      <h2 className="sk-h2">Sitios que ya están <span className="sk-mark">en línea</span></h2>
      <div className="sk-grid3">
        {cases.map((c, i) => (
          <Link key={c.id} to={`/work/${c.slug}`} className="sk-card-link">
            <SketchBox seed={31 + i} className="sk-pad" style={{ padding: '1rem' }}>
              <Img sizes="(max-width: 640px) 90vw, 320px" className="sk-thumb" src={c.wide || c.img} alt={c.title} loading="lazy" />
              <h3 className="sk-h3">{c.title}</h3>
              <p className="sk-metric">{c.metric}</p>
            </SketchBox>
          </Link>
        ))}
      </div>
    </WfRow>
  );
}
