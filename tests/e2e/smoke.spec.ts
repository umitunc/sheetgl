import { test, expect } from '@playwright/test';

test.describe('SheetGL E2E Smoke & Routing', () => {
  test('landing page loads with zero page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page).toHaveTitle(/SheetGL/i);
    await expect(page.locator('body')).toContainText(/SheetGL/i);
    expect(errors).toEqual([]);
  });

  test('demo studio (/demo) renders interactive SheetGL canvas with non-zero size', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/demo');
    await expect(page).toHaveTitle(/SheetGL/i);

    const canvas = page.locator('canvas').first();
    await expect(canvas).toBeVisible({ timeout: 15_000 });

    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(300);
    expect(box!.height).toBeGreaterThan(200);
    expect(errors).toEqual([]);
  });

  test('docs portal (/documentation) renders sidebar and sections cleanly', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/documentation');
    await expect(page).toHaveTitle(/SheetGL/i);
    await expect(page.locator('body')).toContainText(/SheetGL/i);

    await page.goto('/documentation/columns');
    await expect(page).toHaveTitle(/SheetGL/i);
    expect(errors).toEqual([]);
  });
});
