import type { Localized } from '@/i18n/config';

export interface SkillArea {
  id: string;
  name: Localized;
  description: Localized;
  tools: string[];
}

/** Las primeras `HIGHLIGHTED_TOOLS` herramientas de cada área se muestran en Inicio. */
export const HIGHLIGHTED_TOOLS = 4;

export const skillAreas: SkillArea[] = [
  {
    id: 'mobile',
    name: { es: 'Desarrollo móvil', en: 'Mobile development' },
    description: {
      es: 'Apps multiplataforma y Android nativo, publicadas en App Store y Google Play.',
      en: 'Cross-platform and native Android apps, shipped to the App Store and Google Play.',
    },
    tools: ['React Native', 'Flutter', 'Kotlin', 'Jetpack Compose', 'Expo', 'Firebase', 'Google Maps'],
  },
  {
    id: 'web',
    name: { es: 'Web e interfaces', en: 'Web and UI' },
    description: {
      es: 'Interfaces rápidas y accesibles, con interacciones que ayudan en vez de estorbar.',
      en: 'Fast, accessible interfaces with interactions that help instead of getting in the way.',
    },
    tools: ['React', 'Next.js', 'Angular', 'Astro', 'NgRx', 'Zustand', 'Tailwind CSS', 'Sass'],
  },
  {
    id: 'backend',
    name: { es: 'Backend', en: 'Backend' },
    description: {
      es: 'APIs REST con arquitectura hexagonal y contratos bien definidos.',
      en: 'REST APIs with hexagonal architecture and well-defined contracts.',
    },
    tools: ['FastAPI', 'Node.js', 'NestJS', '.NET', 'Express', 'Spring Boot', 'Laravel'],
  },
  {
    id: 'qa',
    name: { es: 'Ingeniería QA', en: 'QA engineering' },
    description: {
      es: 'Pruebas de API, de extremo a extremo, de regresión y de carga.',
      en: 'API, end-to-end, regression and load testing.',
    },
    tools: ['Pytest', 'Selenium', 'Cypress', 'Playwright', 'Vitest', 'Postman', 'JMeter'],
  },
  {
    id: 'cloud',
    name: { es: 'Nube y datos', en: 'Cloud and data' },
    description: {
      es: 'Contenedores, integración continua y bases relacionales y documentales.',
      en: 'Containers, continuous integration, and relational and document databases.',
    },
    tools: ['Google Cloud', 'Docker', 'PostgreSQL', 'GitHub Actions', 'Jenkins', 'SQL Server', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'web3',
    name: { es: 'Web3', en: 'Web3' },
    description: {
      es: 'Verificación en cadena sin exponer datos personales.',
      en: 'On-chain verification without exposing personal data.',
    },
    tools: ['Solana', 'Rust', 'IPFS', 'Passkeys', 'SHA-256'],
  },
];

export const programmingLanguages: SkillArea = {
  id: 'languages',
  name: { es: 'Lenguajes', en: 'Programming languages' },
  description: { es: 'En los que escribo código.', en: 'The ones I write code in.' },
  tools: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'Kotlin', 'SQL', 'C#', 'Rust', 'AL'],
};

export const workingMethods: SkillArea = {
  id: 'methods',
  name: { es: 'Herramientas y metodologías', en: 'Tools and methodologies' },
  description: { es: 'Con las que organizo y acelero el trabajo.', en: 'How I organize and speed up my work.' },
  tools: ['Git', 'Scrum', 'Claude Code', 'Codex', 'Antigravity', 'Prompt engineering'],
};
