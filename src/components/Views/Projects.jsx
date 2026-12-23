import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../Seo';
import Footer from '../Navigation/Footer';
import ProjectShot from '../Projects/ProjectShot';
import { realProjects } from '../../data/caseStudiesData';

export default function Projects() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ background: 'var(--bg-void)' }}>
      <Seo
        title="Proyectos: páginas web hechas en Monterrey | Persuasivo"
        description="Renters, Plei, Monterrey Jurídico, Edificio Elypse y Grupo APH: sitios en línea que puedes abrir y probar hoy mismo."
        path="/proyectos"
        crumbs={[['Proyectos', '/proyectos']]}
      />
      <div className="pj-page">
        <h1>Proyectos que puedes abrir hoy.</h1>
        <p className="pj-lead">Todos están en línea. Ábrelos, úsalos en tu celular y juzga por ti.</p>
        <ul className="pj-list">
          {realProjects.map((p, i) => (
            <li key={p.id} className="pj-item">
              <Link to={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true"><ProjectShot project={p} priority={i === 0} /></Link>
              <div>
                <h2>{p.title}</h2>
                <p className="pj-kind">{p.industry}</p>
                <p>{p.challenge}</p>
                <div className="pj-links">
                  <Link to={`/work/${p.slug}`} aria-label={`Cómo lo resolvimos: ${p.title}`}>Cómo lo resolvimos</Link>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Abrir el sitio de ${p.title}`}>Abrir el sitio ↗</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <section className="pj-end">
          <h2>¿El tuyo es el siguiente?</h2>
          <Link className="pj-cta" to="/contacto">Cotizar mi proyecto</Link>
        </section>
      </div>
      <Footer />
    </div>
  );
}
