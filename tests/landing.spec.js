const { test, expect } = require('@playwright/test');

for (const [name, viewport] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 375, height: 740 }]]) {
  test.describe(`landing page on ${name}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');
    });

    test('is a cat food page with no Hello World left', async ({ page }) => {
      await expect(page).toHaveTitle(/cat food/i);
      const h1 = page.locator('h1');
      await expect(h1).toHaveCount(1);
      await expect(h1).toBeVisible();
      await expect(h1).not.toContainText('Hello');
      await expect(page.getByText('Hello, World')).toHaveCount(0);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
      expect(await h1.evaluate((el) => getComputedStyle(el).fontFamily)).toContain('Bebas Neue');
    });

    test('Shop now scrolls to products', async ({ page }) => {
      await page.getByRole('link', { name: 'Shop now' }).click();
      await expect(page.locator('#products')).toBeInViewport();
    });

    test('products list prices and order links', async ({ page }) => {
      const cards = page.locator('#products .product');
      expect(await cards.count()).toBeGreaterThanOrEqual(3);
      for (const card of await cards.all()) {
        await expect(card.getByRole('heading')).toBeVisible();
        await expect(card).toContainText(/\$\d/);
        await expect(card.getByRole('link', { name: 'Order' })).toHaveAttribute('href', '#contact');
      }
    });

    test('why us and contact sections', async ({ page }) => {
      const why = page.locator('#why');
      await why.scrollIntoViewIfNeeded();
      await expect(why).toBeVisible();
      expect(await why.locator('.benefit').count()).toBeGreaterThanOrEqual(3);
      expect(await page.locator('#contact a[href^="mailto:"]').count()).toBeGreaterThan(0);
    });

    test('nav links scroll to their sections', async ({ page }) => {
      for (const [label, id] of [['Products', '#products'], ['Why us', '#why'], ['Contact', '#contact']]) {
        await page.getByRole('navigation').getByRole('link', { name: label }).click();
        await expect(page.locator(id)).toBeInViewport();
      }
    });

    test('responsive, scrollable, no overflow', async ({ page }, testInfo) => {
      const m = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        sh: document.documentElement.scrollHeight,
        overflowY: getComputedStyle(document.body).overflowY,
      }));
      expect(m.sw).toBeLessThanOrEqual(viewport.width);
      expect(m.sh).toBeGreaterThan(viewport.height);
      expect(m.overflowY).not.toBe('hidden');

      const [a, b] = [await page.locator('#products .product').nth(0).boundingBox(), await page.locator('#products .product').nth(1).boundingBox()];
      if (name === 'mobile') expect(b.y).toBeGreaterThan(a.y + a.height);
      else expect(b.y).toBe(a.y);

      // Decorative SVGs must be hidden from assistive tech or titled.
      expect(await page.locator('svg:not([aria-hidden="true"]):not(:has(title))').count()).toBe(0);

      await page.screenshot({ path: testInfo.outputPath(`${name}.png`), fullPage: true });
    });
  });
}
