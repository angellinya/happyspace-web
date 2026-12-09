import { intlLocale, timeZone, type Lang } from '../i18n/config';

/**
 * Event dates are authored as local Istanbul wall-clock time ("2027-01-14T19:30").
 * We parse them as UTC+3 (Türkiye observes no DST) so build servers in any
 * timezone produce the same output.
 */
export function parseLocal(value: string | Date): Date {
  if (value instanceof Date) return value;
  const s = String(value).trim();
  if (/([zZ]|[+-]\d\d:?\d\d)$/.test(s)) return new Date(s);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(`${s}T00:00:00+03:00`);
  if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}$/.test(s)) return new Date(`${s.replace(' ', 'T')}:00+03:00`);
  return new Date(`${s.replace(' ', 'T')}+03:00`);
}

const fmt = (lang: Lang, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(intlLocale[lang], { timeZone, ...opts });

export const day = (d: Date, lang: Lang) => fmt(lang, { day: '2-digit' }).format(d);
export const monthShort = (d: Date, lang: Lang) => fmt(lang, { month: 'short' }).format(d).replace('.', '');
export const monthLong = (d: Date, lang: Lang) => fmt(lang, { month: 'long' }).format(d);
export const weekday = (d: Date, lang: Lang) => fmt(lang, { weekday: 'long' }).format(d);
export const year = (d: Date, lang: Lang) => fmt(lang, { year: 'numeric' }).format(d);
export const time = (d: Date, lang: Lang) => fmt(lang, { hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
export const fullDate = (d: Date, lang: Lang) => fmt(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
export const isoDate = (d: Date) => d.toISOString();
