import type { Skill, SkillCategory } from '../types/content';

export const categories = [
  { id: 'frontend', name: 'Frontend', order: 1 },
  { id: 'backend', name: 'Backend', order: 2 },
  { id: 'tooling', name: 'Developer tools', order: 3 },
  { id: 'design', name: 'Design', order: 4 },
  { id: 'testing', name: 'Testing', order: 5 },
] as const satisfies readonly SkillCategory[];

export const skills = [
  {
    id: 'typescript',
    name: 'TypeScript',
    shortName: 'TS',
    categoryId: 'frontend',
    description:
      'Typed content models and explicit component interfaces make relationships and edge cases easier to understand. These sample concepts use TypeScript as their shared foundation.',
  },
  {
    id: 'react',
    name: 'React',
    shortName: 'Re',
    categoryId: 'frontend',
    description:
      'Small, composable components keep presentation separate from state. In these concepts, React connects reusable interface patterns with focused interactions.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    shortName: 'N',
    categoryId: 'frontend',
    description:
      'Server-rendered pages and a small amount of browser interactivity provide a practical foundation for content-rich websites and product interfaces.',
  },
  {
    id: 'css',
    name: 'CSS',
    shortName: 'CSS',
    categoryId: 'frontend',
    description:
      'Responsive grids, readable typography, and accessible focus states turn a visual direction into an interface that adapts to different screens and input methods.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    shortName: 'JS',
    categoryId: 'backend',
    description:
      'A JavaScript server environment for content tooling and data services. Vision VPN and Atlas illustrate where server-side work can stay separate from the browser interface.',
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    shortName: 'SQL',
    categoryId: 'backend',
    description:
      'Relational data modeling provides an explicit structure for events and reporting. Atlas explores this approach as a proposed architecture, rather than a deployed service.',
  },
  {
    id: 'remnawave',
    name: 'Remnawave',
    shortName: 'Rm',
    categoryId: 'backend',
    description:
      'VPN infrastructure management for access provisioning, nodes, users, and subscription operations.',
  },
  {
    id: 'telegram-bot',
    name: 'Telegram Bot',
    shortName: 'TG',
    categoryId: 'backend',
    description:
      'A direct service channel for onboarding, subscription status, access instructions, and user notifications.',
  },
  {
    id: 'git',
    name: 'Git',
    shortName: 'Git',
    categoryId: 'tooling',
    description:
      'Versioned source and content support clear review and small, reversible changes. Each sample concept is designed around a repository-based workflow.',
  },
  {
    id: 'docker',
    name: 'Docker',
    shortName: 'Do',
    categoryId: 'tooling',
    description:
      'Containerized services provide repeatable deployment boundaries for application and infrastructure components.',
  },
  {
    id: 'portainer',
    name: 'Portainer',
    shortName: 'Po',
    categoryId: 'tooling',
    description:
      'Container operations and deployment management through a focused administration interface.',
  },
  {
    id: 'grafana',
    name: 'Grafana',
    shortName: 'Gr',
    categoryId: 'tooling',
    description:
      'Operational dashboards make service health, resource usage, and infrastructure signals easier to monitor.',
  },
  {
    id: 'figma',
    name: 'Figma',
    shortName: 'Fi',
    categoryId: 'design',
    description:
      'Interface exploration helps clarify hierarchy, layout, and interaction before implementation. Atlas and Fieldnotes show the kinds of decisions a design prototype would help test.',
  },
  {
    id: 'liquid',
    name: 'Liquid',
    shortName: 'Li',
    categoryId: 'backend',
    description:
      'A simple, expressive, extensible Liquid template engine for JavaScript.',
  },
  {
    id: 'vite',
    name: 'Vite',
    shortName: 'Vi',
    categoryId: 'tooling',
    description:
      'Vite is a blazing fast frontend build tool powering the next generation of web applications.',
  },
  {
    id: 'playwright',
    name: 'Playwright',
    shortName: 'Pl',
    categoryId: 'testing',
    description:
      'Playwright enables reliable web automation for testing, scripting, and AI agents.',
  },
] as const satisfies readonly Skill[];
