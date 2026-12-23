import React from 'react';
import Img from '../Img';
import { Link } from 'react-router-dom';
import { getProjectBySlug } from '../../data/caseStudiesData';
import { searchCases } from '../../data/searchPage';

export default function SrCases() {
  const cases = searchCases.slugs.map(getProjectBySlug).filter(Boolean);
  if (!cases.length) return null;
  return (
    <section id={searchCases.id}>
      <h2 className="sr-h2 sr-h2--s">{searchCases.label}</h2>
      <div className="sr-rail" tabIndex={0} role="region" aria-label="Sitios web que hemos hecho (desplazable)">
        {cases.map((c) => (
          <Link key={c.id} to={`/work/${c.slug}`} className="sr-case">
            <Img sizes="(max-width: 700px) 74vw, 300px" src={c.wide} alt="" loading="lazy" />
            <b>{c.title}</b>
            <span>{c.metric}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
