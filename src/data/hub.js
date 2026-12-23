import { waLink } from './contact.js';
import { getServiceById } from './servicesData.js';

export const hubIntro = {
  kicker: 'Servicios',
  title: '¿Qué hacemos en Persuasivo?',
  sub: 'Marca, página web, videos, redes y anuncios. Puedes empezar por uno o combinarlos.',
};

// Los 5 servicios, en su orden inicial. El nombre y la dirección salen de servicesData.js; la frase es solo de esta página.
export const hubServices = [
  { id: 'branding', desc: 'Logotipo, mensaje, voz y manual para que tu empresa se reconozca en todos lados.', price: 'Según diagnóstico' },
  { id: 'ecosistemas', desc: 'Páginas rápidas y hechas a la medida, para que entiendan qué vendes y te escriban.', price: 'Desde $35,000 MXN' },
  { id: 'contenido', desc: 'Videos cada mes para que tus clientes entiendan qué vendes y por qué elegirte.', price: 'Según diagnóstico' },
  { id: 'autoridad', desc: 'Escribimos, diseñamos y publicamos tus redes para que se note qué haces distinto.', price: 'Desde $12,000 MXN al mes' },
  { id: 'trafico', desc: 'Aparece cuando te buscan y también antes de que te busquen.', price: 'Meta Ads desde $15,000 MXN al mes, más presupuesto publicitario. Google Ads según diagnóstico' },
].map((s) => {
  const d = getServiceById(s.id);
  return { ...s, slug: d.slug, title: d.title, to: d.routePath };
});

// Cada necesidad recomienda dos servicios, que pasan a los lugares grandes del mosaico.
export const hubGoals = [
  { id: 'pro', label: 'Quiero verme profesional', ids: ['branding', 'ecosistemas'], note: 'La marca define cómo te ves y cómo hablas. La página se lo enseña a quien llega a conocerte.' },
  { id: 'clientes', label: 'Quiero más clientes ya', ids: ['trafico', 'ecosistemas'], note: 'Los anuncios te traen visitas. La página les explica qué vendes y facilita que te escriban.' },
  { id: 'experto', label: 'Quiero que me reconozcan como experto', ids: ['contenido', 'autoridad'], note: 'En video explicas lo que sabes. En redes te ven seguido y conocen cómo trabajas.' },
  { id: 'nose', label: 'No sé por dónde empezar', ids: [], head: 'Para eso es el diagnóstico', note: 'Cuéntanos tu caso. En 30 minutos, sin costo, te decimos por dónde empezar.' },
];

export const hubGoalsCopy = {
  title: '¿Qué necesitas hoy?',
  button: 'Hablar de esto por WhatsApp',
  badge: 'Para ti',
};

export const hubGoalWa = (label) => waLink(`Hola, ${label.charAt(0).toLowerCase()}${label.slice(1)}`);

export const hubJourney = {
  title: 'Así trabajan juntos.',
  sub: 'Un ejemplo: alguien necesita cambiar una puerta de su bodega.',
  steps: [
    { id: 'video', title: 'Ve tu video', text: 'Entiende cómo funciona la puerta que vendes.' },
    { id: 'search', title: 'Te busca', text: 'Tu anuncio aparece y se acuerda de ti.' },
    { id: 'web', title: 'Entra a tu página', text: 'Encuentra qué haces y cómo pedirlo.' },
    { id: 'feed', title: 'Revisa tus redes', text: 'Ve tu trabajo y a tu gente.' },
    { id: 'chat', title: 'Te escribe', text: 'Ya sabe quién eres y qué necesita.' },
  ],
  end: 'En las cinco pantallas es la misma marca. De eso se encarga el branding.',
};

export const hubCta = {
  title: '¿No sabes por dónde empezar?',
  text: 'Empieza con un diagnóstico gratuito de 30 minutos. Sin presión. Sin venderte nada que no necesitas.',
  button: 'Agendar diagnóstico',
};
