import type { Project } from '../types/content';

export const projects = [
  {
    slug: 'forma',
    title: 'Forma',
    category: 'Developer toolkit',
    summary:
      'A sample concept for a developer toolkit that brings reusable interface patterns and clear documentation together.',
    role: 'Concept direction · Interface architecture',
    period: 'Sample concept',
    cover: {
      src: '/images/forma.svg',
      alt: 'Concept illustration of the Forma developer toolkit with a code panel and interface previews.',
      width: 1200,
      height: 800,
    },
    skillIds: ['typescript', 'react', 'nextjs', 'css', 'nodejs', 'git'],
    links: [],
    order: 1,
    presentation: { size: 'wide', surface: 'dark' },
    sample: true,
  },
  {
    slug: 'atlas',
    title: 'Atlas',
    category: 'Analytics platform',
    summary:
      'A sample analytics concept exploring how a focused dashboard can make complex operational data easier to understand.',
    role: 'Concept direction · Data and interface design',
    period: 'Sample concept',
    cover: {
      src: '/images/atlas.svg',
      alt: 'Concept illustration of the Atlas analytics dashboard with chart panels and a data table.',
      width: 1200,
      height: 800,
    },
    skillIds: [
      'typescript',
      'react',
      'nextjs',
      'css',
      'nodejs',
      'postgres',
      'git',
      'figma',
    ],
    links: [],
    order: 2,
    presentation: { size: 'standard', surface: 'lavender' },
    sample: true,
  },
  {
    slug: 'fieldnotes',
    title: 'Fieldnotes',
    category: 'Editorial website',
    summary:
      'A sample publishing concept with a quiet reading experience, structured content, and room for thoughtful long-form work.',
    role: 'Concept direction · Content architecture',
    period: 'Sample concept',
    cover: {
      src: '/images/fieldnotes.svg',
      alt: 'Concept illustration of the Fieldnotes editorial website with an article layout and warm landscape artwork.',
      width: 1200,
      height: 800,
    },
    skillIds: ['typescript', 'react', 'nextjs', 'css', 'git', 'figma'],
    links: [],
    order: 3,
    presentation: { size: 'standard', surface: 'light' },
    sample: true,
  },
] as const satisfies readonly Project[];
