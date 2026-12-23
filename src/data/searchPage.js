import { waLink } from './contact.js';
import { getServiceBySlug } from './servicesData.js';

const svc = getServiceBySlug('trafico');

export const SEARCH_WA = waLink('Hola, quiero una auditoría de mis campañas de Google Ads y Meta Ads');

export const searchAd = {
  label: 'Anuncio',
  url: 'persuasivo.mx › ads',
  title: 'Google Ads y Meta Ads en Monterrey: aparece cuando te buscan y antes de que te busquen',
  desc: svc.desc,
  cta: 'Solicitar auditoría',
};

// Las cuatro preguntas que se hace el cliente. La búsqueda las escribe; debajo se ve la respuesta.
export const searchStages = [
  { id: 'busqueda', tab: 'Te buscan', query: 'cómo conseguir clientes nuevos en Monterrey', at: 0, jump: 0 },
  { id: 'antes', tab: 'Aún no te buscan', query: 'y si todavía no me buscan', at: 0.25, jump: 0.45 },
  { id: 'filtro', tab: 'Quien sí compra', query: 'cómo evito a los curiosos', at: 0.5, jump: 0.74 },
  { id: 'precio', tab: 'Cuánto cuesta', query: 'cuánto cuesta', at: 0.76, jump: 0.89 },
];

// Qué se ilumina y qué hay que mirar en cada tramo. Lo leen la guía y la demostración.
export const searchMoments = [
  { at: 0, stage: 0, look: ['Alguien busca lo que vendes.', 'Baja para ver qué pasa.'] },
  { at: 0.05, stage: 0, focus: 'anuncio', look: ['Mira el anuncio:', 'aparece justo cuando te buscan.'] },
  { at: 0.25, stage: 1, focus: 'anuncio', look: ['Mira a dónde va:', 'el anuncio sale de la búsqueda.'] },
  { at: 0.38, stage: 1, focus: 'anuncio', look: ['Mira la publicación:', 'el mismo anuncio, antes de que te busquen.'] },
  { at: 0.5, stage: 2, look: ['Mira qué sigue:', 'el anuncio trae mensajes.'] },
  { at: 0.555, stage: 2, focus: 'mensajes', look: ['Mira los mensajes:', 'no todos quieren comprar.'] },
  { at: 0.61, stage: 2, focus: 'preguntas', look: ['Mira las tres preguntas:', 'separan a compradores de curiosos.'] },
  { at: 0.7, stage: 2, focus: 'chat', look: ['Mira quién pasa:', 'tu equipo habla con menos curiosos.'] },
  { at: 0.76, stage: 3, focus: 'precio', look: ['Mira la inversión:', 'a la vista, antes de cotizar.'] },
  // la guía se retira: lo que sigue ya es la página normal
  { at: 0.93, stage: 3, out: true, look: ['Ya viste cómo funciona.', 'Sigue el detalle.'] },
];

export const searchPost = { name: 'Persuasivo', label: 'Publicidad', art: ['Aparece ', 'antes', ' de que te busquen.'], cta: 'Solicitar auditoría' };

export const searchPhones = ['No es tu cliente', 'Tiene el perfil de tu cliente', 'No es tu cliente'];

export const searchFilter = {
  from: 'Mensajes que llegan',
  ask: 'Tres preguntas',
  asks: ['¿Qué necesitas?', '¿Para cuándo?', '¿Con qué presupuesto?'],
  to: 'Tu equipo de ventas',
  note: 'Mensajes de ejemplo',
  // `ok`: llega al chat. Los demás se quedan en la pregunta `stop`.
  messages: [
    { text: '¿Info?', stop: 0 },
    { text: 'Necesito cotizar tres oficinas', ok: true },
    { text: 'Nomás estoy viendo', stop: 1 },
    { text: '¿Lo tienen gratis?', stop: 2 },
    { text: 'Quiero agendar esta semana', ok: true },
    { text: 'Luego les digo', stop: 1 },
  ],
};

export const searchDetail = {
  title: ['Qué hacemos ', 'con tu inversión'],
  items: [
    ['Campañas de búsqueda', 'Elegimos en qué búsquedas te conviene aparecer, escribimos los anuncios y preparamos la página a la que llegan.'],
    ['Campañas en Facebook e Instagram', 'Definimos a quién mostrarle tu oferta según su perfil y qué tan cerca está de comprar.'],
    ['Segunda oportunidad', 'Volvemos a aparecerle a quien ya te visitó y no escribió.'],
    ['Preguntas que filtran', 'Tu equipo recibe prospectos con necesidad, fecha y presupuesto.'],
    ['Medición por ventas', 'Contamos llamadas, cotizaciones y citas. No likes ni alcance.'],
    ['Pruebas de anuncios', 'Comparamos imágenes y textos para dejar los que mejor funcionan.'],
    ['Tablero en tiempo real', 'Revisas cuando quieras en qué se va tu presupuesto y qué regresa.'],
    ['Crecer con cuidado', 'Subimos la inversión por pasos, cuidando lo que te cuesta cada cliente.'],
  ],
};

export const searchCases = {
  id: 'sr-casos',
  label: 'Sitios web que hemos hecho',
  slugs: ['grupo-aph', 'renters-mx', 'edificio-elypse', 'monterrey-juridico'],
};

export const searchPaa = {
  title: 'Otras preguntas',
  items: svc.faq.map((f) => [f.question, f.answer]),
};

export const searchPrice = {
  title: 'Cuánto cuesta',
  main: ['Meta Ads desde', '$15,000', 'MXN al mes, más el presupuesto publicitario'],
  google: 'Google Ads se cotiza en el diagnóstico.',
  steps: [['Semana 2 y 3', 'suelen llegar los primeros leads de Meta Ads'], ['30 a 60 días', 'toma la optimización completa']],
  cta: 'Solicitar auditoría',
};

export const searchClose = {
  title: ['¿Dónde se te va ', 'el dinero', '?'],
  text: 'Empezamos con una auditoría de tus campañas para encontrarlo.',
  cta: 'Solicitar auditoría',
  more: 'Ver proyectos',
};

export const searchMore = {
  title: 'Anuncios recomendados',
  items: [
    {
      url: 'persuasivo.mx › desarrollo-web',
      title: 'Una página web que convierte el tráfico que pagas',
      desc: 'Páginas rápidas, hechas a la medida, que convierten visitas en cotizaciones por WhatsApp.',
      to: '/servicios/desarrollo-web',
    },
    {
      url: 'persuasivo.mx › redes',
      title: 'Copywriting y redes que posicionan tu marca',
      desc: getServiceBySlug('autoridad').desc,
      to: '/servicios/redes-sociales',
    },
  ],
};
