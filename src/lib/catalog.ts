import { projects } from '../content/projects';
import { localizeProjects } from '../content/project-translations';
import { categories, skills } from '../content/skills';
import { defaultLocale, localizePath, type Locale } from './locales';
import type { Project, SkillCategory, SkillView } from '../types/content';

const orderedProjects: readonly Project[] = [...projects].sort(
  (a, b) => a.order - b.order,
);
const localizedProjects: Readonly<Record<Locale, readonly Project[]>> = {
  en: orderedProjects,
  ru: localizeProjects(orderedProjects, 'ru'),
};
const skillNames = new Map(skills.map(({ id, name }) => [id as string, name]));

export function getSkillNames(ids: readonly string[]): string[] {
  return ids.map((id) => {
    const name = skillNames.get(id);
    if (!name) throw new Error(`Unknown skill "${id}".`);
    return name;
  });
}

export function getProjects(
  locale: Locale = defaultLocale,
): readonly Project[] {
  return localizedProjects[locale];
}

export function getProjectBySlug(
  slug: string,
  locale: Locale = defaultLocale,
): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getSkills(locale: Locale = defaultLocale): SkillView[] {
  const localizedProjects = getProjects(locale);

  return skills.map((skill) => ({
    ...skill,
    projects: localizedProjects
      .filter((project) => project.skillIds.includes(skill.id))
      .map((project) => ({
        title: project.title,
        href: localizePath(locale, `/projects/${project.slug}`),
        thumbnail: project.cover[0],
      })),
  }));
}

export function getCategories(): SkillCategory[] {
  return [...categories].sort((a, b) => a.order - b.order);
}
