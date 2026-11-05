import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { caseStudySlugs } from '../../src/content/case-studies/registry';
import { projects } from '../../src/content/projects';
import { categories, skills } from '../../src/content/skills';
import { siteConfig } from '../../src/content/site';
import {
  getCategories,
  getProjectBySlug,
  getProjects,
  getSkillNames,
  getSkills,
} from '../../src/lib/catalog';
import { localizeProjects } from '../../src/content/project-translations';
import { locales, localizePath } from '../../src/lib/locales';
import { resolveSiteUrl, validateContent } from '../../src/lib/validation';
import type { Project } from '../../src/types/content';

const catalog = { projects, skills, categories, caseStudySlugs };

describe('authored portfolio content', () => {
  it('requires localized CV files when the download is enabled', () => {
    if (siteConfig.showCvButton) {
      expect(Object.keys(siteConfig.cvUrls ?? {}).sort()).toEqual(
        [...locales].sort(),
      );
    }
    for (const cvUrl of Object.values(siteConfig.cvUrls ?? {})) {
      expect(cvUrl).toMatch(/^\/cv\/.+\.pdf$/);
      expect(existsSync(new URL(`../../public${cvUrl}`, import.meta.url))).toBe(
        true,
      );
    }
  });

  it.each(locales)('validates all content and local assets in %s', (locale) => {
    const localized = getProjects(locale);
    expect(() =>
      validateContent({ ...catalog, projects: localized }),
    ).not.toThrow();
    for (const project of localized) {
      const suffix = locale === 'en' ? '' : `.${locale}`;
      expect(
        existsSync(
          new URL(
            `../../src/content/case-studies/${project.slug}${suffix}.mdx`,
            import.meta.url,
          ),
        ),
      ).toBe(true);
      const showcase = project.caseStudy.showcase;
      for (const image of [
        ...project.cover,
        showcase.desktop,
        showcase.mobile,
        ...(showcase.gallery ?? []),
      ]) {
        expect(
          existsSync(new URL(`../../public${image.src}`, import.meta.url)),
          image.src,
        ).toBe(true);
      }
    }
  });

  it('sorts projects and categories without changing authored order', () => {
    const originalOrder = projects.map(({ slug }) => slug);
    const ordered = getProjects();
    expect(ordered.map(({ order }) => order)).toEqual(
      [...projects].map(({ order }) => order).sort((a, b) => a - b),
    );
    expect(projects.map(({ slug }) => slug)).toEqual(originalOrder);
    expect(getCategories().map(({ order }) => order)).toEqual(
      [...categories].map(({ order }) => order).sort((a, b) => a - b),
    );
    for (const slug of ['missing-project', 'constructor', '__proto__']) {
      expect(getProjectBySlug(slug)).toBeUndefined();
    }
  });

  it.each(locales)(
    'derives every skill relationship from Project.skillIds in %s',
    (locale) => {
      for (const skill of getSkills(locale)) {
        const related = getProjects(locale).filter(({ skillIds }) =>
          skillIds.includes(skill.id),
        );
        expect(skill.projects).toEqual(
          related.map((project) => ({
            title: project.title,
            href: localizePath(locale, `/projects/${project.slug}`),
            thumbnail: project.cover[0],
          })),
        );
      }
      expect(getSkillNames(['react', 'typescript'])).toEqual([
        'React',
        'TypeScript',
      ]);
      expect(() => getSkillNames(['unknown'])).toThrow(/unknown skill/i);
    },
  );

  it('translates copy while preserving project identities, images and destinations', () => {
    for (const english of getProjects('en')) {
      const russian = getProjectBySlug(english.slug, 'ru')!;
      expect(russian.summary).not.toBe(english.summary);
      expect(russian.skillIds).toEqual(english.skillIds);
      expect(russian.sample).toBe(english.sample);
      expect(russian.cover.map(({ src }) => src)).toEqual(
        english.cover.map(({ src }) => src),
      );
      expect(
        russian.cover.map(({ links }) => links.map(({ href }) => href)),
      ).toEqual(
        english.cover.map(({ links }) => links.map(({ href }) => href)),
      );
      expect(russian.caseStudy.results.map(({ kind }) => kind)).toEqual(
        english.caseStudy.results.map(({ kind }) => kind),
      );
    }
  });

  it('rejects missing translations instead of silently mixing languages', () => {
    expect(() =>
      localizeProjects([{ ...projects[0], slug: 'untranslated' }], 'ru'),
    ).toThrow(/missing Russian translation/i);
    expect(() =>
      localizeProjects(
        [
          {
            ...projects[0],
            cover: [...projects[0].cover, projects[0].cover[0]],
          },
        ],
        'ru',
      ),
    ).toThrow(/incomplete Russian translation/i);
    expect(() =>
      localizeProjects(
        [
          {
            ...projects[0],
            cover: [
              { ...projects[0].cover[0], links: [] },
              ...projects[0].cover.slice(1),
            ],
          },
        ],
        'ru',
      ),
    ).toThrow(/incomplete Russian translation/i);
  });

  it.each(locales)(
    'keeps sample results explicitly illustrative in %s',
    (locale) => {
      for (const project of getProjects(locale).filter(
        ({ sample }) => sample,
      )) {
        expect(
          project.caseStudy.results.every(({ kind }) => kind === 'target'),
        ).toBe(true);
        expect(project.caseStudy.resultsLabel).toMatch(/targets|целевые/i);
      }
    },
  );
});

describe('content validation failures', () => {
  it.each([
    'javascript:alert(1)',
    'data:text/html,test',
    '//example.com',
    '',
    'https://user:password@example.com',
    'not a link',
  ])('rejects invalid project links: %s', (href) => {
    const project: Project = {
      ...projects[0],
      cover: [
        {
          ...projects[0].cover[0],
          links: [{ label: 'Demo', kind: 'demo', href }],
        },
      ],
    };
    expect(() =>
      validateContent({
        ...catalog,
        projects: [project, ...projects.slice(1)],
      }),
    ).toThrow(/cover link/i);
  });

  it('rejects duplicate stack entries and tags outside the stack', () => {
    expect(() =>
      validateContent({
        ...catalog,
        projects: [
          { ...projects[0], skillIds: ['react', 'react'] },
          ...projects.slice(1),
        ],
      }),
    ).toThrow(/duplicate skill reference/i);
    expect(() =>
      validateContent({
        ...catalog,
        projects: [
          { ...projects[0], tagSkillIds: ['missing'] },
          ...projects.slice(1),
        ],
      }),
    ).toThrow(/outside its stack/i);
  });

  it('rejects links whose summary label would silently disappear', () => {
    const project: Project = {
      ...projects[0],
      cover: [
        {
          ...projects[0].cover[0],
          summaryLink: { label: 'Missing label', href: 'https://example.com' },
        },
      ],
    };
    expect(() =>
      validateContent({
        ...catalog,
        projects: [project, ...projects.slice(1)],
      }),
    ).toThrow(/summary must contain/i);
  });

  it('rejects ambiguous project, skill, and category identities', () => {
    expect(() =>
      validateContent({ ...catalog, projects: [...projects, projects[0]] }),
    ).toThrow(/duplicate project slug/i);
    expect(() =>
      validateContent({ ...catalog, skills: [...skills, skills[0]] }),
    ).toThrow(/duplicate skill id/i);
    expect(() =>
      validateContent({
        ...catalog,
        categories: [...categories, categories[0]],
      }),
    ).toThrow(/duplicate category id/i);
  });

  it('rejects a project referencing a missing skill', () => {
    const changedProject = { ...projects[0], skillIds: ['missing-skill'] };

    expect(() =>
      validateContent({
        ...catalog,
        projects: [changedProject, ...projects.slice(1)],
      }),
    ).toThrow(/unknown skill/i);
  });

  it('rejects a skill whose category was removed', () => {
    expect(() =>
      validateContent({
        ...catalog,
        categories: categories.filter(({ id }) => id !== 'frontend'),
      }),
    ).toThrow(/unknown category/i);
  });

  it('rejects missing case studies and cases without project metadata', () => {
    expect(() =>
      validateContent({ ...catalog, caseStudySlugs: caseStudySlugs.slice(1) }),
    ).toThrow(/missing case study/i);
    expect(() =>
      validateContent({
        ...catalog,
        caseStudySlugs: [...caseStudySlugs, 'orphan-case'],
      }),
    ).toThrow(/no project metadata/i);
  });

  it('requires meaningful alternative text and valid image dimensions', () => {
    for (const cover of [
      { ...projects[0].cover[0], alt: ' ' },
      { ...projects[0].cover[0], width: 0 },
      { ...projects[0].cover[0], height: Number.NaN },
      { ...projects[0].cover[0], width: 1.5 },
    ]) {
      const changedCovers = [
        cover,
        ...projects[0].cover.slice(1),
      ] as Project['cover'];

      expect(() =>
        validateContent({
          ...catalog,
          projects: [
            { ...projects[0], cover: changedCovers },
            ...projects.slice(1),
          ],
        }),
      ).toThrow(/alt text and positive dimensions/i);
    }
  });

  it('requires complete slide copy and a positive autoplay delay', () => {
    const coverWithoutTitle = { ...projects[0].cover[0], title: ' ' };

    expect(() =>
      validateContent({
        ...catalog,
        projects: [
          { ...projects[0], cover: [coverWithoutTitle] },
          ...projects.slice(1),
        ],
      }),
    ).toThrow(/complete copy/i);

    expect(() =>
      validateContent({
        ...catalog,
        projects: [
          { ...projects[0], coverAutoplay: { delay: 0 } },
          ...projects.slice(1),
        ],
      }),
    ).toThrow(/positive cover autoplay delay/i);
  });

  it('rejects measured results on sample projects', () => {
    const sampleProject = projects.find((project) => project.slug === 'lumen');
    if (!sampleProject) throw new Error('Lumen project is missing');

    const measuredResult = {
      ...sampleProject.caseStudy.results[0],
      kind: 'measured' as const,
    };
    const changedProject = {
      ...sampleProject,
      caseStudy: {
        ...sampleProject.caseStudy,
        results: [
          measuredResult,
          sampleProject.caseStudy.results[1],
          sampleProject.caseStudy.results[2],
          sampleProject.caseStudy.results[3],
        ] as const,
      },
    };

    expect(() =>
      validateContent({
        ...catalog,
        projects: projects.map((project) =>
          project.slug === sampleProject.slug ? changedProject : project,
        ),
      }),
    ).toThrow(/cannot claim measured results/i);
  });
});

describe('public site origin', () => {
  it('uses an explicit placeholder until the deployment origin is configured', () => {
    expect(resolveSiteUrl(undefined)).toBe('https://example.com');
    expect(resolveSiteUrl('https://portfolio.example/')).toBe(
      'https://portfolio.example',
    );
    expect(resolveSiteUrl('http://localhost:3000')).toBe(
      'http://localhost:3000',
    );
  });

  it.each([
    'not-a-url',
    'ftp://portfolio.example',
    'https://user:password@portfolio.example',
    'https://portfolio.example/subpath',
    'https://portfolio.example?preview=true',
    'https://portfolio.example#work',
    'https://portfolio.example/../',
    'https://portfolio.example\\\\evil',
    ' https://portfolio.example ',
  ])('rejects an invalid or non-origin value: %s', (value) => {
    expect(() => resolveSiteUrl(value)).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });
});
