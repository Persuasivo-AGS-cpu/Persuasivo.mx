// Páginas por sector. Cada detalle es una parte real del sitio publicado del proyecto indicado.
// Los precios son los mismos de las páginas de servicio: si cambian allá, cambiarlos aquí.
const web = { name: 'Página web', path: '/servicios/desarrollo-web', price: 'Desde $35,000 MXN' };
const ads = { name: 'Google Ads y Meta Ads', path: '/servicios/google-ads-meta-ads', price: 'Meta Ads desde $15,000 MXN al mes, más tu presupuesto de anuncios' };
const redes = { name: 'Textos y redes', path: '/servicios/redes-sociales', price: 'Desde $12,000 MXN al mes' };
const video = { name: 'Contenido en video', path: '/contenido', price: 'Se cotiza según la producción' };

const tiempos = ['¿Cuánto tarda una página web?', 'Una página de un solo objetivo toma de 2 a 3 semanas. Un sitio con varias secciones, de 4 a 6 semanas.'];

export const verticalsData = {
  abogados: {
    title: 'Abogados',
    h1: 'Marketing para abogados en Monterrey',
    description: 'Página web, textos y anuncios para despachos de abogados en Monterrey. Mira cómo lo hicimos para un despacho de derecho familiar.',
    subtitle: 'Quien busca abogado llega con miedo, prisa o vergüenza. Tu página tiene que darle calma y un primer paso claro, antes de hablar de leyes.',
    proof: ['monterrey-juridico'],
    detailsTitle: 'Así lo resolvimos para Monterrey Jurídico.',
    details: [
      { project: 'monterrey-juridico', img: '/showcase/w-det-mj-test.webp', height: 800, alt: 'Test confidencial de Monterrey Jurídico',
        title: 'Un primer paso que no asusta', text: 'No todos se atreven a llamar a un abogado. Un test confidencial de seis preguntas les permite empezar en privado, a cualquier hora.' },
      { project: 'monterrey-juridico', img: '/showcase/w-det-mj-senales.webp', height: 799, alt: 'Situaciones en las que conviene hablar con un abogado',
        title: 'La situación antes que el término legal', text: '«Hay hijos involucrados» se entiende mejor que «guarda y custodia». La persona se reconoce primero y después conoce la figura legal.' },
      { project: 'monterrey-juridico', img: '/showcase/w-det-mj-proceso.webp', height: 797, alt: 'Proceso legal explicado en cinco pasos',
        title: 'Un proceso que se ve completo', text: 'Cinco pasos, de la consulta a la resolución. Saber qué sigue baja la ansiedad y contesta preguntas antes de la primera llamada.' },
    ],
    servicesTitle: 'Lo que podemos hacer por tu despacho.',
    services: [
      { ...web, text: 'Explica en qué casos ayudas y lleva a la persona a WhatsApp, a un formulario o a un test.' },
      { ...ads, text: 'Google Ads para aparecer cuando alguien busca un abogado de tu especialidad.' },
      { ...redes, text: 'Respuestas claras a las dudas que tus clientes repiten en cada consulta.' },
    ],
    faq: [
      ['¿Solo trabajan con derecho familiar?', 'No. Monterrey Jurídico es el proyecto que mostramos aquí, pero la forma de trabajar sirve para otras áreas. En el diagnóstico vemos qué casos te interesan.'],
      ['¿Quién escribe los textos legales?', 'Nosotros escribimos la página y tú revisas que cada afirmación legal sea correcta antes de publicarla.'],
      tiempos,
    ],
    cta: '¿Qué casos quieres recibir?',
  },
  inmobiliarias: {
    title: 'Inmobiliarias',
    h1: 'Marketing inmobiliario en Monterrey',
    description: 'Páginas web, video y anuncios para vender o rentar en Monterrey. Mira lo que hicimos para Renters y Edificio Elypse.',
    subtitle: 'Un propietario, un inquilino y un asesor no buscan lo mismo. Hacemos páginas donde cada quien encuentra lo suyo y sabe cómo dar el siguiente paso.',
    proof: ['renters-mx', 'edificio-elypse'],
    detailsTitle: 'Así lo resolvimos para Elypse y Renters.',
    details: [
      { project: 'edificio-elypse', img: '/showcase/w-det-ey-buscas.webp', height: 800, alt: 'Inicio de Edificio Elypse con la pregunta qué estás buscando',
        title: 'La página pregunta primero', text: 'Domicilio fiscal, oficina privada, ambos o una visita. Con un clic, cada persona va directo a lo que necesita.' },
      { project: 'edificio-elypse', img: '/showcase/w-det-ey-plano.webp', height: 798, alt: 'Plano y medidas de las oficinas de Edificio Elypse',
        title: 'El espacio se entiende antes de visitarlo', text: 'Plano, medidas y lo que incluye la renta, a la vista. Quien agenda ya sabe qué va a ver.' },
      { project: 'renters-mx', img: '/showcase/w-det-rn-pasos.webp', height: 608, alt: 'Póliza jurídica de Renters explicada en cuatro pasos',
        title: 'Un trámite complicado, en cuatro pasos', text: 'Una póliza jurídica suena a papeleo. Renters la explica en cuatro pasos cortos, del primer contacto a la firma.' },
    ],
    servicesTitle: 'Lo que podemos hacer por tu inmobiliaria.',
    services: [
      { ...web, text: 'Para un desarrollo, un edificio o toda tu inmobiliaria, con contacto directo por WhatsApp.' },
      { ...video, text: 'Recorridos y piezas verticales para mostrar el espacio y su zona.' },
      { ...ads, text: 'Campañas por zona y tipo de propiedad, con preguntas que separan curiosos de interesados.' },
    ],
    faq: [
      ['¿Sirve para un solo desarrollo?', 'Sí. Edificio Elypse es un sitio dedicado a un solo edificio.'],
      ['¿Qué necesitan para empezar?', 'Ubicación, medidas, precios o rangos, y las fotos o planos que tengas. En el diagnóstico te decimos qué hace falta producir.'],
      tiempos,
    ],
    cta: '¿Qué quieres vender o rentar?',
  },
  arquitectos: {
    title: 'Arquitectos y constructoras',
    h1: 'Marketing y video para construcción y arquitectura',
    description: 'Página web, video y anuncios para arquitectos, constructoras y proveedores de obra. Mira lo que hicimos para Grupo APH.',
    subtitle: 'Lo que haces es técnico; decidir contratarte no debería serlo. Ordenamos tu trabajo para que un cliente lo entienda sin ser ingeniero.',
    proof: ['grupo-aph'],
    detailsTitle: 'Así lo resolvimos para Grupo APH.',
    details: [
      { project: 'grupo-aph', img: '/showcase/w-det-aph-guia.webp', height: 800, alt: 'Guía rápida de Grupo APH: qué tipo de edificación estás desarrollando',
        title: 'Empieza por la obra, no por el catálogo', text: 'Una guía de tres preguntas empieza por el tipo de edificio. El cliente responde lo que ya sabe, el sitio le sugiere marcas y un asesor lo confirma.' },
      { project: 'grupo-aph', img: '/showcase/w-det-aph-marcas2.webp', height: 800, alt: 'Catálogo por marca de Grupo APH',
        title: 'Un catálogo grande que no abruma', text: 'Cada marca tiene su espacio, con una línea que dice para qué sirve. Las especificaciones están a un clic para quien sí las necesita.' },
    ],
    servicesTitle: 'Lo que podemos hacer por tu empresa.',
    services: [
      { ...web, text: 'Portafolio, catálogo o ambos, con una forma simple de pedir cotización.' },
      { ...video, text: 'Obra, proceso y producto en piezas cortas que explican lo que una foto no alcanza.' },
      { ...ads, text: 'Google Ads para quien ya busca un proveedor o un proyecto como los tuyos.' },
    ],
    faq: [
      ['Tengo muchos productos. ¿Caben en una página?', 'Sí. Se ordenan por marca, uso o tipo de obra, según cómo los pida tu cliente. Así lo hicimos con Grupo APH.'],
      ['¿Qué necesitan para empezar?', 'Fotos de obra o producto, tus fichas técnicas y las preguntas que más te hacen al cotizar.'],
      tiempos,
    ],
    cta: '¿Qué obra o producto quieres mostrar?',
  },
  clinicas: {
    title: 'Clínicas y salud',
    noindex: true, // hasta tener un caso publicable
    h1: 'Marketing para clínicas en Monterrey',
    subtitle: 'Una página clara para que el paciente sepa qué atiendes, quién lo atiende y cómo agendar.',
    servicesTitle: 'Lo que podemos hacer por tu clínica.',
    services: [
      { ...web, text: 'Tus especialidades explicadas en palabras del paciente, con contacto por WhatsApp.' },
      { ...redes, text: 'Respuestas a las dudas que tus pacientes repiten en consulta.' },
      { ...ads, text: 'Google Ads para aparecer cuando alguien busca tu especialidad.' },
    ],
    cta: '¿Qué pacientes quieres atender?',
  },
};
