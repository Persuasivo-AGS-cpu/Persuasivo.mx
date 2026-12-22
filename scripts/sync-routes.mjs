// Genera vercel.json y public/sitemap.xml a partir de scripts/routes.mjs. Uso: npm run sync:routes
import { readFileSync, writeFileSync } from 'node:fs';
import { indexed, redirects } from './routes.mjs';

const cache = (source, value) => ({ source, headers: [{ key: 'Cache-Control', value }] });
const files = {
  'vercel.json': `${JSON.stringify({
    cleanUrls: true,
    trailingSlash: false,
    redirects,
    headers: [
      cache('/assets/(.*)', 'public, max-age=31536000, immutable'),
      cache('/showcase/(.*)', 'public, max-age=604800'),
    ],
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
