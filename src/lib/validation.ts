import type { Project, Skill, SkillCategory } from '../types/content';

interface ContentToValidate {
  projects: readonly Project[];
  skills: readonly Skill[];
  categories: readonly SkillCategory[];
  caseStudySlugs: readonly string[];
}

function assertUnique(values: readonly string[], label: string): void {
  const seen = new Set<string>();

  for (const value of values) {
    if (seen.has(value)) {
      throw new Error(`Duplicate ${label}: "${value}".`);
    }

    seen.add(value);
  }
}

export function validateContent({
  projects,
  skills,
  categories,
  caseStudySlugs,
}: ContentToValidate): void {
  assertUnique(
    projects.map(({ slug }) => slug),
    'project slug',
  );
  assertUnique(
    skills.map(({ id }) => id),
    'skill id',
  );
  assertUnique(
    categories.map(({ id }) => id),
    'category id',
  );
  assertUnique(caseStudySlugs, 'case study slug');

  const skillIds = new Set(skills.map(({ id }) => id));
  const categoryIds = new Set<string>(categories.map(({ id }) => id));
  const projectSlugs = new Set(projects.map(({ slug }) => slug));
  const caseStudyIds = new Set(caseStudySlugs);

  for (const project of projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) {
      throw new Error(`Invalid project slug: "${project.slug}".`);
    }

    if (!caseStudyIds.has(project.slug)) {
      throw new Error(`Missing case study for project "${project.slug}".`);
    }

    for (const skillId of project.skillIds) {
      if (!skillIds.has(skillId)) {
        throw new Error(
          `Project "${project.slug}" references unknown skill "${skillId}".`,
        );
      }
    }

    if (
      !project.cover.src ||
      !project.cover.alt.trim() ||
      !Number.isFinite(project.cover.width) ||
      !Number.isFinite(project.cover.height) ||
      project.cover.width <= 0 ||
      project.cover.height <= 0
    ) {
      throw new Error(
        `Project "${project.slug}" needs a cover with alt text and positive dimensions.`,
      );
    }
  }

  for (const skill of skills) {
    if (!categoryIds.has(skill.categoryId)) {
      throw new Error(
        `Skill "${skill.id}" references unknown category "${skill.categoryId}".`,
      );
    }
  }

  for (const slug of caseStudySlugs) {
    if (!projectSlugs.has(slug)) {
      throw new Error(`Case study "${slug}" has no project metadata.`);
    }
  }
}

export function resolveSiteUrl(value: string | undefined): string {
  const configuredValue = value ?? 'https://example.com';
  let url: URL;

  try {
    url = new URL(configuredValue);
  } catch {
    throw new Error(
      'NEXT_PUBLIC_SITE_URL must be a valid http(s) origin, such as https://your-domain.com.',
    );
  }

  if (
    !/^https?:\/\/[^/?#\s\\]+\/?$/i.test(configuredValue) ||
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'NEXT_PUBLIC_SITE_URL must be an http(s) origin without credentials, a path, query, or fragment.',
    );
  }

  return url.origin;
}
