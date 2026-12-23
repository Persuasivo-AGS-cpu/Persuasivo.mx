// Lista única de direcciones del sitio: la usan el generador de páginas, el sitemap y vercel.json.
import { readFileSync } from 'node:fs';
import { caseStudies } from '../src/data/caseStudiesData.js';
import { verticalsData } from '../src/data/verticalsData.js';

const posts = [...readFileSync(new URL('../src/data/blogData.jsx', import.meta.url), 'utf8').matchAll(/^\s+slug: '([^']+)'/gm)].map((m) => m[1]);
const sectors = Object.entries(verticalsData);

export const indexed = [
  '/', '/servicios', '/servicios/branding', '/servicios/desarrollo-web', '/servicios/google-ads-meta-ads',
  '/servicios/redes-sociales', '/contenido', '/proyectos', '/nosotros', '/contacto', '/consulta-gratis', '/blog',
  ...posts.map((s) => `/blog/${s}`),
  ...caseStudies.map((c) => `/work/${c.slug}`),
  ...sectors.filter(([, d]) => !d.noindex).map(([id]) => `/soluciones/${id}`),
];

// Existen, pero no se ofrecen a Google.
export const hidden = [
  '/legal/privacidad', '/legal/terminos', '/legal/cookies', '/onboarding', '/arcade',
  ...sectors.filter(([, d]) => d.noindex).map(([id]) => `/soluciones/${id}`),
];

const moved = {
  '/servicios/ecosistemas': '/servicios/desarrollo-web',
  '/servicios/trafico': '/servicios/google-ads-meta-ads',
  '/servicios/autoridad': '/servicios/redes-sociales',
  // Sectores sin un caso que los respalde
  '/soluciones/b2b': '/contenido',
  '/soluciones/ecommerce': '/servicios',
  '/soluciones/tecnologia': '/servicios',
  // Ciudades: era el mismo texto con otro nombre
  '/agencia-marketing/:ciudad': '/',
  '/agencia': '/',
};

export const redirects = [
  ...Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true })),
  { source: '/recursos/checklist', destination: '/consulta-gratis', permanent: false },
  { source: '/work', destination: '/proyectos', permanent: false },
];
