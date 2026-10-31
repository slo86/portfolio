import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { ArrowRight } from '@/components/layout/Icons';

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Container className="not-found">
        <span className="eyebrow section-index">404 / A SMALL DETOUR</span>
        <h1>
          This page is still
          <br />
          an idea.
        </h1>
        <p>
          The page you’re looking for doesn’t exist. There’s plenty to explore
          back home.
        </p>
        <Link
          href="/"
          className="button button-dark"
          aria-label="Back home to the portfolio"
        >
          Back to the portfolio
          <ArrowRight />
        </Link>
      </Container>
    </main>
  );
}
