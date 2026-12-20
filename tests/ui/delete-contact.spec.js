
const { test, expect } = require('@playwright/test');

test('Delete Contact UI - Remove Existing Contact', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);

  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Find the Contact
  const contactRow = page.getByRole('row', {
    name: /uiautomation\.tester@example\.com/
  }).first();

  await expect(contactRow).toBeVisible();

  // Step 3: Open Contact Details
  await contactRow.click();

  // Step 4: Handle Confirmation Dialog
page.once('dialog', dialog => dialog.accept());

// Step 5: Click Delete Contact
await page.getByRole('button', { name: 'Delete Contact' }).click();

  // Step 6: Verify Delete Result
await expect(page).toHaveURL(/contactDetails/);

});
