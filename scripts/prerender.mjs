// Después de `vite build`: escribe el HTML completo de cada página en dist/.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { hidden, indexed } from './routes.mjs';
import { preloadAll, render } from '../dist-ssr/entry-prerender.js';

const NO_H1 = ['/onboarding', '/arcade'];
const template = readFileSync('dist/index.html', 'utf8');
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));
const entry = manifest['index.html'];

// Archivos que usa una página, incluidos los que importa.
function collect(key, seen = new Set()) {
  if (seen.has(key)) return seen;
  seen.add(key);
  (manifest[key].imports || []).forEach((k) => collect(k, seen));
  return seen;
}
const css = (keys) => [...new Set(keys.flatMap((k) => manifest[k].css || []))];
const shared = collect('index.html');
const read = (file) => readFileSync(`dist/${file}`, 'utf8');
const font = (name) => {
  const { file } = manifest[`src/assets/fonts/${name}.woff2`];
  return `<link rel="preload" href="/${file}" as="font" type="font/woff2" crossorigin>`;
};
const fonts = font('dm-sans-latin-wght-normal') + font('instrument-serif-latin-400-normal');

await preloadAll();

function write(url, file, attrs = '') {
  const { head, body, file: view } = render(url);
  if (body.includes('<!--$!-->') || !body.includes('<h1') && !NO_H1.includes(url)) throw new Error(`${url} no se pudo generar completa`);
  const own = [...collect(view)].filter((k) => !shared.has(k));
  // El CSS va dentro de la página: el primer dibujo no espera otra descarga.
  const styles = css([...shared, ...own]).map(read).join('\n');
  const scripts = own.map((k) => `<link rel="modulepreload" crossorigin href="/${manifest[k].file}">`).join('');
  const html = template
    .replace(/\s*<link rel="stylesheet"[^>]*>/g, '')
    .replace('</head>', () => `${head}${fonts}<style>${styles}</style>${scripts}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root"${attrs}>${body}</div>`);
  mkdirSync(dirname(`dist/${file}`), { recursive: true });
  writeFileSync(`dist/${file}`, html);
}

if (!entry) throw new Error('No encontré index.html en el manifiesto');
const urls = [...indexed, ...hidden];
urls.forEach((url) => write(url, url === '/' ? 'index.html' : `${url.slice(1)}.html`));
write('/404', '404.html', ' data-static="1"');
rmSync('dist-ssr', { recursive: true });
rmSync('dist/.vite', { recursive: true });
console.log(`${urls.length + 1} páginas completas generadas`);
