import { expect, test } from '@playwright/test';

test('an unknown address shows the site\'s own 404 page', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response!.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);
  await expect(page.getByRole('main').getByRole('heading', { name: 'Oops!' })).toBeVisible();
});
