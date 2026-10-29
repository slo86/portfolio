# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js App Router portfolio using strict TypeScript, Tailwind CSS, and local MDX case studies. Routes live in `src/app/`; components are grouped by responsibility in `src/components/`; typed content and case studies live in `src/content/`; content helpers live in `src/lib/`. Keep shared types in `src/types/`, design tokens in `src/styles/globals.css`, and static assets in `public/images/`. Tests live in `tests/content/` and `tests/e2e/`. See `README.md` for setup and content authoring.

## Build, Test, and Development Commands

Use npm and preserve `package-lock.json`. Install dependencies with `npm ci`.

- `npm run dev` — start development.
- `npm run build` / `npm run start` — build / serve production.
- `npm run typecheck` — check TypeScript.
- `npm run lint` — run ESLint.
- `npm run format:check` / `npm run format` — check / apply Prettier.
- `npm test` — run content tests with Vitest.
- `npx playwright install chromium` — install the browser used by tests.
- `npm run test:e2e` — build and test the production site with Playwright.

Keep commands and setup instructions synchronized with `package.json` and `README.md`. Add dependencies only when required by a concrete feature.

Useful checks currently available:

- `git status --short` — inspect pending changes.
- `git diff --check` — check tracked changes for whitespace errors.
- `git diff --stat` — review the scope of tracked changes.

## Coding Style & Naming Conventions

Use strict TypeScript and descriptive PascalCase component names. Follow the committed Prettier configuration with two-space indentation and the Next.js ESLint rules. Keep components server-rendered by default; isolate interactive state within the skills client boundary. Do not import server-only content loaders into client modules.

Use the typed content models and `satisfies` for metadata. Project-to-skill relationships originate from `Project.skillIds`. Add MDX files using explicit loader imports and keep sample content identified as sample content. Do not invent personal achievements, contacts, or client work. Reuse design tokens and semantic HTML; preserve visible keyboard focus and reduced-motion behavior.

## Testing Guidelines

Use Vitest for content integrity and meaningful pure logic, and Playwright for browser behavior. Cover valid data and invalid references, case navigation and 404s, skill selection and filtering, focus restoration, motion controls, responsive overflow, and content without JavaScript. Run axe on representative pages and interactive states. Automated accessibility tests do not replace keyboard and screen-reader checks.

Run checks appropriate to the change and record their results. Do not claim unperformed manual checks or Lighthouse scores. When content changes, verify the affected case study and the build. Avoid tests that simply duplicate implementation details.

## Commit & Pull Request Guidelines

Use short, imperative commit subjects, such as `Add portfolio landing page` or `Document local setup`. Keep commits focused.

Pull requests should explain the change, link relevant issues, and report validation performed. Include screenshots for visible interface changes and describe any setup changes.

## Agent-Specific Instructions

Always write plans in Russian. Keep this guide synchronized with the actual project as tools and directories are introduced.
