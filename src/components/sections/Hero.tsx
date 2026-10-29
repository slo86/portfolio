import Image from 'next/image';
import { siteConfig } from '@/content/site';
import { ArrowUpRight } from '@/components/layout/Icons';

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero">
      <Image
        src="/images/hero-portrait.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="site-container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-rule" aria-hidden="true" />
            {siteConfig.role} <span className="hero-kicker-divider">/</span>{' '}
            {new Date().getFullYear()}
          </p>
          <h1 id="hero-title">
            Hello<span>.</span>
          </h1>
          <p className="hero-description">
            I build thoughtful interfaces and reliable experiences for the web.
          </p>
          <p className="hero-detail">
            Exploring the space between thoughtful design and reliable
            engineering. One useful product at a time.
          </p>
          <a href="#work" className="hero-work-link">
            <span>Explore my work</span>
            <span className="hero-link-icon">
              <ArrowUpRight width="25" height="25" />
            </span>
          </a>
        </div>
        <div className="hero-side-note" aria-hidden="true">
          <span />
          Design minded · Engineering driven
        </div>
        <div className="hero-bottom">
          <span>
            01 / 04 <span className="hero-bottom-rule">—</span> The introduction
          </span>
          <a href="#work" className="hero-scroll-link">
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
