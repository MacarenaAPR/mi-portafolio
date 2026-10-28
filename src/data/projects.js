import menlyCaseStudy from '../assets/images/capture-menly.png'
import menlyFeatured from '../assets/images/interfaz-menly4.png'
import viveroHero from '../assets/images/capture-vivero.png'
import genesisHero from '../assets/images/capture-genesis.png'

import logoMenly from '../assets/images/project-logoMenly.png'
import logoGenesis from '../assets/images/project-logogenesis.png'
import logoVitacare from '../assets/images/project-logovitacare.png'
import logoSimtexx from '../assets/images/project-logosimtexx.png'
import logoKinesiologia from '../assets/images/project-logokinesiologia.png'
import logoBrilliant from '../assets/images/project-logobrilliant.png'
import logoPellines from '../assets/images/Project-logoViveroLospellines.png'
import brilliantHero from '../assets/images/Capture-brilliant.png'

const projects = [
  {
    id: '1',
    slug: 'menly',
    title: 'Menly',
    featured: true,
    status: 'published',
    category: 'SaaS · Producto propio',
    logo: logoMenly,
    cardImage: logoMenly,
    featuredImage: menlyFeatured,
    heroImageScale: '92%',
    theme: {
      background: '#FAF9FC',
      surface: '#19161D',
      surfaceAlt: '#F4F1F8',
      text: '#1D1920',
      mutedText: '#67606A',
      accent: '#C74600',
      accentText: '#A83B00',
      accentContrast: '#FFFFFF',
      accentSoft: '#FCE8DC',
      border: '#E7D8D0',
      footer: '#17141A',
      footerText: '#F8F4FA',
      footerAccent: '#FF8A24',
      heroBackground: '#1B171F',
      heroText: '#FFFFFF',
      heroMutedText: '#D7CFDA',
    },

    shortDescription:
    'Plataforma para restaurantes que combina landing page personalizada, menú digital y gestión centralizada de contenido.',

    problem:
    'Muchos restaurantes dependen de múltiples herramientas para administrar su presencia digital, actualizar menús, destacar promociones y gestionar reservas.',

    solution:
    'Diseñé y desarrollé una plataforma que permite a cada restaurante contar con su propia landing page conectada a un sistema de gestión donde puede administrar categorías, productos, promociones y contenido de forma autónoma.',

    role:
    'UX/UI Designer y Full Stack Developer',

    stack: [
    'React',
    'Vite',
    'Bootstrap',
    'Django',
    'Django REST Framework',
    'PostgreSQL',
    'Render',
    'Vercel',
    'Git',
    'GitHub',
    'Figma'
    ],

    features: [
    'Landing personalizada por restaurante',
    'Gestión de categorías y productos',
    'Menú digital dinámico',
    'Promociones destacadas',
    'Diseño responsive',
    'Panel de administración'
    ],

    learnings: [
    'Arquitectura Full Stack',
    'Diseño de experiencias para negocios locales',
    'Consumo de APIs REST',
    'Modelado de bases de datos relacionales',
    'Diseño responsive mobile-first',
    'Separación entre frontend y backend'
    ],

    heroImage: menlyCaseStudy,
    gallery: [],

    demoUrl: 'https://menly.cl',

    githubUrl: 'https://github.com/MacarenaAPR/AppWeb-Menly',
    },
  {
    id: '2',
    slug: 'brilliant-tienda',
    title: 'Brilliant Tienda',
    featured: false,
    status: 'published',
    category: 'E-commerce · Moda femenina',
    logo: logoBrilliant,
    cardImage: logoBrilliant,
    heroImageScale: '94%',
    theme: {
      background: '#FBF8F4',
      surface: '#F3ECE4',
      surfaceAlt: '#EFE4D8',
      text: '#171717',
      mutedText: '#6F6258',
      accent: '#70584A',
      accentText: '#594338',
      accentContrast: '#FFFFFF',
      accentSoft: '#EADDD2',
      border: '#DED2C8',
      footer: '#241C1A',
      footerText: '#F8F3EE',
      footerAccent: '#D8B9A5',
      logoBlendMode: 'multiply',
    },
    accentColor: '#171717',
    accentSecondary: '#262626',
    accentSoft: '#FAF8F4',
    accentText: '#171717',
    categoryColor: '#6F6258',
    titleColor: '#171717',
    chipBackground: '#F3EFEA',
    chipText: '#302A26',
    linkColor: '#171717',
    linkHover: '#70584A',
    shapeColor: '#EFE9E1',
    imageScale: '72%',
    hoverLift: '-4px',

    shortDescription:
      'Rediseño y evolución de un catálogo de moda femenina hacia una experiencia web más profesional, visual y administrable.',

    problem:
      'Brilliant Tienda contaba con un catálogo web estático que limitaba la administración de productos, la incorporación de nuevas fotografías y la evolución de la experiencia de compra.',

    solution:
      'Rediseñé la experiencia visual y migré el catálogo a una arquitectura administrable con Sanity, permitiendo gestionar categorías, productos e imágenes sin modificar directamente el código del sitio.',

    role:
      'UX/UI Designer y Frontend Developer',

    stack: [
      'Next.js',
      'React',
      'Sanity',
      'Vercel',
      'Git',
      'GitHub'
    ],

    features: [
      'Catálogo administrable con CMS',
      'Gestión de categorías y productos',
      'Galería de imágenes por producto',
      'Diseño responsive',
      'Optimización visual del catálogo',
      'Integración con Sanity',
      'Estructura SEO básica',
      'Preparación para dominio propio'
    ],

    learnings: [
      'Integración de CMS headless',
      'Modelado de contenido en Sanity',
      'Diseño de interfaces para moda',
      'Migración de catálogos existentes',
      'Optimización de imágenes',
      'Arquitectura de proyectos con Next.js'
    ],

    heroImage: brilliantHero,
    gallery: [],

    demoUrl: 'https://brilliant-beige.vercel.app/',

    githubUrl: ''
  },
  {
    id: '3',
    slug: 'viveros-los-pellines',
    title: 'Viveros Los Pellines',
    featured: false,
    status: 'published',
    category: 'Landing Page · Negocio local',
    logo: logoPellines,
    cardImage: logoPellines,
    heroImageScale: '72%',
    theme: {
      background: '#FBFAF3',
      surface: '#F5F3E8',
      surfaceAlt: '#E9EFE2',
      text: '#203C25',
      mutedText: '#596754',
      accent: '#3E6B3A',
      accentText: '#315735',
      accentContrast: '#FFFFFF',
      accentSoft: '#E9EFE2',
      border: '#D5DFCB',
      footer: '#214D2A',
      footerText: '#F5F3E8',
      footerAccent: '#B8D0A8',
    },
    accentColor: '#3E6B3A',
    accentSecondary: '#70844F',
    accentSoft: '#F5F3E8',
    accentText: '#315735',
    categoryColor: '#3E6B3A',
    titleColor: '#214D2A',
    chipBackground: '#E9EFE2',
    chipText: '#315735',
    linkColor: '#315735',
    linkHover: '#214D2A',
    shapeColor: '#E9EFE2',
    shapeSecondary: '#DDE7D3',
    imageScale: '82%',
    imageMaxHeight: '94%',
    hoverLift: '-4px',

    shortDescription:
      'Sitio web desarrollado para fortalecer la presencia digital de Viveros Los Pellines y presentar sus servicios de forma clara y accesible.',

    problem:
      'El negocio necesitaba una presencia web que permitiera comunicar su propuesta, presentar sus servicios y facilitar el contacto con potenciales clientes.',

    solution:
      'Diseñé y desarrollé una experiencia web enfocada en presentar la identidad del vivero, organizar su información y facilitar el acceso a sus principales canales de contacto.',

    role:
      'UX/UI Designer y Frontend Developer',

    stack: [
      // Completar únicamente con las tecnologías realmente utilizadas.
    ],

    features: [
      'Diseño responsive',
      'Presentación de servicios',
      'Identidad visual aplicada al sitio',
      'Navegación adaptada a dispositivos móviles',
      'Acceso a canales de contacto'
    ],

    learnings: [
      'Diseño web para negocios locales',
      'Organización y jerarquización de contenido',
      'Diseño responsive',
      'Adaptación de identidad de marca a interfaces digitales'
    ],

    heroImage: viveroHero,
    gallery: [],

    demoUrl: 'https://vivero-los-pellines.vercel.app/',

    githubUrl: ''
  },
  {
    id: '4',
    slug: 'genesis',
    title: 'Génesis Psicología',
    featured: false,
    status: 'published',
    category: 'Landing page · Servicios profesionales',
    logo: logoGenesis,
    cardImage: logoGenesis,
    heroImageScale: '62%',
    theme: {
      background: '#FBFCF8',
      surface: '#F2F4EA',
      surfaceAlt: '#F5EEE8',
      text: '#2F3322',
      mutedText: '#687052',
      accent: '#596230',
      accentText: '#4A5227',
      accentContrast: '#FFFFFF',
      accentSoft: '#E9EDD9',
      border: '#DDE2CF',
      footer: '#3F4727',
      footerText: '#F7F8F0',
      footerAccent: '#D9B39C',
    },
    accentColor: '#879450',
    accentSecondary: '#D9A184',
    accentSoft: '#F2F4EA',
    accentText: '#596230',
    imageScale: '48%',

    shortDescription:
    'Landing page profesional para servicios de psicoterapia, talleres y acompañamiento en bienestar emocional.',

    problem:
    'La profesional necesitaba una presencia digital moderna que comunicara sus servicios, facilitara el contacto y transmitiera confianza a potenciales pacientes.',

    solution:
    'Diseñé y desarrollé una landing page enfocada en experiencia de usuario, optimización móvil y conversión, integrando información de servicios, talleres y canales de contacto.',

    role:
    'UX/UI Designer y Frontend Developer',

    stack: [
    'React',
    'Vite',
    'Bootstrap',
    'Figma',
    'Vercel',
    'Git',
    'GitHub',
    'Google Analytics'
    ],

    features: [
    'Diseño responsive',
    'Landing orientada a conversión',
    'Integración con AgendaPro',
    'SEO técnico',
    'Google Analytics',
    'Optimización para dispositivos móviles'
    ],

    learnings: [
    'Diseño centrado en usuarios',
    'Optimización SEO para sitios web',
    'Implementación de Google Analytics',
    'Jerarquía visual y conversión',
    'Desarrollo de interfaces responsive'
    ],

    heroImage: genesisHero,
    gallery: [],

    demoUrl: 'https://genesispsicologia.vercel.app/',

    githubUrl: 'https://github.com/MacarenaAPR/Landing-page-Genesis-Psicologia',
    }
    ,
    {
        id: '5',
        slug: 'vitacare',
        title: 'Vitacare',
        featured: false,
        status: 'planned',
        category: 'SaaS · Producto digital',
        logo: logoVitacare,
        cardImage: logoVitacare,
        heroImageScale: '68%',
        theme: {
          background: '#FBF9FF',
          surface: '#F4EEFF',
          surfaceAlt: '#FFF2EA',
          text: '#251B34',
          mutedText: '#675E73',
          accent: '#7448C8',
          accentText: '#4D278F',
          accentContrast: '#FFFFFF',
          accentSoft: '#EAE0FC',
          border: '#DDD0F1',
          footer: '#2A173F',
          footerText: '#F8F3FF',
          footerAccent: '#FFAA78',
        },
        accentColor: '#7448C8',
        accentSecondary: '#FF9356',
        accentSoft: '#F4EEFF',
        accentText: '#4D278F',
        imageScale: '66%',

        shortDescription:
        'Proyecto de diseño y planificación de una plataforma SaaS para gestión de pacientes, profesionales y citas médicas.',

        problem:
        'Muchos profesionales independientes utilizan herramientas dispersas para gestionar pacientes, historiales clínicos y agendas, dificultando la administración y el seguimiento de la información.',

        solution:
        'Diseñé la propuesta de producto, arquitectura funcional, experiencia de usuario, modelo de datos y planificación técnica de una plataforma orientada a centralizar la gestión de pacientes y citas.',

        role:
        'Product Designer, UX/UI Designer y Analista Funcional',

        stack: [
        'Figma',
        'React (Planificado)',
        'Django (Planificado)',
        'PostgreSQL (Planificado)',
        'Git',
        'GitHub'
        ],

        features: [
        'Gestión de pacientes',
        'Agenda de citas',
        'Roles y permisos',
        'Historial clínico',
        'Planes de suscripción',
        'Arquitectura SaaS'
        ],

        learnings: [
        'Levantamiento de requerimientos',
        'Diseño UX para sistemas de salud',
        'Arquitectura de software',
        'Modelado de bases de datos relacionales',
        'Diseño de productos SaaS',
        'Planificación de MVP'
        ],

        gallery: [],

        }
            ,
  {
    id: '6',
    slug: 'simtexx',
    title: 'Simtexx',
    featured: false,
    status: 'prototype',
    category: 'Sistema de gestión · Prototipo',
    logo: logoSimtexx,
    cardImage: logoSimtexx,
    heroImageScale: '80%',
    theme: {
      background: '#FFFBFB',
      surface: '#FFF0F1',
      surfaceAlt: '#F4F1F2',
      text: '#251F21',
      mutedText: '#696164',
      accent: '#B71016',
      accentText: '#8F0C12',
      accentContrast: '#FFFFFF',
      accentSoft: '#FBE0E2',
      border: '#E9D2D4',
      footer: '#2B2527',
      footerText: '#FFF7F7',
      footerAccent: '#FF8D91',
    },
    accentColor: '#D7131A',
    accentSecondary: '#595557',
    accentSoft: '#FFF0F1',
    accentText: '#8F0C12',
    imageScale: '80%',

    shortDescription:
    'Prototipo de sistema de gestión interna para seguimiento de órdenes de trabajo y procesos operacionales.',

    problem:
    'La gestión de órdenes de trabajo y el seguimiento de actividades se realizaban de forma dispersa, dificultando la trazabilidad de los procesos.',

    solution:
    'Participé en el diseño y desarrollo de un sistema orientado a centralizar órdenes de trabajo, comentarios y seguimiento de actividades mediante una arquitectura web moderna.',

    role:
    'Frontend Developer y Backend Developer',

    stack: [
    'React',
    'Node.js',
    'Express',
    'PostgreSQL',
    'Git',
    'GitHub'
    ],

    features: [
    'Gestión de órdenes de trabajo',
    'Roles de usuario',
    'Comentarios asociados',
    'Base de datos relacional'
    ],

    learnings: [
    'Diseño de APIs REST',
    'Arquitectura cliente-servidor',
    'Modelado relacional',
    'Integración frontend y backend'
    ],

    gallery: [],

    githubUrl: 'https://github.com/MacarenaAPR/Simtexx',
    }
    ,
    {
        id: '7',
        slug: 'kinesiologia',
        title: 'Landing Kinesiología',
        featured: false,
        status: 'published',
        category: 'Landing page · Salud',
        logo: logoKinesiologia,
        cardImage: logoKinesiologia,
        heroImageScale: '88%',
        theme: {
          background: '#F8FCFC',
          surface: '#EAF7F6',
          surfaceAlt: '#EAF3FA',
          text: '#163638',
          mutedText: '#587174',
          accent: '#0F746F',
          accentText: '#0F625E',
          accentContrast: '#FFFFFF',
          accentSoft: '#DDF2F0',
          border: '#CDE4E2',
          footer: '#123F42',
          footerText: '#F3FBFB',
          footerAccent: '#7ED3CE',
        },
        accentColor: '#168A84',
        accentSecondary: '#137CB6',
        accentSoft: '#EAF7F6',
        accentText: '#0F625E',
        imageScale: '92%',

        shortDescription:
        'Landing page profesional para kinesiólogos enfocada en captación de pacientes y presentación de servicios.',

        problem:
        'Muchos profesionales de la salud no cuentan con una presencia digital que comunique claramente sus servicios y facilite el contacto con potenciales pacientes.',

        solution:
        'Diseñé y desarrollé una landing page moderna enfocada en transmitir confianza, presentar especialidades y facilitar la reserva de atención mediante una experiencia intuitiva y responsive.',

        role:
        'UX/UI Designer y Frontend Developer',

        stack: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Bootstrap',
        'GitHub',
        'Vercel',
        'Figma'
        ],

        features: [
        'Presentación de servicios',
        'Diseño responsive',
        'Llamados a la acción (CTA)',
        'Información profesional',
        'Formulario de contacto',
        'Optimización para dispositivos móviles'
        ],

        learnings: [
        'Diseño de landing pages orientadas a conversión',
        'Jerarquía visual y experiencia de usuario',
        'Diseño responsive mobile-first',
        'Optimización de interfaces para servicios de salud',
        'Buenas prácticas de accesibilidad',
        'Estructuración de contenido para captación de clientes'
        ],

        gallery: [],

        demoUrl: 'https://landing-page-kinesiologia.vercel.app/',

        githubUrl: 'https://github.com/MacarenaAPR/Landing-Page-kinesiologia',
        }
        


  
]

export default projects
