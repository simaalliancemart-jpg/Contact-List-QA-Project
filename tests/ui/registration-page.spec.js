
const { test, expect } = require('@playwright/test');

test('Registration UI - Verify Registration Page Elements', async ({ page }) => {

  // Step 1: Open Login Page
  await page.goto('/');

  // Step 2: Open Registration Page
  await page.getByRole('button', { name: 'Sign up' }).click();

  // Step 3: Verify Registration Fields
  await expect(page.locator('#firstName')).toBeVisible();
  await expect(page.locator('#lastName')).toBeVisible();
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();

  // Step 4: Verify Submit Button
  await expect(page.locator('#submit')).toBeVisible();

});
