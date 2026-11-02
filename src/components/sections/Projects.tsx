import { getProjects, getSkills } from '@/lib/content';
import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/locales';
import { ArrowRight } from '@/components/layout/Icons';
import { ProjectGrid } from '@/components/projects/ProjectGrid';

export function Projects({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Dictionary['projects'];
}) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="projects-section"
      data-hash-section
    >
      <div className="projects-inner">
        <header className="projects-heading">
          <div className="projects-heading-main">
            <p className="projects-kicker" data-reveal>
              <span aria-hidden="true" />
              {messages.kicker}
            </p>
            <h2 id="work-title" data-reveal data-reveal-delay="1">
              {messages.title} <em>{messages.accent}</em>
            </h2>
          </div>
          <p className="projects-intro" data-reveal data-reveal-delay="2">
            {messages.intro}
          </p>
          <a
            className="approach-cta"
            href="#skills"
            data-reveal
            data-reveal-delay="3"
          >
            {messages.cta} <ArrowRight width="24" height="24" />
          </a>
        </header>
        <ProjectGrid
          projects={getProjects(locale)}
          skills={getSkills(locale)}
          locale={locale}
          conceptProjectLabel={messages.conceptProject}
        />
      </div>
    </section>
  );
}
