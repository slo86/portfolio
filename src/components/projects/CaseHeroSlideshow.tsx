'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Autoplay, EffectFade, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/a11y';
import 'swiper/css/effect-fade';
import { ArrowRight } from '@/components/layout/Icons';
import type { Dictionary } from '@/content/i18n';
import type { ProjectCover, ProjectCoverAutoplay } from '@/types/content';
import { CaseHeroContent } from './CaseHeroContent';

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(query.matches);

    updatePreference();
    query.addEventListener('change', updatePreference);
    return () => query.removeEventListener('change', updatePreference);
  }, []);

  return prefersReducedMotion;
}

export function CaseHeroSlideshow({
  covers,
  autoplay,
  projectNumber,
  projectTitle,
  messages,
}: {
  covers: readonly [ProjectCover, ...ProjectCover[]];
  autoplay?: ProjectCoverAutoplay;
  projectNumber: string;
  projectTitle: string;
  messages: Dictionary['caseStudy'];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const activeCover = covers[activeIndex] ?? covers[0];
  const autoplayOptions =
    autoplay && !prefersReducedMotion
      ? {
          delay: autoplay.delay,
          disableOnInteraction: autoplay.disableOnInteraction ?? false,
          pauseOnMouseEnter: autoplay.pauseOnMouseEnter ?? true,
        }
      : false;

  return (
    <>
      <Swiper
        a11y={{
          containerMessage: `${projectTitle}: ${messages.covers}`,
          itemRoleDescriptionMessage: messages.cover,
        }}
        autoplay={autoplayOptions}
        className="case-hero-media case-hero-swiper"
        effect="fade"
        fadeEffect={{ crossFade: true }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        modules={[A11y, Autoplay, EffectFade, Keyboard]}
        onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        speed={700}
        tag="figure"
      >
        {covers.map((cover, index) => (
          <SwiperSlide key={`${cover.src}-${cover.title}`}>
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              preload={index === 0}
              sizes="100vw"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="case-hero-shade" aria-hidden="true" />
      <div
        className="case-shell case-hero-controls"
        aria-label={messages.coverNavigation}
      >
        <button
          type="button"
          className="case-carousel-control case-carousel-control--previous"
          aria-label={messages.previousCover}
          disabled={activeIndex === 0}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <ArrowRight width="20" height="20" />
        </button>
        <button
          type="button"
          className="case-carousel-control"
          aria-label={messages.nextCover}
          disabled={activeIndex === covers.length - 1}
          onClick={() => swiperRef.current?.slideNext()}
        >
          <ArrowRight width="20" height="20" />
        </button>
      </div>
      <CaseHeroContent
        key={activeIndex}
        cover={activeCover}
        projectNumber={projectNumber}
        animate
        messages={messages}
      />
    </>
  );
}
