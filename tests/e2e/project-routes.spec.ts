import { expect, test } from '@playwright/test';

for (const prefix of ['', '/ru']) {
  test(`Get content uses its own URL and retired cases are removed in ${prefix || '/'}`, async ({
    page,
    request,
  }) => {
    const path = `${prefix}/projects/get-content`;
    const redirect = await request.get(`${prefix}/projects/relay?ref=legacy`, {
      maxRedirects: 0,
    });
    expect(redirect.status()).toBe(308);
    expect(redirect.headers().location).toBe(`${path}?ref=legacy`);

    await page.goto(prefix || '/');
    const link = page
      .locator('.project-title-link')
      .filter({ hasText: 'Get content' });
    await expect(link).toHaveAttribute('href', path);
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Get content',
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`${path}$`),
    );

    for (const slug of ['lumen', 'atlas']) {
      const response = await request.get(`${prefix}/projects/${slug}`);
      expect(response.status()).toBe(404);
    }
  });
}
