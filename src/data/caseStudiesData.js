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
    solution: 'Desde la primera pantalla cada quien tiene su botón: «Ver paquetes» o «Soy Broker». Después, el sitio explica la póliza en cuatro pasos, y quien solo necesita el contrato puede generarlo en línea.',
    real: true,
    featured: true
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
    solution: 'Un personaje, Smushi, recibe a los niños en un mundo de colores. No hay anuncios, cuentas ni «game over», y para salir hay que mantener la X, así un toque suelto no cierra el juego. Funciona en computadora, tableta y celular, sin instalar nada.',
    real: true,
    featured: true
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
    solution: 'La página habla claro y con calma, y ofrece un primer paso pequeño: un test confidencial de seis preguntas para entender la situación. Quien prefiere hablar tiene WhatsApp a la mano, y cada tipo de divorcio se explica desde el caso de la persona, no desde la ley.',
    real: true,
    featured: true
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
    solution: 'Diseñamos un sitio que abre preguntando qué busca el visitante (domicilio fiscal, oficina privada o ambos) y lo lleva directo a esa opción y al contacto.',
    real: true,
    featured: true
  },
  {
    id: 'grupo-aph',
    slug: 'grupo-aph',
    title: 'Grupo APH',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Puertas, herrajes, andenes y mamparas',
    img: '/showcase/p-aph.webp',
    wide: '/showcase/w-aph.webp',
    tint: '#c9181e',
    href: 'https://www.grupoaph.com.mx/',
    tags: ['Catálogo por marca', 'Estimador de proyecto', 'Industrial'],
    metric: 'Catálogo industrial con estimador de proyecto',
    challenge: 'Un distribuidor con varias marcas y productos muy distintos, de puertas cortafuego a rampas para andenes, necesitaba que cada visitante encontrara lo suyo sin conocer el catálogo.',
    solution: 'El sitio ordena el catálogo por marca y suma un estimador: la persona elige qué tipo de edificio está construyendo y llega a la solución que le corresponde. Para proyectos en obra, puede mandar sus planos.',
    real: true,
    featured: true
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
    solution: 'El sitio habla como en una carne asada: «Tú pon el carbón». La persona elige sabores, una calculadora le sugiere cuántas bolsas llevar según los invitados, y su lista queda lista para pegarla en el chat de Instagram. También enseña a asarlas, paso a paso.',
    real: true,
    featured: true
  },
  {
    id: 'onebell-ai',
    slug: 'onebell-ai',
    title: 'OneBell AI',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Fitness AI / Native App',
    img: '/showcase/onebell.webp',
    tags: ['Inteligencia Artificial', 'Apple-Native', 'Mobile UX'],
    metric: 'Interfaz para una app de fitness',
    challenge: 'Un equipo de fundadores con un algoritmo de IA para fitness necesitaba una interfaz que compitiera con apps respaldadas por millones de dólares en inversión, pero con una fracción del presupuesto.',
    solution: 'Diseñamos una experiencia mobile-first inspirada en los Human Interface Guidelines de Apple, con micro-animaciones, haptic feedback visual y un inicio guiado y breve.',
    featured: false
  },
  {
    id: 'contratos-b2b',
    slug: 'contratos-b2b',
    title: 'Contratos B2B',
    category: 'ecosistemas',
    categoryLabel: 'Desarrollo Web',
    industry: 'Legal Ecommerce',
    img: '/showcase/contratos.webp',
    tags: ['Ecommerce', 'Stripe API', 'Automatización'],
    metric: 'Venta de contratos en línea',
    challenge: 'Un marketplace de servicios legales necesitaba automatizar completamente su flujo de ventas, desde la selección del servicio hasta el cobro y entrega del contrato personalizado.',
    solution: 'Construimos un ecommerce legal con Stripe API para pagos instantáneos, generación automática de contratos personalizados y un dashboard de gestión para el equipo administrativo.',
    featured: false
  },
  {
    id: 'manifiesto-marca',
    slug: 'manifiesto-marca',
    title: 'Manifiesto de Marca',
    category: 'autoridad',
    categoryLabel: 'Copywriting & Redes',
    industry: 'Fundación Psicológica / Branding',
    img: '/showcase/auth1.webp',
    tags: ['Copywriting', 'Psicología de Ventas', 'High-Ticket'],
    metric: 'Mensaje y voz de marca',
    challenge: 'Una clínica estética premium tenía problemas de percepción: sus precios eran altos pero su comunicación era genérica. Los prospectos comparaban por precio en lugar de por valor.',
    solution: 'Desarrollamos un manifiesto de marca completo con posicionamiento psicológico, guía de voz y tono, y un sistema de contenido que educa al prospecto sobre el valor del servicio antes de hablar de precio.',
    featured: false
  },
  {
    id: 'arquitectura-visual',
    slug: 'arquitectura-visual',
    title: 'Arquitectura Visual',
    category: 'autoridad',
    categoryLabel: 'Copywriting & Redes',
    industry: 'Dominio en Instagram',
    img: '/showcase/auth2.webp',
    tags: ['Grid Industrial', 'Zero Fricción', 'Identidad Visual'],
    metric: 'Sistema visual para Instagram',
    challenge: 'Una consultora B2B con excelentes resultados pero un feed de Instagram que parecía hecho por un freelancer. Perdían credibilidad frente a competidores con mejor imagen.',
    solution: 'Diseñamos un sistema visual con grid industrial, paleta cromática premium y plantillas modulares que el equipo interno puede ejecutar sin perder calidad ni coherencia de marca.',
    featured: false
  },
  {
    id: 'sistema-liderazgo',
    slug: 'sistema-liderazgo',
    title: 'Sistema de Liderazgo',
    category: 'autoridad',
    categoryLabel: 'Copywriting & Redes',
    industry: 'Adquisición LinkedIn / Thought Leadership',
    img: '/showcase/auth3.webp',
    tags: ['Autoridad de Nicho', 'LinkedIn Strategy', 'B2B'],
    metric: 'Contenido en LinkedIn para un CEO',
    challenge: 'El CEO de una startup SaaS tenía profundo conocimiento técnico pero cero presencia digital. Los enterprise leads no confiaban en una empresa "sin cara".',
    solution: 'Implementamos un sistema de thought leadership en LinkedIn con calendario editorial, ghostwriting ejecutivo y estrategia de networking digital que posicionó al CEO como referente de la industria.',
    featured: false
  },
  {
    id: 'motor-inmobiliario',
    slug: 'motor-inmobiliario',
    title: 'Motor Inmobiliario',
    category: 'trafico',
    categoryLabel: 'Meta Ads',
    industry: 'Real Estate / Performance Marketing',
    img: '/showcase/ads1.webp',
    tags: ['Embudos', 'Lead Qualification', 'Meta Ads'],
    metric: 'Campañas con filtro de prospectos',
    challenge: 'Un broker inmobiliario invertía en Meta Ads con un equipo externo que le entregaba prospectos no calificados: pocos tenían capacidad real de compra.',
    solution: 'Reestructuramos la estrategia de pauta con embudos de calificación progresiva: formularios que filtran por presupuesto, zona de interés y urgencia antes de llegar al equipo comercial.',
    featured: false
  },
  {
    id: 'infraestructura-saas',
    slug: 'infraestructura-saas',
    title: 'Infraestructura SaaS',
    category: 'trafico',
    categoryLabel: 'Meta Ads',
    industry: 'SaaS / Performance Marketing',
    img: '/showcase/ads2.webp',
    tags: ['Retargeting', 'Algoritmo Meta', 'B2B SaaS'],
    metric: 'Campañas para agendar demos',
    challenge: 'Un SaaS financiero tenía un costo de adquisición de cliente (CAC) insostenible para su modelo de suscripción. Las campañas genéricas atraían curiosos, no compradores.',
    solution: 'Implementamos una arquitectura de campañas por etapa de awareness con retargeting inteligente y lookalike audiences basadas en los mejores clientes existentes, optimizando por demos agendadas, no por clicks.',
    featured: false
  },
  {
    id: 'escala-clinica',
    slug: 'escala-clinica',
    title: 'Escala Clínica',
    category: 'trafico',
    categoryLabel: 'Meta Ads',
    industry: 'Healthcare / Performance Marketing',
    img: '/showcase/ads3.webp',
    tags: ['Datos Duros', 'Predecibilidad', 'Healthcare'],
    metric: 'Campañas para agendar citas',
    challenge: 'Una clínica especializada dependía de referidos para llenar su agenda. Los meses eran impredecibles y el equipo médico alternaba entre sobrecarga y tiempos muertos.',
    solution: 'Diseñamos un sistema de adquisición de pacientes con Meta Ads que genera un flujo constante y predecible de citas, con filtrado por tipo de procedimiento y capacidad de pago.',
    featured: false
  }
];

// Helper functions for filtering
export const getFeaturedProjects = () => caseStudies.filter(p => p.featured);
export const realProjects = caseStudies.filter(p => p.real);
export const getProjectsByCategory = (cat) => caseStudies.filter(p => p.category === cat);
export const getProjectBySlug = (slug) => caseStudies.find(p => p.slug === slug);

