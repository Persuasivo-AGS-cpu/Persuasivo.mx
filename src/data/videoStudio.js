import { waLink } from './contact.js';

export const VIDEO_WA = waLink('Hola, quiero solicitar un diagnóstico de video para mi empresa');

export const videoHero = {
  kicker: 'Persuasivo · Contenido en video',
  title: ['Videos para que tus clientes entiendan qué vendes y ', 'por qué elegirte.'],
  sub: 'Hacemos los videos de empresas de construcción e industria en Monterrey. Cada mes recibes piezas listas para publicar.',
  cta: 'Solicitar diagnóstico',
  more: 'Ver cómo funciona',
  clip: 'm1c', // pieza que corre en la entrada
};

export const videoTracks = [
  { id: 'lider', tag: 'Líder', title: 'El criterio de quien decide', color: '#E0FF31',
    text: 'Tu director o fundador responde lo que sí pregunta un comprador. Cada respuesta es un video.' },
  { id: 'marca', tag: 'Marca', title: 'La empresa por dentro', color: '#ff9b73',
    text: 'Un recorrido por tu taller u oficinas: manos, herramientas y personas reales.' },
  { id: 'producto', tag: 'Producto', title: 'Verlo en uso', color: '#8ab4ff',
    text: 'Demostraciones y anuncios de unos 20 segundos, con una sola acción: cotizar.' },
];

export const videoMonths = ['Mes 1 · Dar contexto', 'Mes 2 · Resolver dudas', 'Mes 3 · Apoyar la decisión'];

// 12 piezas del ejemplo. `shots`: encuadre de cada toma; `caps`: subtítulos (*resaltado*).
// Para mostrar un video real, agrega src: '/videos/archivo.mp4' y poster: '/videos/archivo.webp'.
export const videoClips = [
  { id: 'm1a', month: 0, track: 'lider', title: 'Qué revisar al elegir',
    shots: ['medio', 'cerca', 'medio'], caps: ['Antes del precio, revisa *tres cosas*.', 'Dónde va, quién la usa y *cuánta gente pasa*.', 'Con esos datos ya puedes *comparar*.'] },
  { id: 'm1b', month: 0, track: 'marca', title: 'Recorrido por el taller',
    shots: ['taller', 'chispas', 'revision'], caps: ['Aquí empieza *cada puerta*.', 'Se corta, se arma *y se revisa*.', 'Así sale *del taller*.'] },
  { id: 'm1c', month: 0, track: 'producto', title: 'Demostración del producto',
    shots: ['cerrada', 'barra', 'abierta'], caps: ['Una puerta *de emergencia*.', 'Empujas la barra, *sin girar nada*.', 'Y la salida *queda libre*.'] },
  { id: 'm1d', month: 0, track: 'producto', title: 'Anuncio: qué datos enviar para cotizar', ad: true,
    shots: ['cerrada', 'medidas', 'abierta'], caps: ['¿Vas a cotizar *una puerta*?', 'Manda medidas, *fotos y ubicación*.', 'Con eso *empezamos*.'] },
  { id: 'm2a', month: 1, track: 'lider', title: 'Preguntas frecuentes de especificación',
    shots: ['cerca', 'medio', 'cerca'], caps: ['Nos preguntan: *¿qué va en el plano?*', 'Medidas, herrajes y *hacia dónde abre*.', 'Si tienes dudas, *pregunta antes*.'] },
  { id: 'm2b', month: 1, track: 'lider', title: 'Errores comunes',
    shots: ['medio', 'cerca', 'medio'], caps: ['Un error común: *medir solo el hueco*.', 'También cuenta *hacia dónde abre*.', 'Revísalo *antes de fabricar*.'] },
  { id: 'm2c', month: 1, track: 'marca', title: 'Qué considera el equipo antes de instalar',
    shots: ['taller', 'revision', 'taller'], caps: ['Antes de instalar, *vemos cada pieza*.', 'Que todo esté *completo*.', 'Después *va a la obra*.'] },
  { id: 'm2d', month: 1, track: 'producto', title: 'Demostración de un herraje',
    shots: ['toma', 'barra', 'abierta'], caps: ['Esta es *la barra*.', 'La presionas y *se libera el cierre*.', 'Un movimiento, *puerta abierta*.'] },
  { id: 'm3a', month: 2, track: 'lider', title: 'Cómo compara opciones el arquitecto',
    shots: ['cerca', 'medio', 'cerca'], caps: ['Dos puertas *se ven iguales*.', 'Pide ficha, *tiempos e instalación*.', 'Ahí se nota *la diferencia*.'] },
  { id: 'm3b', month: 2, track: 'marca', title: 'Del levantamiento a la instalación',
    shots: ['taller', 'chispas', 'taller'], caps: ['Primero, *las medidas*.', 'Después, *la fabricación*.', 'Y al final, *la instalación*.'] },
  { id: 'm3c', month: 2, track: 'marca', title: 'Revisión previa a la entrega',
    shots: ['revision', 'taller', 'revision'], caps: ['Antes de entregar, *la probamos*.', 'Abre, cierra y *vuelve a abrir*.', 'Ya está *revisada*.'] },
  { id: 'm3d', month: 2, track: 'producto', title: 'Anuncio de la solución', ad: true,
    shots: ['cerrada', 'barra', 'abierta'], caps: ['¿Tu obra lleva *salida de emergencia*?', 'Te ayudamos a *elegir la puerta*.', 'Cuéntanos *de tu proyecto*.'] },
];

export const videoExample = {
  title: 'Ejemplo: fabricante de puertas de emergencia.',
  text: 'Caso ilustrativo con el paquete Starter: 12 videos en tres meses. Toca cualquiera para ver su guion.',
};

export const videoProcess = {
  title: 'De la idea al video.',
  text: 'Una misma toma, en los cuatro pasos por los que pasa antes de llegar a ti.',
  notes: [
    ['Qué queremos', 'Que sepan cómo se usa'],
    ['Para quién', 'Arquitectos y compradores'],
    ['Qué enseñamos', 'La barra y la salida libre'],
    ['Quién aprueba', 'Dirección comercial'],
  ],
  board: 'La mano empuja la barra. Se oye el cierre.',
};

export const videoSteps = [
  ['01', 'Diagnóstico', 'Acordamos qué quieres lograr, a quién le hablas, dónde vas a publicar y quién aprueba.'],
  ['02', 'Preproducción', 'Escribimos el guion y dibujamos las tomas. Sabes qué se va a grabar, dónde y cuándo.'],
  ['03', 'Rodaje', 'Grabamos varias piezas en la misma sesión para ocupar menos de tu tiempo. Cuidamos audio y respaldos.'],
  ['04', 'Edición y entrega', 'Recibes las piezas terminadas y con subtítulos. Incluye una ronda de ajustes.'],
];

// La toma que se transforma en la sección del proceso.
export const videoTake = {
  title: 'Demostración del producto', track: 'producto',
  shots: ['toma', 'barra', 'abierta'],
  caps: ['Empujas *la barra*.', 'Sin girar *nada*.', 'Y la salida *queda libre*.'],
};

export const videoPlans = [
  { name: 'Starter', n: 4, text: 'quieres explicar una solución o presentar a tu fundador.' },
  { name: 'Brand Authority', n: 8, text: 'quieres combinar dos temas, como la voz de tu líder y tu producto en uso.' },
  { name: 'Brand Expert', n: 12, text: 'tienes varios productos o quieres publicar más seguido.' },
];

export const videoPlansNote = 'En el diagnóstico te recomendamos un volumen y recibes una propuesta con inversión y calendario.';

export const videoFactors = [
  ['Volumen', 'Cuántos videos recibes cada mes.'],
  ['Rodaje', 'Cuántas jornadas y lugares hay que grabar.'],
  ['Edición', 'Duración, animaciones y versiones de cada pieza.'],
];

export const videoFaq = [
  ['¿Y si me da pena salir a cámara?', 'A casi todos nos pasa. Preparamos contigo una guía de preguntas, así que no tienes que memorizar un texto. Si prefieres no salir, podemos enfocarnos en tu taller, tu equipo y tu producto.'],
  ['¿Qué cuenta como un video?', 'Una pieza terminada, con el guion y el formato que acordamos. Si necesitas otro encuadre, idioma o duración, la propuesta te dice cuántas versiones incluye.'],
  ['¿Cuánto dura el compromiso?', 'Empezamos con tres meses para ver cómo responde tu público. También hay opción de seis meses, con un segundo bloque de rodaje.'],
  ['¿Cuánto cuesta?', 'Depende del volumen mensual, las jornadas de rodaje y la edición. En el diagnóstico te recomendamos un volumen y recibes una propuesta con inversión y calendario.'],
  ['¿Ustedes publican los videos?', 'Entregamos las piezas listas para tu calendario. Si quieres que también publiquemos, respondamos comentarios o hagamos anuncios, se agrega como servicio adicional.'],
];

export const videoCta = {
  title: 'Empieza con tres ideas de video para tu empresa.',
  text: 'En el diagnóstico te mostramos tres ideas ligadas a tu negocio y te decimos cuántos videos al mes te convienen.',
  button: 'Solicitar diagnóstico',
};
