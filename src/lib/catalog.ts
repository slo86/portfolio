import { projects } from '../content/projects';
import { categories, skills } from '../content/skills';
import type { Project, SkillCategory, SkillView } from '../types/content';

const orderedProjects: readonly Project[] = [...projects].sort(
  (a, b) => a.order - b.order,
);

export function getProjects(): readonly Project[] {
  return orderedProjects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return orderedProjects.find((project) => project.slug === slug);
}

export function getSkills(): SkillView[] {
  return skills.map((skill) => ({
    ...skill,
    projects: orderedProjects
      .filter((project) => project.skillIds.includes(skill.id))
      .map((project) => ({
        title: project.title,
        href: `/projects/${project.slug}`,
        thumbnail: project.cover[0],
      })),
  }));
}

export function getCategories(): SkillCategory[] {
  return [...categories].sort((a, b) => a.order - b.order);
}
