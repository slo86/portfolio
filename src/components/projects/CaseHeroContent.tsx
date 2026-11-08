import Link from 'next/link';
import { ArrowUpRight } from '@/components/layout/Icons';
import type { Dictionary } from '@/content/i18n';
import { localizePath, type Locale } from '@/lib/locales';
import type { ProjectCover } from '@/types/content';

export function CaseHeroContent({
  cover,
  projectTitle,
  locale,
  animate = false,
  messages,
}: {
  cover: ProjectCover;
  projectTitle: string;
  locale: Locale;
  animate?: boolean;
  messages: Dictionary['caseStudy'];
}) {
  const reveal = !animate;
  const { summaryLink } = cover;
  const summaryLinkStart = summaryLink
    ? cover.summary.indexOf(summaryLink.label)
    : -1;
  const summary =
    summaryLink && summaryLinkStart >= 0 ? (
      <>
        {cover.summary.slice(0, summaryLinkStart)}
        <a href={summaryLink.href}>{summaryLink.label}</a>
        {cover.summary.slice(summaryLinkStart + summaryLink.label.length)}
      </>
    ) : (
      cover.summary
    );

  return (
    <div className="case-shell case-hero-content">
      <div
        className={
          animate ? 'case-hero-copy case-hero-copy--fade' : 'case-hero-copy'
        }
      >
        <p className="case-section-label" data-reveal={reveal || undefined}>
          <Link href={`${localizePath(locale)}#work`}>{messages.projects}</Link>
          <span aria-hidden="true">{' / '}</span>
          <span>{projectTitle}</span>
        </p>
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
          {summary}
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
