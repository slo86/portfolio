'use client';

import { useMemo } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import type { ProjectImage } from '@/types/content';

const LIGHTBOX_PLUGINS = [Zoom];

export function ShowcaseLightbox({
  images,
  index,
  onClose,
}: {
  images: readonly ProjectImage[];
  index: number;
  onClose: () => void;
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
      controller={{ closeOnBackdropClick: true }}
    />
  );
}
