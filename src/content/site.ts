import type { Lang } from '../contexts/preferences';

export interface TerminalLine {
  command: string;
  output: string;
}

export interface ProjectCta {
  label: string;
  href?: string;
}

export interface ProjectItem {
  name: string;
  category: string;
  description: string;
  tags: string[];
  status: string;
  cta?: ProjectCta;
}

export interface ProductItem {
  name: string;
  tagline: string;
  description: string;
  price: string;
  features: string[];
  status: string;
  featured?: boolean;
}

export interface Principle {
  title: string;
  text: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface LoginContent {
  title: string;
  description: string;
  notice: string;
  provider: string;
  close: string;
  badge: string;
  disabledNote: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    label: string;
    mobileLabel: string;
    projects: string;
    products: string;
    about: string;
    contact: string;
    login: string;
  };
  language: {
    label: string;
    es: string;
    en: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    demoBadge: string;
    terminal: {
      file: string;
      lines: TerminalLine[];
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    demoNote: string;
    items: ProjectItem[];
  };
  products: {
    eyebrow: string;
    title: string;
    intro: string;
    demoNote: string;
    cta: string;
    items: ProductItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    stackLabel: string;
    stack: string[];
    principles: Principle[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    email: string;
    emailLabel: string;
    cta: string;
    socialLabel: string;
    socials: SocialLink[];
    note: string;
  };
  footer: {
    note: string;
    rights: string;
    backToTop: string;
  };
  login: LoginContent;
}

const EMAIL = 'hola@saru.dev';

export const siteContent: Record<Lang, SiteContent> = {
  ES: {
    meta: {
      title: 'saru — Desarrollador de producto',
      description:
        'Portfolio de saru: proyectos, productos SaaS y una forma de construir con criterio. Prototipo con contenido de ejemplo.',
    },
    skipLink: 'Saltar al contenido',
    nav: {
      label: 'Navegación principal',
      mobileLabel: 'Secciones',
      projects: 'Proyectos',
      products: 'Productos',
      about: 'Sobre mí',
      contact: 'Contacto',
      login: 'Acceder',
    },
    language: {
      label: 'Idioma',
      es: 'Español',
      en: 'English',
    },
    hero: {
      eyebrow: 'Desarrollador de producto · Portfolio',
      title: 'Construyo productos web que se sienten',
      titleAccent: 'inevitables.',
      description:
        'Soy saru. Diseño y desarrollo interfaces claras, rápidas y cuidadas al detalle. Este es un prototipo navegable con contenido de ejemplo.',
      primaryCta: 'Explorar proyectos',
      secondaryCta: 'Hablemos',
      demoBadge: 'Prototipo · contenido de ejemplo',
      terminal: {
        file: '~/saru/profile.ts',
        lines: [
          { command: 'whoami', output: 'saru — desarrollador de producto' },
          { command: 'cat stack.txt', output: 'typescript · react · node · postgres' },
          { command: 'git status', output: 'construyendo con intención' },
        ],
      },
    },
    projects: {
      eyebrow: 'Proyectos',
      title: 'Trabajo reciente',
      intro:
        'Una selección de productos y experimentos donde el detalle importa tanto como la idea.',
      demoNote:
        'Nombres, datos y resultados son ficticios. Este prototipo sirve para validar la dirección visual.',
      items: [
        {
          name: 'Registro Vial',
          category: 'Registro de accidentes',
          description:
            'Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado.',
          tags: [],
          status: 'En desarrollo',
          cta: { label: 'Próximamente' },
        },
        {
          name: 'Pulseboard',
          category: 'Dashboard',
          description:
            'Métricas de producto en tiempo real con vistas configurables y alertas accionables.',
          tags: ['Next.js', 'PostgreSQL', 'Recharts'],
          status: 'Prototipo',
        },
        {
          name: 'Shipyard',
          category: 'Herramienta CLI',
          description:
            'Automatiza versiones, changelogs y despliegues sin salir de la terminal.',
          tags: ['Node.js', 'CLI', 'GitHub Actions'],
          status: 'Beta',
        },
      ],
    },
    products: {
      eyebrow: 'Productos SaaS',
      title: 'Herramientas en marcha',
      intro:
        'Productos pequeños y enfocados, pensados para equipos que necesitan avanzar sin ruido.',
      demoNote:
        'Nombres, precios y funcionalidades son ficticios. Forman parte del prototipo visual.',
      cta: 'Solicitar acceso',
      items: [
        {
          name: 'Launchpad',
          tagline: 'Lanza sin fricción',
          description:
            'Checklists, notas de versión y coordinación para equipos que publican rápido.',
          price: 'Desde 0 €/mes',
          features: ['Hasta 3 proyectos', 'Notas de versión', 'Integración con GitHub'],
          status: 'Ejemplo',
          featured: true,
        },
        {
          name: 'Signal',
          tagline: 'Tu producto, siempre visible',
          description:
            'Monitoriza uptime, latencia y estado de tus servicios desde un único panel.',
          price: 'Desde 9 €/mes',
          features: ['Monitorización global', 'Alertas', 'Página de estado'],
          status: 'Ejemplo',
        },
        {
          name: 'Fathom',
          tagline: 'Analítica que respeta',
          description:
            'Métricas esenciales sin cookies ni rastreadores. Solo lo que necesitas saber.',
          price: 'Desde 6 €/mes',
          features: ['Sin cookies', 'Eventos clave', 'Exportación de datos'],
          status: 'Ejemplo',
        },
      ],
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Producto, código y criterio.',
      paragraphs: [
        'Soy saru, desarrollador de producto. Trabajo en la intersección entre diseño e ingeniería: desde la primera idea hasta el detalle que hace que una interfaz se sienta terminada.',
        'Me interesan los productos que resuelven problemas concretos, el rendimiento como parte de la experiencia y las bases técnicas que permiten iterar sin miedo.',
        'Este portfolio es también un laboratorio: una base para probar flujos de diseño, desarrollo y validación con agentes.',
      ],
      stackLabel: 'Herramientas',
      stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'CSS', 'Docker', 'GitHub Actions', 'Figma'],
      principles: [
        {
          title: 'Claridad primero',
          text: 'Menos ruido, más señal. Cada elemento debe ganarse su sitio.',
        },
        {
          title: 'Rendimiento real',
          text: 'La velocidad no es un extra: es parte de cómo se siente el producto.',
        },
        {
          title: 'Accesible por defecto',
          text: 'Teclado, contraste y semántica desde el primer componente.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Construimos algo?',
      description:
        'Estoy abierto a conversaciones sobre producto, colaboraciones y proyectos con criterio. Escríbeme y te respondo.',
      email: EMAIL,
      emailLabel: 'Correo de ejemplo',
      cta: 'Enviar un correo',
      socialLabel: 'También en',
      socials: [
        { label: 'GitHub', handle: '@sauleruizm', href: 'https://github.com/sauleruizm' },
        { label: 'X', handle: '@sauleruizm', href: 'https://x.com/sauleruizm' },
      ],
      note: 'Contenido de demostración: sustituye estos datos por los reales antes de publicar.',
    },
    footer: {
      note: 'Prototipo de portfolio · Contenido ficticio',
      rights: '© 2026 saru. Todos los derechos reservados.',
      backToTop: 'Volver arriba',
    },
    login: {
      title: 'Acceso SSO',
      description:
        'Un único acceso para tus productos. En esta fase es una demostración visual.',
      notice:
        'No introduzcas credenciales reales. La autenticación se conectará en una fase posterior.',
      provider: 'Continuar con GitHub',
      close: 'Cerrar',
      badge: 'Solo demo',
      disabledNote: 'Botón desactivado en este prototipo',
    },
  },
  EN: {
    meta: {
      title: 'saru — Product developer',
      description:
        'saru’s portfolio: projects, SaaS products and a deliberate way of building. Prototype with sample content.',
    },
    skipLink: 'Skip to content',
    nav: {
      label: 'Primary navigation',
      mobileLabel: 'Sections',
      projects: 'Projects',
      products: 'Products',
      about: 'About',
      contact: 'Contact',
      login: 'Sign in',
    },
    language: {
      label: 'Language',
      es: 'Español',
      en: 'English',
    },
    hero: {
      eyebrow: 'Product developer · Portfolio',
      title: 'I build web products that feel',
      titleAccent: 'inevitable.',
      description:
        'I’m saru. I design and build clear, fast interfaces with attention to detail. This is a navigable prototype with sample content.',
      primaryCta: 'Explore projects',
      secondaryCta: 'Let’s talk',
      demoBadge: 'Prototype · sample content',
      terminal: {
        file: '~/saru/profile.ts',
        lines: [
          { command: 'whoami', output: 'saru — product developer' },
          { command: 'cat stack.txt', output: 'typescript · react · node · postgres' },
          { command: 'git status', output: 'building with intent' },
        ],
      },
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Recent work',
      intro:
        'A selection of products and experiments where the detail matters as much as the idea.',
      demoNote:
        'Names, data and results are fictional. This prototype is for validating the visual direction.',
      items: [
        {
          name: 'Registro Vial',
          category: 'Accident reporting',
          description:
            'Capture location, parties, vehicles and evidence from a traffic accident in a guided flow.',
          tags: [],
          status: 'In progress',
          cta: { label: 'Coming soon' },
        },
        {
          name: 'Pulseboard',
          category: 'Dashboard',
          description:
            'Real-time product metrics with configurable views and actionable alerts.',
          tags: ['Next.js', 'PostgreSQL', 'Recharts'],
          status: 'Prototype',
        },
        {
          name: 'Shipyard',
          category: 'CLI tool',
          description:
            'Automate versions, changelogs and deployments without leaving the terminal.',
          tags: ['Node.js', 'CLI', 'GitHub Actions'],
          status: 'Beta',
        },
      ],
    },
    products: {
      eyebrow: 'SaaS products',
      title: 'Tools in motion',
      intro:
        'Small, focused products for teams that need to move forward without the noise.',
      demoNote:
        'Names, prices and features are fictional. They are part of the visual prototype.',
      cta: 'Request access',
      items: [
        {
          name: 'Launchpad',
          tagline: 'Ship without friction',
          description:
            'Checklists, release notes and coordination for teams that ship fast.',
          price: 'From $0/mo',
          features: ['Up to 3 projects', 'Release notes', 'GitHub integration'],
          status: 'Sample',
          featured: true,
        },
        {
          name: 'Signal',
          tagline: 'Your product, always visible',
          description:
            'Monitor uptime, latency and service status from a single dashboard.',
          price: 'From $9/mo',
          features: ['Global monitoring', 'Alerts', 'Status page'],
          status: 'Sample',
        },
        {
          name: 'Fathom',
          tagline: 'Analytics that respect',
          description:
            'Essential metrics without cookies or trackers. Only what you need to know.',
          price: 'From $6/mo',
          features: ['Cookie-free', 'Key events', 'Data export'],
          status: 'Sample',
        },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'Product, code and judgment.',
      paragraphs: [
        'I’m saru, a product developer. I work at the intersection of design and engineering: from the first idea to the detail that makes an interface feel finished.',
        'I care about products that solve concrete problems, performance as part of the experience, and technical foundations that let you iterate without fear.',
        'This portfolio is also a lab: a base for testing design, development and validation workflows with agents.',
      ],
      stackLabel: 'Toolkit',
      stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'CSS', 'Docker', 'GitHub Actions', 'Figma'],
      principles: [
        {
          title: 'Clarity first',
          text: 'Less noise, more signal. Every element has to earn its place.',
        },
        {
          title: 'Real performance',
          text: 'Speed is not an extra: it is part of how the product feels.',
        },
        {
          title: 'Accessible by default',
          text: 'Keyboard, contrast and semantics from the very first component.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s build something.',
      description:
        'I’m open to conversations about product, collaborations and projects with a point of view. Write to me and I’ll get back to you.',
      email: EMAIL,
      emailLabel: 'Sample email',
      cta: 'Send an email',
      socialLabel: 'Also on',
      socials: [
        { label: 'GitHub', handle: '@sauleruizm', href: 'https://github.com/sauleruizm' },
        { label: 'X', handle: '@sauleruizm', href: 'https://x.com/sauleruizm' },
      ],
      note: 'Demo content: replace these details with real ones before publishing.',
    },
    footer: {
      note: 'Portfolio prototype · Fictional content',
      rights: '© 2026 saru. All rights reserved.',
      backToTop: 'Back to top',
    },
    login: {
      title: 'SSO access',
      description:
        'One login for your products. At this stage it is a visual demo.',
      notice:
        'Do not enter real credentials. Authentication will be connected in a later phase.',
      provider: 'Continue with GitHub',
      close: 'Close',
      badge: 'Demo only',
      disabledNote: 'Button disabled in this prototype',
    },
  },
};
