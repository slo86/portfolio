import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the Contact section presents the closing call to action', async ({
  page,
}) => {
  await page.goto('/');
  const section = page.locator('#contact');

  await expect(section.getByText('Contact', { exact: true })).toBeVisible();
  await expect(section.getByRole('heading', { level: 2 })).toHaveAccessibleName(
    "Let's build something great.",
  );
  const contactLinks = section.getByRole('list').getByRole('link');
  await expect(contactLinks).toHaveCount(4);

  for (const label of ['Telegram', 'Email', 'WhatsApp', 'Discord']) {
    await expect(
      section.getByRole('link', { name: new RegExp(label) }),
    ).toBeVisible();
  }
});

test('the Contact section fits narrow and wide viewports', async ({ page }) => {
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');

    const dimensions = await page.locator('#contact').evaluate((section) => ({
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
      section: section.scrollWidth,
    }));

    expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.section).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test('the Contact section passes automated accessibility checks', async ({
  page,
}) => {
  await page.goto('/');
  const result = await new AxeBuilder({ page })
    .include('#contact')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  expect(result.violations).toEqual([]);
});

test('the Contact section remains available without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });

  try {
    const page = await context.newPage();
    await page.goto('/');
    const section = page.locator('#contact');

    await expect(
      section.getByRole('heading', { name: "Let's build something great." }),
    ).toBeVisible();
    await expect(section.getByRole('list')).toBeVisible();
  } finally {
    await context.close();
  }
});
