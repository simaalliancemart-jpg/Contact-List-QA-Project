
const { test, expect } = require('@playwright/test');

test('Contact UI - Verify Delete Confirmation Dialog', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Create a Contact
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  const uniqueEmail = `deleteconfirm.${Date.now()}@example.com`;

  await page.locator('#firstName').fill('DeleteConfirm');
  await page.locator('#lastName').fill('Tester');
  await page.locator('#email').fill(uniqueEmail);
  await page.locator('#submit').click();

  // Step 3: Open Contact Details
  const contactRow = page.getByRole('row').filter({
    hasText: uniqueEmail
  });

  await expect(contactRow).toBeVisible();
  await contactRow.click();

  await expect(page).toHaveURL(/contactDetails/);

  // Step 4: Listen for Confirmation Dialog
  page.once('dialog', async dialog => {
    console.log('Delete Confirmation:', dialog.message());
    await dialog.dismiss();
  });

  // Step 5: Click Delete
  await page.getByRole('button', { name: 'Delete Contact' }).click();

});
