'use client';

import Image from 'next/image';
import { useMemo } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Fade from 'embla-carousel-fade';
import { ArrowRight } from '@/components/layout/Icons';
import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/locales';
import type { ProjectCover, ProjectCoverAutoplay } from '@/types/content';
import { CaseHeroContent } from './CaseHeroContent';
import { createCoverAutoplay } from './createCoverAutoplay';
import { useCaseCarousel } from './useCaseCarousel';

export function CaseHeroSlideshow({
  covers,
  autoplay,
  projectTitle,
  locale,
  messages,
}: {
  covers: readonly [ProjectCover, ...ProjectCover[]];
  autoplay?: ProjectCoverAutoplay;
  projectTitle: string;
  locale: Locale;
  messages: Dictionary['caseStudy'];
}) {
  const autoplayPlugin = useMemo(
    () => (autoplay ? createCoverAutoplay(autoplay) : null),
    [autoplay],
  );
  const plugins = useMemo(
    () => (autoplayPlugin ? [Fade(), autoplayPlugin] : [Fade()]),
    [autoplayPlugin],
  );
  const [emblaRef, api] = useEmblaCarousel(
    {
      loop: false,
      containScroll: false,
      // Embla uses physics, not milliseconds: this gives a ~700 ms crossfade.
      duration: 24,
      breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
    },
    plugins,
  );
  const { selectedIndex, canScrollPrev, canScrollNext, navigate } =
    useCaseCarousel(api, autoplayPlugin?.onNavigation);
  const activeCover = covers[selectedIndex] ?? covers[0];

  return (
    <>
      <div
        ref={emblaRef}
        className="case-hero-media case-hero-viewport"
        role="region"
        aria-roledescription={messages.lightbox.carousel}
        aria-label={`${projectTitle}: ${messages.covers}`}
      >
        <div className="case-hero-container">
          {covers.map((cover, index) => (
            <div
              key={`${cover.src}-${cover.title}`}
              className="case-hero-slide"
              role="group"
              aria-roledescription={messages.cover}
              aria-label={`${index + 1} / ${covers.length}`}
              aria-hidden={index !== selectedIndex}
            >
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                preload={index === 0}
                loading={index === 0 ? 'eager' : 'lazy'}
                sizes="100vw"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="case-hero-shade" aria-hidden="true" />
      <div
        className="case-shell case-hero-controls"
        role="group"
        aria-label={messages.coverNavigation}
      >
        <button
          type="button"
          className="case-carousel-control case-carousel-control--previous"
          aria-label={messages.previousCover}
          disabled={!canScrollPrev}
          onClick={() => navigate('previous')}
        >
          <ArrowRight width="20" height="20" />
        </button>
        <button
          type="button"
          className="case-carousel-control"
          aria-label={messages.nextCover}
          disabled={!canScrollNext}
          onClick={() => navigate('next')}
        >
          <ArrowRight width="20" height="20" />
        </button>
      </div>
      <span
        className="sr-only"
        role="status"
        aria-live={autoplay ? 'off' : 'polite'}
      >
        {messages.cover}: {selectedIndex + 1} / {covers.length}
      </span>
      <CaseHeroContent
        key={selectedIndex}
        cover={activeCover}
        projectTitle={projectTitle}
        locale={locale}
        animate
        messages={messages}
      />
    </>
  );
}
