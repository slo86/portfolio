import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from '@/components/layout/Icons';
import { SectionHashSync } from '@/components/layout/SectionHashSync';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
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
}: {
  project: Project;
  skills: readonly SkillView[];
  children: ReactNode;
}) {
  const skillNames = new Map(skills.map((skill) => [skill.id, skill.name]));
  const stack = project.skillIds
    .map((id) => skillNames.get(id) ?? id)
    .join(' · ');
  const projectNumber = String(project.order).padStart(2, '0');
  const primaryCover = project.cover[0];
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Stack', value: stack },
    { label: 'Period', value: project.period },
    { label: 'Outcome', value: project.caseStudy.outcome },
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
            />
          </>
        )}
      </header>

      <section
        id="details"
        className="case-facts-section"
        aria-label="Project details"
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
            <SectionLabel index="02">Overview</SectionLabel>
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
          <SectionLabel index="03">Visual showcase</SectionLabel>
          <CaseShowcaseCarousel
            images={
              project.caseStudy.showcase.gallery ?? [
                project.caseStudy.showcase.desktop,
                project.caseStudy.showcase.mobile,
                project.cover[0],
              ]
            }
            projectTitle={project.title}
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
            <SectionLabel index="04">Results</SectionLabel>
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
          <SectionLabel index="05">Let&apos;s talk</SectionLabel>
          <div className="case-contact-grid">
            <h2 data-reveal data-reveal-delay="1">
              Let&apos;s build <em>something.</em>
            </h2>
            <div className="case-contact-copy">
              <p data-reveal data-reveal-delay="2">
                Have a project in mind or just want to say hello? I&apos;m
                always up for a good conversation.
              </p>
              <Link
                className="case-contact-button"
                href="/#contact"
                data-reveal
                data-reveal-delay="3"
              >
                Let&apos;s talk <ArrowRight width="17" height="17" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
