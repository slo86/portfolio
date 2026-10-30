export const caseStudySlugs = ['forma', 'atlas', 'fieldnotes', 'fieldnotes2'] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
