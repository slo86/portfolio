import { getProjects, getSkills } from '@/lib/content';
import { ArrowRight } from '@/components/layout/Icons';
import { ProjectGrid } from '@/components/projects/ProjectGrid';

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="projects-section"
    >
      <div className="projects-inner">
        <header className="projects-heading">
          <div className="projects-heading-main">
            <p className="projects-kicker">
              <span aria-hidden="true" />
              Featured work
            </p>
            <h2 id="work-title">
              Selected <em>projects.</em>
            </h2>
          </div>
          <p className="projects-intro">
            A collection of concept projects exploring useful products, clear
            interfaces, and thoughtful engineering.
          </p>
          <a className="approach-cta" href="#skills">
            About my work <ArrowRight width="24" height="24" />
          </a>
        </header>
        <ProjectGrid projects={getProjects()} skills={getSkills()} />
      </div>
    </section>
  );
}
