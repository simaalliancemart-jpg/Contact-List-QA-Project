
const { test, expect } = require('@playwright/test');

test('Registration UI - Reject Invalid Email', async ({ page }) => {

  // Step 1: Open Login Page
  await page.goto('/');

  // Step 2: Open Registration Page
  await page.getByRole('button', { name: 'Sign up' }).click();

  // Step 3: Enter Registration Information
  await page.locator('#firstName').fill('TestUser');
  await page.locator('#lastName').fill('Automation');
  await page.locator('#email').fill('invalid-email');
  await page.locator('#password').fill('Test12345');

  // Step 4: Submit Registration Form
  await page.locator('#submit').click();

  // Step 5: Verify Invalid Email Error
  await expect(
    page.getByText(/Email is invalid/)
  ).toBeVisible();

});
