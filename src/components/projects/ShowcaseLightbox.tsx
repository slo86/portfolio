'use client';

import Image from 'next/image';
import { useMemo } from 'react';
import Lightbox, {
  isImageSlide,
  type RenderSlideProps,
} from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import type { ProjectImage } from '@/types/content';
import type { Dictionary } from '@/content/i18n';

const LIGHTBOX_PLUGINS = [Zoom];
const LIGHTBOX_IMAGE_SIZES = '100vw';

function renderLightboxSlide({ slide }: RenderSlideProps) {
  if (!isImageSlide(slide) || !slide.width || !slide.height) return null;

  return (
    <Image
      className="yarl__slide_image"
      src={slide.src}
      alt={slide.alt ?? ''}
      width={slide.width}
      height={slide.height}
      sizes={LIGHTBOX_IMAGE_SIZES}
      draggable={false}
    />
  );
}

const LIGHTBOX_RENDER = { slide: renderLightboxSlide };

export function ShowcaseLightbox({
  images,
  index,
  onClose,
  messages,
}: {
  images: readonly ProjectImage[];
  index: number;
  onClose: () => void;
  messages: Dictionary['caseStudy']['lightbox'];
}) {
  const slides = useMemo(
    () =>
      images.map(({ src, alt, width, height }) => ({
        src,
        alt,
        width,
        height,
      })),
    [images],
  );

  return (
    <Lightbox
      open
      close={onClose}
      index={index}
      slides={slides}
      plugins={LIGHTBOX_PLUGINS}
      render={LIGHTBOX_RENDER}
      controller={{ closeOnBackdropClick: true }}
      labels={{
        Previous: messages.previous,
        Next: messages.next,
        Close: messages.close,
        Slide: messages.slide,
        Carousel: messages.carousel,
        Lightbox: messages.label,
        'Photo gallery': messages.gallery,
        '{index} of {total}': messages.counter,
        'Zoom in': messages.zoomIn,
        'Zoom out': messages.zoomOut,
      }}
    />
  );
}
