import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight } from '@/components/layout/Icons';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Dictionary } from '@/content/i18n';
import { localizePath, type Locale } from '@/lib/locales';
import type { Project } from '@/types/content';
import { getSkillNames } from '@/lib/catalog';
import { CaseHeroContent } from './CaseHeroContent';
import { CaseHeroSlideshow } from './CaseHeroSlideshow';
import { CaseShowcaseCarousel } from './CaseShowcaseCarousel';

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="case-section-label" data-reveal>
      {children}
    </p>
  );
}

export function CaseStudyLayout({
  project,
  children,
  locale,
  messages,
}: {
  project: Project;
  children: ReactNode;
  locale: Locale;
  messages: Dictionary['caseStudy'];
}) {
  const stack = getSkillNames(project.skillIds).join(' · ');
  const primaryCover = project.cover[0];
  const facts = [
    { label: messages.facts.role, value: project.role },
    { label: messages.facts.stack, value: stack },
    { label: messages.facts.period, value: project.period },
    { label: messages.facts.outcome, value: project.caseStudy.outcome },
  ] as const;

  return (
    <article className="project-case-page" data-project={project.slug}>
      <ScrollReveal />
      <header id="project" className="case-hero">
        {project.cover.length > 1 ? (
          <CaseHeroSlideshow
            covers={project.cover}
            autoplay={project.coverAutoplay}
            projectTitle={project.title}
            locale={locale}
            messages={messages}
          />
        ) : (
          <>
            <figure className="case-hero-media">
              <Image
                src={primaryCover.src}
                alt={primaryCover.alt}
                width={primaryCover.width}
                height={primaryCover.height}
                preload
                loading="eager"
                sizes="100vw"
              />
            </figure>
            <div className="case-hero-shade" aria-hidden="true" />
            <CaseHeroContent
              cover={primaryCover}
              projectTitle={project.title}
              locale={locale}
              messages={messages}
            />
          </>
        )}
      </header>

      <section
        id="details"
        className="case-facts-section"
        aria-label={messages.details}
      >
        <div className="case-shell">
          <dl className="case-facts">
            {facts.map(({ label, value }, index) => (
              <div key={label} data-reveal data-reveal-delay={String(index)}>
                <dt className="case-fact-label">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="overview" className="case-section case-overview">
        <div className="case-shell case-overview-grid">
          <div className="case-overview-heading">
            <SectionLabel>{messages.overview}</SectionLabel>
            <h2 data-reveal data-reveal-delay="1">
              {project.caseStudy.overview.title}{' '}
              <em>{project.caseStudy.overview.accent}</em>
            </h2>
          </div>
          <div className="case-prose prose prose-invert">{children}</div>
        </div>
      </section>

      <section id="showcase" className="case-section case-showcase">
        <div className="case-shell">
          <SectionLabel>{messages.showcase}</SectionLabel>
          <CaseShowcaseCarousel
            images={
              project.caseStudy.showcase.gallery ?? [
                project.caseStudy.showcase.desktop,
                project.caseStudy.showcase.mobile,
                project.cover[0],
              ]
            }
            projectTitle={project.title}
            messages={messages}
          />
        </div>
      </section>

      <section id="results" className="case-section case-results">
        <div className="case-shell">
          <div className="case-results-heading">
            <SectionLabel>{messages.results}</SectionLabel>
            <h2 className="case-results-label">
              {project.caseStudy.resultsLabel}
            </h2>
          </div>
          <dl className="case-results-grid">
            {project.caseStudy.results.map((result, index) => (
              <div
                key={`${result.value}-${result.label}`}
                data-kind={result.kind}
                data-reveal
                data-reveal-delay={index}
              >
                <dt
                  style={
                    {
                      '--result-value-length': result.value.length,
                    } as CSSProperties
                  }
                >
                  {result.value}
                </dt>
                <dd>{result.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="case-contact">
        <div className="case-shell">
          <SectionLabel>{messages.letsTalk}</SectionLabel>
          <div className="case-contact-grid">
            <h2 data-reveal data-reveal-delay="1">
              {messages.contactTitle} <em>{messages.contactAccent}</em>
            </h2>
            <div className="case-contact-copy">
              <p data-reveal data-reveal-delay="2">
                {messages.contactDescription}
              </p>
              <Link
                className="case-contact-button"
                href={`${localizePath(locale)}#contact`}
                data-reveal
                data-reveal-delay="3"
              >
                {messages.contactButton} <ArrowRight width="17" height="17" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
