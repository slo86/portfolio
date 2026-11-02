import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from '@/components/layout/Icons';
import { SectionHashSync } from '@/components/layout/SectionHashSync';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Dictionary } from '@/content/i18n';
import { localizePath, type Locale } from '@/lib/locales';
import type { Project, SkillView } from '@/types/content';
import { CaseHeroContent } from './CaseHeroContent';
import { CaseHeroSlideshow } from './CaseHeroSlideshow';
import { CaseShowcaseCarousel } from './CaseShowcaseCarousel';

function SectionLabel({
  index,
  children,
}: {
  index: string;
  children: string;
}) {
  return (
    <p className="case-section-label" data-reveal>
      <span>{index}</span>
      <span aria-hidden="true">/</span>
      {children}
    </p>
  );
}

export function CaseStudyLayout({
  project,
  skills,
  children,
  locale,
  messages,
}: {
  project: Project;
  skills: readonly SkillView[];
  children: ReactNode;
  locale: Locale;
  messages: Dictionary['caseStudy'];
}) {
  const skillNames = new Map(skills.map((skill) => [skill.id, skill.name]));
  const stack = project.skillIds
    .map((id) => skillNames.get(id) ?? id)
    .join(' · ');
  const projectNumber = String(project.order).padStart(2, '0');
  const primaryCover = project.cover[0];
  const facts = [
    { label: messages.facts.role, value: project.role },
    { label: messages.facts.stack, value: stack },
    { label: messages.facts.period, value: project.period },
    { label: messages.facts.outcome, value: project.caseStudy.outcome },
  ] as const;

  return (
    <article className="project-case-page">
      <SectionHashSync />
      <ScrollReveal />
      <header id="project" className="case-hero" data-hash-section>
        {project.cover.length > 1 ? (
          <CaseHeroSlideshow
            covers={project.cover}
            autoplay={project.coverAutoplay}
            projectNumber={projectNumber}
            projectTitle={project.title}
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
                sizes="100vw"
              />
            </figure>
            <div className="case-hero-shade" aria-hidden="true" />
            <CaseHeroContent
              cover={primaryCover}
              projectNumber={projectNumber}
              messages={messages}
            />
          </>
        )}
      </header>

      <section
        id="details"
        className="case-facts-section"
        aria-label={messages.details}
        data-hash-section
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

      <section
        id="overview"
        className="case-section case-overview"
        data-hash-section
      >
        <div className="case-shell case-overview-grid">
          <div className="case-overview-heading">
            <SectionLabel index="02">{messages.overview}</SectionLabel>
            <h2 data-reveal data-reveal-delay="1">
              {project.caseStudy.overview.title}{' '}
              <em>{project.caseStudy.overview.accent}</em>
            </h2>
          </div>
          <div className="case-prose prose prose-invert">{children}</div>
        </div>
      </section>

      <section
        id="showcase"
        className="case-section case-showcase"
        data-hash-section
      >
        <div className="case-shell">
          <SectionLabel index="03">{messages.showcase}</SectionLabel>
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

      <section
        id="results"
        className="case-section case-results"
        data-hash-section
      >
        <div className="case-shell">
          <div className="case-results-heading">
            <SectionLabel index="04">{messages.results}</SectionLabel>
          </div>
          <dl className="case-results-grid">
            {project.caseStudy.results.map((result, index) => (
              <div
                key={`${result.value}-${result.label}`}
                data-kind={result.kind}
                data-reveal
                data-reveal-delay={index}
              >
                <dt>{result.value}</dt>
                <dd>{result.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="case-contact" data-hash-section>
        <div className="case-shell">
          <SectionLabel index="05">{messages.letsTalk}</SectionLabel>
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
