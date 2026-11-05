import { resolveSiteUrl } from '../lib/validation';
import type { SiteConfig } from '../types/content';

export const siteConfig: SiteConfig = {
  name: 'Oleg Slepov',
  tagline: 'Portfolio',
  role: 'Senior software engineer',
  description:
    'A developer portfolio featuring production work and clearly labeled sample projects across thoughtful interfaces, technical systems, and accessible web experiences.',
  language: 'en',
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  showCvButton: false,
  cvUrls: {
    en: '/cv/oleg-slepov-cv-en.pdf',
    ru: '/cv/oleg-slepov-resume-ru.pdf',
  },
  socialLinks: [],
  contactLinks: [
    {
      label: 'Telegram',
      value: 't.me/olegslepov',
      href: 'https://t.me/olegslepov',
      kind: 'telegram',
    },
    {
      label: 'Email',
      value: 'slepov.ol.n@gmail.com',
      href: 'mailto:slepov.ol.n@gmail.com',
      kind: 'email',
    },
    {
      label: 'WhatsApp',
      value: '+79875349408',
      href: 'https://wa.me/79875349408',
      kind: 'whatsapp',
    },
    {
      label: 'Discord',
      value: 'slo86',
      href: 'https://discord.com/app',
      kind: 'discord',
    },
  ],
};
