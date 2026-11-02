import type { Project } from '../types/content';

export const projects = [
  {
    slug: 'shopify-theme',
    title: 'Shopify Theme',
    category: 'E-commerce storefront',
    summary:
      'A flexible Shopify theme concept for modern commerce brands, designed around reusable sections and responsive storefronts.',
    role: 'Frontend engineering · Theme architecture',
    period: 'Sample concept',
    cover: [
      {
        src: '/images/tiles-theme.png',
        alt: 'Tiles pet-accessory Shopify theme displayed on a laptop and phone against an orange studio backdrop.',
        width: 1672,
        height: 941,
        title: 'Shopify Theme',
        summary:
          'A flexible Shopify theme concept for modern commerce brands, designed around reusable sections and responsive storefronts.',
        links: [
          { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
          {
            label: 'View source',
            href: '#source-placeholder',
            kind: 'source',
          },
        ],
      },
      {
        src: '/images/bricks-theme.png',
        alt: 'Bricks fashion Shopify theme displayed on a laptop and phone against a dark green studio backdrop.',
        width: 1672,
        height: 941,
        title: 'Shopify Theme',
        summary:
          'A flexible Shopify theme concept for modern commerce brands, designed around reusable sections and responsive storefronts.',
        links: [
          { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
          {
            label: 'View source',
            href: '#source-placeholder',
            kind: 'source',
          },
        ],
      },
    ],
    skillIds: ['typescript', 'css', 'liquid', 'vite', 'playwright'],
    order: 1,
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
        gallery: [
          {
            src: '/images/projects/shopify-theme/tiles-storefront-overview.webp',
            alt: 'Tiles pet-accessory storefront with hero, collections, stories, and product imagery.',
            width: 1600,
            height: 1200,
          },
          {
            src: '/images/projects/shopify-theme/tiles-cart-product.webp',
            alt: 'Tiles Shopify theme cart drawer, complete-the-look feature, and product page.',
            width: 1600,
            height: 1200,
          },
          {
            src: '/images/projects/shopify-theme/tiles-commerce-sections.webp',
            alt: 'Tiles Shopify theme product grids, shoppable dog gallery, promotion, and cart page.',
            width: 1600,
            height: 1200,
          },
          {
            src: '/images/projects/shopify-theme/bricks-commerce-controls.webp',
            alt: 'Bricks Shopify theme cart, product filters, discounts, and shipping controls.',
            width: 1600,
            height: 1200,
          },
          {
            src: '/images/projects/shopify-theme/bricks-ai-shopping.webp',
            alt: 'Bricks fashion storefront paired with an AI shopping assistant interface.',
            width: 1600,
            height: 1200,
          },
          {
            src: '/images/projects/shopify-theme/bricks-storefront-sections.webp',
            alt: 'Bricks Shopify theme product page and editorial collection sections.',
            width: 1600,
            height: 1200,
          },
        ],
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '90+', label: 'Lighthouse target', kind: 'target' },
        { value: '2.5s', label: 'LCP target', kind: 'target' },
        { value: '100%', label: 'Responsive templates', kind: 'target' },
        { value: 'AA', label: 'Accessibility target', kind: 'target' },
      ],
    },
    sample: false,
  },
  {
    slug: 'vision-vpn',
    title: 'Vision VPN',
    category: 'VPN subscription service',
    summary:
      'A subscription service that makes choosing, purchasing, and managing secure VPN access straightforward.',
    role: 'Product design · Full-stack engineering',
    period: 'Independent project',
    cover: [
      {
        src: '/images/projects/vision-vpn/hero-v2.png',
        alt: 'VisionVPN mobile connection and location screens beside an administration dashboard on a global network backdrop.',
        width: 3344,
        height: 1882,
        title: 'Vision VPN',
        summary:
          'Choose a plan, activate secure access, and manage every subscription from one clear service.',
        links: [
          { label: 'Explore the service', href: '#overview', kind: 'demo' },
          { label: 'View showcase', href: '#showcase', kind: 'source' },
        ],
      },
    ],
    skillIds: [
      'remnawave',
      'docker',
      'portainer',
      'telegram-bot',
      'grafana',
      'postgres',
      'git',
      'figma',
    ],
    tagSkillIds: ['docker', 'remnawave', 'portainer', 'grafana'],
    order: 2,
    presentation: { size: 'wide', surface: 'dark' },
    caseStudy: {
      overview: { title: 'Secure access,', accent: 'made simple.' },
      outcome: 'Simpler subscriptions',
      showcase: {
        desktop: {
          src: '/images/projects/vision-vpn/admin-overview.png',
          alt: 'VisionVPN administration dashboard with process, memory, and bandwidth usage metrics.',
          width: 4734,
          height: 3368,
        },
        mobile: {
          src: '/images/projects/vision-vpn/mobile-locations.png',
          alt: 'VisionVPN mobile client showing an active connection and a list of server locations.',
          width: 1152,
          height: 2560,
        },
        gallery: [
          {
            src: '/images/projects/vision-vpn/hero-v2.png',
            alt: 'VisionVPN service shown across its mobile applications and administration dashboard.',
            width: 3344,
            height: 1882,
          },
          {
            src: '/images/projects/vision-vpn/subscription-details.png',
            alt: 'VisionVPN subscription page with account status, bandwidth details, supported clients, and installation guidance.',
            width: 1700,
            height: 3052,
          },
          {
            src: '/images/projects/vision-vpn/admin-overview.png',
            alt: 'VisionVPN administration dashboard with process, memory, and bandwidth usage metrics.',
            width: 4734,
            height: 3368,
          },
          {
            src: '/images/projects/vision-vpn/portainer-stacks.png',
            alt: 'Portainer stack list for the VisionVPN infrastructure, including proxy, subscription, monitoring, and regional node services.',
            width: 1710,
            height: 920,
          },
          {
            src: '/images/projects/vision-vpn/mobile-locations.png',
            alt: 'VisionVPN mobile client showing an active connection and a list of server locations.',
            width: 1152,
            height: 2560,
          },
          {
            src: '/images/projects/vision-vpn/telegram-bot.png',
            alt: 'Vision VPN Telegram bot chat and profile with access to its mini application.',
            width: 1203,
            height: 1308,
          },
        ],
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '3', label: 'Core checkout steps', kind: 'target' },
        { value: '<2m', label: 'Purchase flow target', kind: 'target' },
        { value: '100%', label: 'Keyboard flow coverage', kind: 'target' },
        { value: 'AA', label: 'Accessibility target', kind: 'target' },
      ],
    },
    sample: false,
  },
  {
    slug: 'atlas',
    title: 'Atlas',
    category: 'Analytics platform',
    summary:
      'A focused analytics dashboard that turns operational data into a clearer story.',
    role: 'Concept direction · Data and interface design',
    period: 'Sample concept',
    cover: [
      {
        src: '/images/atlas.svg',
        alt: 'Concept illustration of the Atlas analytics dashboard with chart panels and a data table.',
        width: 1200,
        height: 800,
        title: 'Atlas',
        summary:
          'A focused analytics dashboard that turns operational data into a clearer story.',
        links: [
          { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
          {
            label: 'View source',
            href: '#source-placeholder',
            kind: 'source',
          },
        ],
      },
    ],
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
    order: 3,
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
    cover: [
      {
        src: '/images/fieldnotes.svg',
        alt: 'Concept illustration of the Fieldnotes editorial website with an article layout and warm landscape artwork.',
        width: 1200,
        height: 800,
        title: 'Fieldnotes',
        summary:
          'An editorial concept built around calm reading and thoughtful long-form content.',
        links: [
          { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
          {
            label: 'View source',
            href: '#source-placeholder',
            kind: 'source',
          },
        ],
      },
    ],
    skillIds: ['typescript', 'react', 'nextjs', 'css', 'git', 'figma'],
    order: 4,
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
    slug: 'relay',
    title: 'Relay',
    category: 'Collaboration workspace',
    summary:
      'A focused team workspace that brings project updates, priorities, and decisions into one clear view.',
    role: 'Concept direction · Product interface design',
    period: 'Sample concept',
    cover: [
      {
        src: '/images/relay.svg',
        alt: 'Concept illustration of the Relay collaboration workspace with a project board, activity feed, and priority cards.',
        width: 1200,
        height: 800,
        title: 'Relay',
        summary:
          'A focused team workspace that brings project updates, priorities, and decisions into one clear view.',
        links: [
          { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
          {
            label: 'View source',
            href: '#source-placeholder',
            kind: 'source',
          },
        ],
      },
    ],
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
    order: 5,
    presentation: { size: 'standard', surface: 'dark' },
    caseStudy: {
      overview: { title: 'Team context,', accent: 'kept together.' },
      outcome: 'Clearer coordination',
      showcase: {
        desktop: {
          src: '/images/relay.svg',
          alt: 'Relay collaboration workspace with a project board, activity feed, and priority cards.',
          width: 1200,
          height: 800,
        },
        mobile: {
          src: '/images/relay.svg',
          alt: 'Responsive concept view of the Relay collaboration workspace.',
          width: 1200,
          height: 800,
        },
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '3', label: 'Core workspace views', kind: 'target' },
        { value: '<2m', label: 'Update capture target', kind: 'target' },
        { value: '100%', label: 'Keyboard workflow target', kind: 'target' },
        { value: 'AA', label: 'Accessibility target', kind: 'target' },
      ],
    },
    sample: true,
  },
  {
    slug: 'lumen',
    title: 'Lumen',
    category: 'Event discovery platform',
    summary:
      'A calm event discovery concept that helps people browse, compare, and save local experiences.',
    role: 'Concept direction · Experience design',
    period: 'Sample concept',
    cover: [
      {
        src: '/images/lumen.svg',
        alt: 'Concept illustration of the Lumen event discovery platform with event cards, filters, and a city guide.',
        width: 1200,
        height: 800,
        title: 'Lumen',
        summary:
          'A calm event discovery concept that helps people browse, compare, and save local experiences.',
        links: [
          { label: 'View live demo', href: '#demo-placeholder', kind: 'demo' },
          {
            label: 'View source',
            href: '#source-placeholder',
            kind: 'source',
          },
        ],
      },
    ],
    skillIds: [
      'typescript',
      'react',
      'nextjs',
      'css',
      'git',
      'figma',
      'playwright',
    ],
    order: 6,
    presentation: { size: 'standard', surface: 'lavender' },
    caseStudy: {
      overview: { title: 'Local plans,', accent: 'easy to explore.' },
      outcome: 'Calmer discovery',
      showcase: {
        desktop: {
          src: '/images/lumen.svg',
          alt: 'Lumen event discovery platform with event cards, filters, and a city guide.',
          width: 1200,
          height: 800,
        },
        mobile: {
          src: '/images/lumen.svg',
          alt: 'Responsive concept view of the Lumen event discovery platform.',
          width: 1200,
          height: 800,
        },
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '3', label: 'Primary discovery paths', kind: 'target' },
        { value: '<3', label: 'Steps to save an event', kind: 'target' },
        { value: '100%', label: 'Responsive views target', kind: 'target' },
        { value: 'AA', label: 'Contrast target', kind: 'target' },
      ],
    },
    sample: true,
  },
] as const satisfies readonly Project[];
