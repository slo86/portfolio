import { getProjects, getSkills } from '@/lib/content';
import { ArrowRight } from '@/components/layout/Icons';
import { ProjectGrid } from '@/components/projects/ProjectGrid';

export function Projects() {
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
              Featured work
            </p>
            <h2 id="work-title" data-reveal data-reveal-delay="1">
              Selected <em>projects.</em>
            </h2>
          </div>
          <p className="projects-intro" data-reveal data-reveal-delay="2">
            A collection of concept projects exploring useful products, clear
            interfaces, and thoughtful engineering.
          </p>
          <a
            className="approach-cta"
            href="#skills"
            data-reveal
            data-reveal-delay="3"
          >
            About my work <ArrowRight width="24" height="24" />
          </a>
        </header>
        <ProjectGrid projects={getProjects()} skills={getSkills()} />
      </div>
    </section>
  );
}
