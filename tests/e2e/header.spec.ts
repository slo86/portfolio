import { expect, test } from '@playwright/test';

test('the header hides on scroll down and returns with blur on scroll up', async ({
  page,
}) => {
  await page.goto('/');
  const header = page.locator('.site-header');
  const headerHeight = await header.evaluate(
    (element) => element.getBoundingClientRect().height,
  );

  await page.evaluate(
    (offset) => window.scrollTo({ top: offset, behavior: 'instant' }),
    headerHeight / 2,
  );
  await expect(header).not.toHaveClass(/site-header--hidden/);
  await expect(header).not.toHaveClass(/site-header--scrolled/);
  await expect(header).toHaveCSS('backdrop-filter', 'none');
  await expect
    .poll(() =>
      header.evaluate((element) => {
        const transform = getComputedStyle(element).transform;
        const translateY = Number.parseFloat(transform.split(',')[5] ?? '0');
        return Math.round(Math.abs(translateY));
      }),
    )
    .toBe(Math.round(headerHeight / 2));

  await page.evaluate(
    (offset) => window.scrollTo({ top: offset, behavior: 'instant' }),
    headerHeight,
  );
  await expect(header).toHaveClass(/site-header--hidden/);

  await page.evaluate(() =>
    window.scrollTo({ top: 1600, behavior: 'instant' }),
  );
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await expect(header).not.toHaveClass(/site-header--hidden/);
  await expect(header).toHaveClass(/site-header--scrolled/);
  await expect(header).toHaveCSS('background-color', 'rgba(12, 13, 15, 0.66)');
  await expect
    .poll(() =>
      header.evaluate(
        (element) => getComputedStyle(element).backdropFilter !== 'none',
      ),
    )
    .toBe(true);
});

test('the mobile menu opens as a drawer and restores the page on close', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const menuButton = page.getByRole('button', { name: 'Open menu' });
  await menuButton.click();

  const drawer = page.getByRole('dialog', { name: 'Menu' });
  await expect(drawer).toBeVisible();
  await expect(
    drawer.getByRole('navigation', { name: 'Mobile navigation' }),
  ).toBeVisible();
  await expect(drawer.getByRole('link', { name: "Let's talk" })).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe('hidden');

  await drawer.getByRole('button', { name: 'Close menu' }).click();

  await expect(drawer).toBeHidden();
  await expect(menuButton).toBeFocused();
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe('');
});
