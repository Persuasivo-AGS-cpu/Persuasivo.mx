import { homeServices } from './homeServices.js';

export const paperMasthead = {
  name: 'Persuasivo',
  tagline: 'Diario de los negocios que crecen en internet',
  place: 'Monterrey, N.L.',
  founded: 'Fundado en 2022',
  price: 'Precio del ejemplar: diagnóstico gratuito',
};

// Fecha de la edición en vivo (zona horaria de Monterrey para no adelantar el día).
export const formatEdition = (d = new Date()) => {
  const s = new Intl.DateTimeFormat('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Monterrey',
  }).format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export const paperTicker = {
  label: 'Última hora',
  pause: 'Pausar noticias',
  play: 'Reanudar noticias',
  items: [
    'Trabajas directo con quien hace el trabajo',
    'Diagnóstico gratuito de 30 minutos',
    'Respuesta en menos de 24 horas',
    'Clientes en Monterrey, CDMX, Houston y Austin',
  ],
};

export const paperHead = {
  kicker: 'Quién está detrás',
  title: ['Soy Abraham Garza. ', 'Aquí hablas con quien hace tu proyecto.'],
  deck: 'Desde 2022 hago páginas web, marcas, videos y anuncios para negocios que necesitan que los entiendan y los elijan.',
  byline: 'Persuasivo, agencia de marketing digital · Monterrey, N.L.',
  photo: {
    src: '/nosotros/abraham-garza.webp',
    alt: 'Abraham Garza, fundador de Persuasivo',
    caption: 'Abraham Garza, fundador de Persuasivo, en Monterrey.',
  },
  body: [
    'Persuasivo nació en Monterrey con una idea sencilla: que el dueño de un negocio pueda hablar con la persona que va a hacer su página, su marca o su campaña.',
    'Por eso trabajamos con pocos clientes a la vez. Primero entendemos qué vendes y a quién. Después decidimos juntos qué vale la pena hacer y qué no.',
  ],
};

export const paperStats = [
  ['2022', 'Año de inicio'],
  ['5', 'Servicios'],
  ['30 min', 'Diagnóstico gratis'],
  ['MX + USA', 'Cobertura'],
];

// Índice de la edición: los 5 servicios, con "página" ficticia.
export const paperIndex = {
  title: 'Qué hacemos',
  items: homeServices.map((s, i) => ({ ...s, page: i + 2 })),
};

// Respuestas en primera persona: las aprueba Abraham antes de publicarse.
export const paperInterview = {
  label: 'La entrevista',
  title: 'Cuatro preguntas al fundador',
  items: [
    ['¿Por qué empezaste Persuasivo?', 'Porque vi demasiadas agencias vendiendo humo: promesas grandes, reportes bonitos y resultados que nadie podía explicar.'],
    ['¿Qué haces distinto?', 'Menos clientes y más atención. No toco un anuncio ni escribo una línea de código sin entender tu negocio y a tu cliente.'],
    ['¿Con quién voy a hablar?', 'Con quien hace el trabajo. No hay cuentas que solo coordinan y facturan.'],
    ['¿Cómo sé si funciona?', 'Acordamos qué vamos a medir desde el primer día. Sabes qué se hizo, por qué y qué sigue, sin tecnicismos.'],
  ],
  quote: 'Cada peso debería tener una razón y un destino claro.',
};

export const paperPrice = {
  title: 'Aviso',
  text: 'El diagnóstico es gratis y dura 30 minutos.',
  button: 'Pedir el mío',
};

// Notas de proyectos: el titular cuenta algo que se puede ver en cada sitio.
export const paperNews = {
  title: 'Proyectos en primera plana',
  all: 'Ver todos los proyectos',
  items: [
    { slug: 'alasador', head: 'Una calculadora dice cuántas alitas llevar a la carne asada' },
    { slug: 'plei-fun', head: 'Niños juegan sin anuncios y sus papás respiran tranquilos' },
    { slug: 'monterrey-juridico', head: 'Un test de seis preguntas llega antes que la llamada difícil' },
    { slug: 'edificio-elypse', head: 'Un edificio pregunta primero qué estás buscando' },
    { slug: 'grupo-aph', head: 'Un catálogo industrial que empieza por la obra' },
    { slug: 'renters-mx', head: 'Propietarios y asesores, cada quien con su propio botón' },
  ],
};

export const paperMethod = {
  title: 'Cómo trabajamos',
  items: [
    ['01', 'Diagnóstico', 'Revisamos qué tienes hoy, contra quién compites y qué frena a tus clientes. Es gratis y no te compromete a nada.'],
    ['02', 'Plan', 'Definimos qué se hace, en qué orden y con qué presupuesto, antes de diseñar o publicar.'],
    ['03', 'Trabajo y ajuste', 'Lo hacemos, medimos lo que acordamos y ajustamos. Se queda lo que funciona; lo demás se corta.'],
  ],
};

export const paperClassified = {
  label: 'Clasificados · Servicios profesionales',
  title: ['¿Tu negocio debería ', 'facturar más?'],
  text: 'Empieza con un diagnóstico gratuito de 30 minutos. Sin presión. Sin venderte nada que no necesitas.',
  button: 'Agendar diagnóstico',
  note: 'Respuesta en menos de 24 horas',
  print: 'Impreso en Monterrey, N.L.',
};
