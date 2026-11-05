import type { MetadataRoute } from 'next';
import { siteConfig } from '@/content/site';
import { getProjects } from '@/lib/content';
import { getLanguageAlternates, locales, localizePath } from '@/lib/locales';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: `/${string}`[] = [
    '/',
    ...getProjects().map(({ slug }) => `/projects/${slug}` as const),
  ];
  const absolute = (path: string) => new URL(path, siteConfig.url).href;
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(localizePath(locale, path)),
      priority: path === '/' ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(getLanguageAlternates(path)).map(
            ([language, href]) => [language, absolute(href)],
          ),
        ),
      },
    })),
  );
}
