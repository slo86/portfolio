export const caseStudySlugs = [
  'forma',
  'atlas',
  'fieldnotes',
  'shopify-theme',
  'relay',
  'lumen',
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
