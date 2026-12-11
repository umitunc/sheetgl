import { test, expect } from '@playwright/test';

test.describe('SheetGL Docs & Theming E2E', () => {
  test('renders live interactive SheetGL demo inside documentation sections', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/documentation/filtering');
    await expect(page).toHaveTitle(/SheetGL/i);

    const canvas = page.locator('canvas').first();
    await expect(canvas).toBeVisible({ timeout: 15_000 });

    await page.goto('/documentation/theming-i18n');
    await expect(page).toHaveTitle(/SheetGL/i);
    expect(errors).toEqual([]);
  });
});
