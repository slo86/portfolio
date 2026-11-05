import type { Project, ProjectContactCardContent } from '@/types/content';
import type { Locale } from '@/lib/locales';
import { getSkillNames } from '@/lib/catalog';
import { ProjectCard } from './ProjectCard';
import { ProjectContactCard } from './ProjectContactCard';

export function ProjectGrid({
  projects,
  locale,
  conceptProjectLabel,
  contactCard,
}: {
  projects: readonly Project[];
  locale: Locale;
  conceptProjectLabel: string;
  contactCard: ProjectContactCardContent;
}) {
  const visibleProjects = projects.filter(
    (project) => project.presentation.showInGrid !== false,
  );
  return (
    <div id="project-list" className="project-grid">
      {visibleProjects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={index + 1}
          locale={locale}
          conceptProjectLabel={conceptProjectLabel}
          skillNames={getSkillNames(project.tagSkillIds ?? project.skillIds)}
        />
      ))}
      <ProjectContactCard
        content={contactCard}
        index={visibleProjects.length + 1}
      />
    </div>
  );
}
