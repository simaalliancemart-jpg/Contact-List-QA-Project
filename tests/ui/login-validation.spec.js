
const { test, expect } = require('@playwright/test');

test('Login UI - Verify Invalid Credentials Error', async ({ page }) => {

  // Step 1: Open Login Page
  await page.goto('/');

  // Step 2: Enter Invalid Credentials
  await page.locator('#email').fill('wronguser@example.com');
  await page.locator('#password').fill('WrongPassword123');
  
  // Step 3: Click Login
  await page.locator('#submit').click();

  // Step 4: Verify Error Message
  await expect(
    page.getByText('Incorrect username or password')
  ).toBeVisible();

});
