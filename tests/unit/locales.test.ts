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
    ['/en', '/', '/ru'],
    ['/en/', '/', '/ru'],
    ['/ru', '/', '/ru'],
    ['/ru/', '/', '/ru'],
    [
      '/projects/get-content',
      '/projects/get-content',
      '/ru/projects/get-content',
    ],
    [
      '/en/projects/get-content',
      '/projects/get-content',
      '/ru/projects/get-content',
    ],
    [
      '/ru/projects/get-content',
      '/projects/get-content',
      '/ru/projects/get-content',
    ],
    ['/russian', '/russian', '/ru/russian'],
    ['/english', '/english', '/ru/english'],
  ])(
    'switches %s without losing or duplicating path segments',
    (path, en, ru) => {
      expect(switchLocalePath(path, 'en')).toBe(en);
      expect(switchLocalePath(path, 'ru')).toBe(ru);
    },
  );

  it('keeps canonical paths and language alternatives consistent', () => {
    expect(getLanguageAlternates('/projects/get-content')).toEqual({
      en: '/projects/get-content',
      ru: '/ru/projects/get-content',
      'x-default': '/projects/get-content',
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
