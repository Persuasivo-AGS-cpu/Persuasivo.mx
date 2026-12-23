import React from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img';
import { getProjectBySlug } from '../../data/caseStudiesData';
import { feedStories } from '../../data/feedPage';

export default function FpCases() {
  const cases = feedStories.slugs.map(getProjectBySlug).filter(Boolean);
  return (
    <section>
      <h2 className="fp-h2">{feedStories.title}</h2>
      <ul className="fp-cases">
        {cases.map((c) => (
          <li key={c.id}>
            <Link to={`/work/${c.slug}`}>
              {c.img && <Img sizes="(max-width: 700px) 92px, 360px" src={c.img} alt="" loading="lazy" />}
              <span><strong>{c.title}</strong>{c.metric}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
