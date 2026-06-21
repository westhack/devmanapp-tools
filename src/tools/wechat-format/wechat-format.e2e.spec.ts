import { expect, test } from '@playwright/test';

test.describe('Tool - Wechat format', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/wechat-format');
  });

  test('Has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Wechat format - IT Tools');
  });

  test('', async ({ page }) => {

  });
});
