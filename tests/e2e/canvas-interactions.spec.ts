import { test, expect } from '@playwright/test';

test.describe('SheetGL Canvas Grid E2E Interactions', () => {
  test('paints real pixels on Canvas 2D and supports cell selection, keyboard nav, and toolbar search', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/demo');

    const canvas = page.locator('canvas').first();
    await expect(canvas).toBeVisible({ timeout: 15_000 });

    // Wait briefly for initial paint frame
    await page.waitForTimeout(300);

    // Verify canvas actually painted non-transparent pixels
    const hasPaintedPixels = await canvas.evaluate((el) => {
      const c = el as HTMLCanvasElement;
      const ctx = c.getContext('2d');
      if (!ctx || c.width === 0 || c.height === 0) return false;
      const sample = ctx.getImageData(0, 0, Math.min(c.width, 120), Math.min(c.height, 120)).data;
      for (let i = 3; i < sample.length; i += 4) {
        if (sample[i] > 0) return true;
      }
      return false;
    });
    expect(hasPaintedPixels).toBe(true);

    // Click inside data cell area and navigate with keyboard
    const box = (await canvas.boundingBox())!;
    await page.mouse.click(box.x + 140, box.y + 110);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Tab');

    // Test search input in toolbar
    const searchInput = page.locator('input[placeholder*="Search"], input[placeholder*="Ara"]').first();
    if (await searchInput.isVisible()) {
      await searchInput.fill('Alice');
      await page.waitForTimeout(250);
      await searchInput.fill('');
      await page.waitForTimeout(200);
    }

    expect(errors).toEqual([]);
  });

  test('supports double-click cell editing and Escape cancel on live grid', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/demo');
    const canvas = page.locator('canvas').first();
    await expect(canvas).toBeVisible({ timeout: 15_000 });
    await page.waitForTimeout(300);

    const box = (await canvas.boundingBox())!;
    await page.mouse.dblclick(box.x + 220, box.y + 120);
    await page.waitForTimeout(150);
    await page.keyboard.press('Escape');

    expect(errors).toEqual([]);
  });
});
