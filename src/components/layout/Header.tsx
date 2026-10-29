import Link from 'next/link';
import { siteConfig } from '@/content/site';
import { ArrowUpRight } from './Icons';
import { Container } from './Container';

export function Header() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link href="/" className="wordmark" aria-label={`${siteConfig.name}, home`}>{siteConfig.name}<span className="wordmark-dot">.</span></Link>
        <nav aria-label="Main navigation" className="main-nav">
          <Link href="/#work">Work</Link><Link href="/#skills">Skills</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link>
        </nav>
        <a className="header-cta" href={siteConfig.cvUrl ?? '/#contact'}>{siteConfig.cvUrl ? 'Download CV' : 'Let’s connect'}<ArrowUpRight width="15" height="15" /></a>
      </Container>
    </header>
  );
}
