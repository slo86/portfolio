import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { caseStudySlugs } from '../../src/content/case-studies/registry';
import { projects } from '../../src/content/projects';
import { categories, skills } from '../../src/content/skills';
import { siteConfig } from '../../src/content/site';
import {
  getProjectBySlug,
  getProjects,
  getSkills,
} from '../../src/lib/catalog';
import { resolveSiteUrl, validateContent } from '../../src/lib/validation';
import type { Project } from '../../src/types/content';

const catalog = { projects, skills, categories, caseStudySlugs };

describe('authored portfolio content', () => {
  it('has a downloadable local CV for every locale', () => {
    expect(siteConfig.showCvButton).toBe(true);

    for (const [locale, cvUrl] of Object.entries(siteConfig.cvUrls ?? {})) {
      expect(
        existsSync(new URL(`../../public${cvUrl}`, import.meta.url)),
        `${locale} CV must exist at ${cvUrl}`,
      ).toBe(true);
    }
  });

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
      expect(
        existsSync(
          new URL(
            `../../src/content/case-studies/${slug}.ru.mdx`,
            import.meta.url,
          ),
        ),
        `${slug} must have a Russian case study file`,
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

      const gallery =
        'gallery' in project.caseStudy.showcase
          ? project.caseStudy.showcase.gallery
          : [];

      for (const [index, image] of gallery.entries()) {
        expect(
          existsSync(new URL(`../../public${image.src}`, import.meta.url)),
          `${project.title} must have local gallery image ${index + 1}`,
        ).toBe(true);
      }
    }
  });

  it('supports cover slides with independent copy and links', () => {
    const shopifyTheme = projects.find(
      (project) => project.slug === 'shopify-theme',
    );
    if (!shopifyTheme) throw new Error('Shopify Theme project is missing');

    const [firstCover, secondCover] = shopifyTheme.cover;

    expect(firstCover.title).toBe('Shopify Theme');
    expect(secondCover.title).toBe('Shopify Theme');
    expect(shopifyTheme.period).toBe('2025-2026');
    expect(firstCover.src).not.toBe(secondCover.src);
    expect(firstCover.links[1]?.href).toBe(
      'https://themes.shopify.com/themes/bricks/presets/tiles',
    );
    expect(secondCover.links[1]?.href).toBe(
      'https://themes.shopify.com/themes/bricks/presets/bricks',
    );
    expect(shopifyTheme.caseStudy.results).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          value: 'Published',
          label: 'Official Shopify Theme Store',
          kind: 'measured',
        }),
        expect.objectContaining({
          value: '2',
          label: 'Bricks and Tiles presets',
          kind: 'measured',
        }),
        expect.objectContaining({
          value: '200+',
          label: '217 total: 63 sections · 154 blocks',
          kind: 'measured',
        }),
      ]),
    );
    expect(
      shopifyTheme.caseStudy.showcase.gallery?.map(({ src }) => src),
    ).toEqual(expect.arrayContaining([firstCover.src, secondCover.src]));

    const visionVpn = projects.find((project) => project.slug === 'vision-vpn');
    expect(visionVpn?.cover).toHaveLength(1);
    expect(visionVpn?.cover[0].title).toBe('Vision VPN');
    expect(visionVpn?.period).toBe('2025');
    expect(visionVpn?.sample).toBe(false);
    expect(
      visionVpn && 'tagSkillIds' in visionVpn
        ? visionVpn.tagSkillIds
        : undefined,
    ).toEqual(['docker', 'remnawave', 'portainer', 'grafana', 'git']);
    expect(
      visionVpn?.caseStudy.showcase.gallery?.map(({ src }) => src),
    ).toEqual([
      '/images/projects/vision-vpn/hero-v2.png',
      '/images/projects/vision-vpn/subscription-details.png',
      '/images/projects/vision-vpn/admin-overview.png',
      '/images/projects/vision-vpn/portainer-stacks.png',
      '/images/projects/vision-vpn/mobile-locations.png',
      '/images/projects/vision-vpn/telegram-bot.png',
    ]);

    const rangeRoverHmi = projects.find(
      (project) => project.slug === 'range-rover-hmi',
    );
    expect(rangeRoverHmi?.cover[0].src).toBe(
      '/images/projects/range-rover-hmi/hero.webp',
    );
    expect(rangeRoverHmi?.period).toBe('2018');
    expect(
      rangeRoverHmi?.caseStudy.showcase.gallery?.map(({ src }) => src),
    ).toEqual([
      '/images/projects/range-rover-hmi/seat-climate.webp',
      '/images/projects/range-rover-hmi/ventilation-modes.webp',
      '/images/projects/range-rover-hmi/massage-modes.webp',
    ]);

    const zoeAdmin = projects.find((project) => project.slug === 'zoe-admin');
    expect(zoeAdmin?.cover[0].src).toBe('/images/projects/zoe-admin/hero.webp');
    expect(zoeAdmin?.period).toBe('2020-2021');
    expect(zoeAdmin?.caseStudy.showcase.gallery?.map(({ src }) => src)).toEqual(
      [
        '/images/projects/zoe-admin/hero.webp',
        '/images/projects/zoe-admin/devices.webp',
        '/images/projects/zoe-admin/users.webp',
      ],
    );

    const getContent = projects.find((project) => project.slug === 'relay');
    expect(getContent?.period).toBe('2021');
    expect(getContent?.role).toBe('Full-stack developer · Architecture');
    expect(zoeAdmin?.skillIds).toEqual([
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
    ]);
    expect(zoeAdmin?.tagSkillIds).toEqual([
      'angularjs',
      'express',
      'grpc',
      'docker-swarm',
      'portainer',
    ]);
    expect(zoeAdmin?.caseStudy.results[0]).toEqual({
      value: '2,000+',
      label: 'Cabins managed',
      kind: 'measured',
    });
    expect(zoeAdmin?.sample).toBe(false);
  });

  it('returns projects in editorial order and handles an unknown slug', () => {
    expect(getProjects().map(({ slug }) => slug)).toEqual([
      'shopify-theme',
      'vision-vpn',
      'range-rover-hmi',
      'zoe-admin',
      'relay',
      'lumen',
    ]);
    expect(getProjectBySlug('range-rover-hmi')?.title).toBe(
      'Range Rover Lower Touch Screen',
    );
    expect(getProjectBySlug('missing-project')).toBeUndefined();
  });

  it('derives project examples from the actual skill references', () => {
    const skillViews = getSkills();

    expect(
      skillViews
        .find(({ id }) => id === 'postgres')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/projects/vision-vpn']);
    expect(
      skillViews
        .find(({ id }) => id === 'figma')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/projects/vision-vpn', '/projects/lumen']);
    expect(
      skillViews.find(({ id }) => id === 'typescript')?.projects,
    ).toHaveLength(2);
    expect(
      skillViews
        .find(({ id }) => id === 'vue')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/projects/relay']);
    expect(
      skillViews
        .find(({ id }) => id === 'angularjs')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/projects/zoe-admin']);
    expect(
      skillViews
        .find(({ id }) => id === 'playwright')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/projects/shopify-theme', '/projects/lumen']);
  });

  it('localizes project copy and links without changing project identity', () => {
    const englishProject = getProjectBySlug('vision-vpn', 'en');
    const russianProject = getProjectBySlug('vision-vpn', 'ru');

    expect(russianProject?.slug).toBe(englishProject?.slug);
    expect(russianProject?.summary).not.toBe(englishProject?.summary);
    expect(russianProject?.cover[0].links[0]?.label).toBe('Изучить сервис');
    expect(
      getSkills('ru')
        .find(({ id }) => id === 'postgres')
        ?.projects.map(({ href }) => href),
    ).toEqual(['/ru/projects/vision-vpn']);
  });

  it('keeps sample project results explicitly illustrative', () => {
    for (const project of projects.filter(({ sample }) => sample)) {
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
  ])('rejects an invalid or non-origin value: %s', (value) => {
    expect(() => resolveSiteUrl(value)).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });
});
