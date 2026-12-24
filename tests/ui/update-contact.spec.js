
const { test, expect } = require('@playwright/test');

test('Update Contact UI - Edit Existing Contact', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Create a New Contact
  const uniqueEmail = `update.${Date.now()}@example.com`;

  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  await page.locator('#firstName').fill('OriginalUI');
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

  // Step 5: Click Edit Contact
  await page.getByRole('button', { name: 'Edit Contact' }).click();

  // Step 6: Update Contact Information
  await page.locator('#firstName').fill('UpdatedUI');
  await page.locator('#lastName').fill('Tester');

  await expect(page.locator('#firstName')).toHaveValue('UpdatedUI');

  // Step 7: Save Changes
  await page.locator('#submit').click();

  // Step 8: Verify Successful Update
  await expect(page).toHaveURL(/contactDetails/);

  await expect(page.locator('#firstName')).toHaveText('UpdatedUI');
  await expect(page.locator('#lastName')).toHaveText('Tester');

});
