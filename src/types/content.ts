export type SkillCategoryId =
  'frontend' | 'backend' | 'tooling' | 'design' | 'testing';

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'source' | 'demo';
}

export interface ProjectCover extends ProjectImage {
  title: string;
  summary: string;
  summaryLink?: Pick<ProjectLink, 'label' | 'href'>;
  links: readonly ProjectLink[];
}

export interface ProjectCoverAutoplay {
  delay: number;
  disableOnInteraction?: boolean;
  pauseOnMouseEnter?: boolean;
}

export interface ProjectPresentation {
  size: 'wide' | 'standard';
  surface: 'dark' | 'light' | 'lavender';
  showInGrid?: boolean;
}

export interface ProjectContactCardContent {
  eyebrow: string;
  title: string;
  summary: string;
  tags: readonly string[];
  linkLabel: string;
}

export interface ProjectOverview {
  title: string;
  accent: string;
}

export interface ProjectResult {
  value: string;
  label: string;
  kind: 'target' | 'measured';
}

export interface ProjectCaseStudy {
  overview: ProjectOverview;
  outcome: string;
  showcase: {
    desktop: ProjectImage;
    mobile: ProjectImage;
    gallery?: readonly [ProjectImage, ...ProjectImage[]];
  };
  resultsLabel: string;
  results: readonly [
    ProjectResult,
    ProjectResult,
    ProjectResult,
    ProjectResult,
  ];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  period: string;
  cover: readonly [ProjectCover, ...ProjectCover[]];
  coverAutoplay?: ProjectCoverAutoplay;
  skillIds: readonly string[];
  tagSkillIds?: readonly string[];
  order: number;
  presentation: ProjectPresentation;
  caseStudy: ProjectCaseStudy;
  sample: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  name: string;
  order: number;
}

export interface Skill {
  id: string;
  name: string;
  shortName: string;
  categoryId: SkillCategoryId;
  description: string;
}

export interface SkillView extends Skill {
  projects: readonly {
    title: string;
    href: string;
    thumbnail: ProjectImage;
  }[];
}

export type ContactLinkKind = 'telegram' | 'email' | 'whatsapp' | 'discord';

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  kind: ContactLinkKind;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  role: string;
  description: string;
  language: string;
  url: string;
  showCvButton: boolean;
  email?: string;
  cvUrls?: Readonly<Record<'en' | 'ru', string>>;
  portrait?: ProjectImage;
  socialLinks: readonly { label: string; href: string }[];
  contactLinks: readonly ContactLink[];
}
