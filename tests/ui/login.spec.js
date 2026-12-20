const { test, expect } = require('@playwright/test');

// Test 1: Valid Login
test('Login UI - Valid Credentials', async ({ page }) => {

  await page.goto('/');

  await page.locator('#email').fill(process.env.API_EMAIL);
  await page.locator('#password').fill(process.env.API_PASSWORD);

  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  await expect(
    page.getByRole('heading', { name: 'Contact List' })
  ).toBeVisible();

});

// Test 2: Invalid Login
test('Login UI - Invalid Credentials', async ({ page }) => {

  await page.goto('/');

  await page.locator('#email').fill('wronguser@example.com');
  await page.locator('#password').fill('WrongPassword123');

  await page.locator('#submit').click();

  await expect(
    page.locator('#error')
  ).toBeVisible();

});