import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('renders English and Russian homepages with language alternatives', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const heroTitle = page.getByRole('heading', { level: 1 });
  const heroDescription = page.locator('.hero-description');
  await expect(heroTitle).toHaveText('Hello.');
  await expect(page.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
    'href',
    '/cv/oleg-slepov-cv-en.pdf',
  );
  await expect(page.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
    'download',
    '',
  );
  const englishTitleSize = await heroTitle.evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).fontSize),
  );
  const englishDescriptionSize = await heroDescription.evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).fontSize),
  );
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
  await expect(heroTitle).toHaveText('Привет.');
  await expect(page.getByRole('link', { name: 'Скачать CV' })).toHaveAttribute(
    'href',
    '/cv/oleg-slepov-cv-ru.pdf',
  );
  const russianTitleSize = await heroTitle.evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).fontSize),
  );
  const russianDescriptionSize = await heroDescription.evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).fontSize),
  );
  expect(russianTitleSize).toBeCloseTo(englishTitleSize * 0.85, 2);
  expect(russianDescriptionSize).toBeCloseTo(englishDescriptionSize * 0.9, 2);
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

test('footer navigation uses localized labels and home section links', async ({
  page,
}) => {
  await page.goto('/ru/projects/vision-vpn');

  const footerNavigation = page
    .locator('.site-footer')
    .getByRole('navigation', { name: 'Навигация' });

  await expect(
    footerNavigation.getByRole('link', { name: 'Главная' }),
  ).toHaveAttribute('href', '/ru#home');
  await expect(
    footerNavigation.getByRole('link', { name: 'Проекты' }),
  ).toHaveAttribute('href', '/ru#work');
  await expect(
    footerNavigation.getByRole('link', { name: 'Обо мне' }),
  ).toHaveAttribute('href', '/ru#skills');
  await expect(footerNavigation.getByRole('link')).toHaveCount(3);
  await expect(
    footerNavigation.getByRole('link', { name: 'Контакты' }),
  ).toHaveCount(0);
});

test('mobile footer aligns its menu left and keeps actions on the menu row', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/ru');

  const footerLayout = await page
    .locator('.footer-inner')
    .evaluate((footer) => {
      const copyright = footer.querySelector('p');
      const navigation = footer.querySelector('.footer-navigation');
      const actions = footer.querySelector('.footer-actions');

      if (!copyright || !navigation || !actions) {
        throw new Error('Footer elements are missing');
      }

      const footerRect = footer.getBoundingClientRect();
      const copyrightRect = copyright.getBoundingClientRect();
      const navigationRect = navigation.getBoundingClientRect();
      const actionsRect = actions.getBoundingClientRect();

      return {
        copyrightLeft: copyrightRect.left,
        footerLeft: footerRect.left,
        copyrightTop: copyrightRect.top,
        navigationLeft: navigationRect.left,
        navigationTop: navigationRect.top,
        navigationBottom: navigationRect.bottom,
        actionsTop: actionsRect.top,
        actionsBottom: actionsRect.bottom,
      };
    });

  expect(footerLayout.navigationLeft).toBeCloseTo(footerLayout.footerLeft, 0);
  expect(footerLayout.copyrightLeft).toBeCloseTo(footerLayout.footerLeft, 0);
  expect(footerLayout.copyrightTop).toBeGreaterThanOrEqual(
    Math.max(footerLayout.navigationBottom, footerLayout.actionsBottom),
  );
  expect(footerLayout.navigationTop).toBeLessThan(footerLayout.actionsBottom);
  expect(footerLayout.navigationBottom).toBeGreaterThan(
    footerLayout.actionsTop,
  );
});

test('Russian pages fit responsive viewports and pass accessibility checks', async ({
  page,
}) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });

    for (const path of [
      '/ru',
      '/ru/projects/vision-vpn',
      '/ru/projects/shopify-theme',
    ]) {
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
