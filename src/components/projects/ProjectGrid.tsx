import type { Project, SkillView } from '@/types/content';
import { ProjectCard } from './ProjectCard';

export function ProjectGrid({ projects, skills }: { projects: readonly Project[]; skills: readonly SkillView[] }) {
  const skillNames = new Map(skills.map((skill) => [skill.id, skill.name]));
  return <div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} skillNames={project.skillIds.map((id) => skillNames.get(id) ?? id)} />)}</div>;
}
