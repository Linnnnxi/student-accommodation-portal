// This is a sample test file for Playwright
const { test, expect } = require('@playwright/test');

test('login test', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await expect(page.locator('body')).toBeVisible();
});