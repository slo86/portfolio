'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRef, useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, FreeMode, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/a11y';
import { ArrowRight } from '@/components/layout/Icons';
import type { Dictionary } from '@/content/i18n';
import type { ProjectImage } from '@/types/content';

const loadShowcaseLightbox = () => import('./ShowcaseLightbox');

const ShowcaseLightbox = dynamic(
  () =>
    loadShowcaseLightbox().then(({ ShowcaseLightbox: Lightbox }) => Lightbox),
  { ssr: false },
);

function preloadShowcaseLightbox() {
  if (typeof window !== 'undefined') {
    void loadShowcaseLightbox();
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
  const [edges, setEdges] = useState({
    isBeginning: true,
    isEnd: images.length <= 1,
  });
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const updateEdges = (swiper: SwiperInstance) => {
    setEdges((current) => {
      const next = {
        isBeginning: swiper.isBeginning,
        isEnd: swiper.isEnd,
      };

      return current.isBeginning === next.isBeginning &&
        current.isEnd === next.isEnd
        ? current
        : next;
    });
  };

  return (
    <div className="case-showcase-carousel" data-reveal>
      <Swiper
        a11y={{
          containerMessage: `${projectTitle}: ${messages.visualShowcase}`,
          itemRoleDescriptionMessage: messages.showcaseImage,
        }}
        className="case-showcase-swiper"
        breakpoints={{
          768: { spaceBetween: 24 },
        }}
        effect="slide"
        freeMode={{
          enabled: true,
          momentum: true,
          momentumRatio: 1.5,
        }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        modules={[A11y, FreeMode, Keyboard]}
        onProgress={updateEdges}
        onSlideChange={updateEdges}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateEdges(swiper);
        }}
        slidesPerView="auto"
        spaceBetween={16}
        speed={700}
      >
        {images.map((image, index) => (
          <SwiperSlide
            key={`${image.src}-${index}`}
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <figure className="case-showcase-slide">
              <button
                type="button"
                className="case-showcase-preview"
                aria-label={`${messages.openImagePreview}: ${image.alt}`}
                aria-haspopup="dialog"
                onClick={() => {
                  if (swiperRef.current?.allowClick !== false) {
                    setPreviewIndex(index);
                  }
                }}
                onFocus={preloadShowcaseLightbox}
                onMouseEnter={preloadShowcaseLightbox}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 767px) calc(100vw - 32px), 88vw"
                />
              </button>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
      <div
        className="case-showcase-controls"
        aria-label={messages.showcaseNavigation}
      >
        <button
          type="button"
          className="case-carousel-control case-carousel-control--previous"
          aria-label={messages.previousShowcaseImage}
          disabled={edges.isBeginning}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <ArrowRight width="20" height="20" />
        </button>
        <button
          type="button"
          className="case-carousel-control"
          aria-label={messages.nextShowcaseImage}
          disabled={edges.isEnd}
          onClick={() => swiperRef.current?.slideNext()}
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
