export const caseStudySlugs = [
  'forma',
  'atlas',
  'fieldnotes',
  'shopify-theme',
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
