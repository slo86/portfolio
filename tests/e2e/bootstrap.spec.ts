import { expect, test } from '@playwright/test';
import { localeSwitchScrollStorageKey } from '../../src/lib/locales';
import type { LocaleScrollPosition } from '../../src/lib/browser-bootstrap/locale-scroll';

test('text reveals while images and React chunks are still loading', async ({
  page,
}, testInfo) => {
  const pending = Promise.withResolvers<void>();
  const stalledTypes = new Set<string>();
  await page.route('**/*', async (route) => {
    const request = route.request();
    if (
      request.resourceType() === 'image' ||
      (request.resourceType() === 'script' &&
        new URL(request.url()).pathname.startsWith('/_next/'))
    ) {
      stalledTypes.add(request.resourceType());
      await pending.promise;
      await route.abort();
    } else await route.continue();
  });

  try {
    await page.goto('/en', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
    await expect(page.locator('.hero-actions')).toHaveCSS('opacity', '1');
    expect(stalledTypes).toEqual(new Set(['image', 'script']));
    expect(await page.evaluate(() => document.readyState)).toBe('interactive');
    await testInfo.attach('hero-with-pending-resources', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });

    await page.locator('#contact h2').scrollIntoViewIfNeeded();
    await expect(page.locator('#contact h2')).toHaveCSS('opacity', '1');
    expect(await page.evaluate(() => document.readyState)).toBe('interactive');
  } finally {
    pending.resolve();
    await page.unrouteAll({ behavior: 'wait' });
  }
});

test('CSS reveals content before the delayed bootstrap takes over below the fold', async ({
  page,
}) => {
  const pending = Promise.withResolvers<void>();
  await page.route('**/scripts/portfolio-bootstrap.js', async (route) => {
    await pending.promise;
    await route.continue();
  });
  await page.route('**/_next/**/*.js', (route) => route.abort());

  try {
    await page.goto('/en', { waitUntil: 'commit' });
    await expect(page.locator('.hero h1')).toHaveCSS(
      'animation-name',
      'reveal-slide-up',
    );
    await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
    await expect(page.locator('#contact h2')).toHaveCSS('opacity', '1');
    expect(await page.evaluate(() => document.readyState)).toBe('interactive');
    pending.resolve();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
    await expect(page.locator('#contact h2')).toHaveCSS('opacity', '0');
    await page.locator('#contact h2').scrollIntoViewIfNeeded();
    await expect(page.locator('#contact h2')).toHaveCSS('opacity', '1');
  } finally {
    pending.resolve();
    await page.unrouteAll({ behavior: 'wait' });
  }
});

test('a late bootstrap preserves the header behavior already initialized by React', async ({
  page,
}) => {
  const pending = Promise.withResolvers<void>();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/scripts/portfolio-bootstrap.js', async (route) => {
    await pending.promise;
    await route.continue();
  });
  try {
    await page.goto('/en', { waitUntil: 'commit' });
    await expect(page.locator('html')).toHaveClass(/\blenis\b/);
    await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
    pending.resolve();
    await page.waitForLoadState('load');
    await page.evaluate(() =>
      window.scrollTo({ top: 900, behavior: 'instant' }),
    );
    await expect(page.locator('.site-header')).toHaveClass(
      /site-header--hidden/,
    );
    await page.evaluate(() =>
      window.scrollTo({ top: 600, behavior: 'instant' }),
    );
    await expect(page.locator('.site-header')).not.toHaveClass(
      /site-header--hidden/,
    );
    expect(errors).toEqual([]);
  } finally {
    pending.resolve();
    await page.unrouteAll({ behavior: 'wait' });
  }
});

test('content stays visible when both the bootstrap bundle and React fail to load', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/*.js', (route) => route.abort());
  await page.goto('/en');
  await expect(page.locator('body')).toHaveCSS('visibility', 'visible');
  await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
  await expect(page.locator('#contact h2')).toHaveCSS('opacity', '1');
  await page.locator('.hero-work-link').click();
  await expect(page).toHaveURL('/en#work');
  await expect(page.locator('#work')).toBeInViewport();
  expect(errors).toEqual([]);
});

test('React initializes header behavior when the bootstrap bundle is unavailable', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/scripts/portfolio-bootstrap.js', (route) =>
    route.abort(),
  );
  await page.goto('/en');
  await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await expect(page.locator('.site-header')).toHaveClass(/site-header--hidden/);
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
  await expect(page.locator('.site-header')).not.toHaveClass(
    /site-header--hidden/,
  );
  expect(errors).toEqual([]);
});

for (const scrollBottom of [null, 40]) {
  test(`locale scroll restoration works before hydration (${scrollBottom === null ? 'absolute' : 'footer-relative'})`, async ({
    page,
  }) => {
    const position: LocaleScrollPosition = {
      pathname: '/',
      search: '?ref=interview',
      hash: '#work',
      scrollX: 0,
      scrollY: 900,
      scrollBottom,
      header: { hidden: false, scrolled: true, offset: 0 },
    };
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(
      ({ key, value }) => sessionStorage.setItem(key, JSON.stringify(value)),
      {
        key: localeSwitchScrollStorageKey,
        value: position,
      },
    );
    await page.route('**/_next/**/*.js', (route) => route.abort());
    // Paint the restored viewport before the browser handles its initial fragment.
    const delayedBootstrap = Promise.withResolvers<void>();
    await page.route('**/scripts/portfolio-bootstrap.js', async (route) => {
      await delayedBootstrap.promise;
      await route.continue();
    });
    const scrollError = () =>
      page.evaluate(({ scrollY, scrollBottom }) => {
        const expectedY =
          scrollBottom === null
            ? scrollY
            : document.documentElement.scrollHeight -
              innerHeight -
              scrollBottom;
        return Math.abs(window.scrollY - expectedY);
      }, position);
    try {
      const path =
        scrollBottom === null ? '/?ref=interview' : '/?ref=interview#work';
      await page.goto(path, { waitUntil: 'commit' });
      await expect(page.locator('body')).toHaveCSS('visibility', 'visible');
      await expect.poll(scrollError).toBeLessThanOrEqual(1);
    } finally {
      delayedBootstrap.resolve();
    }
    await page.waitForLoadState('load');
    await expect(page).toHaveURL('/?ref=interview#work');
    await expect.poll(scrollError).toBeLessThanOrEqual(1);
    await expect(page.locator('.site-header')).not.toHaveClass(
      /site-header--hidden/,
    );
    await expect(page.locator('.site-header')).toHaveClass(
      /site-header--scrolled/,
    );
    expect(
      await page.evaluate(
        (key) => sessionStorage.getItem(key),
        localeSwitchScrollStorageKey,
      ),
    ).toBeNull();
    expect(errors).toEqual([]);
  });
}

test('malformed saved scroll data cannot hide the page or break initialization', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(
    (key) => sessionStorage.setItem(key, '{broken'),
    localeSwitchScrollStorageKey,
  );
  await page.route('**/_next/**/*.js', (route) => route.abort());
  await page.goto('/en');
  await expect(page.locator('body')).toHaveCSS('visibility', 'visible');
  await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await expect(page.locator('.site-header')).toHaveClass(/site-header--hidden/);
  expect(errors).toEqual([]);
});

for (const path of ['/', '/projects/vision-vpn']) {
  test(`switching EN → RU → EN on ${path} preserves position and the visible header after hydration`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const englishPath = path === '/' ? '/en' : `/en${path}`;
    await page.goto(`${englishPath}?ref=interview`);
    await expect(page.locator('html')).toHaveClass(/\blenis\b/);
    const header = page.locator('.site-header');
    await page.evaluate(() =>
      window.scrollTo({ top: 1100, behavior: 'instant' }),
    );
    await expect(header).toHaveClass(/site-header--hidden/);
    const hash = path === '/' ? '#work' : '#overview';
    await page.evaluate((fragment) => {
      window.scrollTo({ top: 900, behavior: 'instant' });
      history.replaceState(history.state, '', `?ref=interview${fragment}`);
    }, hash);
    await expect(header).not.toHaveClass(/site-header--hidden/);
    for (const language of ['RU', 'EN']) {
      await header.getByRole('link', { name: language, exact: true }).click();
      const destination = language === 'EN' ? englishPath : path;
      await expect(page).toHaveURL(`${destination}?ref=interview${hash}`);
      await expect(page.locator('html')).toHaveClass(/\blenis\b/);
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(900);
      await expect(header).not.toHaveClass(/site-header--hidden/);
      await expect(header).toHaveClass(/site-header--scrolled/);
      await expect
        .poll(() =>
          header.evaluate((element) =>
            Math.round(element.getBoundingClientRect().top),
          ),
        )
        .toBe(0);
    }
    expect(errors).toEqual([]);
  });
}
