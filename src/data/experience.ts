import type { Localized } from '@/i18n/config';

export interface Job {
  role: Localized;
  company: string;
  /** Formato `AAAA-MM`. */
  start: string;
  /** Sin valor cuando es el puesto actual. */
  end?: string;
  achievements: Localized<string[]>;
  tools: string[];
  links?: { label: Localized; href: string }[];
}

export const jobs: Job[] = [
  {
    role: { es: 'Desarrollador de software, integración empresarial', en: 'Software Developer, Enterprise Integration' },
    company: 'Components Optimal 4 (Pricer AB)',
    start: '2026-05',
    achievements: {
      es: [
        'Diseñé y desplegué un middleware hexagonal en Python y FastAPI sobre Google Cloud Run y Cloud SQL.',
        'Construí una sincronización tolerante a fallos entre Jeeves ERP, Salesforce, Odoo 19 Enterprise y plataformas de facturación electrónica.',
        'Trabajo en Scrum con los equipos suecos de ingeniería y QA: entregas completas, validación de datos migrados y corrección de defectos en producción.',
      ],
      en: [
        'Designed and deployed a hexagonal Python and FastAPI middleware on Google Cloud Run and Cloud SQL.',
        'Built fault-tolerant synchronization between Jeeves ERP, Salesforce, Odoo 19 Enterprise and electronic invoicing platforms.',
        'Work in Scrum with the Swedish engineering and QA teams: end-to-end deliverables, migrated-data validation and production fixes.',
      ],
    },
    tools: ['Python', 'FastAPI', 'Google Cloud', 'PostgreSQL', 'Odoo'],
  },
  {
    role: { es: 'Ingeniero QA y desarrollador full stack', en: 'QA Engineer and Full Stack Developer' },
    company: 'Force One System Technologies',
    start: '2024-11',
    end: '2026-04',
    achievements: {
      es: [
        'Desarrollé y probé funcionalidades en producción de las apps de Condaty para iOS y Android.',
        'Construí funcionalidades web y móviles con React Native, Flutter, Angular y Next.js sobre APIs en Node.js, .NET y Laravel.',
        'Automaticé 40 pruebas de API en Pytest y ejecuté suites de extremo a extremo, regresión y carga.',
      ],
      en: [
        "Shipped and tested production features for Condaty's iOS and Android apps.",
        'Built web and mobile features with React Native, Flutter, Angular and Next.js over Node.js, .NET and Laravel APIs.',
        'Automated 40 API tests in Pytest and ran end-to-end, regression and load suites.',
      ],
    },
    tools: ['React Native', 'Flutter', 'Angular', 'Pytest', 'Selenium', 'Cypress', 'JMeter'],
    links: [
      { label: { es: 'Condaty Residentes en App Store', en: 'Condaty Residents on the App Store' }, href: 'https://apps.apple.com/us/app/condaty/id6473566782' },
      { label: { es: 'Condaty Residentes en Google Play', en: 'Condaty Residents on Google Play' }, href: 'https://play.google.com/store/apps/details?id=com.rnowner' },
      { label: { es: 'Condaty Guardias en App Store', en: 'Condaty Guards on the App Store' }, href: 'https://apps.apple.com/us/app/condaty-guardia/id6476694486' },
      { label: { es: 'Condaty Guardias en Google Play', en: 'Condaty Guards on Google Play' }, href: 'https://play.google.com/store/apps/details?id=com.rnguard' },
    ],
  },
  {
    role: { es: 'Desarrollador móvil', en: 'Mobile Developer' },
    company: 'Optiventa',
    start: '2025-02',
    end: '2025-05',
    achievements: {
      es: ['Me encargué de funcionalidades en Flutter integradas con Firebase y servicios Node.js, con pruebas unitarias en Python y JavaScript.'],
      en: ['Owned Flutter features integrated with Firebase and Node.js services, backed by Python and JavaScript unit tests.'],
    },
    tools: ['Flutter', 'Dart', 'Firebase', 'Node.js'],
  },
  {
    role: { es: 'Consultor de soluciones de negocio (pasantía)', en: 'Business Solutions Consultant Intern' },
    company: 'DIMA Ltda.',
    start: '2024-02',
    end: '2024-11',
    achievements: {
      es: ['Traduje requisitos de clientes en módulos ERP a medida en AL para Microsoft Dynamics 365 Business Central.'],
      en: ['Turned client requirements into custom ERP modules in AL for Microsoft Dynamics 365 Business Central.'],
    },
    tools: ['AL', 'Dynamics 365 Business Central'],
  },
  {
    role: { es: 'Pasante de reportes', en: 'Reporting Intern' },
    company: 'Tienda Amiga S.A.',
    start: '2023-10',
    end: '2024-01',
    achievements: {
      es: ['Automaticé reportes con procesos ETL en SQL Server y diseñé tableros interactivos en Tableau.'],
      en: ['Automated reporting with ETL processes in SQL Server and designed interactive Tableau dashboards.'],
    },
    tools: ['SQL Server', 'Tableau'],
  },
  {
    role: { es: 'Desarrollador móvil', en: 'Mobile Developer' },
    company: 'Solvertic S.R.L.',
    start: '2023-07',
    end: '2023-11',
    achievements: {
      es: ['Desarrollé en Flutter el frontend de la app corporativa de DelSur, con pruebas unitarias y servicios en Node.js y Firebase.'],
      en: ["Developed the Flutter frontend of DelSur's corporate app, with unit tests and Node.js and Firebase services."],
    },
    tools: ['Flutter', 'Firebase', 'Node.js'],
  },
  {
    role: { es: 'Desarrollador de software', en: 'Software Developer' },
    company: 'Universidad Privada de Santa Cruz de la Sierra (UPSA)',
    start: '2023-02',
    end: '2024-01',
    achievements: {
      es: ['Construí y probé software de evaluación psicométrica y automaticé flujos de trabajo internos.'],
      en: ['Built and tested psychometric assessment software and automated internal workflows.'],
    },
    tools: ['Node.js', 'Laravel', '.NET', 'MySQL'],
  },
];
