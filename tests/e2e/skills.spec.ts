import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { skills } from '../../src/content/skills';

test('a skill can be selected with the keyboard and closing restores focus', async ({ page }) => {
  await page.goto('/');
  const typeScript = page.getByRole('button', { name: 'TypeScript', exact: true });

  await expect(typeScript).toBeEnabled();
  await typeScript.focus();
  await page.keyboard.press('Enter');

  await expect(typeScript).toBeFocused();
  await expect(typeScript).toHaveAttribute('aria-pressed', 'true');
  const details = page.getByRole('complementary', { name: 'TypeScript', exact: true });
  await expect(details).toBeVisible();
  await expect(details.getByRole('link', { name: 'Forma', exact: true })).toHaveAttribute(
    'href',
    '/projects/forma',
  );
  await expect(page.getByRole('status')).toContainText('TypeScript selected');

  await page.getByRole('button', { name: 'Close skill details' }).click();

  await expect(typeScript).toBeFocused();
  await expect(typeScript).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('complementary', { name: /A little depth behind every skill/ })).toBeVisible();
});

test('category filtering resets the selected skill and keeps focus on the filter', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'TypeScript', exact: true }).click();

  const backend = page.getByRole('button', { name: 'Backend', exact: true });
  await backend.click();

  await expect(backend).toBeFocused();
  await expect(backend).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'TypeScript', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'PostgreSQL', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close skill details' })).toHaveCount(0);
  await expect(page.getByRole('status')).toContainText('2 skills shown');

  await page.getByRole('button', { name: 'All skills', exact: true }).click();
  await expect(page.getByRole('list', { name: 'Skills', exact: true }).getByRole('button')).toHaveCount(
    skills.length,
  );
  await expect(page.getByRole('button', { name: 'TypeScript', exact: true })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});

test('motion can be paused and resumed independently of skill selection', async ({ page }) => {
  await page.goto('/');
  const control = page.getByRole('button', { name: 'Pause motion', exact: true });
  const firstBubble = page.getByRole('list', { name: 'Skills', exact: true }).locator('li').first();

  await expect(control).toBeEnabled();
  await expect(firstBubble).toHaveCSS('animation-play-state', 'running');
  await control.click();
  await expect(control).toHaveAttribute('aria-pressed', 'true');
  await expect(firstBubble).toHaveCSS('animation-play-state', 'paused');

  await page.getByRole('button', { name: 'TypeScript', exact: true }).click();
  await expect(page.getByRole('complementary', { name: 'TypeScript', exact: true })).toBeVisible();
  await expect(control).toHaveAttribute('aria-pressed', 'true');

  await control.click();
  await expect(control).toHaveAttribute('aria-pressed', 'false');
  await expect(firstBubble).toHaveCSS('animation-play-state', 'running');
});

test('motion pauses while a skill has keyboard focus', async ({ page }) => {
  await page.goto('/');
  const typeScript = page.getByRole('button', { name: 'TypeScript', exact: true });
  const firstBubble = page.getByRole('list', { name: 'Skills', exact: true }).locator('li').first();

  await expect(typeScript).toBeEnabled();
  await typeScript.focus();

  await expect(firstBubble).toHaveCSS('animation-play-state', 'paused');
});

test('reduced motion disables floating while preserving selection', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const bubbles = page.getByRole('list', { name: 'Skills', exact: true }).locator('li');
  for (const bubble of await bubbles.all()) {
    await expect(bubble).toHaveCSS('animation-name', 'none');
  }
  await expect(page.getByRole('button', { name: 'Pause motion', exact: true })).toBeHidden();
  await page.getByRole('button', { name: 'TypeScript', exact: true }).click();
  await expect(page.getByRole('complementary', { name: 'TypeScript', exact: true })).toBeVisible();
});

test('the selected skill panel passes automated accessibility checks', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'TypeScript', exact: true }).click();

  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  expect(result.violations).toEqual([]);
});

test('selected skill content fits a narrow viewport with enlarged text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
  await page.getByRole('button', { name: 'TypeScript', exact: true }).click();

  await expect(page.getByRole('complementary', { name: 'TypeScript', exact: true })).toBeVisible();
  const fitsViewport = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  );
  expect(fitsViewport).toBe(true);
});

test('all skill descriptions and project links remain available without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });

  try {
    const page = await context.newPage();
    await page.goto('/');
    const skillSection = page.locator('#skills');

    for (const skill of skills) {
      await expect(skillSection.getByText(skill.description, { exact: true })).toBeVisible();
    }
    await expect(skillSection.getByRole('link', { name: 'Forma', exact: true }).first()).toBeVisible();
    await skillSection.getByRole('link', { name: 'Forma', exact: true }).first().click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Forma');
  } finally {
    await context.close();
  }
});
