import { ArrowUpRight } from '@/components/layout/Icons';
import type { Dictionary } from '@/content/i18n';
import type { ProjectCover } from '@/types/content';

function SectionLabel({
  index,
  reveal,
  label,
}: {
  index: string;
  reveal: boolean;
  label: string;
}) {
  return (
    <p className="case-section-label" data-reveal={reveal || undefined}>
      <span>{index}</span>
      <span aria-hidden="true">/</span>
      {label}
    </p>
  );
}

export function CaseHeroContent({
  cover,
  projectNumber,
  animate = false,
  messages,
}: {
  cover: ProjectCover;
  projectNumber: string;
  animate?: boolean;
  messages: Dictionary['caseStudy'];
}) {
  const reveal = !animate;

  return (
    <div className="case-shell case-hero-content">
      <div
        className={
          animate ? 'case-hero-copy case-hero-copy--fade' : 'case-hero-copy'
        }
      >
        <SectionLabel
          index={projectNumber}
          reveal={reveal}
          label={messages.project}
        />
        <h1
          data-reveal={reveal || undefined}
          data-reveal-delay={reveal ? '1' : undefined}
        >
          {cover.title}
        </h1>
        <p
          className="case-summary"
          data-reveal={reveal || undefined}
          data-reveal-delay={reveal ? '2' : undefined}
        >
          {cover.summary}
        </p>
        {cover.links.length > 0 ? (
          <div className="case-links" aria-label={messages.projectLinks}>
            {cover.links.map((link, index) => (
              <a
                key={`${link.kind}-${link.label}`}
                href={link.href}
                className={index === 0 ? 'case-button' : 'case-text-link'}
                data-reveal={reveal || undefined}
                data-reveal-delay={reveal ? index + 3 : undefined}
              >
                {link.label} <ArrowUpRight width="16" height="16" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
