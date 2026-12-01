
const { test, expect } = require('@playwright/test');

test('Homepage loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
});

test('Portfolio sections exist', async ({ page }) => {
  await page.goto('/');

  for (const id of [
    'about', 'skills', 'experience', 'projects', 'contact'
  ]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('Mobile layout works', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  const width = await page.evaluate(
    () => document.documentElement.scrollWidth
  );

  expect(width).toBeLessThanOrEqual(375);
});
