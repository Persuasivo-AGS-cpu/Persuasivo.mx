import React from 'react';

// Compromisos que cualquiera puede comprobar. Aquí no van cifras de clientes sin permiso escrito.
const facts = [
  { value: '30 min', label: 'De diagnóstico, sin costo ni compromiso' },
  { value: '24 h', label: 'Máximo para responder tu mensaje' },
  { value: '5', label: 'Servicios que trabajan juntos: branding, web, video, redes y anuncios' },
  { value: '1', label: 'Contacto directo: hablas con quien hace el trabajo' },
];

export default function MetricsBand() {
  return (
    <section style={{ padding: '8vw 5vw', background: 'var(--bg-deep)' }}>
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem 2rem',
        }}
      >
        {facts.map((f) => (
          <div key={f.label} style={{ borderTop: '1px solid var(--border-medium)', paddingTop: '1.25rem' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 7vw, 6rem)', lineHeight: 1, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
              {f.value}
            </div>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', lineHeight: 1.5 }}>{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
