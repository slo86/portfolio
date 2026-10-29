import type { Project } from '../types/content';

export const projects = [
  {
    slug: 'forma',
    title: 'Forma',
    category: 'Developer toolkit',
    summary:
      'A component toolkit for building consistent interfaces with clear, accessible documentation.',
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
      'A focused analytics dashboard that turns operational data into a clearer story.',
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
      'An editorial concept built around calm reading and thoughtful long-form content.',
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
