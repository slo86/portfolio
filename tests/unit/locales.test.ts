import { describe, expect, it } from 'vitest';
import {
  getLanguageAlternates,
  localizePath,
  switchLocalePath,
} from '@/lib/locales';
import { createSiteMetadata } from '@/lib/metadata';

describe('locale routing', () => {
  it.each([
    ['/', '/', '/ru'],
    ['/ru', '/', '/ru'],
    ['/ru/', '/', '/ru'],
    ['/projects/lumen', '/projects/lumen', '/ru/projects/lumen'],
    ['/ru/projects/lumen', '/projects/lumen', '/ru/projects/lumen'],
    ['/russian', '/russian', '/ru/russian'],
  ])(
    'switches %s without losing or duplicating path segments',
    (path, en, ru) => {
      expect(switchLocalePath(path, 'en')).toBe(en);
      expect(switchLocalePath(path, 'ru')).toBe(ru);
    },
  );

  it('keeps canonical paths and language alternatives consistent', () => {
    expect(getLanguageAlternates('/projects/lumen')).toEqual({
      en: '/projects/lumen',
      ru: '/ru/projects/lumen',
      'x-default': '/projects/lumen',
    });
    for (const locale of ['ru', 'en'] as const) {
      const metadata = createSiteMetadata(locale);
      expect(metadata.alternates?.canonical).toBe(localizePath(locale));
      expect(metadata.alternates?.languages).toEqual(getLanguageAlternates());
      expect(metadata.openGraph).toMatchObject({
        locale: locale === 'ru' ? 'ru_RU' : 'en_US',
        images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
      });
    }
  });
});
