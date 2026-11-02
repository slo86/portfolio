import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { ArrowRight } from '@/components/layout/Icons';
import { getDictionary } from '@/content/i18n';
import { localizePath, type Locale } from '@/lib/locales';

export function NotFoundPage({ locale }: { locale: Locale }) {
  const messages = getDictionary(locale).notFound;

  return (
    <main id="main-content" tabIndex={-1}>
      <Container className="not-found">
        <span className="eyebrow section-index">{messages.eyebrow}</span>
        <h1>{messages.title}</h1>
        <p>{messages.description}</p>
        <Link
          href={localizePath(locale)}
          className="button button-dark"
          aria-label={messages.backHomeAriaLabel}
        >
          {messages.backHome}
          <ArrowRight />
        </Link>
      </Container>
    </main>
  );
}
