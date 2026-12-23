import React from 'react';
import Img from '../Img';
import './projects.css';

// Captura real del sitio en computadora con la de celular encima, sobre el color de la marca.
export default function ProjectShot({ project, priority = false }) {
  const load = priority ? {} : { loading: 'lazy' };
  return (
    <div className="pj-shot" style={{ background: project.tint }}>
      <Img className="pj-wide" src={project.wide} alt={`Sitio de ${project.title} en computadora`} width={1280} height={800}
        sizes="(max-width: 800px) 85vw, 760px" {...load} {...(priority && { fetchPriority: 'high' })} />
      <Img className="pj-phone" src={project.img} alt={`Sitio de ${project.title} en celular`} width={600} height={1298}
        sizes="(max-width: 800px) 25vw, 200px" {...load} />
    </div>
  );
}
