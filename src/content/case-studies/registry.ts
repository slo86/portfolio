export const caseStudySlugs = [
  'vision-vpn',
  'atlas',
  'fieldnotes',
  'shopify-theme',
  'relay',
  'lumen',
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
