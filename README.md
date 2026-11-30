# Portfolio

A responsive portfolio built with the Next.js App Router, TypeScript, and Tailwind CSS. The home page includes an introduction, projects, a skills overview, an About section, and contact details. Each project has its own MDX case study. The interface and case studies are available in Russian (`/`, the default) and English (`/en`). The language switchers in the header and footer keep you on the same page.

## Local setup

Use Node.js 24 LTS (pinned in `.nvmrc`) and npm. The minimum supported version is Node.js 22.12, as specified in the `engines` field of `package.json`.

```bash
npm ci
npm run dev
```

Open the app at [localhost:3000](http://localhost:3000).

You can also build and serve the production app locally.

```bash
npm run build
npm run start
```

Install Chromium before running the browser tests for the first time.

```bash
npx playwright install chromium
```

If Chromium needs additional system libraries, run `npx playwright install --with-deps chromium` in an environment that allows system package installation.

## Commands

| Command                | Purpose                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run dev`          | Start the development server                                                                    |
| `npm run build`        | Create the production build and generate pages                                                  |
| `npm run start`        | Serve the production build                                                                      |
| `npm run typecheck`    | Check TypeScript types                                                                          |
| `npm run lint`         | Run ESLint                                                                                      |
| `npm run format:check` | Check formatting                                                                                |
| `npm run format`       | Format source files and documentation                                                           |
| `npm test`             | Run Vitest checks for content, localization, metadata, and the server-rendered CV download link |
| `npm run check`        | Run Prettier, ESLint with zero warnings, TypeScript, and Vitest                                 |
| `npm audit`            | Audit all npm dependencies                                                                      |
| `npm run test:e2e`     | Build and serve the production app, then run the Playwright tests                               |

Playwright covers case study navigation, 404 pages, the Skills showcase, keyboard focus, pausing animations, reduced-motion preferences, responsive layouts, and behavior with JavaScript disabled. It also runs axe accessibility checks. Supplement these tests with manual checks using a screen reader, keyboard navigation, and larger text sizes.

## Architecture

```text
src/
├── app/                   # Routes, metadata, sitemap, and robots.txt
├── components/
│   ├── layout/            # Shared document, container, and navigation
│   ├── motion/            # Smooth scrolling and reveal animations
│   ├── contact/           # Copy-to-clipboard controls and feedback
│   ├── pages/             # Pages shared by both locales
│   ├── sections/          # Home page sections
│   ├── projects/          # Project cards and case study layout
│   ├── skills/            # Skills section styles
│   └── mdx/               # Shared components for case study content
├── content/               # Typed data and MDX case studies
├── lib/                   # Data queries, validation, loaders, and browser logic
│   └── browser-bootstrap/ # Early setup for scrolling, the header, and animations
├── types/                 # Shared data types
├── styles/                # Design tokens and global styles
└── mdx-components.tsx     # MDX styling
public/images/             # Local images
scripts/next.mjs           # Bundles browser scripts and starts Next.js
tests/
├── unit/                  # Data, localization, metadata, components, and scrolling
└── e2e/                   # Browser tests
```

Routes, layouts, sections, cards, and MDX case studies use Server Components. The Skills section also renders on the server, so its text and image are available without client-side JavaScript.

The build generates pages for known project slugs at `/projects/[slug]` and `/en/projects/[slug]`. For unknown slugs, `src/proxy.ts` sets the HTTP 404 status and the project page renders the localized error in the initial HTML. Both locales share the root layout in `src/app/[locale]/layout.tsx`. After hydration, the App Router switches languages within the current document and preserves the query string, URL fragment, and scroll position. Without JavaScript, the language switcher works as a regular link.

Internal rewrites in `next.config.mjs` serve Russian at unprefixed URLs and English under `/en`. Legacy `/ru` and `/ru/*` URLs redirect permanently to their canonical, unprefixed equivalents. Each pair of pages has canonical URLs, `hreflang` links, and sitemap entries.

Rebuild the app to publish new content. The app requires a Next.js runtime and leaves static export (`output: "export"`) disabled. Raster images can use the built-in `next/image` optimizer.

## Editing content

The portfolio now showcases five real projects in place of the earlier demos. They are Shopify Theme, Vision VPN, Range Rover HMI, Zoe Admin, and Get content. Include only verified achievements, contact details, and client work.

Set the name, role, description, language, contact details, and links in `src/content/site.ts`. The email address, localized CV URLs, and portrait are optional. Supply verified information for any fields you use. To enable the CV download button, add your PDFs to `public/`, set the URL for each language in `cvUrls`, and set `showCvButton` to `true`. Set it to `false` to hide the button. Replace the sample CVs in `public/cv/` before publishing. For photos, provide the actual image dimensions and meaningful `alt` text.

Before publishing, set the site's origin in `.env.local` or in the build environment.

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

The default is the placeholder `https://example.com`. Rebuild after changing this URL so the metadata and sitemap use the new origin.

To add a project, follow these steps.

1. Add an entry to `src/content/projects.ts` with a unique `slug`, title, summary, role, time period, `cover` array, `skillIds`, and one of the supported presentation variants. Each `cover` item defines a hero slide with an image, title, summary, and its own links. Multiple slides enable Embla Carousel with its official Fade plugin. Autoplay is off by default. The optional `coverAutoplay` object controls `delay`, `disableOnInteraction`, and `pauseOnMouseEnter`. Focusing an element inside the hero pauses autoplay until focus leaves the hero. When `prefers-reduced-motion` is set to `reduce`, the carousel disables autoplay and animated slide transitions.
2. Fill in `caseStudy` with a two-part overview heading, a brief outcome, desktop and mobile showcase images, and four results. The showcase uses a separate horizontal Embla carousel that snaps to a slide after a short swipe. Slides share a height, and each image's aspect ratio determines its slide width. On desktop, the viewport aspect ratio is 3172/992, with a 24 px gap between slides. On mobile, the ratio is 16/15 and the gap is 16 px. For demo projects, set each result to `kind: "target"` to identify the value as a goal.
3. Add images to `public/images/` and supply their dimensions and alt text. Store each project's showcase images in `public/images/projects/<slug>/`.
4. Create the English case study at `src/content/case-studies/<slug>.mdx` and the Russian version at `src/content/case-studies/<slug>.ru.mdx`. Suggested sections cover the challenge, your role and constraints, the decisions you made, the outcome, and lessons learned. The shared layout supplies the `h1` and overview heading. Start the MDX with an introductory paragraph and use an `h3` for the first section.
5. Add the slug to `src/content/case-studies/registry.ts` and register both MDX versions with explicit imports in `src/lib/content.ts`. The registry type checks at compile time that every case study has the required loaders.
6. Run `npm run check` and `npm run test:e2e`. The latter includes a production build.

Shared interface translations live in `src/content/i18n.ts`. Russian versions of project metadata and summaries live in `src/content/project-translations.ts`. Technology and product names can keep their original spelling. Provide both language versions for each new project. The loader rejects missing translations and mismatched counts of cover slides, link labels, or gallery items. The build validates content in both locales.

Set `presentation.showInGrid: false` to hide a project from the home page grid while keeping its pages, sitemap entries, and skill associations. A separate `ProjectContactCard` follows the visible projects and links to `#contact`. Its text for both locales lives under `projects.contactCard` in the interface dictionary.

Edit skills and categories in `src/content/skills.ts`. Define project-to-skill relationships only through `Project.skillIds`. The right side of the Skills section uses a single image, `public/images/skills-mosaic-reference-v3.png`. When the featured technologies change, update the image and its alt text together.

Treat MDX as trusted source code in this repository. Accepting arbitrary user-submitted MDX would require a separate way to process it safely.

## Design and accessibility

The main container is about 1000 px wide. The Projects and Skills sections have their own wider containers. Case study pages share a dark container up to 1440 px wide, with body text set to about 68 characters per line. Shared colors and styles live in `src/styles/globals.css`. The hero, project cards, and case studies use `src/styles/hero.css`, `src/styles/projects.css`, and `src/styles/case-study.css`, respectively. The Skills section uses `src/components/skills/skills.css`. TypeScript limits cards to the supported presentation variants, keeping CSS classes out of the content.

The Skills section works without JavaScript. The image on the right has alt text. The button links to the contact section, and screen readers skip its decorative arrow. The `prefers-reduced-motion` setting disables transitions.

Before publishing, check your images, color contrast, long headings, and keyboard navigation. Run Lighthouse against a production build of the home page and a representative case study. Aim for a mobile Performance score of 90 or higher. Actual scores depend on the content and test environment.

## Checks before merging to main

The workflow in `.github/workflows/ci.yml` runs `npm ci`, `npm run check`, the dependency audit, and the full Playwright suite against a production build. On failure, it saves the HTML report and traces. CI rejects accidental uses of `test.only`. Run the same checks locally with the following commands.

```bash
npm ci
npm run check
npm audit --audit-level=moderate
npx playwright install chromium
npm run test:e2e
```

Unit tests check the content model and catch duplicate entries, unknown skills, missing translations, invalid links, incorrect image dimensions, and missing local files. They also enforce the rule that demo projects can report only targets. Navigation tests should keep passing when the wording or card order changes.

Browser tests cover every case study in both languages, clipboard failures and retries, unavailable `sessionStorage`, disabled animation APIs, and changes to reduced-motion preferences. They also check that focus stays inside the open mobile menu and that the menu scrolls on short screens. Screen reader behavior and actual performance require separate manual checks.

## Implementation notes

- `PortfolioDocument.tsx` defines the HTML document. `BrowserScripts.tsx` uses `useServerInsertedHTML` to include `/scripts/locale-scroll.js` and `/scripts/portfolio-bootstrap.js` once in the server-rendered HTML. Client-side language switches reuse those scripts. The early browser code lives in `src/lib/browser-bootstrap/`, where TypeScript checks it alongside the rest of the app. The header uses the same controller before and after hydration, and reveal animations share the helper in `src/lib/scroll-reveal.ts`. This keeps executable code in modules and avoids serializing functions or embedding inline scripts in JSX.
- `npm run dev` and `npm run build` bundle both scripts with esbuild before starting Next.js. Development mode rebuilds them when their source changes. Git ignores the generated files in `public/scripts/`, so use the npm commands to build them. Production bundles are minified. The project needs esbuild only during development and at build time.
- The small, synchronous `locale-scroll.js` script checks `sessionStorage` before the first paint for a scroll position saved before a language change or reload. If needed, it briefly hides the content while restoring the scroll position and header state. Every page saves its reload position on `pagehide`, even without React. Restoration runs after HTML parsing, independently of deferred scripts, with a time limit on hiding content. On reload, the script suspends native scroll restoration until the document finishes loading so late-loading resources cannot undo the visitor's next scroll. The `portfolio-bootstrap.js` script loads with `defer`, initializes the header and animations independently of React, and provides a fallback for scroll restoration. React can restore the position if the standalone scripts are unavailable. The scripts and React share controllers regardless of load order.
- CSS handles the initial reveal of `[data-reveal]` elements even without JavaScript. Once JavaScript loads, `IntersectionObserver` pauses and resets only the CSS animations below the initial viewport, then resumes them as the visitor scrolls to them. Elements in or above the viewport stay visible, including after anchor navigation or scroll restoration. Disconnecting the observer finishes the remaining animations. Reduced motion disables them entirely. Playwright covers stalled image requests, a delayed bootstrap script, the handoff between the script and React, and reloading `/#work`.
- `src/lib/fonts.ts` loads local copies of Manrope and Onest through `next/font/local`. The server-rendered HTML preloads the Latin and Cyrillic subsets. `font-display: block` prevents a flash of the system font, and automatically adjusted fallback font metrics reduce layout shifts if a font file is unavailable. Fonts render without JavaScript, and the browser can show a fallback after a short wait.
- Lenis loads only on supported devices when the visitor allows motion. Native scrolling provides the fallback. Following an anchor link moves keyboard focus to the target section.
- `src/lib/locales.ts` builds URLs and language alternates for the metadata and sitemap. `src/app/opengraph-image/route.tsx` generates the static PNG for social sharing. The build uses local fonts.
- The standard Next.js production build runs with `npm run start`. For a future container deployment, configure `standalone` output and copy the static files as part of the container setup.
- Two temporary, scoped `overrides` in `package.json` pin `minimatch` for typescript-eslint and `postcss-selector-parser` for `@tailwindcss/typography`. Revisit the overrides when the upstream version ranges change, and verify compatibility with the linter and a production build. The current upstream ranges exclude the fixes for [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf).

The project pins ESLint to 9.39.5 because the versions of `eslint-plugin-react`, `eslint-plugin-import`, and `eslint-plugin-jsx-a11y` in the Next.js configuration declare support only through ESLint 9. `npm ci` reports that the ESLint 9 release line has reached end of support. Upgrade to ESLint 10 once those plugins support it. The project installs dependencies without `--force` or `--legacy-peer-deps`.
