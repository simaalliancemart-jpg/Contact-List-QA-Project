
const { test, expect } = require('@playwright/test');

test('Contact List UI - Verify Contact List Visibility', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  // Step 2: Verify Contact List Page
  await expect(page).toHaveURL(/contactList/);

  // Step 3: Verify Contact Table
  await expect(page.locator('table')).toBeVisible();

});
