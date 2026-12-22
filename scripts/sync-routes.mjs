// Genera vercel.json y public/sitemap.xml a partir de los datos, para que solo respondan 200
// las páginas que existen; lo demás recibe 404.html con código 404. Uso: npm run sync:routes
import { readFileSync, writeFileSync } from 'node:fs';
import { caseStudies } from '../src/data/caseStudiesData.js';
import { verticalsData, localData } from '../src/data/verticalsData.js';

const posts = [...readFileSync('src/data/blogData.jsx', 'utf8').matchAll(/^\s+slug: '([^']+)'/gm)].map((m) => m[1]);
const indexed = [
  '/', '/servicios', '/servicios/branding', '/servicios/ecosistemas', '/servicios/trafico', '/servicios/autoridad',
  '/contenido', '/nosotros', '/contacto', '/consulta-gratis', '/blog',
  ...posts.map((s) => `/blog/${s}`),
  ...caseStudies.map((c) => `/work/${c.slug}`),
  ...Object.keys(verticalsData).map((s) => `/soluciones/${s}`),
  ...Object.keys(localData).map((s) => `/agencia-marketing/${s}`),
];
const hidden = ['/legal/privacidad', '/legal/terminos', '/legal/cookies', '/onboarding', '/arcade'];
const files = {
  'vercel.json': `${JSON.stringify({
    redirects: [
      { source: '/recursos/checklist', destination: '/consulta-gratis', permanent: false },
      { source: '/work', destination: '/servicios', permanent: false },
      { source: '/agencia', destination: '/', permanent: true },
    ],
    rewrites: [...indexed.slice(1), ...hidden].map((source) => ({ source, destination: '/index.html' })),
  }, null, 2)}\n`,
  'public/sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map((p) => `  <url><loc>https://www.persuasivo.mx${p}</loc></url>`).join('\n')}\n</urlset>\n`,
};
const check = process.argv.includes('--check');
for (const [file, text] of Object.entries(files)) {
  if (!check) writeFileSync(file, text);
  else if (readFileSync(file, 'utf8') !== text) {
    console.error(`${file} no coincide con los datos: ejecuta npm run sync:routes`);
    process.exit(1);
  }
}
console.log(`rutas ok (${indexed.length} en el sitemap)`);
