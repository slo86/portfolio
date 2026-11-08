import type { Dictionary } from '@/content/i18n';
import { siteConfig } from '@/content/site';
import type { Locale } from '@/lib/locales';
import { portfolioFontVariables } from '@/lib/fonts';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BrowserScripts } from '@/components/layout/BrowserScripts';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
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
    <html
      lang={locale}
      className={portfolioFontVariables}
      suppressHydrationWarning
    >
      {/* Both locales use the same dynamic root layout for soft navigation. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <BrowserScripts />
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
