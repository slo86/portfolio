import 'server-only';

import type { MDXContent } from 'mdx/types';
import {
  caseStudySlugs,
  type CaseStudySlug,
} from '../content/case-studies/registry';
import { projects } from '../content/projects';
import { categories, skills } from '../content/skills';
import { validateContent } from './validation';

const caseStudyLoaders = {
  'vision-vpn': () => import('../content/case-studies/vision-vpn.mdx'),
  'range-rover-hmi': () =>
    import('../content/case-studies/range-rover-hmi.mdx'),
  'zoe-admin': () => import('../content/case-studies/zoe-admin.mdx'),
  'shopify-theme': () => import('../content/case-studies/shopify-theme.mdx'),
  relay: () => import('../content/case-studies/relay.mdx'),
  lumen: () => import('../content/case-studies/lumen.mdx'),
} satisfies Record<CaseStudySlug, () => Promise<{ default: MDXContent }>>;

validateContent({ projects, skills, categories, caseStudySlugs });

export {
  getProjects,
  getProjectBySlug,
  getSkills,
  getCategories,
} from './catalog';

export async function getCaseStudy(
  slug: string,
): Promise<MDXContent | undefined> {
  if (!Object.hasOwn(caseStudyLoaders, slug)) {
    return undefined;
  }

  const load = caseStudyLoaders[slug as keyof typeof caseStudyLoaders];
  const caseStudy = await load();
  return caseStudy.default;
}
