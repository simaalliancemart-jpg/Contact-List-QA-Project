
const { test, expect } = require('@playwright/test');

test('Contact UI - Validate Required First Name', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Open Add Contact Form
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  // Step 3: Leave First Name Empty
  await page.locator('#firstName').fill('');
  await page.locator('#lastName').fill('ValidationTester');

  // Step 4: Submit Form
  await page.locator('#submit').click();

  // Step 5: Verify Validation Message
  await expect(
    page.getByText('Contact validation failed:')
  ).toBeVisible();

});
