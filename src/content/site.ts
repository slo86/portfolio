import { resolveSiteUrl } from '../lib/validation';
import type { SiteConfig } from '../types/content';

export const siteConfig: SiteConfig = {
  name: 'Oleg Slepov',
  tagline: 'Portfolio',
  role: 'Senior software engineer',
  description:
    'A developer portfolio exploring thoughtful interfaces, clear technical decisions, and accessible web experiences. Featured projects are sample concepts.',
  language: 'en',
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  showCvButton: true,
  cvUrls: {
    en: '/cv/oleg-slepov-cv-en.pdf',
    ru: '/cv/oleg-slepov-cv-ru.pdf',
  },
  socialLinks: [],
  contactLinks: [
    {
      label: 'Telegram',
      value: '@your_username',
      href: 'https://example.com/contact/telegram',
      kind: 'telegram',
    },
    {
      label: 'Email',
      value: 'hello@example.com',
      href: 'mailto:hello@example.com',
      kind: 'email',
    },
    {
      label: 'WhatsApp',
      value: '+0 000 000 00 00',
      href: 'https://example.com/contact/whatsapp',
      kind: 'whatsapp',
    },
    {
      label: 'Discord',
      value: 'your_username',
      href: 'https://example.com/contact/discord',
      kind: 'discord',
    },
  ],
};
