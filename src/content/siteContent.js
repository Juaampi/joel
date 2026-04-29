import {
  ArrowRight,
  Flame,
  Hammer,
  House,
  Layers3,
  LayoutGrid,
  PanelsTopLeft,
  ShieldCheck,
  Sofa,
  SquareSplitHorizontal,
  TimerReset,
  Volume2,
  Warehouse,
} from 'lucide-react/dist/esm/lucide-react.js'

const whatsappNumber = '5491123456789'
const whatsappMessage = 'Hola Joel, quisiera solicitar un presupuesto.'

const buildWhatsAppLink = (message = whatsappMessage) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

export const siteContent = {
  brand: {
    name: 'Durlock Colocación',
    owner: 'Joel Orlando',
    logo: '/logo.png',
    badge: 'Construcción en seco',
  },
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Ignífugos', href: '#antifuego' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Videos', href: '#videos' },
    { label: 'Contacto', href: '#contacto' },
  ],
  contact: {
    whatsappNumber,
    whatsappMessage,
    whatsappLink: buildWhatsAppLink(),
    callLink: 'tel:+5491123456789',
    phoneDisplay: '+54 9 11 2345-6789',
    coverage: 'AMBA y alrededores',
    schedule: 'Lunes a Viernes de 8:00 a 18:00',
  },
  social: {
    instagram: {
      label: '@durlock.joelorlando',
      href: '#',
    },
    facebook: {
      label: 'Durlock Colocación',
      href: '#',
    },
  },
  hero: {
    eyebrow: 'Más de 35 años de experiencia',
    titleTop: 'Construcción en seco',
    titleAccent: 'profesional',
    description:
      'Especialistas en Durlock, cielorrasos, paredes, aislaciones y terminaciones para viviendas, locales y obras que necesitan prolijidad, velocidad y seguridad.',
    videoUrl: '/media/videoheader.mp4',
    poster:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80',
    posterPosition: 'center center',
    primaryCta: {
      label: 'Solicitar presupuesto',
      href: buildWhatsAppLink(),
      icon: ArrowRight,
    },
    secondaryCta: {
      label: 'Ver video',
      href: '#videos',
    },
    stats: [
      { value: '35+', label: 'años de oficio' },
      { value: '8', label: 'servicios clave' },
      { value: '100%', label: 'atención personalizada' },
    ],
    trustText:
      'Más de 35 años trabajando en construcción en seco, cielorrasos, paredes y terminaciones con atención directa, experiencia real en obra y compromiso con cada detalle.',
  },
  about: {
    label: 'Quiénes somos',
    title: {
      main: 'La misma experiencia de siempre,',
      accent: 'ahora mejor presentada.',
    },
    paragraphs: [
      'En Durlock Colocación trabajamos hace más de 35 años en construcción en seco, cielorrasos, pintura y terminaciones para hogares, comercios y espacios profesionales.',
      'Ejecutamos cada trabajo con criterio técnico, prolijidad en obra y soluciones a medida, cuidando desde la estructura metálica y la aislación hasta la terminación final del ambiente.',
    ],
    checklist: [
      'Asesoramiento en obra y presupuesto rápido.',
      'Materiales adecuados para cada necesidad técnica.',
      'Ejecución ordenada y tiempos de trabajo claros.',
    ],
  },
  services: {
    label: 'Servicios',
    title: {
      main: 'Soluciones completas en Durlock',
      accent: 'para cada tipo de obra.',
    },
    description:
      'Organizamos los servicios con una explicación más clara y profesional para mostrar alcance real de obra, aplicaciones técnicas y posibilidades de terminación en viviendas, oficinas y locales.',
    items: [
      {
        title: 'Estructura de casas',
        description:
          'Desarrollamos estructuras livianas para viviendas, ampliaciones y entrepisos con perfilería galvanizada, modulaciones precisas y montaje ágil, priorizando estabilidad, rapidez de ejecución y limpieza de obra.',
        image:
          'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
        icon: House,
      },
      {
        title: 'Aislaciones',
        description:
          'Incorporamos aislaciones térmicas y acústicas para mejorar confort interior, reducir transmisión de ruidos y acompañar un mejor rendimiento energético en tabiquería, cielorrasos y revestimientos.',
        image:
          'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
        icon: Volume2,
      },
      {
        title: 'Paredes',
        description:
          'Realizamos paredes y tabiques divisorios en seco para dividir ambientes, generar nuevas habitaciones, oficinas o sectores de trabajo, con excelente terminación y opción térmica, acústica o ignífuga.',
        image:
          'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=80',
        icon: SquareSplitHorizontal,
      },
      {
        title: 'Cielorrasos',
        description:
          'Ejecutamos cielorrasos de junta tomada, desmontables y soluciones en PVC, ideales para embutir iluminación, resolver desniveles, ocultar instalaciones y renovar por completo la lectura del ambiente.',
        image:
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        icon: PanelsTopLeft,
      },
      {
        title: 'Revestimientos',
        description:
          'Aplicamos revestimientos decorativos y técnicos, incluidos sistemas antihumedad con placas RH, para recuperar muros deteriorados, mejorar imagen y lograr una terminación pareja y durable.',
        image:
          'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
        icon: Layers3,
      },
      {
        title: 'Paredes ignífugas',
        description:
          'Desarrollamos paredes con placas RF y configuraciones específicas para elevar la resistencia al fuego, retardar propagación de llamas y aportar una solución más segura en áreas sensibles.',
        image:
          'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80',
        icon: Flame,
      },
      {
        title: 'Gargantas y muebles en Durlock',
        description:
          'Diseñamos gargantas, islas flotantes, nichos, bibliotecas, centros de TV y muebles a medida en Durlock para sumar iluminación indirecta, guardado y un lenguaje moderno y limpio.',
        image:
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        icon: Sofa,
      },
      {
        title: 'Tabiques divisorios antifuego',
        description:
          'Construimos tabiques divisorios antifuego para sectorizar ambientes, pasillos, cocinas, depósitos u oficinas, con sistemas pensados para combinar compartimentación, aislación y terminación profesional.',
        image:
          'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=900&q=80',
        icon: ShieldCheck,
      },
    ],
  },
  fireSolutions: {
    label: 'Soluciones ignífugas y antifuego',
    title: {
      main: 'Respuesta técnica para obras',
      accent: 'que exigen más seguridad.',
    },
    description:
      'Desarrollamos paredes y tabiques con prestaciones específicas para retardar la propagación del fuego, mejorar la compartimentación y responder con mayor respaldo técnico en obras comerciales, residenciales o de circulación intensiva.',
    bullets: [
      'Configuraciones pensadas para sectores críticos y divisiones técnicas.',
      'Mayor control sobre aislamiento, estructura y terminación final.',
      'Imagen profesional para comunicar confianza desde la primera visita.',
    ],
    cards: [
      {
        icon: Flame,
        title: 'Paredes ignífugas',
        text: 'Sistemas en seco con placas resistentes al fuego, pensados para mantener seguridad, buena terminación e integración estética con el resto del proyecto.',
      },
      {
        icon: ShieldCheck,
        title: 'Tabiques antifuego',
        text: 'Divisiones técnicas con armado prolijo y foco en proteger áreas internas, circulaciones y sectores que requieren mayor sectorización.',
      },
      {
        icon: Warehouse,
        title: 'Aplicación técnica',
        text: 'Ideal para locales, oficinas, depósitos, cocinas, pasillos y ambientes donde la seguridad y el criterio técnico son prioridad.',
      },
    ],
  },
  benefits: {
    label: 'Beneficios',
    title: {
      main: 'Obras limpias, rápidas',
      accent: 'y con foco real en el resultado final.',
    },
    items: [
      {
        icon: TimerReset,
        title: 'Rapidez de ejecución',
        text: 'Procesos ágiles para avanzar más rápido sin perder control en detalles ni terminación.',
      },
      {
        icon: Hammer,
        title: 'Trabajo prolijo',
        text: 'Cuidamos encuentros, cortes, niveles y limpieza para que cada ambiente quede listo para usar.',
      },
      {
        icon: LayoutGrid,
        title: 'Aislación térmica y acústica',
        text: 'Soluciones que mejoran confort diario y reducen transferencia de sonido entre espacios.',
      },
      {
        icon: ShieldCheck,
        title: 'Seguridad antifuego',
        text: 'Alternativas técnicas para reforzar protección y transmitir mayor confianza en la obra.',
      },
    ],
  },
  gallery: {
    label: 'Galería',
    title: {
      main: 'Trabajos que muestran el oficio',
      accent: 'y la terminación.',
    },
    description:
      'Las imágenes quedan concentradas en una sola variable para poder reemplazarlas fácilmente por obras reales del cliente.',
    items: [
      {
        src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cielorraso con iluminación integrada',
        span: 'md:col-span-2',
      },
      {
        src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
        alt: 'Revestimiento moderno en interior',
      },
      {
        src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
        alt: 'Ambiente terminado en construcción en seco',
      },
      {
        src: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=900&q=80',
        alt: 'Tabiques divisorios en obra',
      },
      {
        src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
        alt: 'Aislación técnica en estructura',
        span: 'md:col-span-2',
      },
      {
        src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
        alt: 'Estructura en desarrollo',
      },
    ],
  },
  videoGallery: {
    label: 'Video de obra',
    title: {
      main: 'Trabajos',
      accent: 'reales.',
    },
    description:
      'Un vistazo real al tipo de obra, terminaciones y escala de trabajo que realizamos en Durlock, cielorrasos y soluciones a medida.',
    items: [
      {
        title: 'Obra real en ejecución',
        description:
          'Mostramos un trabajo real para que se vea mejor el nivel de detalle, la escala del espacio y el tipo de terminación que desarrollamos en obra.',
        src: '/media/videoheader.mp4',
        poster:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Tabiques y divisiones interiores',
        description:
          'Puede reemplazarse por un clip real de armado de paredes, aislación o cierre de placas.',
        src: 'https://cdn.coverr.co/videos/coverr-carpenter-at-work-1561047405583?download=720p',
        poster:
          'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  cta: {
    title: '¿Querés cotizar tu obra o resolver una consulta técnica?',
    text: 'Sumamos más llamados a la acción para que el recorrido cierre mejor en celular y lleve directo a WhatsApp.',
    primaryLabel: 'Solicitar presupuesto',
    secondaryLabel: 'Hablar por WhatsApp',
  },
}
