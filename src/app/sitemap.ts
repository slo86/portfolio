import type { MetadataRoute } from 'next';
import { siteConfig } from '@/content/site';
import { getProjects } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, priority: 1 },
    ...getProjects().map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      priority: 0.8,
    })),
  ];
}
