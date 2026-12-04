import { createT, LOCALES, lookup, type Locale } from '@salon/i18n';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { setFormatLocale } from './format';

const KEY = 'salon.lang';

/** Saved choice, else the browser language if we have it, else German (D-073). Per device. */
function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && (LOCALES as string[]).includes(saved)) return saved as Locale;
  } catch {
    /* storage blocked */
  }
  const nav = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : [];
  for (const l of nav) {
    const base = l?.slice(0, 2).toLowerCase();
    if (base && (LOCALES as string[]).includes(base)) return base as Locale;
  }
  return 'de';
}

const Ctx = createContext<{ locale: Locale; setLocale: (l: Locale) => void }>({ locale: 'de', setLocale: () => undefined });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setState] = useState<Locale>(initialLocale);
  setFormatLocale(locale); // dates and prices follow the language (before children render)
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const setLocale = useCallback((l: Locale) => {
    setState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* this visit only */
    }
  }, []);
  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocale() {
  return useContext(Ctx);
}

/** t('ui.submit'), t('ui.minutes', { n: 30 }); list(key) for arrays; has(key) for optional texts. */
export function useT() {
  const { locale } = useContext(Ctx);
  return useMemo(() => {
    const t = createT(locale);
    const list = (key: string) => (lookup(locale, key) as readonly string[]) ?? [];
    const has = (key: string) => typeof lookup(locale, key) === 'string';
    return Object.assign(t, { list, has, locale });
  }, [locale]);
}

/** Native names: everyone finds their own language. */
export const LANGUAGE_NAMES: Record<Locale, string> = { de: 'Deutsch', en: 'English', it: 'Italiano' };
