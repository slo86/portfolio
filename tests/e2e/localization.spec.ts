import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('renders English and Russian homepages with language alternatives', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hello.');
  await expect(page.locator('link[hreflang="ru"]')).toHaveAttribute(
    'href',
    /\/ru$/,
  );

  await page
    .locator('.header-language-switcher')
    .getByRole('link', { name: 'RU' })
    .click();

  await expect(page).toHaveURL('/ru');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Привет.');
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute(
    'href',
    /^https:\/\/example\.com\/?$/,
  );
});

test('language switchers preserve the project route and current section', async ({
  page,
}) => {
  await page.goto('/projects/vision-vpn');
  await page.evaluate(() => {
    window.history.replaceState(null, '', '#overview');
  });

  await page
    .locator('.header-language-switcher')
    .getByRole('link', { name: 'RU' })
    .click();

  await expect(page).toHaveURL('/ru/projects/vision-vpn#overview');
  await expect(page.getByText('Самостоятельный проект.')).toBeVisible();
  await expect(
    page.locator('.footer-language-switcher').getByRole('link', { name: 'EN' }),
  ).toHaveAttribute('href', '/projects/vision-vpn');
});

test('both language switchers have an accessible label and active language', async ({
  page,
}) => {
  await page.goto('/ru');

  for (const switcher of [
    page.locator('.header-language-switcher'),
    page.locator('.footer-language-switcher'),
  ]) {
    await expect(switcher).toHaveAttribute('aria-label', 'Выбор языка');
    await expect(switcher.getByRole('link', { name: 'RU' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  }
});

test('Russian pages fit responsive viewports and pass accessibility checks', async ({
  page,
}) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });

    for (const path of ['/ru', '/ru/projects/vision-vpn']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
    }
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/ru');
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  expect(result.violations).toEqual([]);
});
