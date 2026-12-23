import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import NotFound from './NotFound';
import Img from '../Img';
import ProjectShot from '../Projects/ProjectShot';
import { getProjectBySlug, caseStudies } from '../../data/caseStudiesData';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  React.useEffect(() => { window.scrollTo({ top: 0 }); }, [slug]);

  if (!project) return <NotFound />;

  const relatedProjects = caseStudies.filter(p => p.category === project.category && p.id !== project.id).slice(0, 2);

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.title,
    "description": project.challenge,
    "creator": { "@type": "Organization", "name": "Persuasivo", "url": "https://www.persuasivo.mx" },
    "about": project.industry,
    ...(project.href && { "url": project.href })
  };

  return (
    <motion.div key={`case-${slug}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
      style={{ width: '100%', minHeight: '100vh', background: 'var(--bg-void)' }}>

      <Seo
        title={`${project.title}: ${project.metric} | Persuasivo`}
        description={`${project.metric}. ${project.challenge.split('. ')[0].replace(/\.$/, '')}.`}
        path={`/work/${project.slug}`}
        crumbs={[['Proyectos', '/proyectos'], [project.title, `/work/${project.slug}`]]}
      >
        <JsonLd data={schemaMarkup} />
      </Seo>

      {/* Encabezado: el texto va arriba y la captura debajo, nunca encimados */}
      <header style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'clamp(6.5rem, 14vh, 9rem) clamp(1.25rem, 4vw, 2rem) 2.5rem' }}>
        <Link to="/proyectos" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', display: 'inline-flex', marginBottom: '1.5rem' }}>
          ← Ver proyectos
        </Link>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{project.categoryLabel} · {project.industry}</p>
        <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', fontWeight: 400, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.02, margin: '0.75rem 0' }}>
          {project.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>{project.metric}</p>
      </header>
      {project.wide ? (
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 clamp(1.25rem, 4vw, 2rem)' }}>
          <ProjectShot project={project} priority />
        </div>
      ) : project.img && (
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 clamp(1.25rem, 4vw, 2rem)' }}>
          <div style={{ background: 'var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: 'clamp(1.25rem, 4vw, 3rem) 1.25rem 0', overflow: 'hidden' }}>
            <Img sizes="(max-width: 420px) 90vw, 380px" fetchPriority="high" src={project.img} alt={`Pantalla del proyecto ${project.title}`}
              style={{ display: 'block', width: '100%', maxWidth: '380px', height: 'clamp(300px, 55vh, 540px)', margin: '0 auto', objectFit: 'cover', objectPosition: 'top center', borderRadius: '24px 24px 0 0', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)' }} />
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem' }}>
        {/* Metrics Strip */}
        {project.results?.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {project.results.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-primary)', fontSize: '2.5rem', fontWeight: 900, margin: 0, letterSpacing: '-0.03em', fontFamily: 'var(--font-display)' }}>{r.value}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>{r.label}</p>
            </motion.div>
          ))}
        </div>
        )}

        {/* Content Sections (Rich Text) or Legacy Challenge/Solution */}
        {project.contentSections ? (
          project.contentSections.map((section, idx) => (
            <div key={idx} style={{ marginBottom: '4rem' }}>
              <h2 style={{ color: 'var(--text-primary)', fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>{section.heading}</h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>{p}</p>
              ))}
              {section.image && (
                <div style={{ marginTop: '2.5rem', marginBottom: '2.5rem', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
                  <img src={section.image} alt={section.heading} style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
                </div>
              )}
            </div>
          ))
        ) : (
          <>
            {/* Challenge */}
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ color: 'var(--text-primary)', fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.02em' }}>El Desafío</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8 }}>{project.challenge}</p>
            </div>

            {/* Solution */}
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ color: 'var(--text-primary)', fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.02em' }}>La Solución</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8 }}>{project.solution}</p>
            </div>
          </>
        )}

        {/* Tags */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {project.tags.map(t => (
            <span key={t} style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border-subtle)' }}>{t}</span>
          ))}
        </div>

        {/* Testimonial */}
        {project.quote && project.clientName && (
        <blockquote style={{ background: 'var(--bg-card)', border: '1px solid var(--border-medium)', borderLeft: '4px solid var(--text-primary)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '3rem' }}>
          <p style={{ color: 'var(--text-primary)', fontSize: '1.2rem', lineHeight: 1.7, fontStyle: 'italic', margin: 0 }}>"{project.quote}"</p>
          <footer style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '0.9rem', marginTop: '1.5rem' }}>— {project.clientName}</footer>
        </blockquote>
        )}

        {/* Live Link */}
        {(project.href || project.instagram) && (
          <a href={project.href || project.instagram} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--bg-card)', color: 'var(--text-primary)', padding: '1rem 2rem',
            borderRadius: 'var(--radius-md)', textDecoration: 'none', fontWeight: 700,
            border: '1px solid var(--border-medium)', transition: 'all 0.3s', marginBottom: '4rem'
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = '#FFF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >{project.href ? 'Ver proyecto en vivo ↗' : 'Ver en Instagram ↗'}</a>
        )}

        {/* Related */}
        {relatedProjects.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '4rem', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 800, marginBottom: '2rem' }}>Proyectos Relacionados</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {relatedProjects.map(rp => (
                <Link key={rp.id} to={`/work/${rp.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', padding: '1.5rem', transition: 'border-color 0.3s' }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-strong)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>{rp.metric}</p>
                    <h4 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>{rp.title}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>{rp.industry}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <section style={{ padding: '5rem 2rem', textAlign: 'center', background: 'var(--bg-deep)', borderTop: '1px solid var(--border-subtle)' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>
          ¿Tienes un proyecto parecido?
        </h2>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contacto" style={{
            background: 'var(--text-primary)', color: '#FFF', padding: '1rem 2.5rem', borderRadius: 'var(--radius-full)',
            fontWeight: 700, textDecoration: 'none', transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >Agendar Consultoría →</Link>
          <a href="https://wa.me/528110802911" target="_blank" rel="noopener noreferrer" style={{
            color: 'var(--text-primary)', padding: '1rem 2.5rem', borderRadius: 'var(--radius-full)',
            fontWeight: 700, textDecoration: 'none', border: '1px solid var(--border-strong)', transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-card-hover)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >WhatsApp →</a>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
}
