import type { MetadataRoute } from 'next';
import { siteConfig } from '@/content/site';
import { getProjects } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects();
  const languageAlternates = (path: string) => ({
    languages: {
      ru: `${siteConfig.url}/ru${path === '/' ? '' : path}`,
      en: `${siteConfig.url}${path}`,
      'x-default': `${siteConfig.url}${path}`,
    },
  });

  return [
    {
      url: siteConfig.url,
      priority: 1,
      alternates: languageAlternates('/'),
    },
    {
      url: `${siteConfig.url}/ru`,
      priority: 1,
      alternates: languageAlternates('/'),
    },
    ...projects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      priority: 0.8,
      alternates: languageAlternates(`/projects/${project.slug}`),
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.url}/ru/projects/${project.slug}`,
      priority: 0.8,
      alternates: languageAlternates(`/projects/${project.slug}`),
    })),
  ];
}
