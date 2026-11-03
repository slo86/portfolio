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
    id: 'javascript',
    name: 'Javascript',
    shortName: 'Js',
    categoryId: 'frontend',
    description:
      'JavaScript is a scripting or programming language that allows you to implement complex features on web pages.',
  },
  {
    id: 'angularjs',
    name: 'AngularJS',
    shortName: 'NG',
    categoryId: 'frontend',
    description:
      'AngularJS supports structured administration interfaces with reusable views, services, and data-driven operational workflows.',
  },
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
    id: 'vue',
    name: 'Vue',
    shortName: 'Vue',
    categoryId: 'frontend',
    description:
      'Vue provides a component-based foundation for responsive product interfaces and data-driven application workflows.',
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
    id: 'scss',
    name: 'SCSS',
    shortName: 'SCSS',
    categoryId: 'frontend',
    description:
      'Sass (short for syntactically awesome style sheets) is a preprocessor scripting language that is interpreted or compiled into Cascading Style Sheets (CSS).',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    shortName: 'JS',
    categoryId: 'backend',
    description:
      'A JavaScript server environment for content tooling and data services, keeping server-side work separate from the browser interface.',
  },
  {
    id: 'express',
    name: 'Express',
    shortName: 'Ex',
    categoryId: 'backend',
    description:
      'Express provides a focused Node.js application layer for APIs, authorization, and operational backend workflows.',
  },
  {
    id: 'grpc',
    name: 'gRPC',
    shortName: 'gRPC',
    categoryId: 'backend',
    description:
      'Typed remote procedure calls connect application services through explicit, versioned service contracts.',
  },
  {
    id: 'protobuf',
    name: 'Protocol Buffers',
    shortName: 'Proto',
    categoryId: 'backend',
    description:
      'Language-neutral schemas define compact messages and stable contracts between services implemented by different teams.',
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    shortName: 'SQL',
    categoryId: 'backend',
    description:
      'Relational data modeling provides an explicit structure for application events, service data, and reporting relationships.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    shortName: 'MDB',
    categoryId: 'backend',
    description:
      'MongoDB stores flexible application data for campaigns, profiles, responses, and operational product workflows.',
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
    id: 'cordova',
    name: 'Cordova',
    shortName: 'Co',
    categoryId: 'tooling',
    description:
      'Cordova packages web technologies as cross-platform mobile applications for iOS and Android.',
  },
  {
    id: 'docker-swarm',
    name: 'Docker Swarm',
    shortName: 'Sw',
    categoryId: 'tooling',
    description:
      'Cluster orchestration coordinates replicated container services, networking, and deployment across infrastructure nodes.',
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
      'Interface exploration helps clarify hierarchy, layout, and interaction before implementation. The HMI and editorial concepts show the kinds of decisions a design prototype can help test.',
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
    id: 'grunt',
    name: 'Grunt',
    shortName: 'ViGr',
    categoryId: 'tooling',
    description:
      'Grunt is a JavaScript task runner, a tool used to automatically perform frequent tasks such as minification, compilation, unit testing, and linting.',
  },
  {
    id: 'playwright',
    name: 'Playwright',
    shortName: 'Pl',
    categoryId: 'testing',
    description:
      'Playwright enables reliable web automation for testing, scripting, and AI agents.',
  },
  {
    id: 'websocket',
    name: 'Websocket',
    shortName: 'Ws',
    categoryId: 'frontend',
    description:
      'WebSocket is a computer communications protocol, providing a bidirectional communication channel over a single Transmission Control Protocol (TCP) connection.',
  },
] as const satisfies readonly Skill[];
