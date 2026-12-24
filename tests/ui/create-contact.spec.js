
const { test, expect } = require('@playwright/test');

test('Create Contact UI - Add New Contact', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);

  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Click Add New Contact
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  // Step 3: Generate Unique Test Data
  const uniqueEmail = `uiautomation.${Date.now()}@example.com`;

  // Step 4: Fill Contact Information
  await page.locator('#firstName').fill('UIAutomation');
  await page.locator('#lastName').fill('Tester');
  await page.locator('#birthdate').fill('1995-05-15');
  await page.locator('#email').fill(uniqueEmail);
  await page.locator('#phone').fill('1234567890');

  // Step 5: Submit Contact
  await page.locator('#submit').click();

  // Step 6: Verify Contact Created
  await expect(
    page.getByRole('row').filter({ hasText: uniqueEmail })
  ).toBeVisible();

});
