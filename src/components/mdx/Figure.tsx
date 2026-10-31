import Image from 'next/image';
import type { ProjectImage } from '@/types/content';

export function Figure({ src, alt, width, height, caption }: ProjectImage) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 767px) calc(100vw - 32px), 700px"
        className="rounded-2xl"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
