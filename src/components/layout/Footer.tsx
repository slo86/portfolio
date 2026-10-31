import Link from 'next/link';
import { siteConfig } from '@/content/site';
import { Container } from './Container';
import { ArrowUpRight } from './Icons';

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
          <span className="footer-divider">/</span>Made with intention.
        </p>
        <Link href="#top">
          Back to top
          <ArrowUpRight width="14" height="14" />
        </Link>
      </Container>
    </footer>
  );
}
