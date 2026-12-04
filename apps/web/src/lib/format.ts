import { formatHm, parseLocalDate, weekdayOf, WEEKDAYS, type LocalDate } from '@salon/engine';
import { lookup, translate, type Locale } from '@salon/i18n';

/** Set by I18nProvider: the formatters below follow the chosen language (D-073). */
let locale: Locale = 'de';
export function setFormatLocale(l: Locale) {
  locale = l;
}
const arr = (key: string) => lookup(locale, key) as readonly string[];
const INTL: Record<Locale, string> = { de: 'de-DE', en: 'en-GB', it: 'it-IT' };
export const intlLocale = () => INTL[locale];
/** Duration units per language: "Min."/"Std." in German, "min"/"h" in English and Italian. */
export const durationUnits = () => (locale === 'de' ? { min: 'Min.', h: 'Std.' } : { min: 'min', h: 'h' });

export const hm = formatHm;

/** "Di., 3. November 2026" / "Tue, 3 November 2026" / "mar 3 novembre 2026" – dates in words everywhere. */
export function dateLong(date: LocalDate): string {
  const { year, month, day } = parseLocalDate(date);
  const wd = arr('weekdayShort')[WEEKDAYS.indexOf(weekdayOf(date))]!;
  const m = arr('monthLong')[month - 1]!;
  if (locale === 'en') return `${wd}, ${day} ${m} ${year}`;
  if (locale === 'it') return `${wd.toLowerCase()} ${day} ${m} ${year}`;
  return `${wd}., ${day}. ${m} ${year}`;
}
export function dateShort(date: LocalDate): string {
  const { month, day } = parseLocalDate(date);
  const [d, m] = [String(day).padStart(2, '0'), String(month).padStart(2, '0')];
  return locale === 'de' ? `${d}.${m}.` : `${d}/${m}`;
}
export function weekdayShort(date: LocalDate): string {
  return arr('weekdayShort')[WEEKDAYS.indexOf(weekdayOf(date))]!;
}
export function weekdayLong(date: LocalDate): string {
  return arr('weekdayLong')[WEEKDAYS.indexOf(weekdayOf(date))]!;
}
export const euro = (cents: number) =>
  new Intl.NumberFormat(INTL[locale], { style: 'currency', currency: 'EUR', minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);

export function priceText(p: { cents: number; isFrom: boolean } | null | undefined): string | null {
  return p ? `${p.isFrom ? `${translate(locale, 'ui.from')} ` : ''}${euro(p.cents)}` : null;
}

/** Readable phone number for display (links keep the raw value): +4915123456789 → +49 1512 3456789 (example). */
export function formatPhone(p: string): string {
  const m = /^\+(\d{2})(\d{3,4})(\d+)$/.exec(p.replace(/[\s/-]/g, ''));
  return m ? `+${m[1]} ${m[2]} ${m[3]}` : p;
}
