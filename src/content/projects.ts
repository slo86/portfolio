import type { Project } from '../types/content';

export const projects = [
  {
    slug: 'shopify-theme',
    title: 'Shopify Theme',
    category: 'E-commerce storefront',
    summary:
      'A production Shopify theme built as a system of 200+ reusable components, with responsive Bricks and Tiles presets published in the Theme Store.',
    role: 'Frontend engineering · Theme architecture',
    period: 'Published theme',
    cover: [
      {
        src: '/images/tiles-theme.png',
        alt: 'Tiles pet-accessory Shopify theme displayed on a laptop and phone against an orange studio backdrop.',
        width: 1672,
        height: 941,
        title: 'Shopify Theme',
        summary:
          'Tiles is one of two responsive presets built on a library of 200+ reusable theme components and published after Shopify’s review.',
        links: [
          {
            label: 'Tiles live demo',
            href: 'https://tiles-theme-demo.myshopify.com/',
            kind: 'demo',
          },
          {
            label: 'View on Shopify',
            href: 'https://themes.shopify.com/themes/bricks/presets/tiles',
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
          'Bricks is one of two responsive presets built on a library of 200+ reusable theme components and published after Shopify’s review.',
        links: [
          {
            label: 'Bricks live demo',
            href: 'https://bricks-theme-demo.myshopify.com/',
            kind: 'demo',
          },
          {
            label: 'View on Shopify',
            href: 'https://themes.shopify.com/themes/bricks/presets/bricks',
            kind: 'source',
          },
        ],
      },
    ],
    skillIds: ['typescript', 'scss', 'liquid', 'vite', 'playwright', 'git'],
    order: 1,
    presentation: { size: 'standard', surface: 'light' },
    caseStudy: {
      overview: { title: 'Built for modern', accent: 'brands.' },
      outcome: 'Shopify Theme Store release',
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
            src: '/images/tiles-theme.png',
            alt: 'Tiles pet-accessory Shopify theme displayed on a laptop and phone against an orange studio backdrop.',
            width: 1672,
            height: 941,
          },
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
            src: '/images/bricks-theme.png',
            alt: 'Bricks fashion Shopify theme displayed on a laptop and phone against a dark green studio backdrop.',
            width: 1672,
            height: 941,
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
      resultsLabel: 'Release outcome',
      results: [
        {
          value: 'Published',
          label: 'Official Shopify Theme Store',
          kind: 'measured',
        },
        { value: '2', label: 'Bricks and Tiles presets', kind: 'measured' },
        {
          value: '200+',
          label: '217 total: 63 sections · 154 blocks',
          kind: 'measured',
        },
        {
          value: 'Passed',
          label: 'Performance, accessibility, and localization',
          kind: 'measured',
        },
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
    tagSkillIds: ['docker', 'remnawave', 'portainer', 'grafana', 'git'],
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
    slug: 'range-rover-hmi',
    title: 'Range Rover Lower Touch Screen',
    category: 'Automotive HMI',
    summary:
      'A lower-screen interface concept that keeps climate, seating, and vehicle comfort controls clear at a glance.',
    role: 'HMI concept · Interaction design',
    period: 'Interface concept',
    cover: [
      {
        src: '/images/projects/range-rover-hmi/hero.webp',
        alt: 'Range Rover lower touchscreen concept with dual-zone seat climate controls integrated into a dark center console.',
        width: 1672,
        height: 941,
        title: 'Range Rover Lower Touch Screen',
        summary:
          'Climate, seating, and comfort controls shaped for quick recognition and confident use.',
        links: [
          { label: 'View overview', href: '#overview', kind: 'demo' },
          { label: 'View showcase', href: '#showcase', kind: 'source' },
        ],
      },
    ],
    skillIds: ['javascript', 'css', 'grunt', 'websocket', 'git'],
    order: 3,
    presentation: { size: 'standard', surface: 'dark' },
    caseStudy: {
      overview: { title: 'Everyday controls,', accent: 'within easy reach.' },
      outcome: 'Glanceable comfort',
      showcase: {
        desktop: {
          src: '/images/projects/range-rover-hmi/massage-modes.webp',
          alt: 'Lower touchscreen concept showing two active seats and a menu of massage patterns.',
          width: 1670,
          height: 941,
        },
        mobile: {
          src: '/images/projects/range-rover-hmi/ventilation-modes.webp',
          alt: 'Lower touchscreen concept showing seat ventilation zones and massage-position controls.',
          width: 1672,
          height: 941,
        },
        gallery: [
          {
            src: '/images/projects/range-rover-hmi/seat-climate.webp',
            alt: 'Lower touchscreen concept with independent red and blue seat climate zones.',
            width: 1671,
            height: 941,
          },
          {
            src: '/images/projects/range-rover-hmi/ventilation-modes.webp',
            alt: 'Lower touchscreen concept showing seat ventilation zones and massage-position controls.',
            width: 1672,
            height: 941,
          },
          {
            src: '/images/projects/range-rover-hmi/massage-modes.webp',
            alt: 'Lower touchscreen concept showing two active seats and a menu of massage patterns.',
            width: 1670,
            height: 941,
          },
        ],
      },
      resultsLabel: 'Illustrative targets',
      results: [
        { value: '2', label: 'Independent seat zones', kind: 'target' },
        { value: '<2s', label: 'Common-action target', kind: 'target' },
        { value: '5', label: 'Massage modes explored', kind: 'target' },
        { value: 'AA', label: 'Contrast target', kind: 'target' },
      ],
    },
    sample: false,
  },
  {
    slug: 'zoe-admin',
    title: 'Zoe Admin',
    category: 'Voice assistant administration',
    summary:
      'An admin dashboard for managing Zoe voice-assistant speakers and their supporting services across 2,000+ cruise-ship cabins.',
    role: 'Admin application development · Team delivery',
    period: 'Production platform',
    cover: [
      {
        src: '/images/projects/zoe-admin/hero.webp',
        alt: 'Zoe Admin dashboard on a laptop beside a Zoe voice-assistant speaker in a cruise-ship cabin.',
        width: 1671,
        height: 941,
        title: 'Zoe Admin',
        summary:
          'One admin dashboard for managing Zoe speakers, user access, and a distributed service infrastructure across 2,000+ cabins.',
        links: [
          { label: 'View overview', href: '#overview', kind: 'demo' },
          { label: 'See platform scope', href: '#results', kind: 'source' },
        ],
      },
    ],
    skillIds: [
      'javascript',
      'angularjs',
      'express',
      'grpc',
      'protobuf',
      'css',
      'docker',
      'docker-swarm',
      'portainer',
      'git',
    ],
    tagSkillIds: ['angularjs', 'express', 'grpc', 'docker-swarm', 'portainer'],
    order: 4,
    presentation: { size: 'standard', surface: 'dark' },
    caseStudy: {
      overview: {
        title: 'Zoe speakers,',
        accent: 'managed from one place.',
      },
      outcome: 'Unified speaker management',
      showcase: {
        desktop: {
          src: '/images/projects/zoe-admin/devices.webp',
          alt: 'Zoe Admin speaker management screen with fleet status, filters, and cabin assignments.',
          width: 1448,
          height: 1086,
        },
        mobile: {
          src: '/images/projects/zoe-admin/users.webp',
          alt: 'Zoe Admin user management screen with crew and guest roles, account states, and cabin locations.',
          width: 1448,
          height: 1086,
        },
        gallery: [
          {
            src: '/images/projects/zoe-admin/hero.webp',
            alt: 'Zoe Admin dashboard on a laptop beside a Zoe voice-assistant speaker in a cruise-ship cabin.',
            width: 1671,
            height: 941,
          },
          {
            src: '/images/projects/zoe-admin/devices.webp',
            alt: 'Zoe Admin speaker management screen with fleet totals, operational states, search, and filters.',
            width: 1448,
            height: 1086,
          },
          {
            src: '/images/projects/zoe-admin/users.webp',
            alt: 'Zoe Admin user management screen listing crew and guest accounts with role and activity status.',
            width: 1448,
            height: 1086,
          },
        ],
      },
      resultsLabel: 'Platform scope',
      results: [
        { value: '2,000+', label: 'Cabins managed', kind: 'measured' },
        { value: 'RBAC', label: 'Role-based access control', kind: 'measured' },
        { value: 'gRPC', label: 'Typed service integration', kind: 'measured' },
        { value: 'Swarm', label: 'Container orchestration', kind: 'measured' },
      ],
    },
    sample: false,
  },

  {
    slug: 'relay',
    title: 'Get content',
    category: 'Influencer advertising platform',
    summary:
      'A platform that helps brands place advertising with hundreds of bloggers and micro-influencers in just a few clicks.',
    role: 'Co-founder · Product strategy',
    period: '2019-2020',
    cover: [
      {
        src: '/images/projects/get-content/hero-v2.png',
        alt: 'Get content influencer advertising service shown on a laptop and phone with campaign reach and performance metrics.',
        width: 1832,
        height: 858,
        title: 'Get content',
        summary:
          'Launch influencer campaigns, collect responses, and move from brief to publication in one service.',
        links: [
          { label: 'Explore the product', href: '#overview', kind: 'demo' },
          {
            label: 'View showcase',
            href: '#showcase',
            kind: 'source',
          },
        ],
      },
    ],
    skillIds: [
      'javascript',
      'vue',
      'css',
      'mongodb',
      'express',
      'nodejs',
      'cordova',
    ],
    tagSkillIds: [
      'javascript',
      'vue',
      'css',
      'mongodb',
      'express',
      'nodejs',
      'cordova',
    ],
    order: 5,
    presentation: { size: 'standard', surface: 'dark' },
    caseStudy: {
      overview: {
        title: 'Influencer campaigns,',
        accent: 'launched in a few clicks.',
      },
      outcome: 'Faster campaign activation',
      showcase: {
        desktop: {
          src: '/images/projects/get-content/campaign-dashboard.png',
          alt: 'Get content dashboard with active influencer advertising campaigns displayed on a laptop.',
          width: 1672,
          height: 941,
        },
        mobile: {
          src: '/images/projects/get-content/mobile-campaigns.png',
          alt: 'Get content mobile application with campaign listings and a restaurant campaign detail.',
          width: 1672,
          height: 941,
        },
        gallery: [
          {
            src: '/images/projects/get-content/hero-v2.png',
            alt: 'Get content influencer advertising service shown on a laptop and phone with campaign reach and performance metrics.',
            width: 1832,
            height: 858,
          },
          {
            src: '/images/projects/get-content/content-brief.png',
            alt: 'Get content mobile content brief with restaurant imagery, content requirements, and campaign hashtags.',
            width: 1672,
            height: 941,
          },
          {
            src: '/images/projects/get-content/mobile-campaigns.png',
            alt: 'Get content mobile campaign listings and a restaurant campaign application screen.',
            width: 1672,
            height: 941,
          },
          {
            src: '/images/projects/get-content/campaign-dashboard.png',
            alt: 'Get content dashboard showing active influencer advertising campaigns and campaign metrics.',
            width: 1672,
            height: 941,
          },
          {
            src: '/images/projects/get-content/blogger-selection.png',
            alt: 'Get content campaign dashboard for reviewing and approving participating bloggers.',
            width: 1672,
            height: 941,
          },
        ],
      },
      resultsLabel: '2020 pitch deck highlights',
      results: [
        {
          value: '2×',
          label: 'Lower average CPM than Facebook, reported in the deck',
          kind: 'measured',
        },
        {
          value: '1 day',
          label: 'Claimed path from onboarding to ad publication',
          kind: 'measured',
        },
        {
          value: 'iOS + Android',
          label: 'Mobile applications presented in April 2020',
          kind: 'measured',
        },
        {
          value: '6+',
          label: 'Early restaurants and venues named as advertisers',
          kind: 'measured',
        },
      ],
    },
    sample: false,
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
