
const { test, expect } = require('@playwright/test');

test('Contact UI - Verify Edit Contact Page', async ({ page }) => {

  // Step 1: Login
  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Step 2: Create a Contact
  await page.getByRole('button', { name: 'Add a New Contact' }).click();

  const uniqueEmail = `editpage.${Date.now()}@example.com`;

  await page.locator('#firstName').fill('EditPage');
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

  // Step 5: Verify Edit Form Fields
  await expect(page.locator('#firstName')).toBeVisible();
  await expect(page.locator('#lastName')).toBeVisible();
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#submit')).toBeVisible();

});
