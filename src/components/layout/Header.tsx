import Link from 'next/link';
import { siteConfig } from '@/content/site';
import { ArrowRight } from './Icons';
import { Container } from './Container';

export function Header() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label={`${siteConfig.name}, home`}
        >
          <span className="wordmark-symbol" aria-hidden="true">
            O
          </span>
          <span className="wordmark-text">
            <strong>{siteConfig.name}</strong>
            <span>{siteConfig.role}</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="main-nav">
          <Link href="/#work">Work</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#about">About</Link>
        </nav>
        <Link className="header-cta" href="/#contact">
          Let&apos;s talk <ArrowRight width="17" height="17" />
        </Link>
      </Container>
    </header>
  );
}
