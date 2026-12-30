import type { Lang } from '../contexts/preferences';

export interface TerminalLine {
  command: string;
  output: string;
}

export interface ProjectCta {
  label: string;
  href?: string;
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
  products: {
    eyebrow: string;
    title: string;
    intro: string;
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
        'Portfolio de saru: productos SaaS y una forma de construir con criterio. Prototipo con contenido de ejemplo.',
    },
    skipLink: 'Saltar al contenido',
    nav: {
      label: 'Navegación principal',
      mobileLabel: 'Secciones',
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
      primaryCta: 'Explorar productos',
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
    products: {
      eyebrow: 'Productos SaaS',
      title: 'Mafi, multi agentic financial',
      intro:
        'Planes de escaneo de documentos y PDF de la DGI para equipos que necesitan avanzar sin ruido.',
      cta: 'Solicitar acceso',
      items: [
        {
          name: 'Gratuito',
          tagline: 'Hasta 25 lecturas al año',
          description:
            'Plan gratuito para un solo cliente. Escanea 25 documentos en imagen al año.',
          price: '0 €/año',
          features: ['Un solo cliente', 'Escanea 25 documentos en imagen', '25 lecturas al año'],
          status: 'Activo',
        },
        {
          name: 'Estándar',
          tagline: '200 lecturas al año',
          description:
            'Escanea 200 imágenes y obtén 200 PDF de la DGI. Un usuario simultáneo.',
          price: '100 €/año',
          features: ['200 imágenes al año', '200 PDF de la DGI', 'Un usuario simultáneo'],
          status: 'Activo',
        },
        {
          name: 'Empresarial',
          tagline: '5000 imágenes y 5000 PDF de la DGI',
          description:
            'Plan para conglomerados con 5000 imágenes, 5000 PDF de la DGI y 3 usuarios simultáneos.',
          price: '150 €/año',
          features: ['5000 imágenes al año', '5000 PDF de la DGI', 'Conglomerados', '3 usuarios simultáneos'],
          status: 'Activo',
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
        "saru's portfolio: SaaS products and a deliberate way of building. Prototype with sample content.",
    },
    skipLink: 'Skip to content',
    nav: {
      label: 'Primary navigation',
      mobileLabel: 'Sections',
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
      primaryCta: 'Explore products',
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
    products: {
      eyebrow: 'SaaS products',
      title: 'Mafi, multi agentic financial',
      intro:
        'Document scanning and DGI PDF plans for teams that need to move forward without the noise.',
      cta: 'Request access',
      items: [
        {
          name: 'Free',
          tagline: 'Up to 25 readings per year',
          description:
            'Free plan for a single client. Scan 25 image documents per year.',
          price: '0 €/year',
          features: ['Single client', 'Scan 25 image documents', '25 readings per year'],
          status: 'Active',
        },
        {
          name: 'Standard',
          tagline: '200 readings per year',
          description:
            'Scan 200 images and get 200 DGI PDFs. One simultaneous user.',
          price: '100 €/year',
          features: ['200 images per year', '200 DGI PDFs', 'One simultaneous user'],
          status: 'Active',
        },
        {
          name: 'Business',
          tagline: '5000 images and 5000 DGI PDFs',
          description:
            'Plan for conglomerates with 5000 images, 5000 DGI PDFs and 3 simultaneous users.',
          price: '150 €/year',
          features: ['5000 images per year', '5000 DGI PDFs', 'Conglomerates', '3 simultaneous users'],
          status: 'Active',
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
