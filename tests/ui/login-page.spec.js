
const { test, expect } = require('@playwright/test');

test('Login UI - Verify Login Page Elements', async ({ page }) => {

  // Step 1: Open Login Page
  await page.goto('/');

  // Step 2: Verify Email Field
  await expect(page.locator('#email')).toBeVisible();

  // Step 3: Verify Password Field
  await expect(page.locator('#password')).toBeVisible();

  // Step 4: Verify Login Button
  await expect(page.locator('#submit')).toBeVisible();

});
