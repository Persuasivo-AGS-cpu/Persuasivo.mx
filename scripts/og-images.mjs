// Imagen para compartir de cada página (1200×630) en public/og. Uso: npm run build && npm run og
// Necesita Playwright instalado en la máquina; no se usa al publicar, solo al cambiar títulos.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { indexed } from './routes.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const b64 = (f) => readFileSync(f).toString('base64');
const face = (name, file) => `@font-face{font-family:'${name}';src:url(data:font/woff2;base64,${b64(`src/assets/fonts/${file}.woff2`)});font-weight:100 1000}`;
const fonts = face('I', 'instrument-serif-latin-400-normal') + face('D', 'dm-sans-latin-wght-normal');

rmSync('public/og', { recursive: true, force: true });
mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const url of indexed) {
  const html = readFileSync(`dist/${url === '/' ? 'index' : url.slice(1)}.html`, 'utf8');
  const title = html.match(/<title[^>]*>([^<]*)/)[1].replace(/ \| Persuasivo.*$/, '');
  const shot = url.startsWith('/work/') && html.match(/src="(\/showcase\/(?!w-)[^"]+\.webp)"/)?.[1];
  const phone = shot && existsSync(`public${shot}`)
    ? `<img src="data:image/webp;base64,${b64(`public${shot}`)}">` : '';
  await page.setContent(`<style>${fonts}*{box-sizing:border-box;margin:0}
    body{width:1200px;height:630px;padding:64px 72px;background:#f2f2f2;color:#111;display:flex;gap:56px;overflow:hidden}
    div{flex:1;display:flex;flex-direction:column;justify-content:space-between}
    b{font:400 34px I;letter-spacing:.16em} h1{font:400 ${title.length > 48 ? 82 : 96}px/1 I;letter-spacing:-.03em;text-wrap:balance}
    p{font:500 26px D;border-top:10px solid #E0FF31;padding-top:22px}
    img{width:300px;height:640px;margin-top:20px;object-fit:cover;object-position:top;border:10px solid #111;border-radius:44px}</style>
    <div><b>PERSUASIVO</b><h1>${title}</h1><p>persuasivo.mx</p></div>${phone}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${url.slice(1).replaceAll('/', '-') || 'inicio'}.jpg`, type: 'jpeg', quality: 82 });
}
await browser.close();
console.log(`${indexed.length} imágenes en public/og`);
