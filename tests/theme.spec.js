const { test, expect } = require('@playwright/test');

for (const [name, viewport] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 375, height: 740 }]]) {
  test(`neon theme renders on ${name}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto('/');

    const h1 = page.locator('h1');
    await expect(h1).toHaveText('Hello, World!');
    await expect(page).toHaveTitle('Hello World');

    const styles = await h1.evaluate((el) => {
      const s = getComputedStyle(el);
      return { transform: s.textTransform, shadow: s.textShadow, font: s.fontFamily };
    });
    expect(styles.transform).toBe('uppercase');
    expect(styles.shadow).not.toBe('none');
    expect(styles.font).toContain('Bebas Neue');

    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundImage)).toContain('linear-gradient');

    // Title must fit the viewport, no horizontal overflow.
    const box = await h1.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);

    await page.screenshot({ path: testInfo.outputPath(`${name}.png`) });
  });
}
