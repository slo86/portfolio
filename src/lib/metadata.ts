import type { Metadata } from 'next';
import { getDictionary } from '@/content/i18n';
import { siteConfig } from '@/content/site';
import { getLanguageAlternates, localizePath, type Locale } from './locales';

export function createSiteMetadata(locale: Locale): Metadata {
  const dictionary = getDictionary(locale);
  const canonical = localizePath(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} — ${dictionary.metadata.role}`,
      template: `%s — ${siteConfig.name}`,
    },
    description: dictionary.metadata.description,
    alternates: {
      canonical,
      languages: getLanguageAlternates(),
    },
    openGraph: {
      type: 'website',
      title: `${siteConfig.name} — ${dictionary.metadata.role}`,
      description: dictionary.metadata.description,
      siteName: dictionary.metadata.siteName,
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      alternateLocale: locale === 'ru' ? ['en_US'] : ['ru_RU'],
      url: canonical,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: dictionary.metadata.ogImageAlt,
        },
      ],
    },
    twitter: { card: 'summary_large_image' },
  };
}
