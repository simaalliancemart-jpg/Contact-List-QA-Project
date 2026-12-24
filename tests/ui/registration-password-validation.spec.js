
const { test, expect } = require('@playwright/test');

test('Registration UI - Reject Short Password', async ({ page }) => {

  // Step 1: Open Login Page
  await page.goto('/');

  // Step 2: Open Registration Page
  await page.getByRole('button', { name: 'Sign up' }).click();

  // Step 3: Enter Registration Information
  await page.locator('#firstName').fill('Password');
  await page.locator('#lastName').fill('Tester');
  await page.locator('#email').fill(`password.${Date.now()}@example.com`);
  await page.locator('#password').fill('Sim');

  // Step 4: Submit Registration Form
  await page.locator('#submit').click();

  // Step 5: Verify Password Validation
  await expect(
    page.getByText(/password/i)
  ).toBeVisible();

});
