
const { test, expect } = require('@playwright/test');

test('Delete Contact UI - Remove Existing Contact', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Create a New Contact
  const uniqueEmail = `delete.${Date.now()}@example.com`;

  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  await page.locator('#firstName').fill('Delete');
  await page.locator('#lastName').fill('Tester');
  await page.locator('#email').fill(uniqueEmail);

  await page.locator('#submit').click();

  // Step 3: Find the Newly Created Contact
  const contactRow = page.getByRole('row', {
    name: new RegExp(uniqueEmail)
  });

  await expect(contactRow).toBeVisible();

  // Step 4: Open Contact Details
  await contactRow.click();

  // Step 5: Accept Delete Confirmation
  page.once('dialog', dialog => dialog.accept());

  await page.getByRole('button', {
    name: 'Delete Contact'
  }).click();

  // Step 6: Verify Contact Is Deleted
  await expect(page).toHaveURL(/contactList/);
  await expect(contactRow).not.toBeVisible();

});
