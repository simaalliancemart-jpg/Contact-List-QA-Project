
const { test, expect } = require('@playwright/test');

test('Logout UI - Verify User Can Logout', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Click Logout
  await page.getByRole('button', { name: 'Logout' }).click();

  // Step 3: Verify Redirect to Login Page
  await expect(page).toHaveURL(/\/$/);

  // Step 4: Verify Login Form
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();

});
