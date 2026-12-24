
const { test, expect } = require('@playwright/test');

test('Contact UI - Verify Add Contact Form Fields', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Open Add Contact Form
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  // Step 3: Verify Contact Form Fields
  await expect(page.locator('#firstName')).toBeVisible();
  await expect(page.locator('#lastName')).toBeVisible();
  await expect(page.locator('#birthdate')).toBeVisible();
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#phone')).toBeVisible();

  // Step 4: Verify Submit Button
  await expect(page.locator('#submit')).toBeVisible();

});
