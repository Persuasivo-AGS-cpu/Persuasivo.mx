/**
 * CENTRALIZED CASE STUDIES DATA
 * Source of truth for all project/portfolio data across the site.
 * Used by: CaseStudy, Home showcase, Schema.org
 *
 * REGLA: `results` ([{ label, value }]), `quote` y `clientName` son opcionales y solo se agregan
 * con evidencia y permiso escrito del cliente. Sin ellos, la página simplemente no los muestra.
 */

export const caseStudies = [
  // Proyectos propios y de clientes con sitio en línea. Cada dato de aquí se puede comprobar en su sitio.
  {
    id: 'renters-mx',
    slug: 'renters-mx',
    title: 'Renters',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Pólizas jurídicas de renta · Nuevo León',
    img: '/showcase/p-renters.webp',
    wide: '/showcase/w-renters.webp',
    tint: '#2f5fe3',
    href: 'https://www.renters.mx/',
    tags: ['Dos públicos', 'Paquetes', 'Contrato en línea'],
    metric: 'Sitio para vender pólizas de renta',
    challenge: 'Renters le habla a dos personas distintas en la misma página: al propietario que quiere rentar con respaldo legal y al asesor inmobiliario que gana una comisión por recomendarlo.',
    solution: 'Desde la primera pantalla cada quien tiene su botón: «Ver paquetes» o «Soy Broker». Después, el sitio explica la póliza en cuatro pasos, y quien solo necesita el contrato puede generarlo en línea.'
  },
  {
    id: 'plei-fun',
    slug: 'plei-fun',
    title: 'Plei',
    category: 'ecosistemas',
    categoryLabel: 'Producto digital',
    industry: 'Juegos para niños de 3 a 6 años',
    img: '/showcase/p-plei.webp',
    wide: '/showcase/w-plei.webp',
    tint: '#ffd338',
    href: 'https://plei.fun/',
    tags: ['Personaje propio', 'Juegos web', 'Español e inglés'],
    metric: 'Juegos seguros que se abren en el navegador',
    challenge: 'Prestarle el celular a un niño pequeño suele terminar en anuncios, videos o botones que no debía tocar. Plei tenía que ser divertido para el niño y tranquilo para sus papás.',
    solution: 'Un personaje, Smushi, recibe a los niños en un mundo de colores. No hay anuncios, cuentas ni «game over», y para salir hay que mantener la X, así un toque suelto no cierra el juego. Funciona en computadora, tableta y celular, sin instalar nada.'
  },
  {
    id: 'monterrey-juridico',
    slug: 'monterrey-juridico',
    title: 'Monterrey Jurídico',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Despacho de derecho familiar · Monterrey',
    img: '/showcase/p-monterrey.webp',
    wide: '/showcase/w-monterrey.webp',
    tint: '#1d3a66',
    href: 'https://monterreyjuridico.com/',
    tags: ['Test confidencial', 'Copywriting', 'Legal'],
    metric: 'Página web para abogados de divorcio',
    challenge: 'Quien busca un abogado de divorcios suele llegar con miedo y dudas. Un sitio legal frío, lleno de términos, lo aleja antes de la primera llamada.',
    solution: 'La página habla claro y con calma, y ofrece un primer paso pequeño: un test confidencial de seis preguntas para entender la situación. Quien prefiere hablar tiene WhatsApp a la mano, y cada tipo de divorcio se explica desde el caso de la persona, no desde la ley.'
  },
  {
    id: 'edificio-elypse',
    slug: 'edificio-elypse',
    title: 'Edificio Elypse',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Oficinas privadas · San Pedro Garza García',
    img: '/showcase/p-elypse.webp',
    wide: '/showcase/w-elypse.webp',
    tint: '#2a2622',
    href: 'https://edificio-elypse.vercel.app/',
    tags: ['Diseño web', 'Inmobiliario', 'San Pedro'],
    metric: 'Sitio para oficinas en San Pedro',
    challenge: 'Un edificio de oficinas en San Pedro Garza García necesitaba presentar en línea sus oficinas privadas y su servicio de domicilio fiscal, para que cada persona encontrara rápido lo que buscaba.',
    solution: 'Diseñamos un sitio que abre preguntando qué busca el visitante (domicilio fiscal, oficina privada o ambos) y lo lleva directo a esa opción y al contacto.'
  },
  {
    id: 'grupo-aph',
    slug: 'grupo-aph',
    title: 'Grupo APH',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Puertas, herrajes, andenes y mamparas',
    img: '/showcase/p-aph2.webp',
    wide: '/showcase/w-aph2.webp',
    tint: '#c9181e',
    href: 'https://www.grupoaph.com.mx/',
    tags: ['Catálogo por marca', 'Guía de producto', 'Industrial'],
    metric: 'Catálogo industrial con guía para elegir marca',
    challenge: 'Un distribuidor con varias marcas y productos muy distintos, de puertas cortafuego a rampas para andenes, necesitaba que cada visitante encontrara lo suyo sin conocer el catálogo.',
    solution: 'El inicio muestra cuatro soluciones con foto y con las marcas de cada una: contra incendio, andenes, mamparas y herrajes. Quien no sabe cuál pedir responde tres preguntas sobre su obra y recibe marcas sugeridas, que un asesor confirma. También puede mandar sus planos.'
  },
  {
    // Sitio terminado, aún sin dirección definitiva: al publicarse, agregar `href` y quitar `instagram`.
    id: 'alasador',
    slug: 'alasador',
    title: 'Alasador',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Alitas marinadas para asar · Monterrey',
    img: '/showcase/p-alasador.webp',
    wide: '/showcase/w-alasador.webp',
    tint: '#b80fe0',
    instagram: 'https://www.instagram.com/alasador.mx/',
    tags: ['Catálogo', 'Calculadora de bolsas', 'Pedido por Instagram'],
    metric: 'Catálogo para pedir alitas por Instagram',
    challenge: 'Alasador vende alitas crudas, ya marinadas, en bolsas de un kilo. Había que explicar un producto poco común, antojar nueve sabores y resolver la duda de siempre: cuántas bolsas pedir.',
    solution: 'El sitio habla como en una carne asada: «Tú pon el carbón». La persona elige sabores, una calculadora le sugiere cuántas bolsas llevar según los invitados, y su lista queda lista para pegarla en el chat de Instagram. También enseña a asarlas, paso a paso.'
  }
];

export const getProjectBySlug = (slug) => caseStudies.find(p => p.slug === slug);
