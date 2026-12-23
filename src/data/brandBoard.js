import { waLink } from './contact.js';

export const DEFAULT_NAME = 'Tu empresa';
export const brandWa = (name, look) => waLink(name === DEFAULT_NAME
  ? 'Hola, me interesa branding para mi empresa'
  : `Hola, me interesa branding para ${name}. De los ejemplos me gustó el estilo “${look.name}”.`);

export const brandHero = {
  kicker: 'Persuasivo · Branding',
  title: ['Una marca que se recuerda y ', 'se elige.'],
  sub: 'Logotipo, mensaje, voz y manual para que tu empresa se reconozca en todos lados.',
  cta: 'Pedir un diagnóstico',
  label: 'Escribe el nombre de tu empresa', pick: 'Elige un carácter',
  note: 'Es un ejemplo automático. Tu marca de verdad empieza por conocerte.',
};

// Tres caracteres de muestra. Si cambias una letra (font), mide de nuevo su tabla de anchos en BbLockup.jsx.
export const brandLooks = [
  { id: 'firme', name: 'Firme', font: "'DM Sans', sans-serif", weight: 800, upper: true,
    main: '#1b1d21', accent: '#ff6a2b', soft: '#dfe4e7' },
  { id: 'elegante', name: 'Elegante', font: "'Instrument Serif', serif", weight: 400,
    main: '#1d4037', accent: '#d3ab5e', soft: '#dbe7dc' },
  { id: 'cercana', name: 'Cercana', font: "'Caveat', cursive", weight: 700,
    main: '#7a1f45', accent: '#ffbd3d', soft: '#ffdccf' },
];

export const brandVoice = {
  title: 'También se nota cuando hablas.',
  text: 'El mismo mensaje cambia según el carácter de tu marca. Elige una situación.',
  plain: 'Lo que manda cualquiera', own: 'Lo que manda',
  items: [
    { id: 'cotizar', name: 'Mandas una cotización', plain: 'Estimado cliente, adjunto encontrará la cotización solicitada. Quedamos a sus órdenes.',
      firme: 'Aquí está tu cotización: precio, fecha y qué incluye. Cuando la apruebes, arrancamos.',
      elegante: 'Preparamos tu propuesta con cada detalle que nos contaste. Léela con calma y la ajustamos juntos.',
      cercana: '¡Ya está tu cotización! Si algo no te queda claro, márcanos y la vemos juntos.' },
    { id: 'retraso', name: 'Avisas de un retraso', plain: 'Lamentamos los inconvenientes ocasionados por causas ajenas a nuestra empresa.',
      firme: 'Tu pedido llega el jueves, no el martes. Fue error nuestro y ya lo corregimos.',
      elegante: 'Tu entrega se mueve al jueves. Preferimos avisarte hoy y entregarla como debe ser.',
      cercana: 'Te quedamos mal: tu pedido llega el jueves. ¿Te sirve ese día o buscamos otro?' },
    { id: 'publicar', name: 'Pones un anuncio', plain: 'Somos una empresa líder comprometida con la calidad y el servicio.',
      firme: 'Lo que prometemos, lo ponemos por escrito.',
      elegante: 'Hay detalles que nadie nota. Hasta que faltan.',
      cercana: 'Aquí te contestamos por tu nombre.' },
  ],
};

export const brandSteps = {
  title: 'Primero las preguntas. Después el logo.',
  items: [
    ['Descubrimiento', 'Entendemos tu negocio, tu mercado y a tus clientes.'],
    ['Estrategia', 'Definimos qué te distingue, qué cuentas y con qué personalidad.'],
    ['Identidad', 'Diseñamos cómo se ve y cómo habla tu marca.'],
    ['Entrega', 'Recibes el manual, los archivos y las piezas listas para usar.'],
  ],
  questions: ['¿Quién eres?', '¿A quién le vendes?', '¿Por qué tú?'],
};

export const brandIncluded = {
  title: 'Todo queda en un manual.',
  text: 'Para que tu equipo, tu imprenta y tus proveedores usen la marca igual, sin tener que preguntarte.',
  cover: 'Manual de marca',
  items: [
    ['Posicionamiento', 'Quién eres, a quién le hablas y qué te hace distinto.'],
    ['Historia y mensajes', 'Lo que cuentas de tu empresa y las frases para contarlo.'],
    ['Logotipo', 'El logo, sus versiones y cómo usarlas.'],
    ['Colores y letras', 'Los que se repiten hasta que la gente los reconoce.'],
    ['Voz', 'Cómo hablas en redes, en tu página, en propuestas y al vender.'],
    ['Aplicaciones', 'Papelería, redes, presentaciones y página web con tu marca.'],
  ],
};

export const brandCases = { title: 'Marcas con las que hemos trabajado.', slugs: ['alasador', 'plei-fun', 'renters-mx'] };

export const brandFaq = [
  ['¿Cuánto cuesta y cuánto tarda?', 'Depende de si empezamos desde cero, rediseñamos lo que tienes o solo trabajamos el mensaje. Después del diagnóstico recibes una propuesta con precio y calendario.'],
  ['¿Pueden rediseñar una marca que ya existe?', 'Sí. Vemos qué conservar y qué cambiar para que tus clientes te sigan reconociendo.'],
  ['¿Necesito también una página web?', 'No es obligatorio. Si la necesitas, podemos hacer la marca y la página en un solo proyecto.', ['/servicios/desarrollo-web', 'Ver desarrollo web']],
];

export const brandCta = {
  title: ['Esto tardó unos segundos.', 'La de verdad empieza por conocerte.'],
  text: 'En el diagnóstico vemos cómo está tu marca hoy y qué le hace falta.',
};
