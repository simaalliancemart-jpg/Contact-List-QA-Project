
const { test, expect } = require('@playwright/test');

test('Registration UI - Verify Required Field Validation', async ({ page }) => {

  // Step 1: Open Login Page
  await page.goto('/');

  // Step 2: Open Registration Page
  await page.getByRole('button', { name: 'Sign up' }).click();

  // Step 3: Submit Empty Registration Form
  await page.locator('#submit').click();

  // Step 4: Verify Required Field Validation
  await expect(page.getByText('User validation failed:')).toBeVisible();

});
