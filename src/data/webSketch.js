import { waLink } from './contact.js';
import { getServiceBySlug } from './servicesData.js';

const svc = getServiceBySlug('ecosistemas');

export const WEB_WA = waLink('Hola, quiero cotizar una página web');

// La página se construye sola mientras se baja. Dos voces que no se mezclan:
// la guía (nosotros, explicando) lee de webStages y webMoments; el lienzo es la página que se construye.
export const webStages = [
  { id: 'boceto', name: 'Boceto', text: 'Primero, el mensaje y el orden. A mano.' },
  { id: 'wireframe', name: 'Wireframe', text: 'Acomodamos qué va primero, qué va después y dónde se cotiza.' },
  { id: 'mockup', name: 'Mockup', text: 'La vestimos con tu marca: color, letra e imágenes.' },
  { id: 'final', name: 'Página final', text: 'La construimos rápida y lista para Google. Publicamos, medimos y ajustamos.' },
];

// Cada momento: desde qué avance de su sección (at), en qué etapa va, qué bloque se ilumina y qué hay que mirar.
export const webMoments = {
  hero: [
    { at: 0, stage: 0, look: ['Estás viendo una página construirse.', 'Baja para avanzar.'] },
    { at: 0.13, stage: 0, focus: 'titulo', look: ['Mira el título:', 'en 5 segundos se entiende qué vendes.'] },
    { at: 0.29, stage: 0, focus: 'boton', look: ['Mira el botón:', 'una sola acción, cotizar.'] },
    { at: 0.45, stage: 1, look: ['Mira las líneas:', 'se enderezan y el dibujo se vuelve plano.'] },
    { at: 0.62, stage: 1, focus: 'titulo', look: ['Mira el título:', 'pasa de letra a mano a tipografía.'] },
    { at: 0.8, stage: 1, focus: 'boton', look: ['Mira el botón:', 'ya tiene su lugar y su tamaño.'] },
    { at: 0.93, stage: 1, look: ['El plano está listo.', 'Sigue bajando.'] },
  ],
  benefits: [{ at: 0, stage: 1, look: ['Mira los tres argumentos:', 'responden «¿y yo qué gano?».'] }],
  proof: [
    { at: 0, stage: 1, look: ['Mira los espacios grises:', 'apartan el lugar de cada sitio.'] },
    { at: 0.14, stage: 2, focus: 'sitio', look: ['Mira el espacio grande:', 'entra un sitio real, con nombre.'] },
    { at: 0.52, stage: 2, focus: 'sitios', look: ['Mira los otros dos:', 'más trabajos que puedes abrir.'] },
    { at: 0.86, stage: 2, look: ['El diseño ya tiene vida.', 'Sigue bajando.'] },
  ],
  price: [
    { at: 0, stage: 2, focus: 'precios', look: ['Mira los precios:', 'a la vista, para decidir sin dudas.'] },
    { at: 0.3, stage: 3, look: ['Mira cómo sale de su marco:', 'ya es una página de verdad.'] },
    // la guía se retira: lo que queda ya no es demostración
    { at: 0.8, stage: 3, out: true, look: ['Mira cómo sale de su marco:', 'ya es una página de verdad.'] },
  ],
};

export const webName = 'persuasivo';

export const webHero = {
  // Renglones fijos: así el texto a mano y el de imprenta ocupan el mismo lugar.
  lines: [['Tu sitio web,'], ['trabajando de'], [null, 'vendedor', ' las'], ['24 horas.']],
  sub: 'Páginas rápidas, hechas a la medida, que convierten visitas en cotizaciones por WhatsApp.',
  cta: 'Cotizar mi sitio',
  box: 'aquí van los sitios que hacemos',
};

export const webBenefits = [
  { id: 'rapido', title: 'Carga rápido', text: 'Si tarda, el visitante se va. Construimos en React y Vite, sin plantillas pesadas.' },
  { id: 'vender', title: 'Está hecha para vender', text: 'Cada bloque empuja a una sola acción: cotizar por WhatsApp. Nada que distraiga.' },
  { id: 'google', title: 'Google te encuentra', text: 'SEO técnico desde el código: títulos, descripciones y datos estructurados.' },
];

export const webProof = ['monterrey-juridico', 'edificio-elypse', 'grupo-aph'];

export const webPlans = [
  { name: 'Landing de alta conversión', price: 'Desde $35,000 MXN', time: '2–3 semanas',
    items: ['Una página enfocada en una sola acción', 'Copywriting y diseño UI/UX', 'SEO técnico y velocidad', 'Botón a WhatsApp o CRM'] },
  { name: 'Sitio corporativo', price: 'Desde $75,000 MXN', time: '4–6 semanas',
    items: ['Multipágina: servicios, nosotros, contacto', 'Todo lo de la landing', 'Integración con CRM, pagos y analítica', 'Optimización de rendimiento (Core Web Vitals)'] },
];

export const webFaq = svc.faq; // [{ question, answer }]

export const webRecap = { title: ['Del boceto a la página.', 'Así se construyó.'] };

export const webClose = {
  title: ['¿Armamos ', 'tu página', '?'],
  text: 'Esta empezó como boceto. La tuya sale terminada, publicada y vendiendo.',
  cta: 'Cotizar por WhatsApp',
  more: 'Ver proyectos',
};
