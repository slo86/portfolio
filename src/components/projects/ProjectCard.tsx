import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from '@/components/layout/Icons';
import type { Project } from '@/types/content';
import { localizePath, type Locale } from '@/lib/locales';

const projectCoverSizes = '(max-width: 700px) calc(100vw - 32px), 50vw';
const transparentPixel =
  'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';

function DesktopHoverCover({ cover }: { cover: Project['cover'][number] }) {
  const { props } = getImageProps({
    src: cover.src,
    alt: '',
    fill: true,
    sizes: projectCoverSizes,
    loading: 'lazy',
    className: 'project-art-secondary',
  });
  const { srcSet, sizes, ...fallbackProps } = props;

  return (
    <picture>
      <source
        media="(min-width: 768px) and (hover: hover) and (pointer: fine)"
        srcSet={srcSet}
        sizes={sizes}
      />
      <img
        {...fallbackProps}
        src={transparentPixel}
        alt=""
        aria-hidden="true"
      />
    </picture>
  );
}

export function ProjectCard({
  project,
  skillNames,
  index,
  locale,
  conceptProjectLabel,
}: {
  project: Project;
  skillNames: readonly string[];
  index: number;
  locale: Locale;
  conceptProjectLabel: string;
}) {
  const primaryCover = project.cover[0];
  const secondaryCover = project.cover[1];
  const projectHref = localizePath(locale, `/projects/${project.slug}`);

  return (
    <article
      className={`project-card project-${project.slug} project-${project.presentation.surface} project-${project.presentation.size}`}
      data-reveal
      data-reveal-delay={String(Math.min(index, 4))}
    >
      <div className="project-art">
        <Image
          src={primaryCover.src}
          alt=""
          fill
          className="project-art-primary"
          sizes={projectCoverSizes}
          loading={index === 1 ? 'eager' : 'lazy'}
        />
        {secondaryCover ? <DesktopHoverCover cover={secondaryCover} /> : null}
      </div>
      <div className="project-card-shade" aria-hidden="true" />
      <div className="project-card-top">
        <span className="project-category">
          {String(index).padStart(2, '0')} <span aria-hidden="true">/</span>{' '}
          {project.category}
        </span>
        {project.sample ? (
          <span className="project-sample">{conceptProjectLabel}</span>
        ) : null}
      </div>
      <div className="project-card-bottom">
        <div className="project-card-copy">
          <span className="project-card-rule" aria-hidden="true" />
          <h3>
            <Link href={projectHref} className="project-title-link">
              {project.title}
            </Link>
          </h3>
          <p>{project.summary}</p>
          <div className="project-tags">
            {skillNames.slice(0, 5).map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
        <Link
          href={projectHref}
          className="project-arrow"
          aria-label={project.title}
        >
          <ArrowUpRight width="27" height="27" />
        </Link>
      </div>
    </article>
  );
}
