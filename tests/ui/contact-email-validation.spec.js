
const { test, expect } = require('@playwright/test');

test('Contact UI - Reject Invalid Email', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Open Add Contact Form
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  // Step 3: Enter Contact Information
  await page.locator('#firstName').fill('InvalidEmail');
  await page.locator('#lastName').fill('Tester');
  await page.locator('#email').fill('invalid-email');

  // Step 4: Submit Contact Form
  await page.locator('#submit').click();

  // Step 5: Verify Invalid Email Error
  await expect(
    page.getByText(/Email is invalid/)
  ).toBeVisible();

});
