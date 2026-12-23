import { waLink } from './contact.js';

export const WEB_WA = waLink('Hola, quiero cotizar una página web');

export const webHero = {
  kicker: 'Persuasivo · Desarrollo web',
  title: 'Tu sitio web, trabajando de vendedor las 24 horas.',
  sub: 'Páginas rápidas y hechas a la medida, para que quien te visita entienda qué vendes y te escriba.',
  price: 'Desde $35,000 MXN.',
  cta: 'Cotizar mi sitio',
  more: 'Ver páginas en línea',
};

export const webSteps = [
  { title: 'Boceto', text: 'Dibujamos la estructura y el mensaje. Cambiar una idea aquí cuesta un borrador.' },
  { title: 'Diseño', text: 'Le ponemos tu marca: letras, colores e imágenes.' },
  { title: 'Desarrollo', text: 'La programamos desde cero, para que cargue rápido y Google la pueda leer.' },
  { title: 'Lanzamiento', text: 'La publicamos y ajustamos con lo que hacen tus visitantes.' },
];

// Página inventada que se transforma en la entrada. No es un cliente.
export const webMock = {
  brand: 'nogal', nav: ['Cocinas', 'Proyectos', 'Contacto'], cta: 'Cotizar',
  title: 'Cocinas hechas para tu casa.', sub: 'Las medimos, fabricamos e instalamos en Monterrey.',
  button: 'Cotiza por WhatsApp',
  cards: ['Medimos tu espacio', 'Eliges los acabados', 'La instalamos'],
  message: 'Hola, quiero cotizar una cocina.',
};

// `shot`: captura de la página publicada (public/showcase). Se renuevan a mano cuando el sitio cambia.
export const webProof = {
  title: 'Estas ya están en línea.',
  text: 'Capturas de las páginas publicadas. Entra y pruébalas en tu celular.',
  items: [
    { slug: 'monterrey-juridico', shot: '/showcase/web-monterrey.webp' },
    { slug: 'edificio-elypse', shot: '/showcase/web-elypse.webp' },
    { slug: 'renters-mx', shot: '/showcase/web-renters.webp' },
  ],
};

export const webAnatomy = {
  title: 'Cada parte tiene un trabajo.',
  text: 'Así lo resolvimos en la página de Edificio Elypse.',
  shot: '/showcase/web-elypse-cel.webp',
  alt: 'Página de Edificio Elypse en un celular: titular, descripción y cuatro opciones para elegir',
  notes: [
    { at: 30, title: 'Dice qué es y dónde está.', text: 'Quien entra sabe en segundos si es lo que busca.' },
    { at: 68, title: 'Pregunta y te lleva.', text: 'Eliges una opción y llegas a lo que necesitas, sin buscar en el menú.' },
    { at: 94.6, title: 'WhatsApp siempre a la mano.', text: 'El contacto acompaña toda la visita.' },
  ],
};

export const webPlans = [
  { name: 'Landing', what: 'Una sola página para una sola acción', price: '$35,000', time: '2 a 3 semanas', wa: WEB_WA,
    fit: 'Para lanzar un servicio o recibir a quien llega de tus anuncios.',
    items: ['Textos y diseño', 'Preparada para Google', 'Botón a WhatsApp o a tu sistema de clientes'] },
  { name: 'Sitio corporativo', what: 'Varias páginas para toda tu empresa', price: '$75,000', time: '4 a 6 semanas', wa: waLink('Hola, quiero cotizar un sitio corporativo'),
    fit: 'Para explicar varios servicios y presentar a tu empresa completa.',
    items: ['Todo lo de la landing', 'Servicios, nosotros y contacto', 'Conexión con sistema de clientes, pagos y medición'] },
];

export const webFaq = [
  ['¿De qué depende el precio?', 'Del número de páginas, de qué tan complejo es el diseño y de lo que haya que conectar, como pagos o tu sistema de clientes. Una landing empieza en $35,000 MXN y un sitio corporativo en $75,000 MXN.'],
  ['¿Cuánto tarda?', 'Una landing, de 2 a 3 semanas. Un sitio corporativo, de 4 a 6. Incluye estrategia, textos, diseño, desarrollo y preparación para Google.'],
  ['¿Usan WordPress o plantillas?', 'No. Programamos cada sitio desde cero con React, Next.js o Vite, para que cargue rápido y tenga solo lo que necesitas.'],
];
