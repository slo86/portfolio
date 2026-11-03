import Link from 'next/link';
import type { Dictionary } from '@/content/i18n';
import { siteConfig } from '@/content/site';
import { localizePath, type Locale } from '@/lib/locales';
import { Container } from './Container';
import { ArrowUpRight } from './Icons';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer({
  locale,
  messages,
  navigationMessages,
  languageSwitcherLabel,
}: {
  locale: Locale;
  messages: Dictionary['footer'];
  navigationMessages: Pick<Dictionary['header'], 'navigation' | 'links'>;
  languageSwitcherLabel: string;
}) {
  const homeHref = localizePath(locale);
  const navigationItems = [
    { href: `${homeHref}#home`, label: navigationMessages.links.home },
    { href: `${homeHref}#work`, label: navigationMessages.links.work },
    { href: `${homeHref}#skills`, label: navigationMessages.links.about },
  ] as const;

  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
          <span className="footer-divider">/</span>
          {messages.madeWithIntention}
        </p>
        <nav
          className="footer-navigation"
          aria-label={navigationMessages.navigation}
        >
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-actions">
          <LanguageSwitcher
            locale={locale}
            label={languageSwitcherLabel}
            className="footer-language-switcher"
          />
          <Link href="#top">
            {messages.backToTop}
            <ArrowUpRight width="14" height="14" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
