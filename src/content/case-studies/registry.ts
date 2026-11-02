export const caseStudySlugs = [
  'vision-vpn',
  'range-rover-hmi',
  'zoe-admin',
  'shopify-theme',
  'relay',
  'lumen',
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
