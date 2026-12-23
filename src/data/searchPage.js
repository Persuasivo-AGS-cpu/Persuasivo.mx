import { waLink } from './contact.js';

export const adWa = ({ what, where }) => waLink(`Hola, mi negocio es de ${what} en ${where}. Quiero una auditoría de mis anuncios.`);

export const adsHero = {
  kicker: 'Persuasivo · Google Ads y Meta Ads en Monterrey',
  title: ['Aparece cuando te buscan.', 'Y antes de que te busquen.'],
  sub: 'Escribe qué vendes y mira cómo se vería tu anuncio.',
  what: '¿Qué vendes?', where: '¿Dónde?', try: 'O prueba con:',
  cta: 'Pedir una auditoría',
  note: 'Revisamos tus anuncios actuales para ver dónde se te va el dinero.',
};

// Giros de muestra: `scene` es el dibujo del anuncio en Instagram. Ninguno es un cliente.
export const adPresets = [
  { what: 'puertas industriales', where: 'Monterrey', scene: 'bodega',
    desc: 'Instalación y reparación para bodegas y naves. Mándanos una foto por WhatsApp y te orientamos.',
    hook: 'Esa puerta que se atora también te cuesta.', caption: 'Mándanos una foto de tu puerta y te decimos si se repara o se cambia.' },
  { what: 'dentista', where: 'San Pedro', scene: 'diente',
    desc: 'Agenda tu revisión por WhatsApp y elige el horario que te acomode.',
    hook: 'Ir al dentista puede ser así de tranquilo.', caption: 'Escríbenos, cuéntanos qué necesitas y elige tu horario.' },
  { what: 'renta de oficinas', where: 'Monterrey', scene: 'oficina',
    desc: 'Oficinas privadas listas para trabajar. Agenda una visita y conócelas.',
    hook: 'Tu empresa ya no cabe en el comedor.', caption: 'Ven a conocer tu próxima oficina. Agenda la visita por WhatsApp.' },
];

// Para cualquier otro giro: frases que funcionan sin importar género ni número.
export const buildAd = (what, where) => {
  const w = what.trim() || adPresets[0].what;
  const c = where.trim() || adPresets[0].where;
  const preset = adPresets.find((p) => p.what === w.toLowerCase());
  return {
    scene: 'local', desc: 'Cuéntanos qué necesitas y pide tu cotización por WhatsApp.',
    hook: `Antes de elegir ${w}, pregunta esto.`, caption: 'Te mandamos por WhatsApp lo que conviene preguntar antes de cotizar.',
    ...preset, what: w, where: c,
  };
};

export const adFilter = {
  title: 'El clic es apenas el principio.',
  text: 'Antes de llegar a tu equipo, la persona contesta un par de preguntas. Así hablas primero con quien está listo. Contéstalas como si fueras tu cliente.',
  when: { q: '¿Para cuándo lo necesitas?', options: [['Esta semana', 'Lo necesito esta semana'], ['Este mes', 'Lo necesito este mes'], ['Solo estoy viendo', 'Por ahora solo estoy viendo opciones']] },
  budget: { q: '¿Ya tienes presupuesto?', options: [['Sí', 'ya tengo presupuesto'], ['Todavía no', 'todavía no tengo presupuesto']] },
  results: {
    listo: ['Pasa directo a ventas', 'Tiene fecha y presupuesto. Tu equipo le contesta primero.'],
    casi: ['Te llega con un aviso', 'Le urge, pero falta hablar de presupuesto. Tu equipo ya lo sabe antes de escribirle.'],
    viendo: ['Se queda en seguimiento', 'Todavía no compra. Le volvemos a mostrar tus anuncios para que te recuerde.'],
  },
};

export const adCompare = {
  title: 'Dos lugares, dos momentos.',
  items: [
    { name: 'Google Ads', head: 'Ya te están buscando.', rows: [
      ['A quién llega', 'A quien escribe en Google lo que tú vendes.'],
      ['Qué hacemos', 'Elegimos las búsquedas, escribimos los anuncios y preparamos la página a la que llegan.'],
      ['Te conviene si', 'La gente ya sabe que necesita lo que ofreces.'],
      ['Inversión', 'Se cotiza en el diagnóstico, según tu mercado y las búsquedas.'],
    ] },
    { name: 'Meta Ads', head: 'Todavía no te conocen.', rows: [
      ['A quién llega', 'A personas en Facebook e Instagram con el perfil para comprarte.'],
      ['Qué hacemos', 'Probamos distintas imágenes y mensajes, y volvemos a mostrarlos a quien ya se interesó.'],
      ['Te conviene si', 'Tu cliente no sabe que existes o hay que mostrarle por qué elegirte.'],
      ['Inversión', 'Desde $15,000 MXN al mes por el manejo, más lo que inviertas en anuncios.'],
    ] },
  ],
  both: 'En los dos medimos llamadas, citas y cotizaciones, no clics. Y tienes un tablero para ver cómo van.',
};

export const adTimeline = {
  title: 'Qué esperar los primeros 60 días.',
  text: 'Así suele avanzar una campaña en Meta Ads. Cada negocio y cada mercado cambian.',
  steps: [
    { at: 'Antes de empezar', title: 'Auditoría', text: 'Revisamos lo que ya tienes y definimos juntos cuánto invertir en anuncios.' },
    { at: 'Semanas 2 y 3', title: 'Primeros contactos', text: 'Suelen llegar las primeras personas interesadas.' },
    { at: 'Días 30 a 60', title: 'Costo más estable', text: 'Con más datos, el costo por contacto se estabiliza y podemos decidir si conviene invertir más.' },
  ],
};

export const adCases = { title: 'Sitios web que hemos hecho.', slugs: ['grupo-aph', 'renters-mx', 'edificio-elypse', 'monterrey-juridico'] };

export const adFaq = [
  ['¿Cuánto cuesta?', 'El manejo de Meta Ads empieza en $15,000 MXN al mes. Aparte va el presupuesto para los anuncios, que definimos juntos en el diagnóstico según cuántos clientes buscas. Google Ads se cotiza en el diagnóstico.'],
  ['¿Empiezo con Google o con Meta?', 'Si la gente ya busca lo que vendes, Google suele ser el primer paso. Si todavía no te conocen, Meta ayuda a que te descubran. También se pueden combinar.'],
  ['¿Necesito una página web?', 'Para Google Ads, sí conviene una página hecha para que te escriban. Si no la tienes, la podemos hacer.', ['/servicios/desarrollo-web', 'Ver desarrollo web']],
  ['¿Qué miden?', 'Las llamadas, citas y cotizaciones que llegan por tus anuncios. Los “me gusta” no pagan la nómina.'],
];

export const adCta = { title: 'Veamos dónde se te va el dinero.', text: 'Revisamos tus anuncios y te decimos qué cambiaríamos. Si todavía no te anuncias, vemos por dónde empezar.', cta: 'Pedir una auditoría' };
