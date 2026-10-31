import Image from 'next/image';
import { siteConfig } from '@/content/site';
import { ArrowRight } from '@/components/layout/Icons';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hero"
      data-hash-section
    >
      <Image
        src="/images/hero-portrait-v2.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="site-container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker" data-reveal>
            <span className="hero-rule" aria-hidden="true" />
            Senior {siteConfig.role}{' '}
            <span className="hero-kicker-divider">/</span> 12+ years
          </p>
          <h1 id="hero-title" data-reveal data-reveal-delay="1">
            Hello<span>.</span>
          </h1>
          <p className="hero-description" data-reveal data-reveal-delay="2">
            I turn complex ideas into simple, fast, and beautifully crafted
            experiences.
          </p>
          <p className="hero-detail" data-reveal data-reveal-delay="3">
            Combining thoughtful design with solid engineering to create digital
            products that look great, work flawlessly, and last.
          </p>
          <a
            href="#work"
            className="header-cta hero-work-link"
            data-reveal
            data-reveal-delay="4"
          >
            Explore my work <ArrowRight width="17" height="17" />
          </a>
        </div>
        <div
          className="hero-side-note"
          aria-hidden="true"
          data-reveal
          data-reveal-delay="4"
        >
          <span />
          Design minded · Engineering driven
        </div>
        <div className="hero-bottom">
          <a
            href="#work"
            className="approach-cta"
            data-reveal
            data-reveal-delay="4"
          >
            View the projects <ArrowRight width="24" height="24" />
          </a>
        </div>
      </div>
    </section>
  );
}
