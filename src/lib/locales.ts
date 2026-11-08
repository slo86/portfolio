export const locales = ['ru', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';

export const localeSwitchScrollStorageKey =
  'portfolio:locale-switch-scroll-position';

export function getLocalePrefix(locale: Locale): '' | '/en' {
  return locale === defaultLocale ? '' : '/en';
}

export function localizePath(locale: Locale, path: `/${string}` = '/') {
  const prefix = getLocalePrefix(locale);

  if (path === '/') return prefix || '/';
  return `${prefix}${path}`;
}

export function getLanguageAlternates(path: `/${string}` = '/') {
  return {
    ru: localizePath('ru', path),
    en: localizePath('en', path),
    'x-default': localizePath(defaultLocale, path),
  };
}

export function switchLocalePath(pathname: string, locale: Locale) {
  // Static rendering sees /ru paths before rewrites expose them without a prefix.
  const pathWithoutLocale = pathname.replace(/^\/(?:en|ru)(?=\/|$)/, '') || '/';

  return localizePath(locale, pathWithoutLocale as `/${string}`);
}
