import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Hero } from '@/components/sections/Hero';
import { getDictionary } from '@/content/i18n';

describe('optional CV download', () => {
  it.each(['en', 'ru'] as const)(
    'requires both an enabled flag and a URL in %s',
    (locale) => {
      const dictionary = getDictionary(locale);
      const render = (showCvButton: boolean, cvUrl?: string) =>
        renderToStaticMarkup(
          createElement(Hero, {
            messages: dictionary.hero,
            role: dictionary.metadata.role,
            showCvButton,
            cvUrl,
          }),
        );
      expect(render(false, '/cv/example.pdf')).not.toContain('hero-cv-link');
      expect(render(true)).not.toContain('hero-cv-link');
      const enabled = render(true, '/cv/example.pdf');
      expect(enabled).toContain('href="/cv/example.pdf" download=""');
      expect(enabled).toContain(dictionary.hero.downloadCv);
    },
  );
});
