'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowRight } from '@/components/layout/Icons';
import type { Dictionary } from '@/content/i18n';
import type { ProjectImage } from '@/types/content';
import { useCaseCarousel, useShortSwipeSnap } from './useCaseCarousel';

const loadShowcaseLightbox = () => import('./ShowcaseLightbox');

const ShowcaseLightbox = dynamic(
  () =>
    loadShowcaseLightbox().then(({ ShowcaseLightbox: Lightbox }) => Lightbox),
  { ssr: false },
);

function preloadShowcaseLightbox() {
  if (typeof window !== 'undefined') {
    void loadShowcaseLightbox().catch(() => {
      // Prefetching is optional; opening the preview can retry the request.
    });
  }
}

export function CaseShowcaseCarousel({
  images,
  projectTitle,
  messages,
}: {
  images: readonly ProjectImage[];
  projectTitle: string;
  messages: Dictionary['caseStudy'];
}) {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [emblaRef, api] = useEmblaCarousel({
    align: 'start',
    loop: false,
    dragFree: false,
    skipSnaps: false,
    containScroll: 'trimSnaps',
    duration: 24,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  });
  const { canScrollPrev, canScrollNext, navigate } = useCaseCarousel(api);
  useShortSwipeSnap(api);

  return (
    <div className="case-showcase-carousel" data-reveal>
      <div
        ref={emblaRef}
        className="case-showcase-viewport"
        role="region"
        aria-roledescription={messages.lightbox.carousel}
        aria-label={`${projectTitle}: ${messages.visualShowcase}`}
      >
        <div className="case-showcase-container">
          {images.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              className="case-showcase-item"
              style={{ aspectRatio: `${image.width} / ${image.height}` }}
              role="group"
              aria-roledescription={messages.showcaseImage}
              aria-label={`${index + 1} / ${images.length}`}
            >
              <figure className="case-showcase-slide">
                <button
                  type="button"
                  className="case-showcase-preview"
                  aria-label={`${messages.openImagePreview}: ${image.alt}`}
                  aria-haspopup="dialog"
                  onClick={() => setPreviewIndex(index)}
                  onFocus={preloadShowcaseLightbox}
                  onMouseEnter={preloadShowcaseLightbox}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    // Both opening slides can be visible on a #showcase visit.
                    loading={index < 2 ? 'eager' : 'lazy'}
                    sizes="(max-width: 767px) calc(100vw - 32px), 88vw"
                    draggable={false}
                  />
                </button>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <div
        className="case-showcase-controls"
        role="group"
        aria-label={messages.showcaseNavigation}
      >
        <button
          type="button"
          className="case-carousel-control case-carousel-control--previous"
          aria-label={messages.previousShowcaseImage}
          disabled={!canScrollPrev}
          onClick={() => navigate('previous')}
        >
          <ArrowRight width="20" height="20" />
        </button>
        <button
          type="button"
          className="case-carousel-control"
          aria-label={messages.nextShowcaseImage}
          disabled={!canScrollNext}
          onClick={() => navigate('next')}
        >
          <ArrowRight width="20" height="20" />
        </button>
      </div>
      {previewIndex !== null ? (
        <ShowcaseLightbox
          images={images}
          index={previewIndex}
          onClose={() => setPreviewIndex(null)}
          messages={messages.lightbox}
        />
      ) : null}
    </div>
  );
}
