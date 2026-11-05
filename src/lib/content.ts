import 'server-only';

import type { MDXContent } from 'mdx/types';
import {
  caseStudySlugs,
  type CaseStudySlug,
} from '../content/case-studies/registry';
import { projects } from '../content/projects';
import { localizeProjects } from '../content/project-translations';
import { categories, skills } from '../content/skills';
import type { Locale } from './locales';
import { validateContent } from './validation';

const englishCaseStudyLoaders = {
  'vision-vpn': () => import('../content/case-studies/vision-vpn.mdx'),
  'range-rover-hmi': () =>
    import('../content/case-studies/range-rover-hmi.mdx'),
  'zoe-admin': () => import('../content/case-studies/zoe-admin.mdx'),
  'shopify-theme': () => import('../content/case-studies/shopify-theme.mdx'),
  relay: () => import('../content/case-studies/relay.mdx'),
  lumen: () => import('../content/case-studies/lumen.mdx'),
} satisfies Record<CaseStudySlug, () => Promise<{ default: MDXContent }>>;

const russianCaseStudyLoaders = {
  'vision-vpn': () => import('../content/case-studies/vision-vpn.ru.mdx'),
  'range-rover-hmi': () =>
    import('../content/case-studies/range-rover-hmi.ru.mdx'),
  'zoe-admin': () => import('../content/case-studies/zoe-admin.ru.mdx'),
  'shopify-theme': () => import('../content/case-studies/shopify-theme.ru.mdx'),
  relay: () => import('../content/case-studies/relay.ru.mdx'),
  lumen: () => import('../content/case-studies/lumen.ru.mdx'),
} satisfies Record<CaseStudySlug, () => Promise<{ default: MDXContent }>>;

validateContent({ projects, skills, categories, caseStudySlugs });
validateContent({
  projects: localizeProjects(projects, 'ru'),
  skills,
  categories,
  caseStudySlugs,
});

export {
  getProjects,
  getProjectBySlug,
  getSkills,
  getCategories,
} from './catalog';

export async function getCaseStudy(
  slug: string,
  locale: Locale = 'en',
): Promise<MDXContent | undefined> {
  const loaders =
    locale === 'ru' ? russianCaseStudyLoaders : englishCaseStudyLoaders;

  if (!Object.hasOwn(loaders, slug)) {
    return undefined;
  }

  const load = loaders[slug as keyof typeof loaders];
  const caseStudy = await load();
  return caseStudy.default;
}
