// Revisión automática antes de publicar: títulos, descripciones, enlaces e imágenes de cada página.
import { existsSync, readFileSync } from 'node:fs';
import { hidden, indexed, redirects } from './routes.mjs';

const problems = [];
const seen = { title: new Map(), description: new Map() };
const known = new Set([...indexed, ...hidden]);
const old = new Set(redirects.map((r) => r.source));
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

for (const url of known) {
  const html = readFileSync(`dist/${url === '/' ? 'index' : url.slice(1)}.html`, 'utf8');
  const bad = (msg) => problems.push(`${url}: ${msg}`);
  const one = (label, list) => { if (list.length !== 1 || !list[0]) bad(`${label}: ${list.length} en vez de 1`); return list[0]; };
  const head = html.slice(0, html.indexOf('</head>'));

  const title = one('título', all(head, /<title[^>]*>([^<]*)<\/title>/g));
  const description = one('descripción', all(head, /<meta name="description" content="([^"]*)"/g));
  one('imagen al compartir', all(head, /<meta property="og:image" content="([^"]*)"/g));
  if (!['/onboarding', '/arcade'].includes(url)) one('encabezado principal', all(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/g));
  if (/opacity:0[;"]/.test(html.slice(html.indexOf('<body'))) && url !== '/onboarding') bad('hay texto que empieza invisible');

  if (indexed.includes(url)) {
    const canonical = one('dirección canónica', all(head, /<link rel="canonical" href="([^"]*)"/g));
    if (canonical !== `https://www.persuasivo.mx${url}`) bad(`canónica equivocada: ${canonical}`);
    for (const [key, value] of [['title', title], ['description', description]]) {
      if (seen[key].has(value)) bad(`repite ${key} de ${seen[key].get(value)}`);
      seen[key].set(value, url);
    }
    const image = all(head, /<meta property="og:image" content="https:\/\/www\.persuasivo\.mx([^"]*)"/g)[0];
    if (!existsSync(`dist${image}`)) bad(`falta ${image}: ejecuta npm run og`);
  } else if (!head.includes('content="noindex"')) bad('debería llevar noindex');

  for (const link of all(html, /<a\b[^>]*href="(\/[^"#?]*)/g)) {
    if (!known.has(link)) bad(old.has(link) ? `enlaza a una dirección vieja: ${link}` : `enlace roto: ${link}`);
  }
  for (const src of all(html, /<img\b[^>]*src="(\/[^"]*)"/g)) if (!existsSync(`dist${src}`)) bad(`falta la imagen ${src}`);
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${known.size} páginas revisadas: títulos, descripciones, enlaces e imágenes en orden`);
