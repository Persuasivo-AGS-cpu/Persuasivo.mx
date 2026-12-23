import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Seo, { JsonLd } from '../Seo';
import { verticalsData } from '../../data/verticalsData';
import { getProjectBySlug } from '../../data/caseStudiesData';
import Footer from '../Navigation/Footer';
import Img from '../Img';
import ProjectShot from '../Projects/ProjectShot';
import NotFound from './NotFound';
import '../Projects/sector.css';

export default function VerticalLanding() {
  const { id } = useParams();
  const data = verticalsData[id];

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!data) return <NotFound />;

  const path = `/soluciones/${id}`;
  const proof = (data.proof || []).map(getProjectBySlug);

  return (
    <div className="sc">
      <Seo
        title={`${data.h1} | Persuasivo`}
        description={data.description || data.subtitle}
        path={path}
        noindex={data.noindex}
        crumbs={data.noindex ? undefined : [['Servicios', '/servicios'], [data.title, path]]}
      >
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: data.h1,
          url: `https://www.persuasivo.mx${path}`,
          description: data.subtitle,
          provider: { '@id': 'https://www.persuasivo.mx/#organization' },
          areaServed: 'México',
        }} />
      </Seo>

      <header className="sc-in sc-hero">
        <p className="sc-crumbs"><Link to="/servicios">Servicios</Link> / {data.title}</p>
        <h1>{data.h1}</h1>
        <p className="sc-sub">{data.subtitle}</p>
        <Link className="pj-cta" to="/consulta-gratis">Pedir diagnóstico gratis</Link>
        {proof.length > 0 && (
          <div className={`sc-shots sc-shots--${proof.length}`}>
            {proof.map((p) => (
              <Link key={p.id} to={`/work/${p.slug}`}>
                <ProjectShot project={p} priority />
                <span>{p.title}: {p.metric.charAt(0).toLowerCase() + p.metric.slice(1)}</span>
              </Link>
            ))}
          </div>
        )}
      </header>

      {data.details && (
        <section className="sc-in sc-details">
          <h2>{data.detailsTitle}</h2>
          <div className="sc-rows">
            {data.details.map((d) => (
              <article key={d.title} className="sc-row">
                <Img src={d.img} alt={d.alt} width={1280} height={d.height} loading="lazy" sizes="(max-width: 800px) 92vw, 680px" />
                <div>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <a href={getProjectBySlug(d.project).href} target="_blank" rel="noopener noreferrer"
                    aria-label={`${d.title}: verlo en el sitio de ${getProjectBySlug(d.project).title}`}>Verlo en su sitio ↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="sc-services" style={data.details ? undefined : { marginTop: '5rem' }}>
        <div className="sc-in">
          <h2>{data.servicesTitle}</h2>
          <ul className="sc-list">
            {data.services.map((s) => (
              <li key={s.path}>
                <Link to={s.path}><b>{s.name}</b><span>{s.text}</span><span className="sc-price">{s.price}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {data.faq && (
        <section className="sc-in sc-faq">
          <h2>Antes de empezar.</h2>
          <div>
            {data.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>
      )}

      <section className="sc-in sc-end">
        <h2>{data.cta}</h2>
        <Link className="pj-cta" to="/consulta-gratis">Cuéntanos en el diagnóstico</Link>
      </section>

      <Footer />
    </div>
  );
}
