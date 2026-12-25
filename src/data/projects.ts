import type { ImageMetadata } from 'astro';
import type { Localized } from '@/i18n/config';
import aportayaDesktop from '@/assets/projects/aportaya/desktop.webp';
import aportayaPhone from '@/assets/projects/aportaya/phone.webp';
import avinorDesktop from '@/assets/projects/avinor/desktop.webp';
import avinorPhone from '@/assets/projects/avinor/phone.webp';
import cpaEntries from '@/assets/projects/cpa/desktop.webp';
import cpaSales from '@/assets/projects/cpa/desktop-sales.webp';
import hiloMagicoDesktop from '@/assets/projects/hilo-magico/desktop.webp';
import hiloMagicoPhone from '@/assets/projects/hilo-magico/phone.webp';
import videogameServerDesktop from '@/assets/projects/videogame-server/desktop.webp';
import cambatechDesktop from '@/assets/projects/cambatech/desktop.webp';
import cambatechPhone from '@/assets/projects/cambatech/phone.webp';
import gamijiraDesktop from '@/assets/projects/gamijira/desktop.webp';
import gamijiraPhone from '@/assets/projects/gamijira/phone.webp';
import gopuppyOnboarding from '@/assets/projects/gopuppy/phone-onboarding.webp';
import gopuppyOwner from '@/assets/projects/gopuppy/phone-owner.webp';
import gopuppyWalker from '@/assets/projects/gopuppy/phone-walker.webp';
import iyakusoftDesktop from '@/assets/projects/iyakusoft/desktop.webp';
import iyakusoftCarrier from '@/assets/projects/iyakusoft/phone-carrier.webp';
import iyakusoftProducer from '@/assets/projects/iyakusoft/phone-producer.webp';
import kickoffPredictions from '@/assets/projects/kickoff-club/desktop.webp';
import kickoffLeague from '@/assets/projects/kickoff-club/desktop-league.webp';
import kodaDesktop from '@/assets/projects/koda/desktop.webp';
import lumiereDesktop from '@/assets/projects/lumiere/desktop.webp';
import lumierePhone from '@/assets/projects/lumiere/phone.webp';
import mapstayDetail from '@/assets/projects/mapstay/phone-detail.webp';
import mapstayHost from '@/assets/projects/mapstay/phone-host.webp';
import mapstayList from '@/assets/projects/mapstay/phone-list.webp';
import nexgenDesktop from '@/assets/projects/nexgen/desktop.webp';
import symbiolinkDesktop from '@/assets/projects/symbiolink/desktop.webp';
import symbiolinkPhone from '@/assets/projects/symbiolink/phone.webp';

export interface ArchitectureLayer {
  name: Localized;
  nodes: string[];
}

export interface ProjectLink {
  label: Localized;
  href: string;
}

/** Capturas de la aplicación en marcha, con datos de demostración. */
export interface ProjectScreens {
  desktop?: ImageMetadata[];
  phones?: ImageMetadata[];
}

export interface Project {
  id: string;
  name: string;
  summary: Localized;
  tools: string[];
  links: ProjectLink[];
  group: ProjectGroupId;
  featured?: boolean;
  /** Dato verificable que distingue al proyecto (premio, pruebas…). */
  highlight?: Localized;
  /** Color de marca con el que se tiñe la ficha. */
  accent: string;
  features: Localized[];
  screens: ProjectScreens;
  architecture: ArchitectureLayer[];
}

export const projectGroups = [
  { id: 'mobile', title: { es: 'Móvil y multiplataforma', en: 'Mobile and cross-platform' } },
  { id: 'web', title: { es: 'Web interactiva y fintech', en: 'Interactive web and fintech' } },
  { id: 'desktop', title: { es: 'Escritorio y sistemas', en: 'Desktop and systems' } },
  { id: 'hackathon', title: { es: 'Hackathons y Web3', en: 'Hackathons and Web3' } },
] as const;
export type ProjectGroupId = (typeof projectGroups)[number]['id'];

const layer = {
  client: { es: 'Interfaz', en: 'Interface' },
  server: { es: 'Servicio', en: 'Service' },
  data: { es: 'Datos', en: 'Data' },
  chain: { es: 'Cadena', en: 'Chain' },
  gateway: { es: 'Entrada', en: 'Gateway' },
  events: { es: 'Eventos', en: 'Events' },
  channel: { es: 'Canales', en: 'Channels' },
} satisfies Record<string, Localized>;

const link = {
  demo: { es: 'Ver demo', en: 'Live demo' },
  code: { es: 'Código', en: 'Code' },
  frontend: { es: 'Código del frontend', en: 'Frontend code' },
  backend: { es: 'Código del backend', en: 'Backend code' },
} satisfies Record<string, Localized>;

const github = (repo: string) => `https://github.com/mdavila-2001/${repo}`;

export const projects: Project[] = [
  {
    id: 'iyakusoft',
    name: 'IyakuSoft',
    group: 'mobile',
    featured: true,
    highlight: { es: 'Más de 1380 pruebas automatizadas', en: '1,380+ automated tests' },
    summary: {
      es: 'Mercado agrícola en un monorepo de TypeScript: app móvil, portal web y API comparten el mismo código base.',
      en: 'Farm marketplace in a TypeScript monorepo: mobile app, web portal and API share one codebase.',
    },
    accent: '#2f9a4c',
    screens: { desktop: [iyakusoftDesktop], phones: [iyakusoftCarrier, iyakusoftProducer] },
    features: [
      {
        es: 'El pago por QR queda en custodia y se libera cuando el comprador recibe su pedido.',
        en: 'QR payments are held in escrow and released once the buyer receives the order.',
      },
      {
        es: 'El transportista cierra la entrega con un PIN de cuatro dígitos que solo ve el comprador.',
        en: 'Carriers close a delivery with a four-digit PIN only the buyer can see.',
      },
      {
        es: 'Productor, comprador y transportista ven solo los datos que les tocan.',
        en: 'Producers, buyers and carriers each see only the data meant for them.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Expo', 'React 19'] },
      { name: layer.server, nodes: ['Express'] },
      { name: layer.data, nodes: ['PostgreSQL'] },
    ],
    tools: ['TypeScript', 'React Native', 'Expo', 'React', 'Express', 'PostgreSQL'],
    links: [{ label: link.demo, href: 'https://app-iyakusoft-dev.netlify.app' }],
  },
  {
    id: 'mapstay',
    name: 'MapStay',
    group: 'mobile',
    summary: {
      es: 'Plataforma de alojamientos con dos apps: una para buscar en el mapa y reservar, y otra para administrar propiedades.',
      en: 'Lodging platform with two apps: one to search the map and book, another to manage properties.',
    },
    accent: '#2dd4bf',
    screens: { phones: [mapstayList, mapstayDetail, mapstayHost] },
    features: [
      {
        es: 'El huésped alterna entre lista y mapa, filtra y reserva por fechas.',
        en: 'Guests switch between list and map, filter, and book by date.',
      },
      {
        es: 'El anfitrión publica sus alojamientos con fotos y consulta sus reservas.',
        en: 'Hosts list their places with photos and check their bookings.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Guest: React Native', 'Host: Flutter'] },
      { name: layer.server, nodes: ['API (REST)'] },
    ],
    tools: ['React Native', 'Expo', 'TypeScript', 'Flutter', 'Dart'],
    links: [
      { label: { es: 'Código de la app de huéspedes', en: 'Guest app code' }, href: github('mapstay_guest') },
      { label: { es: 'Código de la app de anfitriones', en: 'Host app code' }, href: github('mapstay_host') },
    ],
  },
  {
    id: 'gopuppy',
    name: 'GoPuppy',
    group: 'mobile',
    summary: {
      es: 'App Android nativa con dos roles: el dueño pide el paseo y el paseador lo acepta, comparte su ubicación por GPS y sube fotos.',
      en: 'Native Android app with two roles: owners request a walk, and walkers accept it, share their GPS location and upload photos.',
    },
    accent: '#f08a3c',
    screens: { phones: [gopuppyOwner, gopuppyOnboarding, gopuppyWalker] },
    features: [
      {
        es: 'El dueño registra a sus mascotas, elige paseador y califica cada paseo.',
        en: 'Owners register their pets, choose a walker and rate each walk.',
      },
      {
        es: 'El paseador activa su disponibilidad y acepta o rechaza solicitudes.',
        en: 'Walkers set their availability and accept or reject requests.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Android + Compose', 'Google Maps', 'GPS'] },
      { name: layer.server, nodes: ['API (REST)'] },
    ],
    tools: ['Kotlin', 'Jetpack Compose', 'Google Maps'],
    links: [{ label: link.code, href: github('GoPuppy') }],
  },
  {
    id: 'symbiolink',
    name: 'SymbioLink',
    group: 'web',
    featured: true,
    highlight: { es: 'Siete microservicios en Java, Python y TypeScript', en: 'Seven microservices in Java, Python and TypeScript' },
    summary: {
      es: 'Una sola página con todos tus enlaces, tu diseño y tus estadísticas. La construimos en equipo sobre microservicios que se comunican por eventos.',
      en: 'One page with all your links, your design and your stats. Built as a team on microservices that communicate through events.',
    },
    accent: '#6d3be0',
    screens: { desktop: [symbiolinkDesktop], phones: [symbiolinkPhone] },
    features: [
      {
        es: 'El editor muestra en vivo cómo queda la página en el teléfono, con temas intercambiables.',
        en: 'The editor previews the phone version live, with interchangeable themes.',
      },
      {
        es: 'La página pública se genera en el servidor para que los buscadores la lean completa.',
        en: 'The public page is rendered on the server so search engines can read all of it.',
      },
      {
        es: 'Visitas y clics se procesan aparte, por mensajes, sin frenar a quien visita.',
        en: 'Visits and clicks are processed separately through messaging, without slowing visitors down.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Angular + SSR'] },
      { name: layer.gateway, nodes: ['NestJS', 'Redis'] },
      { name: layer.server, nodes: ['Spring Boot', 'Django', 'NestJS'] },
      { name: layer.events, nodes: ['RabbitMQ'] },
      { name: layer.data, nodes: ['PostgreSQL', 'MongoDB'] },
    ],
    tools: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Python', 'Django', 'NestJS', 'RabbitMQ'],
    links: [],
  },
  {
    id: 'gamijira',
    name: 'GamiJira',
    group: 'web',
    highlight: { es: 'Más de 800 pruebas unitarias', en: '800+ unit tests' },
    summary: {
      es: 'Gestor de tareas con mecánicas de videojuego: niveles, rachas, misiones diarias y un jefe semanal que el equipo derrota cumpliendo.',
      en: 'Task manager with video game mechanics: levels, streaks, daily quests and a weekly boss the team defeats by getting things done.',
    },
    accent: '#f0224f',
    screens: { desktop: [gamijiraDesktop], phones: [gamijiraPhone] },
    features: [
      {
        es: 'Cada tarea da XP y monedas para la tienda, el avatar y los congeladores de racha.',
        en: 'Every task earns XP and coins for the shop, the avatar and streak freezes.',
      },
      {
        es: 'Tablero Kanban con permisos de dueño, miembro y visor.',
        en: 'Kanban board with owner, member and viewer permissions.',
      },
      {
        es: 'Reportes de cumplimiento, aporte por persona y avance por actividad.',
        en: 'Reports on completion, individual contribution and progress per activity.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Angular + NgRx'] },
      { name: layer.server, nodes: ['NestJS'] },
      { name: layer.data, nodes: ['PostgreSQL'] },
    ],
    tools: ['Angular', 'TypeScript', 'NgRx', 'Chart.js', 'NestJS', 'PostgreSQL'],
    links: [
      { label: link.frontend, href: github('gamijira') },
      { label: link.backend, href: github('gamijira_backend') },
    ],
  },
  {
    id: 'avinor',
    name: 'Avinor',
    group: 'web',
    summary: {
      es: 'Sitio corporativo bilingüe para una empresa avícola de Santa Cruz que abastece a tiendas, distribuidores y restaurantes.',
      en: 'Bilingual company website for an egg producer in Santa Cruz that supplies shops, distributors and restaurants.',
    },
    accent: '#e0a63a',
    screens: { desktop: [avinorDesktop], phones: [avinorPhone] },
    features: [
      {
        es: 'Seis secciones en español e inglés, con textos y rutas centralizados.',
        en: 'Six sections in Spanish and English, with copy and routes kept in one place.',
      },
      {
        es: 'Pedidos por WhatsApp y postulaciones por correo, sin depender de un servidor.',
        en: 'Orders through WhatsApp and job applications by email, with no server to maintain.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Astro'] },
      { name: layer.channel, nodes: ['WhatsApp', 'Email'] },
    ],
    tools: ['Astro', 'TypeScript', 'CSS'],
    links: [],
  },
  {
    id: 'lumiere',
    name: 'Lumiere',
    group: 'web',
    summary: {
      es: 'Reserva de entradas de cine con un mapa interactivo de butacas. La base de datos impide vender la misma butaca dos veces.',
      en: 'Cinema booking with an interactive seat map. The database makes it impossible to sell the same seat twice.',
    },
    accent: '#22d3ee',
    screens: { desktop: [lumiereDesktop], phones: [lumierePhone] },
    features: [
      {
        es: 'Las butacas libres, elegidas y ocupadas se distinguen de un vistazo.',
        en: 'Free, selected and taken seats are easy to tell apart.',
      },
      {
        es: 'El monto se actualiza al elegir butacas, antes de confirmar la compra.',
        en: 'The total updates as seats are picked, before confirming the purchase.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['React'] },
      { name: layer.server, nodes: ['NestJS'] },
      { name: layer.data, nodes: ['PostgreSQL'] },
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL'],
    links: [
      { label: link.frontend, href: github('lumiere_web') },
      { label: link.backend, href: github('lumiere_backend') },
    ],
  },
  {
    id: 'koda',
    name: 'Koda',
    group: 'web',
    summary: {
      es: 'Gestor de proyectos en equipo con un tablero Kanban de arrastrar y soltar, sobre una API con arquitectura limpia.',
      en: 'Team project tracker with a drag-and-drop Kanban board, on top of an API built with clean architecture.',
    },
    accent: '#38a8f0',
    screens: { desktop: [kodaDesktop] },
    features: [
      {
        es: 'Los tickets se mueven entre columnas con arrastrar y soltar.',
        en: 'Tickets move between columns with drag and drop.',
      },
      {
        es: 'El dominio no depende de Express ni de PostgreSQL, y Zod valida cada entrada.',
        en: 'The domain does not depend on Express or PostgreSQL, and Zod validates every input.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['React + dnd-kit'] },
      { name: layer.server, nodes: ['Express'] },
      { name: layer.data, nodes: ['PostgreSQL'] },
    ],
    tools: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Zod'],
    links: [
      { label: link.frontend, href: github('koda_frontend') },
      { label: link.backend, href: github('koda_backend') },
    ],
  },
  {
    id: 'kickoff-club',
    name: 'Kickoff Club',
    group: 'web',
    summary: {
      es: 'Ligas privadas de pronósticos del Mundial. Al terminar cada partido se calculan los puntos y se reordena la tabla.',
      en: 'Private World Cup prediction leagues. When a match ends, points are scored and the leaderboard is reordered.',
    },
    accent: '#f59e0b',
    screens: { desktop: [kickoffPredictions, kickoffLeague] },
    features: [
      {
        es: 'Cada liga privada tiene su código de invitación y su propia tabla.',
        en: 'Each private league has its own invite code and leaderboard.',
      },
      {
        es: 'La interfaz bloquea cada pronóstico cuando empieza el partido.',
        en: 'The interface locks each prediction when the match starts.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['React + Zustand'] },
      { name: layer.server, nodes: ['NestJS'] },
      { name: layer.data, nodes: ['PostgreSQL', 'TheSportsDB'] },
    ],
    tools: ['React', 'TypeScript', 'Zustand', 'NestJS', 'PostgreSQL'],
    links: [
      { label: link.frontend, href: github('kickoff_club') },
      { label: link.backend, href: github('kickoff_club_api') },
    ],
  },
  {
    id: 'aportaya',
    name: 'AportaYa',
    group: 'web',
    summary: {
      es: 'Plataforma de crowdfunding con moderación de campañas y una pasarela de pagos simulada.',
      en: 'Crowdfunding platform with campaign moderation and a simulated payment gateway.',
    },
    accent: '#16c768',
    screens: { desktop: [aportayaDesktop], phones: [aportayaPhone] },
    features: [
      {
        es: 'Campañas con categorías, filtros y avance hacia la meta.',
        en: 'Campaigns with categories, filters and progress towards the goal.',
      },
      {
        es: 'Un panel de administración para revisar usuarios y campañas pendientes.',
        en: 'An admin dashboard to review pending users and campaigns.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['HTML + CSS + JS'] },
      { name: layer.server, nodes: ['Express'] },
      { name: layer.data, nodes: ['PostgreSQL'] },
    ],
    tools: ['Express', 'PostgreSQL', 'Docker'],
    links: [{ label: link.code, href: github('aportaya') }],
  },
  {
    id: 'nexgen',
    name: 'NeX_GEn',
    group: 'hackathon',
    featured: true,
    highlight: {
      es: '2.º lugar en Bolivia, Dev3pack Global Hackathon 2026',
      en: '2nd place in Bolivia, Dev3pack Global Hackathon 2026',
    },
    summary: {
      es: 'Emite y verifica títulos y certificados en Solana. El documento se cifra en el navegador y la cadena solo guarda su huella, sin datos personales. Creado en equipo y aceptado en The Bridge Accelerator.',
      en: 'Issues and verifies degrees and certificates on Solana. Documents are encrypted in the browser and the chain only stores their fingerprint, never personal data. Built as a team and accepted into The Bridge Accelerator.',
    },
    accent: '#7c5cff',
    screens: { desktop: [nexgenDesktop] },
    features: [
      {
        es: 'Cualquiera puede verificar un certificado sin pedir permiso a quien lo emitió.',
        en: 'Anyone can verify a certificate without asking its issuer for permission.',
      },
      {
        es: 'Los datos personales nunca llegan a la cadena.',
        en: 'Personal data never reaches the chain.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Next.js', 'Web Crypto'] },
      { name: layer.chain, nodes: ['Solana + Anchor'] },
      { name: layer.data, nodes: ['Supabase'] },
    ],
    tools: ['Next.js', 'TypeScript', 'Solana', 'Rust', 'Supabase'],
    links: [
      { label: link.demo, href: 'https://nex-gen-governance-credentials.netlify.app/' },
      { label: link.code, href: github('NeX_GEn_gov-credential-vault') },
    ],
  },
  {
    id: 'cambatech',
    name: 'CambaTech',
    group: 'hackathon',
    featured: true,
    highlight: { es: 'NASA Space Apps Challenge 2026', en: 'NASA Space Apps Challenge 2026' },
    summary: {
      es: 'Apoyo a decisiones agronómicas a partir de datos satelitales de clima, imágenes y humedad del suelo.',
      en: 'Agronomic decision support from satellite climate, imagery and soil-moisture data.',
    },
    accent: '#c9973f',
    screens: { desktop: [cambatechDesktop], phones: [cambatechPhone] },
    features: [
      {
        es: 'Compara tres rotaciones de cultivo para un campo real y las ordena según tus prioridades.',
        en: 'Compares three crop rotations for a real field and ranks them by your priorities.',
      },
      {
        es: 'Explica cada recomendación: qué dicen los datos, qué es incierto y qué revisar en el campo.',
        en: 'Explains every recommendation: what the data says, what is uncertain and what to check in the field.',
      },
      {
        es: 'Muestra los datos satelitales crudos y los ya limpios, uno junto al otro.',
        en: 'Shows raw and cleaned satellite data side by side.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['React + Leaflet'] },
      { name: layer.server, nodes: ['FastAPI'] },
      { name: layer.data, nodes: ['NASA POWER', 'Landsat', 'SMAP L4'] },
    ],
    tools: ['React', 'FastAPI', 'Leaflet', 'NASA'],
    links: [{ label: link.demo, href: 'https://cambatech.onrender.com' }],
  },
  {
    id: 'hilo-magico',
    name: 'Hilo Mágico',
    group: 'web',
    summary: {
      es: 'Comercio electrónico para tiendas de ropa y costura, con catálogo, carrito y servicios a medida.',
      en: 'E-commerce for clothing and tailoring shops, with a catalog, a cart and made-to-measure services.',
    },
    accent: '#a87bdc',
    screens: { desktop: [hiloMagicoDesktop], phones: [hiloMagicoPhone] },
    features: [
      {
        es: 'Varias tiendas en una plataforma, con permisos según el rol de cada persona en cada tienda.',
        en: 'Several shops on one platform, with permissions based on each person\'s role in each shop.',
      },
      {
        es: 'Un chatbot de WhatsApp responde a partir de documentos PDF.',
        en: 'A WhatsApp chatbot answers from PDF documents.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Astro', 'WhatsApp'] },
      { name: layer.server, nodes: ['FastAPI'] },
      { name: layer.data, nodes: ['PostgreSQL', 'Qdrant', 'Redis'] },
    ],
    tools: ['Astro', 'TypeScript', 'Sass', 'FastAPI', 'PostgreSQL', 'Qdrant', 'Redis'],
    links: [
      { label: link.frontend, href: github('hilo-magico') },
      { label: link.backend, href: github('hilo_magico_backend') },
      { label: { es: 'Código del chatbot', en: 'Chatbot code' }, href: github('chatbot-hilo-magico') },
    ],
  },
  {
    id: 'cpa',
    name: 'Centro de Preparación Académica',
    group: 'desktop',
    summary: {
      es: 'Aplicación de escritorio para llevar las ventas y la contabilidad de un centro de estudios. Creada en equipo.',
      en: 'Desktop application for the sales and accounting of a tutoring center. Built as a team.',
    },
    accent: '#2f6fd0',
    screens: { desktop: [cpaEntries, cpaSales] },
    features: [
      {
        es: 'Ventas por clase, paquete o producto, con efectivo, QR y cuentas por cobrar.',
        en: 'Sales by class, package or product, with cash, QR and accounts receivable.',
      },
      { es: 'Transacciones contables con debe y haber.', en: 'Accounting transactions with debit and credit.' },
    ],
    architecture: [
      { name: layer.client, nodes: ['Flet'] },
      { name: layer.server, nodes: ['Python', 'pandas'] },
      { name: layer.data, nodes: ['CSV'] },
    ],
    tools: ['Python', 'Flet', 'pandas'],
    links: [{ label: link.code, href: github('cpa') }],
  },
  {
    id: 'videogame-server',
    name: 'Servidor de videojuegos',
    group: 'desktop',
    summary: {
      es: 'Simulador que muestra cómo un sistema operativo reparte procesador y memoria entre los procesos de un juego.',
      en: 'Simulator that shows how an operating system shares CPU and memory among the processes of a game.',
    },
    accent: '#7d8ca3',
    screens: { desktop: [videogameServerDesktop] },
    features: [
      {
        es: 'Planificación Round Robin con colas de procesos listos, en ejecución y bloqueados.',
        en: 'Round Robin scheduling with ready, running and blocked queues.',
      },
      {
        es: 'Asigna, libera y desfragmenta la memoria, y registra cada evento.',
        en: 'Allocates, frees and defragments memory, and logs every event.',
      },
    ],
    architecture: [
      { name: layer.client, nodes: ['Tkinter'] },
      { name: layer.server, nodes: ['Scheduler', 'MemoryManager', 'Logger'] },
    ],
    tools: ['Python', 'Tkinter'],
    links: [{ label: link.code, href: github('videogame-server-semaphore') }],
  },
];

/** Frameworks por los que se puede filtrar; el resto de `tools` son lenguajes, bases o librerías. */
const frameworkNames = [
  'React', 'React Native', 'Next.js', 'Angular', 'Astro', 'Flutter', 'Jetpack Compose',
  'NestJS', 'Express', 'FastAPI', 'Spring Boot', 'Django', 'Flet', 'Tkinter',
];

export const frameworkSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const frameworksOf = ({ tools }: Project) => tools.filter((tool) => frameworkNames.includes(tool));

/** Cada framework con su número de proyectos, del más usado al menos usado. */
export const frameworks = frameworkNames
  .map((name) => ({ name, count: projects.filter((project) => project.tools.includes(name)).length }))
  .filter(({ count }) => count > 0)
  .sort((a, b) => b.count - a.count);
