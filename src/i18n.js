import { createContext, useContext } from 'react'

export const LANGS = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
]

export const TRANSLATIONS = {
  es: {
    meta: {
      title: 'Jonathan Torres — Fotógrafo de Moda, Retrato, Editorial y Producto',
      description: 'Portafolio de Jonathan Torres, fotógrafo de moda, retrato, editorial, producto, inmobiliario, eventos y cosplay. Egresado de la FAD UNAM. Cotiza tu sesión.',
    },
    loader: {
      loading: (p) => `cargando ${p}%`,
    },
    header: {
      logoAria: 'Jonathan Torres, inicio',
      langAria: 'Cambiar idioma',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      menuAria: 'Navegación principal',
      nav: {
        home: 'inicio',
        works: 'trabajo',
        profile: 'perfil',
        contact: 'contacto',
      },
    },
    hero: {
      subtitle: 'Fotografía de moda, retrato, editorial y producto · CDMX y área metropolitana.',
      viewWork: 'Ver trabajo',
      bookCta: 'Cotizar sesión',
    },
    works: {
      heading: 'Trabajo',
      lead: 'Siete tipos de sesión. Abre uno para ver las fotos.',
      comingSoon: 'Próximamente',
      photosCount: (n) => `${n} fotos`,
      cardAria: (label, n) => `${label}, ${n} fotos`,
      coverAlt: (label) => `Fotografía de ${label} por Jonathan Torres`,
      categories: {
        'moda-editorial': 'Moda y editorial',
        retrato: 'Retrato',
        producto: 'Producto',
        inmobiliario: 'Inmobiliario',
        eventos: 'Eventos',
        conciertos: 'Conciertos',
        cosplay: 'Cosplay',
      },
    },
    viewer: {
      close: 'cerrar',
      copyLink: 'copiar enlace',
      copiedLink: 'enlace copiado',
      loadingPhoto: 'cargando foto…',
      subsectionLabel: (index, total) => `Subsección ${index} de ${total}`,
      prev: 'Prev',
      next: 'Next',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
      photoAlt: (title, catLabel, index, total) => `${title} (${catLabel}) — fotografía ${index} de ${total} por Jonathan Torres`,
      subsections: {
        merkadita: {
          title: 'Merkadita',
          desc: 'Cobertura de música en vivo y escena alternativa: energía del escenario, público y contrastes en blanco y negro y color.',
        },
        'boom-mania': {
          title: 'Boom Mania',
          desc: 'Convención de cosplay, lucha libre y cultura pop: caracterización, poses y momentos de escenario.',
        },
        desfile: {
          title: 'Desfile',
          desc: 'Celebración nocturna y desfile de catrinas en las calles de la ciudad, entre luces cálidas y tradición.',
        },
        canchas: {
          title: 'Canchas',
          desc: 'Editorial urbano y moda streetwear con iluminación dramática y texturas de locación.',
        },
        gyaru: {
          title: 'Gyaru',
          desc: 'Sesión estilizada de moda gyaru con iluminación neón, color vibrante y actitud frente a cámara.',
        },
        pachanga: {
          title: 'Pachanga',
          desc: 'Moda creativa en exterior con colores intensos, vestuario conceptual y retratos editoriales.',
        },
        gym: {
          title: 'Gym',
          desc: 'Fotografía de espacios de entrenamiento, equipo y ambiente deportivo en interior.',
        },
        producto: {
          title: 'Producto comercial',
          desc: 'Fotografía de estudio para alimentos, bebidas y marcas con control preciso de luz y textura.',
        },
      },
    },
    profile: {
      heading: 'Perfil',
      photoAlt: 'Retrato de Jonathan Torres, fotógrafo profesional egresado de la FAD UNAM',
      paragraphs: [
        'Soy Jonathan, fotógrafo egresado de la carrera de Diseño y Comunicación Visual de la Facultad de Artes y Diseño de la UNAM. Busco la luz, el momento y el gesto que hacen que una foto se quede.',
        'Moda, editorial, retrato, producto, inmuebles, eventos, conciertos y cosplay. Si tienes una idea, cuéntamela y la convertimos en fotos.',
      ],
      workflowHeading: 'Cómo trabajo',
      steps: [
        {
          num: '01',
          title: 'Brief y concepto',
          desc: 'Definimos objetivo, referencias visuales, locación y fecha de tu sesión.',
        },
        {
          num: '02',
          title: 'Producción',
          desc: 'Dirección, iluminación y captura cuidando ritmo, encuadre y detalle.',
        },
        {
          num: '03',
          title: 'Selección y entrega',
          desc: 'Curaduría, edición de color y entrega digital lista para web o impresión.',
        },
      ],
    },
    contact: {
      heading: 'Contacto',
      lead: 'Cuéntame qué quieres fotografiar y para cuándo.',
      waText: 'Hola Jonathan, vi tu portafolio y me gustaría cotizar una sesión.',
      copyEmail: 'Copiar correo',
      copiedEmail: '¡Correo copiado!',
      form: {
        heading: 'Cotiza tu sesión',
        nameLabel: 'Nombre',
        namePlaceholder: 'Tu nombre o marca',
        replyLabel: 'Correo o WhatsApp',
        replyPlaceholder: 'correo@ejemplo.com o +52 55…',
        typeLabel: 'Tipo de sesión',
        typeOther: 'Otro proyecto',
        whenLabel: 'Fecha tentativa y ciudad',
        whenPlaceholder: 'Ej. Mayo · CDMX',
        messageLabel: 'Cuéntame tu idea',
        messagePlaceholder: 'Referencias, cantidad aproximada de fotos o detalles clave…',
        submit: 'Enviar cotización',
        sending: 'Enviando…',
        success: '¡Listo! Recibí tu solicitud y te respondo pronto.',
        error: 'No se pudo enviar aquí. Escríbeme por WhatsApp o correo directo.',
      },
      developedBy: 'Desarrollado por',
    },
  },
  en: {
    meta: {
      title: 'Jonathan Torres — Fashion, Portrait, Editorial & Product Photographer',
      description: 'Portfolio of Jonathan Torres, fashion, portrait, editorial, product, real estate, events, and cosplay photographer. Graduated from FAD UNAM. Book your shoot.',
    },
    loader: {
      loading: (p) => `loading ${p}%`,
    },
    header: {
      logoAria: 'Jonathan Torres, home',
      langAria: 'Change language',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      menuAria: 'Primary navigation',
      nav: {
        home: 'home',
        works: 'work',
        profile: 'profile',
        contact: 'contact',
      },
    },
    hero: {
      subtitle: 'Fashion, portrait, editorial & product photography · Mexico City.',
      viewWork: 'View work',
      bookCta: 'Book a shoot',
    },
    works: {
      heading: 'Work',
      lead: 'Seven session types. Open one to view the photos.',
      comingSoon: 'Coming soon',
      photosCount: (n) => `${n} photos`,
      cardAria: (label, n) => `${label}, ${n} photos`,
      coverAlt: (label) => `${label} photography by Jonathan Torres`,
      categories: {
        'moda-editorial': 'Fashion & editorial',
        retrato: 'Portrait',
        producto: 'Product',
        inmobiliario: 'Real estate',
        eventos: 'Events',
        conciertos: 'Concerts',
        cosplay: 'Cosplay',
      },
    },
    viewer: {
      close: 'close',
      copyLink: 'copy link',
      copiedLink: 'link copied',
      loadingPhoto: 'loading photo…',
      subsectionLabel: (index, total) => `Subsection ${index} of ${total}`,
      prev: 'Prev',
      next: 'Next',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      photoAlt: (title, catLabel, index, total) => `${title} (${catLabel}) — photo ${index} of ${total} by Jonathan Torres`,
      subsections: {
        merkadita: {
          title: 'Merkadita',
          desc: 'Live music and alternative scene coverage: stage energy, crowd atmosphere, and high-contrast color and B&W moments.',
        },
        'boom-mania': {
          title: 'Boom Mania',
          desc: 'Cosplay, lucha libre, and pop-culture convention: character styling, dynamic poses, and event highlights.',
        },
        desfile: {
          title: 'Desfile',
          desc: 'Nighttime cultural parade and catrinas through the city streets, surrounded by warm lights and tradition.',
        },
        canchas: {
          title: 'Canchas',
          desc: 'Urban streetwear editorial featuring dramatic lighting and textured on-location backdrops.',
        },
        gyaru: {
          title: 'Gyaru',
          desc: 'Stylized gyaru fashion shoot with neon lighting, vibrant color, and expressive camera presence.',
        },
        pachanga: {
          title: 'Pachanga',
          desc: 'Creative outdoor fashion series with bold colors, conceptual wardrobe, and editorial portraits.',
        },
        gym: {
          title: 'Gym',
          desc: 'Interior fitness spaces, training equipment, and athletic environment photography.',
        },
        producto: {
          title: 'Commercial product',
          desc: 'Studio food, beverage, and brand photography with precise lighting and texture control.',
        },
      },
    },
    profile: {
      heading: 'Profile',
      photoAlt: 'Portrait of Jonathan Torres, professional photographer graduated from FAD UNAM',
      paragraphs: [
        "I'm Jonathan, a photographer graduated in Design and Visual Communication from the Faculty of Arts and Design at UNAM. I look for the light, the moment, and the expression that make a photograph stay with you.",
        "Fashion, editorial, portrait, product, real estate, events, concerts, and cosplay. If you have an idea, tell me about it and we'll turn it into photographs.",
      ],
      workflowHeading: 'How I work',
      steps: [
        {
          num: '01',
          title: 'Brief & concept',
          desc: 'We align on goals, visual references, location, and shoot date.',
        },
        {
          num: '02',
          title: 'Production',
          desc: 'Direction, lighting, and capture focused on pacing, framing, and detail.',
        },
        {
          num: '03',
          title: 'Curation & delivery',
          desc: 'Selection, color grading, and final digital delivery for web or print.',
        },
      ],
    },
    contact: {
      heading: 'Contact',
      lead: 'Tell me what you want to photograph and when you need it.',
      waText: 'Hi Jonathan, I saw your portfolio and would like to request a quote for a shoot.',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied!',
      form: {
        heading: 'Request a quote',
        nameLabel: 'Name',
        namePlaceholder: 'Your name or brand',
        replyLabel: 'Email or WhatsApp',
        replyPlaceholder: 'email@example.com or +52 55…',
        typeLabel: 'Session type',
        typeOther: 'Other project',
        whenLabel: 'Target date & city',
        whenPlaceholder: 'e.g. May · Mexico City',
        messageLabel: 'Tell me about your project',
        messagePlaceholder: 'References, approximate photo count, or key details…',
        submit: 'Send inquiry',
        sending: 'Sending…',
        success: 'Got it! I received your inquiry and will reply soon.',
        error: 'Could not send here. Please reach out via WhatsApp or email.',
      },
      developedBy: 'Developed by',
    },
  },
}

export const LangContext = createContext({
  lang: 'es',
  setLang: () => {},
  t: TRANSLATIONS.es,
})

export function useLang() {
  return useContext(LangContext)
}
