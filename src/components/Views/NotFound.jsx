import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Footer from '../Navigation/Footer';

const link = { color: 'var(--text-primary)', fontWeight: 600, textUnderlineOffset: 4 };

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-void)' }}>
      <Helmet>
        <title>Página no encontrada | Persuasivo</title>
        <meta name="description" content="Esta página no existe o cambió de dirección." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <section style={{ flex: 1, width: '100%', maxWidth: 'var(--container-max)', margin: '0 auto', padding: '24vh clamp(1.25rem, 5vw, 2rem) 12vh' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Error 404</p>
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 400, lineHeight: 1, maxWidth: '14ch' }}>
          Esta página no existe. <em>Tu próximo cliente sí.</em>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', margin: '1.75rem 0 2.5rem', maxWidth: '46ch' }}>
          Puede que la dirección haya cambiado. Desde aquí llegas a lo más buscado:
        </p>
        <nav aria-label="Páginas principales" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem' }}>
          <Link to="/" style={link}>Inicio</Link>
          <Link to="/servicios" style={link}>Servicios</Link>
          <Link to="/blog" style={link}>Blog</Link>
          <Link to="/contacto" style={link}>Cotizar un proyecto</Link>
        </nav>
      </section>
      <Footer />
    </div>
  );
}
