
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/LoginPage');
const { ContactPage } = require('../../src/pages/ContactPage');

test('Create Contact using Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const contactPage = new ContactPage(page);

  await loginPage.goto();
  await loginPage.login(
    process.env.API_EMAIL,
    process.env.API_PASSWORD
  );

  await expect(page).toHaveURL(/contactList/);

  await contactPage.openContactForm();

  const firstName = 'POM';
  const lastName = `Tester${Date.now()}`;

  await contactPage.createContact(firstName, lastName);

  await expect(
    page.getByRole('cell', {
      name: `${firstName} ${lastName}`,
      exact: true
    })
  ).toBeVisible();
});
