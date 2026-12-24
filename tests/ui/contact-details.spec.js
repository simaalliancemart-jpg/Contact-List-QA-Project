
const { test, expect } = require('@playwright/test');

test('Contact UI - View Contact Details', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Create a New Contact
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  const uniqueEmail = `details.${Date.now()}@example.com`;

  await page.locator('#firstName').fill('Details');
  await page.locator('#lastName').fill('Tester');
  await page.locator('#email').fill(uniqueEmail);
  await page.locator('#phone').fill('1234567890');

  await page.locator('#submit').click();

  // Step 3: Verify Contact Created
  const contactRow = page.getByRole('row').filter({
    hasText: uniqueEmail
  });

  await expect(contactRow).toBeVisible();

  // Step 4: Open Contact Details
  await contactRow.click();

  // Step 5: Verify Contact Details Page
  await expect(page).toHaveURL(/contactDetails/);

  // Step 6: Verify Contact Information
  await expect(page.locator('body')).toContainText('Details');
  await expect(page.locator('body')).toContainText('Tester');
  await expect(page.locator('body')).toContainText(uniqueEmail);

});
