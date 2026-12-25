import type { Localized } from '@/i18n/config';

export const profile = {
  name: 'Marcelo Dávila',
  fullName: 'Danny Marcelo Dávila Barrancos',
  email: 'dmarcelo201@gmail.com',
  location: { es: 'Santa Cruz, Bolivia (UTC-4)', en: 'Santa Cruz, Bolivia (UTC-4)' } satisfies Localized,
  cvFile: 'cv/marcelo-davila-cv.pdf',
};

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/mdavila-2001' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/marcelo-d%C3%A1vila/' },
  { label: 'Instagram', href: 'https://instagram.com/dannymdb01' },
  { label: 'WhatsApp', href: 'https://wa.me/59177682259' },
];

export const education: Localized<string[]> = {
  es: [
    'Ingeniería de Sistemas, Universidad NUR (en curso)',
    'Análisis de Datos, UPSA (2023)',
    'Bachiller en Humanidades, Saint George School (2019)',
  ],
  en: [
    'B.Sc. in Systems Engineering, Universidad NUR (in progress)',
    'Data Analysis, UPSA (2023)',
    'High school diploma, Saint George School (2019)',
  ],
};

export const spokenLanguages: Localized<string[]> = {
  es: ['Español (nativo)', 'Inglés (avanzado)', 'Guaraní (intermedio)', 'Italiano (básico)'],
  en: ['Spanish (native)', 'English (advanced)', 'Guaraní (intermediate)', 'Italian (basic)'],
};
