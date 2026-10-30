import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the homepage has a clear main landmark and a working skip link', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: /skip to content/i });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

for (const { label, sectionId } of [
  { label: 'Work', sectionId: 'work' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'About', sectionId: 'about' },
]) {
  test(`the ${label} menu link scrolls to the start of its section`, async ({
    page,
  }) => {
    await page.goto('/');
    await page
      .getByRole('navigation')
      .getByRole('link', { name: label })
      .click();

    await expect(page).toHaveURL(new RegExp(`#${sectionId}$`));
    await expect
      .poll(() =>
        page
          .locator(`#${sectionId}`)
          .evaluate((section) => Math.abs(section.getBoundingClientRect().top)),
      )
      .toBeLessThan(1);
  });
}

test('a project card opens its case study', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[href="/projects/forma"]').first().click();

  await expect(page).toHaveURL('/projects/forma');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Forma');
  await expect(page.getByRole('main').getByRole('heading', { level: 2 }).first()).toBeVisible();
});

test('section copy and calls to action reveal as they enter the viewport', async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  await page.goto('/');

  await expect(page.locator('html')).toHaveClass(/reveal-ready/);
  const heroTitle = page.getByRole('heading', { name: 'Hello.' });
  await expect
    .poll(() =>
      heroTitle.evaluate((element) =>
        element
          .getAnimations()
          .some(
            (animation) =>
              animation.id === 'reveal-slide-up' ||
              (animation instanceof CSSAnimation &&
                animation.animationName === 'reveal-slide-up'),
          ),
      ),
    )
    .toBe(true);
  await expect
    .poll(() =>
      heroTitle.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).opacity),
      ),
    )
    .toBe(1);
  await expect
    .poll(() =>
      page
        .getByRole('link', { name: /view the projects/i })
        .evaluate((element) =>
          Number.parseFloat(getComputedStyle(element).opacity),
        ),
    )
    .toBe(1);
  expect(
    consoleErrors.some((message) => message.includes('hydrated')),
  ).toBe(false);

  const skillsTitle = page.getByRole('heading', { name: 'More than code.' });
  await skillsTitle.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      skillsTitle.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).opacity),
      ),
    )
    .toBe(1);
  await expect
    .poll(() =>
      page
        .getByRole('link', { name: /let’s talk/i })
        .evaluate((element) =>
          Number.parseFloat(getComputedStyle(element).opacity),
        ),
    )
    .toBe(1);
});

test('the initial viewport reveals when hydration is unavailable', async ({
  page,
}) => {
  await page.route(/\/_next\/static\/.*\.js$/, (route) => route.abort());
  await page.goto('/');

  const heroTitle = page.getByRole('heading', { name: 'Hello.' });
  await expect
    .poll(() =>
      heroTitle.evaluate((element) =>
        element
          .getAnimations()
          .some((animation) => animation.id === 'reveal-slide-up'),
      ),
    )
    .toBe(true);
  await expect
    .poll(() =>
      heroTitle.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).opacity),
      ),
    )
    .toBe(1);
});

for (const slug of ['forma', 'atlas', 'fieldnotes']) {
  test(`the ${slug} case supports direct navigation`, async ({ page }) => {
    const response = await page.goto(`/projects/${slug}`);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`/projects/${slug}$`),
    );
  });
}

test('an unknown case responds with 404', async ({ page }) => {
  const response = await page.goto('/projects/not-a-real-project');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('main').getByRole('link', { name: /home/i })).toBeVisible();
});

for (const width of [320, 768, 1024, 1440]) {
  test(`homepage and case fit the ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });

    for (const path of ['/', '/projects/forma']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content, `${path} has no horizontal overflow`).toBeLessThanOrEqual(
        dimensions.viewport,
      );
    }
  });
}

for (const path of ['/', '/projects/forma']) {
  test(`${path} has no automatically detectable accessibility violations`, async ({ page }) => {
    await page.goto(path);

    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(result.violations).toEqual([]);
  });
}
