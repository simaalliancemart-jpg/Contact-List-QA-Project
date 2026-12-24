
const { test, expect } = require('@playwright/test');

test('Contact UI - Cancel New Contact Creation', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Open Add Contact Form
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  // Step 3: Click Cancel
  await page.getByRole('button', { name: 'Cancel' }).click();

  // Step 4: Verify Contact List Page
  await expect(page).toHaveURL(/contactList/);
  await expect(page.locator('table')).toBeVisible();

});
