export const languages = { es: 'ES', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export type PageKey = 'home' | 'projects' | 'about' | 'contact';

/** Ruta de cada página en cada idioma (sin la base del sitio). */
export const routes: Record<Lang, Record<PageKey, string>> = {
  es: { home: '/', projects: '/proyectos/', about: '/sobre-mi/', contact: '/contacto/' },
  en: { home: '/en/', projects: '/en/projects/', about: '/en/about/', contact: '/en/contact/' },
};

/** Antepone la base del sitio (necesaria si se publica en usuario.github.io/repo). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

export function href(lang: Lang, page: PageKey): string {
  return withBase(routes[lang][page]);
}

/** Ruta de la ficha de un proyecto, p. ej. /proyectos/gym-tracker/ o /en/projects/gym-tracker/ */
export function projectPath(lang: Lang, slug: string): string {
  return `${routes[lang].projects}${slug}/`;
}

export const ui = {
  es: {
    role: 'Desarrollador Full-Stack',
    roleShort: 'full-stack dev',
    skip: 'Saltar al contenido',
    nav: { home: 'Inicio', projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
    navLabel: 'Principal',
    langLabel: 'Idioma',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    newTab: '(se abre en otra pestaña)',

    homeTitle: 'Edgardo · Desarrollador Full-Stack',
    homeDescription:
      'Portafolio de Edgardo, desarrollador Full-Stack: interfaces en Angular, APIs en Laravel, datos en PostgreSQL y despliegue con Docker.',
    heroKicker: '> hola, soy',
    heroText:
      'Desarrollador Full-Stack. Construyo sistemas web de punta a punta: interfaces en Angular, APIs en Laravel, datos en PostgreSQL y despliegue con Docker.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contactar',
    total: (n: number) => `${String(n).padStart(2, '0')} en total`,
    seeAll: 'Ver todos',

    projectsTitle: 'Proyectos',
    projectsKicker: '> proyectos',
    projectsIntro: 'Lo que estoy construyendo, de la base de datos a la interfaz.',
    filterLabel: 'Filtrar por tecnología',
    filterAll: 'Todos',
    status: { 'en-desarrollo': 'en desarrollo', terminado: 'terminado' },
    code: 'Código',
    demo: 'Demo',
    projectKicker: '> proyecto',
    back: '← cd ../proyectos',
    factsLabel: 'Ficha técnica',
    factsStack: 'stack',
    factsLinks: 'enlaces',
    viewRepo: 'Ver repositorio',
    viewDemo: 'Ver demo',
    noLinks: 'Repositorio y demo próximamente.',
    rolesTitle: 'Mi rol por capa',
    roles: { frontend: 'Frontend', backend: 'Backend', database: 'Base de datos', deploy: 'Despliegue' },
    coverAlt: (title: string) => `Captura de ${title}`,
    noResults: 'No hay proyectos con esa tecnología.',

    aboutTitle: 'Sobre mí',
    aboutKicker: '> sobre mí',
    aboutLead:
      'Soy desarrollador Full-Stack. Me gusta construir sistemas completos: desde el modelo de datos y la API hasta la interfaz que usa la gente y el despliegue.',
    aboutPlaceholder:
      '[Escribe aquí tu experiencia: años trabajando, empresas o clientes, el tipo de problemas que te gusta resolver y qué buscas ahora.]',
    stackTitle: 'Stack',
    stackGroups: {
      frontend: 'Frontend',
      backend: 'Backend',
      data: 'Datos',
      mobile: 'Móvil',
      infra: 'Infraestructura',
      games: 'Juegos',
    },
    aboutCta: '¿Trabajamos juntos?',
    downloadCv: 'Descargar CV',

    contactTitle: 'Contacto',
    contactKicker: '> contacto',
    contactHeading: 'Hablemos',
    contactIntro: '¿Tienes una oportunidad, un proyecto o una pregunta? Escríbeme y te respondo a tu correo.',
    form: {
      name: 'nombre',
      namePh: 'Tu nombre',
      email: 'correo',
      emailPh: 'tu@correo.com',
      message: 'mensaje',
      messagePh: 'Cuéntame en qué te puedo ayudar',
      privacy: 'Tu correo solo se usa para responderte.',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      errName: 'Escribe tu nombre.',
      errEmail: 'Ingresa un correo válido para poder responderte.',
      errMessage: 'Escribe tu mensaje.',
      okTitle: 'Mensaje enviado.',
      okText: 'Gracias por escribir, te responderé lo antes posible.',
      failTitle: 'No se pudo enviar el mensaje.',
      failText: 'Inténtalo de nuevo en unos minutos o escríbeme por LinkedIn.',
    },
    alsoFind: '// también puedes encontrarme en',

  },

  en: {
    role: 'Full-Stack Developer',
    roleShort: 'full-stack dev',
    skip: 'Skip to content',
    nav: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact' },
    navLabel: 'Main',
    langLabel: 'Language',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    newTab: '(opens in a new tab)',

    homeTitle: 'Edgardo · Full-Stack Developer',
    homeDescription:
      'Portfolio of Edgardo, Full-Stack developer: Angular front ends, Laravel APIs, PostgreSQL data and Docker deployments.',
    heroKicker: "> hi, I'm",
    heroText:
      'Full-Stack developer. I build web systems end to end: Angular front ends, Laravel APIs, PostgreSQL data and Docker deployments.',
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
    total: (n: number) => `${String(n).padStart(2, '0')} total`,
    seeAll: 'See all',

    projectsTitle: 'Projects',
    projectsKicker: '> projects',
    projectsIntro: "What I'm building, from the database to the interface.",
    filterLabel: 'Filter by technology',
    filterAll: 'All',
    status: { 'en-desarrollo': 'in progress', terminado: 'completed' },
    code: 'Code',
    demo: 'Demo',
    projectKicker: '> project',
    back: '← cd ../projects',
    factsLabel: 'Tech sheet',
    factsStack: 'stack',
    factsLinks: 'links',
    viewRepo: 'View repository',
    viewDemo: 'View demo',
    noLinks: 'Repository and demo coming soon.',
    rolesTitle: 'My role by layer',
    roles: { frontend: 'Frontend', backend: 'Backend', database: 'Database', deploy: 'Deployment' },
    coverAlt: (title: string) => `Screenshot of ${title}`,
    noResults: 'No projects use that technology.',

    aboutTitle: 'About',
    aboutKicker: '> about',
    aboutLead:
      "I'm a Full-Stack developer. I like building complete systems: from the data model and the API to the interface people use and the deployment.",
    aboutPlaceholder:
      '[Write your experience here: years working, companies or clients, the kind of problems you like to solve and what you are looking for now.]',
    stackTitle: 'Stack',
    stackGroups: {
      frontend: 'Frontend',
      backend: 'Backend',
      data: 'Data',
      mobile: 'Mobile',
      infra: 'Infrastructure',
      games: 'Games',
    },
    aboutCta: 'Shall we work together?',
    downloadCv: 'Download CV',

    contactTitle: 'Contact',
    contactKicker: '> contact',
    contactHeading: "Let's talk",
    contactIntro: 'Have an opportunity, a project or a question? Write to me and I will reply to your email.',
    form: {
      name: 'name',
      namePh: 'Your name',
      email: 'email',
      emailPh: 'you@email.com',
      message: 'message',
      messagePh: 'Tell me how I can help',
      privacy: 'Your email is only used to reply to you.',
      send: 'Send message',
      sending: 'Sending…',
      errName: 'Please enter your name.',
      errEmail: 'Enter a valid email so I can reply.',
      errMessage: 'Please write your message.',
      okTitle: 'Message sent.',
      okText: 'Thanks for writing, I will get back to you as soon as I can.',
      failTitle: 'The message could not be sent.',
      failText: 'Try again in a few minutes or reach me on LinkedIn.',
    },
    alsoFind: '// you can also find me on',

  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
