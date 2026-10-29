import { resolveSiteUrl } from '../lib/validation';
import type { SiteConfig } from '../types/content';

export const siteConfig: SiteConfig = {
  name: 'Oleg',
  role: 'Developer',
  description:
    'A developer portfolio exploring thoughtful interfaces, clear technical decisions, and accessible web experiences. Featured projects are sample concepts.',
  language: 'en',
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  socialLinks: [],
};
