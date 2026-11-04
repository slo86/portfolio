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

  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        window.scrollTo({ top: 1600, behavior: 'instant' });
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => resolve()),
        );
      }),
  );
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await expect(header).not.toHaveClass(/site-header--hidden/);
  await expect(header).toHaveClass(/site-header--scrolled/);
  await expect(header).toHaveCSS('background-color', 'rgba(8, 9, 11, 0.84)');
  await expect
    .poll(() =>
      header.evaluate(
        (element) => getComputedStyle(element).backdropFilter !== 'none',
      ),
    )
    .toBe(true);
});

test('the header initializes after scrolling before hydration', async ({
  page,
}) => {
  let releaseScripts = () => {};
  const scriptsBlocked = new Promise<void>((resolve) => {
    releaseScripts = resolve;
  });

  await page.route(/\/_next\/static\/.*\.js$/, async (route) => {
    await scriptsBlocked;
    await route.continue();
  });

  await page.goto('/', { waitUntil: 'commit' });
  const header = page.locator('.site-header');
  await header.waitFor({ state: 'attached' });
  const headerHeight = await header.evaluate(
    (element) => element.getBoundingClientRect().height,
  );

  await page.evaluate(
    (offset) => window.scrollTo({ top: offset, behavior: 'instant' }),
    headerHeight * 2,
  );
  await expect(header).toHaveClass(/site-header--hidden/);
  releaseScripts();
  await page.waitForLoadState('load');

  await expect(header).toHaveClass(/site-header--hidden/);
});

test('the mobile menu opens as a drawer and restores the page on close', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const lockedScrollY = await page.evaluate(() => window.scrollY);
  const contentWidth = await page
    .locator('.hero-inner')
    .evaluate((element) => element.getBoundingClientRect().width);
  const heroTypography = await page.evaluate(() => ({
    descriptionFontSize: getComputedStyle(
      document.querySelector<HTMLElement>('.hero-description')!,
    ).fontSize,
    titleFontSize: getComputedStyle(
      document.querySelector<HTMLElement>('.hero h1')!,
    ).fontSize,
  }));

  const menuButton = page.getByRole('button', { name: 'Open menu' });
  const header = page.locator('.site-header');
  const menuLayer = page.locator('.mobile-menu-layer');
  const menuBackdrop = page.locator('.mobile-menu-backdrop');

  await expect(header).toHaveCSS('will-change', 'transform');
  await expect(menuLayer).toHaveCSS('opacity', '1');
  await expect(menuBackdrop).toHaveCSS('backdrop-filter', 'none');
  await menuButton.click();
  await expect(menuBackdrop).toHaveCSS('backdrop-filter', 'none');

  const drawer = page.getByRole('dialog', { name: 'Menu' });
  await expect(drawer).toBeVisible();
  await expect(
    drawer.getByRole('navigation', { name: 'Mobile navigation' }),
  ).toBeVisible();
  await expect(drawer.getByRole('link', { name: "Let's talk" })).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => document.body.dataset.scrollLocked))
    .toBe('true');
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe('');
  await expect
    .poll(() => page.evaluate(() => document.body.style.position))
    .toBe('fixed');
  await expect
    .poll(() => page.evaluate(() => document.documentElement.style.minHeight))
    .not.toBe('');
  await expect
    .poll(() =>
      page
        .locator('.hero-inner')
        .evaluate((element) => element.getBoundingClientRect().width),
    )
    .toBe(contentWidth);
  await expect
    .poll(() =>
      page.evaluate(() => ({
        descriptionFontSize: getComputedStyle(
          document.querySelector<HTMLElement>('.hero-description')!,
        ).fontSize,
        titleFontSize: getComputedStyle(
          document.querySelector<HTMLElement>('.hero h1')!,
        ).fontSize,
      })),
    )
    .toEqual(heroTypography);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document
            .elementFromPoint(12, window.innerHeight / 2)
            ?.closest('.mobile-menu-layer') !== null,
      ),
    )
    .toBe(true);

  await page.mouse.wheel(0, 500);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBe(lockedScrollY);

  await drawer.getByRole('button', { name: 'Close menu' }).click();

  await expect(menuBackdrop).toHaveCSS('backdrop-filter', 'none', {
    timeout: 250,
  });
  await expect(drawer).toBeHidden();
  await expect(menuButton).toBeFocused();
  await expect
    .poll(() => page.evaluate(() => document.body.dataset.scrollLocked))
    .toBeUndefined();
  await expect
    .poll(() => page.evaluate(() => document.body.style.position))
    .toBe('');
});
