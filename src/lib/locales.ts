export const locales = ['ru', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeSwitchScrollStorageKey =
  'portfolio:locale-switch-scroll-position';

export function getLocalePrefix(locale: Locale): '' | '/ru' {
  return locale === defaultLocale ? '' : '/ru';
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
  const pathWithoutLocale =
    pathname === '/ru'
      ? '/'
      : pathname.startsWith('/ru/')
        ? pathname.slice(3)
        : pathname;

  return localizePath(locale, pathWithoutLocale as `/${string}`);
}
