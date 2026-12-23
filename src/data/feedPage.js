import { waLink } from './contact.js';

export const FEED_WA = waLink('Hola, quiero un diagnóstico de mis redes sociales');

export const feedHero = {
  kicker: 'Persuasivo · Redes sociales y textos',
  title: 'Si suenas igual que todos, te cobrarán como a todos.',
  sub: 'Escribimos, diseñamos y publicamos tus redes para que se note qué haces distinto.',
  cta: 'Solicitar diagnóstico',
  more: 'Ver un mes de ejemplo',
  price: 'Desde $12,000 MXN al mes.',
};

export const feedModes = {
  antes: { label: 'Como todos', hint: 'Cambia el giro: las publicaciones siguen diciendo lo mismo.' },
  despues: { label: 'Con voz propia', hint: 'Cambia el giro: ahora cambia lo que dice y cómo se ve.' },
};

// Lo que publica cualquiera. Es igual para los tres giros a propósito.
export const feedGeneric = {
  tiles: ['¡Feliz lunes!', 'Somos líderes', 'Calidad y servicio', '¡Contáctanos!', 'El éxito es un viaje', '¡PROMOCIÓN!', 'Personal calificado', 'Visítanos', 'Gracias por su preferencia'],
  post: ['Somos líderes en el ramo.', 'Contamos con personal altamente calificado, calidad y el mejor servicio.', '¡Contáctanos!'],
};

// Publicaciones de ejemplo, no de clientes. `t`: tipo; `x`: texto de la imagen; `c`: texto que la acompaña.
// `long` es la versión reescrita de feedGeneric.post, renglón por renglón.
export const feedSectors = [
  {
    id: 'obra', name: 'Constructora', user: 'tu.constructora',
    long: ['Te dieron tres presupuestos y el más barato te hace ruido.', 'Pregunta qué no incluye: permisos, acabados, limpieza.', 'Mándanos el tuyo y te decimos qué preguntar.'],
    posts: [
      { t: 'educa', x: '3 preguntas antes de firmar tu obra', c: 'Qué incluye el precio, quién supervisa y qué pasa si cambias algo. Pide las respuestas por escrito.' },
      { t: 'equipo', x: 'Quién revisa tu obra', c: 'Recorre cada avance y anota lo que falta. Si algo no quedó, se corrige antes de seguir.' },
      { t: 'pregunta', x: '¿Remodelar o construir?', c: 'Depende de la estructura, no solo del gusto. ¿Tú qué tienes hoy? Cuéntanos.' },
      { t: 'opina', x: 'El precio más bajo también se paga', c: 'A veces se paga después, en lo que no venía incluido. Compara alcances, no solo totales.' },
      { t: 'caso', x: 'De terreno a oficina', c: 'El recorrido completo: el terreno vacío, los avances y el día de la entrega.' },
      { t: 'educa', x: '¿Qué es obra negra?', c: 'Muros, losas e instalaciones, todavía sin acabados. Saberlo te ayuda a comparar presupuestos.' },
      { t: 'opina', x: 'Un plano claro evita pleitos', c: 'Lo que no está dibujado, cada quien se lo imagina distinto.' },
      { t: 'pregunta', x: '¿Qué cambiarías de tu casa?', c: 'Una sola cosa. Te leemos en los comentarios.' },
      { t: 'equipo', x: '6:50 a. m. Empieza el día', c: 'Antes de la primera mezcla, el equipo revisa herramienta y pendientes.' },
    ],
  },
  {
    id: 'legal', name: 'Despacho legal', user: 'tu.despacho',
    long: ['Te urge rentar y el contrato trae doce páginas.', 'Empieza por tres partes: duración, depósito y salida anticipada.', '¿Tienes uno a la mano? Mándanos tu duda.'],
    posts: [
      { t: 'educa', x: 'Antes de rentar, lee esta cláusula', c: 'La de salida anticipada. Ahí dice qué pasa si alguien se va antes de tiempo.' },
      { t: 'opina', x: 'Un buen contrato se entiende', c: 'Si alguien te lo tiene que traducir, todavía se puede escribir mejor.' },
      { t: 'pregunta', x: '¿Firmaste sin leer?', c: 'No eres la única persona. ¿Qué documento te gustaría que explicáramos?' },
      { t: 'equipo', x: 'Con quién vas a hablar', c: 'Te presentamos a quien lleva tu asunto, para que sepas a quién llamar.' },
      { t: 'caso', x: 'Del desacuerdo al convenio', c: 'El proceso paso a paso, sin nombres ni datos del cliente.' },
      { t: 'educa', x: 'Qué llevar a tu primera cita', c: 'Una identificación, los documentos que tengas y tus dudas anotadas.' },
      { t: 'pregunta', x: '¿Qué duda legal te da pena?', c: 'Mándala por mensaje. La explicamos en general, sin decir quién preguntó.' },
      { t: 'equipo', x: 'Así preparamos tu caso', c: 'Leemos todo, ordenamos fechas y te decimos qué falta.' },
      { t: 'opina', x: 'Pregunta antes de firmar', c: 'Una duda a tiempo se resuelve platicando.' },
    ],
  },
  {
    id: 'dental', name: 'Clínica dental', user: 'tu.clinica',
    long: ['Llevas meses posponiendo la cita.', 'La primera visita es para platicar, revisar y explicarte.', 'Escríbenos qué te preocupa y te decimos cómo empezar.'],
    posts: [
      { t: 'pregunta', x: '¿Te da miedo el dentista?', c: 'Dinos antes de empezar. Vamos paso a paso y puedes pedir una pausa.' },
      { t: 'educa', x: 'Qué pasa en tu primera visita', c: 'Platicamos, revisamos y te explicamos lo que vemos. Después decides.' },
      { t: 'equipo', x: 'Ella te recibe', c: 'Te ayuda con tu cita y con tus dudas desde el primer mensaje.' },
      { t: 'educa', x: '¿Te sangran las encías?', c: 'No lo dejes pasar. Agenda una valoración para saber la causa.' },
      { t: 'caso', x: 'Volver a morder una manzana', c: 'Un tratamiento contado de la primera cita a la última, con permiso del paciente.' },
      { t: 'opina', x: 'Primero sana, luego blanca', c: 'El color cambia de persona a persona. Empezamos por la salud.' },
      { t: 'equipo', x: 'Así cuidamos el material', c: 'Te enseñamos cómo se limpia y se guarda antes de tu cita.' },
      { t: 'opina', x: 'Explicar también es atender', c: 'Si sales con dudas, la consulta no ha terminado.' },
      { t: 'pregunta', x: '¿Y tu última limpieza?', c: 'Si no te acuerdas, ya es buen momento para preguntar.' },
    ],
  },
];

export const feedRewrite = {
  title: 'El mismo mensaje, escrito para que te lean.',
  notes: ['Empieza con algo que tu cliente ya vivió.', 'Le da algo útil, aunque todavía no compre.', 'Pide una sola cosa, fácil de hacer.'],
};

export const feedCalendar = {
  title: 'Así se ve un mes.',
  text: 'Toca un día para ver la publicación. Es un ejemplo: la frecuencia depende de tus redes y de lo que quieres lograr.',
  weeks: 4,
  dayHeads: ['L', 'M', 'M', 'J', 'V'],
  dayNames: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'],
  slots: [0, 2, 4, 6, 8, 10, 12, 16, 19], // día (0–19) de cada una de las nueve publicaciones
  types: [
    { id: 'educa', label: 'Educa', desc: 'Enseña algo útil a tu cliente.' },
    { id: 'caso', label: 'Caso', desc: 'Cuenta un trabajo terminado.' },
    { id: 'opina', label: 'Opina', desc: 'Dice lo que piensas de tu oficio.' },
    { id: 'equipo', label: 'Equipo', desc: 'Presenta a las personas reales.' },
    { id: 'pregunta', label: 'Pregunta', desc: 'Abre conversación.' },
  ],
};

export const feedIncluded = {
  title: 'Qué hacemos cada mes.',
  items: [
    ['Estrategia', 'De qué vas a hablar, a quién y en qué redes.'],
    ['Voz de marca', 'Cómo suenas, qué dices y qué no.'],
    ['Textos', 'Lo que va en la imagen y lo que la acompaña.'],
    ['Diseño', 'Un estilo propio para que reconozcan tus publicaciones.'],
    ['Calendario', 'Los temas del mes, ordenados por día.'],
    ['Publicación', 'Subimos el contenido a tus redes, incluido LinkedIn si te conviene.'],
  ],
};

export const feedPoll = {
  question: '¿Qué te frena en redes?',
  options: [
    { label: 'No tengo tiempo', answer: 'Hacemos los textos, el diseño y la publicación. De ti necesitamos una sesión inicial para conocer tu negocio.' },
    { label: 'No sé qué publicar', answer: 'Armamos un calendario con los temas del mes. Salen de lo que te preguntan tus clientes.' },
    { label: 'Publico y no pasa nada', answer: 'Revisamos qué estás diciendo y a quién. Muchas veces el problema es el mensaje, no la cantidad.' },
  ],
};

export const feedStories = {
  title: 'Proyectos de redes y mensaje',
  slugs: ['manifiesto-marca', 'arquitectura-visual', 'sistema-liderazgo'],
};

export const feedComments = {
  title: 'Lo que más nos preguntan.',
  items: [
    ['¿Cuánto cuesta?', 'Desde $12,000 MXN al mes. Incluye estrategia, diseño, textos y publicación. El total depende de cuántas redes manejes y cada cuánto publiques.'],
    ['¿Ustedes escriben o yo mando el contenido?', 'Nosotros escribimos y diseñamos todo. Solo necesitamos una sesión inicial para entender tu negocio, tu voz y lo que quieres lograr.'],
    ['¿Qué resultados puedo esperar?', 'Que quien te escriba ya entienda qué vendes, para quién y por qué cuesta lo que cuesta. Al inicio acordamos contigo qué vamos a medir; no prometemos un porcentaje.'],
  ],
};

export const feedCta = {
  title: 'Empieza por saber cómo suenas hoy.',
  steps: [
    ['Nos escribes', 'Pides tu diagnóstico por WhatsApp.'],
    ['Platicamos', 'Entendemos tu negocio, tu voz y lo que quieres lograr.'],
    ['Recibes tu calendario', 'Con los textos y diseños del mes.'],
  ],
  price: 'Desde $12,000 MXN al mes',
  priceNote: 'Con estrategia, diseño, textos y publicación.',
  button: 'Solicitar diagnóstico',
};
