import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const projectSlugs = [
  'vision-vpn',
  'range-rover-hmi',
  'zoe-admin',
  'shopify-theme',
] as const;

test('Lenis enhances wheel scrolling after hydration', async ({ page }) => {
  await page.goto('/');

  const root = page.locator('html');
  await expect(root).toHaveClass(/(?:^|\s)lenis(?:\s|$)/);

  await page.mouse.wheel(0, 600);
  await expect(root).toHaveClass(/lenis-smooth/);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
});

test('desktop hash links animate without a native scroll jump', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/(?:^|\s)lenis(?:\s|$)/);

  await page.evaluate(() => {
    const testWindow = window as Window & {
      __portfolioHashClickPrevented?: boolean;
      __portfolioHashScrollPositions?: number[];
    };

    testWindow.__portfolioHashScrollPositions = [window.scrollY];
    window.addEventListener(
      'scroll',
      () => testWindow.__portfolioHashScrollPositions?.push(window.scrollY),
      { passive: true },
    );
    document.addEventListener(
      'click',
      (event) => {
        if (
          event.target instanceof Element &&
          event.target.closest('.hero-work-link')
        ) {
          testWindow.__portfolioHashClickPrevented = event.defaultPrevented;
        }
      },
      { once: true },
    );
  });

  await page.locator('.hero-work-link').click();

  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (
            window as Window & {
              __portfolioHashClickPrevented?: boolean;
            }
          ).__portfolioHashClickPrevented,
      ),
    )
    .toBe(true);
  await expect
    .poll(() =>
      page
        .locator('#work')
        .evaluate((section) => Math.abs(section.getBoundingClientRect().top)),
    )
    .toBeLessThan(1);

  const positions = await page.evaluate(
    () =>
      (
        window as Window & {
          __portfolioHashScrollPositions?: number[];
        }
      ).__portfolioHashScrollPositions ?? [],
  );
  expect(positions.length).toBeGreaterThan(2);
  expect(
    positions.every(
      (position, index) => index === 0 || position >= positions[index - 1] - 1,
    ),
  ).toBe(true);
});

test('mobile uses native scrolling without Lenis and keeps reveal animations', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const root = page.locator('html');
  const heroTitle = page.getByRole('heading', { name: 'Hello.' });
  await expect(root).not.toHaveClass(/(?:^|\s)lenis(?:\s|$)/);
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

  await page.mouse.wheel(0, 600);
  await expect(root).not.toHaveClass(/(?:^|\s)lenis(?:\s|$)/);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
  await expect
    .poll(() => page.evaluate(() => window.location.hash))
    .toBe('#work');

  const secondaryCover = page.locator('.project-art-secondary');
  await expect(secondaryCover).toHaveCount(1);
  await expect
    .poll(() =>
      secondaryCover.evaluate(
        (image) => (image as HTMLImageElement).currentSrc,
      ),
    )
    .toMatch(/^data:image\/gif/);
});

test('mobile hash links use native smooth scrolling', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:3100',
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('/');

  await page.evaluate(() => {
    const testWindow = window as Window & {
      __portfolioScrollBehavior?: ScrollBehavior;
      __portfolioHashScrollPositions?: number[];
    };
    const originalScrollIntoView = Element.prototype.scrollIntoView;

    testWindow.__portfolioHashScrollPositions = [window.scrollY];
    window.addEventListener(
      'scroll',
      () => testWindow.__portfolioHashScrollPositions?.push(window.scrollY),
      { passive: true },
    );
    Element.prototype.scrollIntoView = function scrollIntoView(options) {
      if (typeof options === 'object') {
        testWindow.__portfolioScrollBehavior = options.behavior;
      }
      return originalScrollIntoView.call(this, options);
    };
  });

  await page.locator('.hero-work-link').click();

  await expect(page).toHaveURL(/#work$/);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (
            window as Window & {
              __portfolioScrollBehavior?: ScrollBehavior;
            }
          ).__portfolioScrollBehavior,
      ),
    )
    .toBe('smooth');
  await expect
    .poll(() =>
      page
        .locator('#work')
        .evaluate((section) => Math.abs(section.getBoundingClientRect().top)),
    )
    .toBeLessThan(1);

  const positions = await page.evaluate(
    () =>
      (
        window as Window & {
          __portfolioHashScrollPositions?: number[];
        }
      ).__portfolioHashScrollPositions ?? [],
  );
  expect(positions.length).toBeGreaterThan(2);
  expect(
    positions.every(
      (position, index) => index === 0 || position >= positions[index - 1] - 1,
    ),
  ).toBe(true);

  await context.close();
});

test('tablet menu hash links close the drawer before smooth scrolling', async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/(?:^|\s)lenis(?:\s|$)/);
  await page.locator('.mobile-menu-toggle').click();

  await page.evaluate(() => {
    const testWindow = window as Window & {
      __portfolioMenuHashClickPrevented?: boolean;
    };

    document.addEventListener(
      'click',
      (event) => {
        if (
          event.target instanceof Element &&
          event.target.closest('.mobile-nav a[href$="#work"]')
        ) {
          testWindow.__portfolioMenuHashClickPrevented = event.defaultPrevented;
        }
      },
      { once: true },
    );
  });

  await page.locator('.mobile-nav a[href$="#work"]').click();

  await expect(page.locator('.mobile-menu-layer')).toBeHidden();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (
            window as Window & {
              __portfolioMenuHashClickPrevented?: boolean;
            }
          ).__portfolioMenuHashClickPrevented,
      ),
    )
    .toBe(true);
  await expect(page).toHaveURL(/#work$/);
  await expect
    .poll(() =>
      page
        .locator('#work')
        .evaluate((section) => Math.abs(section.getBoundingClientRect().top)),
    )
    .toBeLessThan(1);
});

test('browser back restores the homepage without smooth root scrolling', async ({
  page,
}) => {
  await page.goto('/');

  await expect
    .poll(() =>
      page.locator('html').evaluate((element) => {
        return getComputedStyle(element).scrollBehavior;
      }),
    )
    .toBe('auto');

  const projectLink = page.locator('.project-title-link').first();
  await projectLink.scrollIntoViewIfNeeded();
  const homepageScrollY = await page.evaluate(() => window.scrollY);
  expect(homepageScrollY).toBeGreaterThan(0);

  await projectLink.click();
  await expect(page).toHaveURL('/projects/vision-vpn');

  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect
    .poll(() =>
      page.evaluate((expectedScrollY) => {
        return Math.abs(window.scrollY - expectedScrollY);
      }, homepageScrollY),
    )
    .toBeLessThan(2);
});

test('the mobile CV link is vertically centered with the work button', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const workButton = page.locator('.hero-work-link');
  const cvLink = page.locator('.hero-cv-link');
  await expect(workButton).toBeVisible();
  await expect(cvLink).toBeVisible();

  const [workBounds, cvBounds] = await Promise.all([
    workButton.boundingBox(),
    cvLink.boundingBox(),
  ]);
  if (!workBounds || !cvBounds) {
    throw new Error('The hero action bounds are unavailable');
  }

  const workCenterY = workBounds.y + workBounds.height / 2;
  const cvCenterY = cvBounds.y + cvBounds.height / 2;
  expect(Math.abs(workCenterY - cvCenterY)).toBeLessThan(1);
});

test('the homepage has a clear main landmark and a working skip link', async ({
  page,
}) => {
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

test('the homepage hash follows the active section while scrolling', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/$/);

  await page.locator('#skills').evaluate((section) => {
    section.scrollIntoView({ block: 'start' });
  });
  await expect(page).toHaveURL(/#skills$/);

  await page.locator('#contact').evaluate((section) => {
    section.scrollIntoView({ block: 'start' });
  });
  await expect(page).toHaveURL(/#contact$/);
});

test('project scrolling does not add an automatic hash', async ({ page }) => {
  await page.goto('/projects/vision-vpn');
  await expect(page).toHaveURL('/projects/vision-vpn');

  await page.locator('#results').evaluate((section) => {
    section.scrollIntoView({ block: 'start' });
  });

  await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('');
});

test('a project card opens its case study', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.project-card').first();

  await expect(card).toHaveJSProperty('tagName', 'ARTICLE');
  expect(
    await card
      .locator('p')
      .first()
      .evaluate((element) => !element.closest('a')),
  ).toBe(true);
  await expect(card.locator('.project-title-link')).toHaveAttribute(
    'href',
    '/projects/vision-vpn',
  );
  await expect(card.locator('.project-arrow')).toHaveAttribute(
    'href',
    '/projects/vision-vpn',
  );

  const bounds = await card.boundingBox();
  if (!bounds) throw new Error('The project card has no bounding box');
  await card.click({ position: { x: bounds.width / 2, y: bounds.height / 2 } });

  await expect(page).toHaveURL('/projects/vision-vpn');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Vision VPN',
  );
  await expect(
    page.getByRole('main').getByRole('heading', { level: 2 }).first(),
  ).toBeVisible();
});

test('a project card reveals its second cover on hover when available', async ({
  page,
}) => {
  await page.goto('/');

  const shopifyCard = page.locator('.project-card').filter({
    has: page.locator('a[href="/projects/shopify-theme"]'),
  });
  const secondaryCover = shopifyCard.locator('.project-art-secondary');
  const hmiCard = page.locator('.project-card').filter({
    has: page.locator('a[href="/projects/range-rover-hmi"]'),
  });

  await expect(secondaryCover).toHaveCount(1);
  await expect(hmiCard.locator('.project-art-secondary')).toHaveCount(0);
  await expect(secondaryCover).toHaveCSS('opacity', '0');

  await shopifyCard.hover();
  await expect(secondaryCover).toHaveCSS('opacity', '1');
});

test('a project arrow stays still when a touch device hovers the card', async ({
  browser,
}) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:3100',
    hasTouch: true,
    isMobile: true,
    viewport: { width: 800, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('/');

  const card = page.locator('.project-card').first();
  const arrow = card.locator('.project-arrow');
  const initialStyles = await arrow.evaluate((element) => ({
    borderColor: getComputedStyle(element).borderColor,
    color: getComputedStyle(element).color,
    transform: getComputedStyle(element).transform,
    washTransform: getComputedStyle(element, '::before').transform,
  }));

  await card.hover({ force: true });
  await page.waitForTimeout(550);

  await expect
    .poll(() =>
      arrow.evaluate((element) => ({
        borderColor: getComputedStyle(element).borderColor,
        color: getComputedStyle(element).color,
        transform: getComputedStyle(element).transform,
        washTransform: getComputedStyle(element, '::before').transform,
      })),
    )
    .toEqual(initialStyles);

  await context.close();
});

test('a project card keeps its hover state at the bottom edge', async ({
  page,
}) => {
  await page.goto('/');

  const shopifyCard = page.locator('.project-card').filter({
    has: page.locator('a[href="/projects/shopify-theme"]'),
  });
  const secondaryCover = shopifyCard.locator('.project-art-secondary');

  await shopifyCard.scrollIntoViewIfNeeded();
  await expect(shopifyCard).toHaveCSS('opacity', '1');
  const box = await shopifyCard.boundingBox();
  if (!box) throw new Error('The project card has no bounding box');

  await page.mouse.move(box.x + box.width / 2, box.y + box.height - 1);
  await expect(secondaryCover).toHaveCSS('opacity', '1');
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
  expect(consoleErrors.some((message) => message.includes('hydrated'))).toBe(
    false,
  );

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

test('project copy and calls to action reveal as they enter the viewport', async ({
  page,
}) => {
  await page.goto('/projects/vision-vpn');

  const projectTitle = page.getByRole('heading', {
    level: 1,
    name: 'Vision VPN',
  });
  await expect(page.locator('.case-hero-copy')).toHaveCSS(
    'pointer-events',
    'auto',
  );
  await expect(projectTitle).toHaveAttribute('data-reveal', 'true');
  await expect
    .poll(() =>
      projectTitle.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).opacity),
      ),
    )
    .toBe(1);

  const problemHeading = page.getByRole('heading', { name: 'The problem' });
  await problemHeading.scrollIntoViewIfNeeded();
  await expect(problemHeading).toHaveAttribute('data-reveal', 'true');
  await expect
    .poll(() =>
      problemHeading.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).opacity),
      ),
    )
    .toBe(1);

  const contactButton = page.getByRole('link', { name: "Let's talk" }).last();
  await contactButton.scrollIntoViewIfNeeded();
  await expect(contactButton).toHaveAttribute('data-reveal', 'true');
  await expect
    .poll(() =>
      contactButton.evaluate((element) =>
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

for (const slug of projectSlugs) {
  test(`the ${slug} case supports direct navigation`, async ({ page }) => {
    const response = await page.goto(`/projects/${slug}`);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /\S/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`/projects/${slug}$`),
    );
  });
}

test('the shared project layout exposes its core sections and project links', async ({
  page,
}) => {
  await page.goto('/projects/shopify-theme');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Shopify Theme' }),
  ).toBeVisible();
  await expect(page.locator('.case-hero .case-section-label')).toHaveText(
    'Project',
  );
  await expect(
    page.locator('.case-showcase .case-section-label'),
  ).toContainText('Visual showcase');
  const projectLinks = page.getByLabel('Project links');
  await expect(projectLinks).toBeVisible();
  await expect(
    projectLinks.getByRole('link', { name: /tiles live demo/i }),
  ).toHaveAttribute('href', 'https://tiles-theme-demo.myshopify.com/');
  await expect(
    projectLinks.getByRole('link', { name: /view on shopify/i }),
  ).toHaveAttribute(
    'href',
    'https://themes.shopify.com/themes/bricks/presets/tiles',
  );
  await expect(
    page.getByText('Official Shopify Theme Store', { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText('Bricks and Tiles presets', { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText('217 total: 63 sections · 154 blocks', { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: /let's talk/i }).last(),
  ).toHaveAttribute('href', '/#contact');

  await page.locator('#showcase').scrollIntoViewIfNeeded();
  await expect(page).toHaveURL(/#showcase$/);
});

test('project carousel controls and showcase slides follow their media layout', async ({
  page,
}) => {
  await page.goto('/projects/shopify-theme');

  const hero = await page.locator('.case-hero').boundingBox();
  const nextHeroControl = page.getByRole('button', {
    name: 'Next project cover',
  });
  await expect(nextHeroControl).toBeVisible();
  const nextControl = await nextHeroControl.boundingBox();

  expect(hero).not.toBeNull();
  expect(nextControl).not.toBeNull();
  expect(nextControl!.x + nextControl!.width / 2).toBeGreaterThan(
    hero!.x + hero!.width * 0.75,
  );
  expect(nextControl!.y + nextControl!.height / 2).toBeGreaterThan(
    hero!.y + hero!.height * 0.75,
  );

  const slideRatios = await page
    .locator('.case-showcase-swiper .swiper-slide')
    .evaluateAll((slides) =>
      slides.map((slide) => {
        const image = slide.querySelector('img');
        const bounds = slide.getBoundingClientRect();

        if (!(image instanceof HTMLImageElement)) {
          throw new Error('Showcase slide is missing its image');
        }

        return {
          image:
            Number(image.getAttribute('width')) /
            Number(image.getAttribute('height')),
          slide: bounds.width / bounds.height,
        };
      }),
    );

  expect(slideRatios).toHaveLength(8);
  for (const ratio of slideRatios) {
    expect(ratio.slide).toBeCloseTo(ratio.image, 2);
  }
});

test('showcase slides stay clipped to the carousel viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects/vision-vpn');

  const carousel = page.locator('.case-showcase-swiper');
  await carousel.scrollIntoViewIfNeeded();

  const contentSpillsIntoRightGutter = await carousel.evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    const probeX = Math.min(window.innerWidth - 1, Math.ceil(bounds.right) + 1);
    const probeY = bounds.top + bounds.height / 2;
    const hit = document.elementFromPoint(probeX, probeY);

    return hit !== null && element.contains(hit);
  });

  expect(contentSpillsIntoRightGutter).toBe(false);
});

test('a short showcase swipe advances no more than one slide', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects/shopify-theme');

  const carousel = page.locator('.case-showcase-swiper');
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel).toHaveClass(/swiper-free-mode/);
  const bounds = await carousel.boundingBox();

  if (!bounds) throw new Error('The showcase carousel has no bounding box');

  const startX = bounds.x + bounds.width * 0.7;
  const y = bounds.y + bounds.height * 0.5;

  await page.mouse.move(startX, y);
  await page.mouse.down();
  await page.mouse.move(startX - 60, y, { steps: 2 });
  await page.mouse.up();

  await carousel.locator('.swiper-wrapper').evaluate(async (wrapper) => {
    if (parseFloat(getComputedStyle(wrapper).transitionDuration) === 0) return;

    await new Promise<void>((resolve) => {
      wrapper.addEventListener('transitionend', () => resolve(), {
        once: true,
      });
    });
  });

  const activeIndex = await carousel
    .locator('.swiper-slide-active')
    .evaluate((slide) =>
      Array.from(slide.parentElement?.children ?? []).indexOf(slide),
    );

  expect(activeIndex).toBeLessThanOrEqual(1);
  await expect(
    page.getByRole('button', { name: 'Next showcase image' }),
  ).toBeEnabled();
});

test('showcase images use responsive optimized assets in the carousel and preview', async ({
  page,
}) => {
  await page.goto('/projects/vision-vpn');

  const previewButton = page
    .getByRole('button', { name: /open image preview/i })
    .first();
  const showcaseImage = previewButton.locator('img');
  await expect(showcaseImage).toHaveAttribute(
    'sizes',
    '(max-width: 767px) calc(100vw - 32px), 88vw',
  );
  await expect(showcaseImage).toHaveAttribute(
    'srcset',
    /\/_next\/image\?.+ 640w/,
  );
  await expect(showcaseImage).toHaveAttribute('src', /\/_next\/image\?/);
  await previewButton.scrollIntoViewIfNeeded();
  await expect(previewButton).toHaveCSS('cursor', 'zoom-in');
  await previewButton.focus();
  await page.keyboard.press('Enter');

  const lightbox = page.getByRole('dialog', { name: 'Lightbox' });
  const lightboxImage = lightbox.locator(
    '.yarl__slide_current .yarl__slide_image',
  );
  await expect(lightbox).toBeVisible();
  await expect(lightboxImage).toHaveAttribute('src', /\/_next\/image\?/);
  await expect(lightboxImage).toHaveAttribute(
    'srcset',
    /\/_next\/image\?.+ 640w/,
  );
  await expect(lightboxImage).toHaveAttribute('sizes', '100vw');

  await page.keyboard.press('Escape');
  await expect(lightbox).toBeHidden();
  await expect(previewButton).toBeFocused();
});

test('project content remains available without client-side JavaScript', async ({
  page,
}) => {
  await page.route(/\/_next\/static\/.*\.js$/, (route) => route.abort());
  await page.goto('/projects/shopify-theme');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Shopify Theme' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: /built for modern brands/i }),
  ).toBeVisible();
  await expect(
    page.getByText(/primary goal was to take the theme/i),
  ).toBeVisible();
});

test('an unknown case responds with 404', async ({ page }) => {
  const response = await page.goto('/projects/not-a-real-project');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(
    page.getByRole('main').getByRole('link', { name: /home/i }),
  ).toBeVisible();
});

for (const width of [320, 768, 1024, 1440]) {
  test(`homepage and case fit the ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });

    for (const path of [
      '/',
      ...projectSlugs.map((slug) => `/projects/${slug}`),
    ]) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(
        dimensions.content,
        `${path} has no horizontal overflow`,
      ).toBeLessThanOrEqual(dimensions.viewport);
    }
  });
}

for (const path of ['/', '/projects/vision-vpn', '/projects/shopify-theme']) {
  test(`${path} has no automatically detectable accessibility violations`, async ({
    page,
  }) => {
    await page.goto(path);

    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(result.violations).toEqual([]);
  });
}
