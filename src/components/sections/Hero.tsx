import Image from 'next/image';
import type { Dictionary } from '@/content/i18n';
import { ArrowRight, DownloadIcon } from '@/components/layout/Icons';

export function Hero({
  messages,
  role,
  showCvButton,
  cvUrl,
}: {
  messages: Dictionary['hero'];
  role: string;
  showCvButton: boolean;
  cvUrl?: string;
}) {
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
            {role} <span className="hero-kicker-divider">/</span>{' '}
            {messages.experience}
          </p>
          <h1 id="hero-title" data-reveal data-reveal-delay="1">
            {messages.title}
            <span>.</span>
          </h1>
          <p className="hero-description" data-reveal data-reveal-delay="2">
            {messages.description}
          </p>
          <p className="hero-detail" data-reveal data-reveal-delay="3">
            {messages.detail}
          </p>
          <div className="hero-actions" data-reveal data-reveal-delay="4">
            <a href="#work" className="header-cta hero-work-link">
              {messages.exploreWork} <ArrowRight width="17" height="17" />
            </a>
            {showCvButton && cvUrl ? (
              <a className="hero-cv-link" href={cvUrl} download>
                {messages.downloadCv} <DownloadIcon width="17" height="17" />
              </a>
            ) : null}
          </div>
        </div>
        <div
          className="hero-side-note"
          aria-hidden="true"
          data-reveal
          data-reveal-delay="4"
        >
          <span />
          {messages.sideNote}
          <span />
        </div>
      </div>
    </section>
  );
}
