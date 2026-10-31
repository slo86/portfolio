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
    links: [
      { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
      { label: 'View source', href: '#source-placeholder', kind: 'source' },
    ],
    order: 1,
    presentation: { size: 'wide', surface: 'dark' },
    caseStudy: {
      overview: { title: 'Built with', accent: 'clarity.' },
      outcome: 'Reusable patterns',
      showcase: {
        desktop: {
          src: '/images/projects/forma/showcase-desktop.webp',
          alt: 'Forma component toolkit displayed on a laptop in a dark graphite studio.',
          width: 1586,
          height: 992,
        },
        mobile: {
          src: '/images/projects/forma/showcase-mobile.webp',
          alt: 'Responsive Forma component toolkit displayed on a phone in a dark graphite studio.',
          width: 1086,
          height: 1448,
        },
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '3', label: 'Core prototype patterns', kind: 'target' },
        { value: '0', label: 'Required client JS', kind: 'target' },
        { value: '100%', label: 'Keyboard coverage target', kind: 'target' },
        { value: 'AA', label: 'Accessibility target', kind: 'target' },
      ],
    },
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
    links: [
      { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
      { label: 'View source', href: '#source-placeholder', kind: 'source' },
    ],
    order: 2,
    presentation: { size: 'standard', surface: 'lavender' },
    caseStudy: {
      overview: { title: 'Operational data,', accent: 'made clear.' },
      outcome: 'Clearer reporting',
      showcase: {
        desktop: {
          src: '/images/projects/atlas/showcase-desktop.webp',
          alt: 'Atlas analytics dashboard displayed on a laptop in a dark graphite studio.',
          width: 1586,
          height: 992,
        },
        mobile: {
          src: '/images/projects/atlas/showcase-mobile.webp',
          alt: 'Responsive Atlas analytics dashboard displayed on a phone in a dark graphite studio.',
          width: 1086,
          height: 1448,
        },
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '3', label: 'Priority KPI cards', kind: 'target' },
        {
          value: '100%',
          label: 'Chart and table parity target',
          kind: 'target',
        },
        { value: '<1s', label: 'Interaction target', kind: 'target' },
        { value: 'AA', label: 'Accessibility target', kind: 'target' },
      ],
    },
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
    links: [
      { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
      { label: 'View source', href: '#source-placeholder', kind: 'source' },
    ],
    order: 3,
    presentation: { size: 'standard', surface: 'light' },
    caseStudy: {
      overview: { title: 'Room for', accent: 'thought.' },
      outcome: 'Calm reading',
      showcase: {
        desktop: {
          src: '/images/projects/fieldnotes/showcase-desktop.webp',
          alt: 'Fieldnotes editorial website displayed on a laptop in a dark graphite studio.',
          width: 1586,
          height: 992,
        },
        mobile: {
          src: '/images/projects/fieldnotes/showcase-mobile.webp',
          alt: 'Responsive Fieldnotes article displayed on a phone in a dark graphite studio.',
          width: 1086,
          height: 1448,
        },
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '68ch', label: 'Reading measure', kind: 'target' },
        { value: '3', label: 'Article formats', kind: 'target' },
        { value: '0', label: 'Required client JS', kind: 'target' },
        { value: 'AA', label: 'Contrast target', kind: 'target' },
      ],
    },
    sample: true,
  },
  {
    slug: 'shopify-theme',
    title: 'Shopify Theme Store',
    category: 'E-commerce storefront',
    summary:
      'A flexible Shopify theme concept for modern commerce brands, designed around reusable sections and responsive storefronts.',
    role: 'Frontend engineering · Theme architecture',
    period: 'Sample concept',
    cover: {
      src: '/images/shopify-theme.png',
      alt: 'Shopify theme concept showing responsive fashion and pet-accessory storefronts.',
      width: 1672,
      height: 941,
    },
    skillIds: ['typescript', 'css', 'liquid', 'vite', 'playwright'],
    links: [
      { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
      { label: 'View source', href: '#source-placeholder', kind: 'source' },
    ],
    order: 4,
    presentation: { size: 'standard', surface: 'light' },
    caseStudy: {
      overview: { title: 'Built for modern', accent: 'brands.' },
      outcome: 'Flexible commerce',
      showcase: {
        desktop: {
          src: '/images/projects/shopify-theme/showcase-desktop.webp',
          alt: 'Shopify storefront themes displayed on a laptop in a dark graphite studio.',
          width: 1586,
          height: 992,
        },
        mobile: {
          src: '/images/projects/shopify-theme/showcase-mobile.webp',
          alt: 'Responsive pet-accessory Shopify storefront displayed on a phone in a dark graphite studio.',
          width: 1086,
          height: 1448,
        },
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '90+', label: 'Lighthouse target', kind: 'target' },
        { value: '<2.5s', label: 'LCP target', kind: 'target' },
        { value: '100%', label: 'Responsive templates', kind: 'target' },
        { value: 'AA', label: 'Accessibility target', kind: 'target' },
      ],
    },
    sample: true,
  },
] as const satisfies readonly Project[];
