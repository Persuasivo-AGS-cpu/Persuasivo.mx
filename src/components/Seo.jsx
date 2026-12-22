import React from 'react';

export const SITE = 'https://www.persuasivo.mx';

// Nombre del archivo de /public/og para una dirección: /servicios/branding → servicios-branding
export const ogName = (path) => path.slice(1).replaceAll('/', '-') || 'inicio';

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

// Todo lo que Google y las vistas previas necesitan de una página. React lo coloca en <head>.
// `crumbs`: ruta de navegación, [[nombre, dirección], …] sin el inicio.
export default function Seo({ title, description, path, type = 'website', noindex = false, crumbs, children }) {
  const url = path && SITE + path;
  const image = noindex ? `${SITE}/og-image.jpg` : `${SITE}/og/${ogName(path)}.jpg`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:site_name" content="Persuasivo" />
      <meta property="og:locale" content="es_MX" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      {crumbs && (
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [['Inicio', '/'], ...crumbs].map(([name, p], i) => ({
            '@type': 'ListItem', position: i + 1, name, item: SITE + p,
          })),
        }} />
      )}
      {children}
    </>
  );
}
