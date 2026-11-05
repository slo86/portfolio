import type { Dictionary } from '@/content/i18n';
import { siteConfig } from '@/content/site';
import type { Locale } from '@/lib/locales';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import '@fontsource-variable/manrope';
import '@fontsource-variable/onest';
import 'lenis/dist/lenis.css';
import '@/styles/globals.css';
import '@/styles/hero.css';
import '@/styles/projects.css';
import '@/styles/case-study.css';

export function PortfolioDocument({
  children,
  locale,
  dictionary,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
  dictionary: Dictionary;
}>) {
  return (
    <html lang={locale} suppressHydrationWarning>
      {/* This shared component is the root document for both locale layouts. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Runs before the first paint, even if Next.js chunks fail to load. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/scripts/portfolio-bootstrap.js" />
      </head>
      <body id="top">
        <SmoothScroll />
        <a href="#main-content" className="skip-link">
          {dictionary.skipToContent}
        </a>
        <Header
          name={siteConfig.name}
          locale={locale}
          messages={dictionary.header}
          languageSwitcherLabel={dictionary.languageSwitcherLabel}
        />
        {children}
        <Footer
          locale={locale}
          messages={dictionary.footer}
          navigationMessages={dictionary.header}
          languageSwitcherLabel={dictionary.languageSwitcherLabel}
        />
      </body>
    </html>
  );
}
