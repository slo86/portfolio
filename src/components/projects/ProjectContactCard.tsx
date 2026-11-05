import Image from 'next/image';
import { Plus } from '@/components/layout/Icons';
import type { ProjectContactCardContent } from '@/types/content';

export function ProjectContactCard({
  content,
  index,
}: {
  content: ProjectContactCardContent;
  index: number;
}) {
  return (
    <article
      className="project-card project-contact-card"
      data-reveal
      data-reveal-delay={String(Math.min(index, 4))}
    >
      <a
        href="#contact"
        className="project-contact-link"
        aria-label={content.linkLabel}
      >
        <div className="project-art" aria-hidden="true">
          <Image
            src="/images/project-contact.svg"
            alt=""
            fill
            className="project-contact-art"
            sizes="(max-width: 700px) calc(100vw - 32px), 50vw"
          />
        </div>
        <div className="project-card-shade" aria-hidden="true" />
        <div className="project-card-top">
          <span className="project-category">
            {String(index).padStart(2, '0')} <span aria-hidden="true">/</span>{' '}
            {content.eyebrow}
          </span>
        </div>
        <div className="project-card-bottom">
          <div className="project-card-copy">
            <span className="project-card-rule" aria-hidden="true" />
            <h3>{content.title}</h3>
            <p>{content.summary}</p>
            <div className="project-tags">
              {content.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <span className="project-arrow" aria-hidden="true">
            <Plus width="27" height="27" />
          </span>
        </div>
      </a>
    </article>
  );
}
