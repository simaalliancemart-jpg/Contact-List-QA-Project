
const { test, expect } = require('@playwright/test');

test('Contact UI - Cancel Edit Contact', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Create a Contact
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  const uniqueEmail = `canceledit.${Date.now()}@example.com`;

  await page.locator('#firstName').fill('CancelEdit');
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

  // Step 4: Open Edit Contact Page
  await page.getByRole('button', { name: 'Edit Contact' }).click();

  // Step 5: Click Cancel
  await page.getByRole('button', { name: 'Cancel' }).click();

  // Step 6: Verify Return to Contact Details
  await expect(page).toHaveURL(/contactDetails/);
  await expect(page.locator('body')).toContainText(uniqueEmail);

});
