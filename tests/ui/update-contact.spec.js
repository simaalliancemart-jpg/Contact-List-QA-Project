
const { test, expect } = require('@playwright/test');

test('Update Contact UI - Edit Existing Contact', async ({ page }) => {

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

  // Step 4: Click Edit Contact
  await page.getByRole('button', { name: 'Edit Contact' }).click();

  // Step 5: Update First Name
  await page.locator('#firstName').fill('UpdatedUI');
  await page.locator('#lastName').fill('Tester');

  // Step 6: Verify Updated First Name Before Saving
await expect(page.locator('#firstName')).toHaveValue('UpdatedUI');

// Step 7: Save Changes
await page.locator('#submit').click();



/// Step 8: Verify Successful Update
await expect(page).toHaveURL(/contactDetails/);

await expect(page.locator('#firstName')).toHaveText('UpdatedUI');
await expect(page.locator('#lastName')).toHaveText('Tester');

});
