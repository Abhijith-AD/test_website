const { test, expect } = require('@playwright/test');

test('page is rendered by React with no runtime errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/');
  await expect(page.locator('#root h1')).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('styling comes from Tailwind, not an inline style block', async ({ page, request }) => {
  await page.goto('/');
  const shop = page.getByRole('link', { name: 'Shop now' });
  expect(await shop.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 42, 109)');
  expect(await page.locator('header').evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  expect(await (await request.get('/')).text()).not.toContain('<style');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('#root is empty, so content is not static HTML', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#root')).toBeEmpty();
  });
});
