export const caseStudySlugs = ['forma', 'atlas', 'fieldnotes'] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
