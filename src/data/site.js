// Datos de la empresa para buscadores. Van una sola vez por página.
export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.persuasivo.mx/#organization',
      name: 'Persuasivo',
      alternateName: 'Persuasivo.mx',
      url: 'https://www.persuasivo.mx/',
      logo: 'https://www.persuasivo.mx/favicon.svg',
      image: 'https://www.persuasivo.mx/og-image.jpg',
      description: 'Agencia de marketing digital en Monterrey: branding, páginas web, contenido en video, redes sociales, Google Ads y Meta Ads.',
      telephone: '+528110802911',
      email: 'hola@persuasivo.mx',
      address: { '@type': 'PostalAddress', addressLocality: 'Monterrey', addressRegion: 'Nuevo León', addressCountry: 'MX' },
      areaServed: [{ '@type': 'Country', name: 'México' }, { '@type': 'Country', name: 'Estados Unidos' }],
      founder: { '@type': 'Person', name: 'Abraham Garza' },
      sameAs: ['https://www.instagram.com/persuasivo.mx/'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.persuasivo.mx/#website',
      url: 'https://www.persuasivo.mx/',
      name: 'Persuasivo',
      inLanguage: 'es-MX',
      publisher: { '@id': 'https://www.persuasivo.mx/#organization' },
    },
  ],
};
