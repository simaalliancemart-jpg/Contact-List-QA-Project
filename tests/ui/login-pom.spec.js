
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/LoginPage');

test('Login using Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    process.env.API_EMAIL,
    process.env.API_PASSWORD
  );

  await expect(page).toHaveURL(/contactList/);
});
