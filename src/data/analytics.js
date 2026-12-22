// Medición con Google Analytics 4. Se activa al definir VITE_GA_ID (ej. G-XXXXXXX) en Vercel
// y solo después de que el visitante acepta. Sin ID no se carga nada ni aparece el aviso.
export const GA_ID = import.meta.env?.VITE_GA_ID || '';
const KEY = 'persuasivo-medicion';

export const getConsent = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const saveConsent = (v) => { try { localStorage.setItem(KEY, v); } catch { /* navegación privada */ } };

let started = false;

export function startAnalytics() {
  if (started || !GA_ID) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

// Nunca enviar nombre, correo, teléfono ni texto escrito por el visitante.
export function track(event, params = {}) {
  if (started) window.gtag('event', event, params);
}
