import { waLink } from './contact.js';
import { getServiceBySlug } from './servicesData.js';

const svc = getServiceBySlug('ecosistemas');

export const WEB_WA = waLink('Hola, quiero cotizar una página web');

// La página pasa por su propio proceso: cada etapa muestra una parte de la venta.
export const webStages = [
  { id: 'boceto', name: 'Boceto', text: 'Dibujamos el mensaje y el orden, como en esta hoja.' },
  { id: 'wireframe', name: 'Wireframe', text: 'Acomodamos qué va primero, qué va después y dónde se cotiza.' },
  { id: 'mockup', name: 'Mockup', text: 'Lo vestimos con tu marca.' },
  { id: 'final', name: 'Página final', text: 'La construimos rápida y lista para Google. Publicamos, medimos y ajustamos.' },
];

export const webKicker = 'Esto es el boceto de una página. Baja y mira cómo se construye.';

export const webHero = {
  // Renglones fijos: así el texto a mano y el de imprenta ocupan el mismo lugar.
  lines: [['Tu sitio web,'], ['trabajando de'], [null, 'vendedor', ' las'], ['24 horas.']],
  sub: 'Páginas rápidas, hechas a la medida, que convierten visitas en cotizaciones por WhatsApp.',
  cta: 'Cotizar mi sitio',
  box: 'aquí va tu producto',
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

export const webNotes = {
  header: 'Menú limpio: una sola acción visible, cotizar.',
  hero: 'En 5 segundos se entiende qué vendes, para quién y qué hacer.',
  benefits: 'Beneficios, no características: responde "¿y a mí qué me gano?"',
  proof: 'Prueba real: trabajos con nombre, no frases genéricas.',
  pricing: 'Precio a la vista: menos fricción y prospectos más serios.',
};

export const webClose = {
  title: ['¿Armamos ', 'tu página', '?'],
  text: 'Esta empezó como boceto. La tuya sale terminada, publicada y vendiendo.',
  cta: 'Cotizar por WhatsApp',
};
