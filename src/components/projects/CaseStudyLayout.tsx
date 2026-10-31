import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from '@/components/layout/Icons';
import { SectionHashSync } from '@/components/layout/SectionHashSync';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Project, SkillView } from '@/types/content';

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

  return (
    <article className="project-case-page">
      <SectionHashSync />
      <ScrollReveal />
      <header id="project" className="case-hero" data-hash-section>
        <figure className="case-hero-media">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            preload
            sizes="100vw"
          />
        </figure>
        <div className="case-hero-shade" aria-hidden="true" />
        <div className="case-shell case-hero-content">
          <Link href="/#work" className="case-back" data-reveal>
            <span aria-hidden="true">←</span> All projects
          </Link>
          <div className="case-hero-copy">
            <SectionLabel index={projectNumber}>Project</SectionLabel>
            <h1 data-reveal data-reveal-delay="1">
              {project.title}
            </h1>
            <p className="case-summary" data-reveal data-reveal-delay="2">
              {project.summary}
            </p>
            {project.links.length > 0 ? (
              <div className="case-links" aria-label="Project links">
                {project.links.map((link, index) => (
                  <a
                    key={`${link.kind}-${link.label}`}
                    href={link.href}
                    className={index === 0 ? 'case-button' : 'case-text-link'}
                    data-reveal
                    data-reveal-delay={index + 3}
                  >
                    {link.label} <ArrowUpRight width="16" height="16" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <section
        id="details"
        className="case-facts-section"
        aria-label="Project details"
        data-hash-section
      >
        <div className="case-shell">
          <dl className="case-facts">
            <div data-reveal>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div data-reveal data-reveal-delay="1">
              <dt>Stack</dt>
              <dd>{stack}</dd>
            </div>
            <div data-reveal data-reveal-delay="2">
              <dt>Period</dt>
              <dd>{project.period}</dd>
            </div>
            <div data-reveal data-reveal-delay="3">
              <dt>Outcome</dt>
              <dd>{project.caseStudy.outcome}</dd>
            </div>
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
          <div className="case-showcase-grid">
            <figure className="case-showcase-desktop">
              <Image
                src={project.caseStudy.showcase.desktop.src}
                alt={project.caseStudy.showcase.desktop.alt}
                width={project.caseStudy.showcase.desktop.width}
                height={project.caseStudy.showcase.desktop.height}
                sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 62vw, 930px"
              />
            </figure>
            <figure className="case-showcase-mobile">
              <Image
                src={project.caseStudy.showcase.mobile.src}
                alt={project.caseStudy.showcase.mobile.alt}
                width={project.caseStudy.showcase.mobile.width}
                height={project.caseStudy.showcase.mobile.height}
                sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 34vw, 490px"
              />
            </figure>
          </div>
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
            <p data-reveal data-reveal-delay="1">
              {project.caseStudy.resultsLabel}
            </p>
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
