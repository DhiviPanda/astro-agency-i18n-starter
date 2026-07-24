export const LOCALES = ['es', 'en', 'fr'] as const;
export type Locale = typeof LOCALES[number];
export const DEFAULT_LOCALE: Locale = 'es';

export function isValidLocale(lang: string): lang is Locale {
  return LOCALES.includes(lang as Locale);
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, lang] = url.pathname.split('/');
  if (isValidLocale(lang)) return lang;
  return DEFAULT_LOCALE;
}

export function getAlternateUrls(currentPath: string, currentLocale: Locale) {
  const pathWithoutLocale = currentPath.replace(`/${currentLocale}`, '') || '/';
  return LOCALES.map((locale) => ({
    locale,
    url: locale === DEFAULT_LOCALE
      ? pathWithoutLocale
      : `/${locale}${pathWithoutLocale}`,
    isCurrent: locale === currentLocale,
  }));
}

export function localePath(path: string, locale: Locale): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return cleanPath;
  return `/${locale}${cleanPath}`;
}

// Etiquetas hreflang para el head
export function getHreflangTags(currentPath: string, currentLocale: Locale) {
  return getAlternateUrls(currentPath, currentLocale).map(({ locale, url }) => ({
    hreflang: locale,
    href: url,
  }));
}
