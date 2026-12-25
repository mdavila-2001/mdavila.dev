import type { Lang } from './config';

/** Convierte `AAAA-MM` en, por ejemplo, «may 2026». */
export function formatMonth(value: string, lang: Lang): string {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1));
  return new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}
