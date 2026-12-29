import { expect, test } from '@playwright/test';

test('an unknown address shows the site\'s own 404 page', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response!.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { name: 'Oops!' })).toBeVisible();
  // The theme sets every main to half width, which squeezes the text on phones.
  const widths = await main.evaluate((element) => [element.clientWidth, document.body.clientWidth]);
  expect(widths[0]).toBe(widths[1]);

  await main.getByRole('link', { name: 'Go to the home page' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.locator('section#about')).toBeVisible();
});
