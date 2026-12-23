import React from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img';
import PpReveal from './PpReveal';
import { paperNews as n } from '../../data/aboutPaper';
import { getProjectBySlug } from '../../data/caseStudiesData';

export default function PpNews() {
  return (
    <section className="pp-news">
      <h2 className="pp-section">{n.title}</h2>
      <div className="pp-news-grid">
        {n.items.map(({ slug, head }) => {
          const p = getProjectBySlug(slug);
          return (
            <PpReveal key={slug}>
              <Link to={`/work/${slug}`} className="pp-note">
                <span className="pp-photo-wrap">
                  <Img src={p.wide} alt="" width={1280} height={800} loading="lazy" sizes="(max-width: 700px) 92vw, 380px" />
                </span>
                <span className="pp-kicker">{p.title}</span>
                <h3 className="pp-h3">{head}</h3>
                <span className="pp-small">{p.industry}</span>
              </Link>
            </PpReveal>
          );
        })}
      </div>
      <Link to="/proyectos" className="pp-more">{n.all} →</Link>
    </section>
  );
}
