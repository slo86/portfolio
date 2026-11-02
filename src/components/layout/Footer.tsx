import Link from 'next/link';
import type { Dictionary } from '@/content/i18n';
import { siteConfig } from '@/content/site';
import type { Locale } from '@/lib/locales';
import { Container } from './Container';
import { ArrowUpRight } from './Icons';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer({
  locale,
  messages,
  languageSwitcherLabel,
}: {
  locale: Locale;
  messages: Dictionary['footer'];
  languageSwitcherLabel: string;
}) {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
          <span className="footer-divider">/</span>
          {messages.madeWithIntention}
        </p>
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
