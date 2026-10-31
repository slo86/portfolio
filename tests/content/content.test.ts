import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { caseStudySlugs } from '../../src/content/case-studies/registry';
import { projects } from '../../src/content/projects';
import { categories, skills } from '../../src/content/skills';
import {
  getProjectBySlug,
  getProjects,
  getSkills,
} from '../../src/lib/catalog';
import { resolveSiteUrl, validateContent } from '../../src/lib/validation';
import type { Project } from '../../src/types/content';

const catalog = { projects, skills, categories, caseStudySlugs };

describe('authored portfolio content', () => {
  it('has unique identities, complete case studies, and valid references', () => {
    expect(() => validateContent(catalog)).not.toThrow();
  });

  it('has a local MDX file and cover asset for every registered project', () => {
    for (const slug of caseStudySlugs) {
      expect(
        existsSync(
          new URL(
            `../../src/content/case-studies/${slug}.mdx`,
            import.meta.url,
          ),
        ),
        `${slug} must have a case study file`,
      ).toBe(true);
    }

    for (const project of projects) {
      for (const [index, cover] of project.cover.entries()) {
        expect(
          existsSync(new URL(`../../public${cover.src}`, import.meta.url)),
          `${project.title} must have local cover ${index + 1}`,
        ).toBe(true);
      }

      for (const [label, image] of [
        ['desktop showcase', project.caseStudy.showcase.desktop],
        ['mobile showcase', project.caseStudy.showcase.mobile],
      ] as const) {
        expect(
          existsSync(new URL(`../../public${image.src}`, import.meta.url)),
          `${project.title} must have a local ${label} image`,
        ).toBe(true);
      }
    }
  });

  it('supports cover slides with independent copy, links, and autoplay', () => {
    const [firstCover, secondCover] = projects[0].cover;

    expect(firstCover.title).toBe('Forma');
    expect(secondCover.title).toBe('Built with clarity.');
    expect(secondCover.links[0]?.href).toBe('#results');
    expect(projects[0].coverAutoplay).toEqual({
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    });
  });

  it('returns projects in editorial order and handles an unknown slug', () => {
    expect(getProjects().map(({ slug }) => slug)).toEqual([
      'forma',
      'atlas',
      'fieldnotes',
      'shopify-theme',
      'relay',
      'lumen',
    ]);
    expect(getProjectBySlug('atlas')?.title).toBe('Atlas');
    expect(getProjectBySlug('missing-project')).toBeUndefined();
  });

  it('derives project examples from the actual skill references', () => {
    const skillViews = getSkills();

    expect(
      skillViews
        .find(({ id }) => id === 'postgres')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/projects/atlas', '/projects/relay']);
    expect(
      skillViews
        .find(({ id }) => id === 'figma')
        ?.projects.map(({ href }) => href),
    ).toEqual([
      '/projects/atlas',
      '/projects/fieldnotes',
      '/projects/relay',
      '/projects/lumen',
    ]);
    expect(
      skillViews.find(({ id }) => id === 'typescript')?.projects,
    ).toHaveLength(6);
    expect(
      skillViews
        .find(({ id }) => id === 'playwright')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/projects/shopify-theme', '/projects/lumen']);
  });

  it('keeps sample project results explicitly illustrative', () => {
    for (const project of projects) {
      expect(project.caseStudy.results).toHaveLength(4);
      expect(project.caseStudy.resultsLabel).toBe('Illustrative targets');
      expect(
        project.caseStudy.results.every(({ kind }) => kind === 'target'),
      ).toBe(true);
    }
  });
});

describe('content validation failures', () => {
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
    const measuredResult = {
      ...projects[0].caseStudy.results[0],
      kind: 'measured' as const,
    };
    const changedProject = {
      ...projects[0],
      caseStudy: {
        ...projects[0].caseStudy,
        results: [
          measuredResult,
          projects[0].caseStudy.results[1],
          projects[0].caseStudy.results[2],
          projects[0].caseStudy.results[3],
        ] as const,
      },
    };

    expect(() =>
      validateContent({
        ...catalog,
        projects: [changedProject, ...projects.slice(1)],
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
  ])('rejects an invalid or non-origin value: %s', (value) => {
    expect(() => resolveSiteUrl(value)).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });
});
