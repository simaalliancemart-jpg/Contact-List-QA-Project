
const { test: baseTest, expect } = require('@playwright/test');
const { ContactApi } = require('../api/ContactApi');

const test = baseTest.extend({
  api: async ({ request }, use) => {
    const email = process.env.API_EMAIL;
    const password = process.env.API_PASSWORD;

    if (!email || !password) {
      throw new Error('API_EMAIL or API_PASSWORD is missing.');
    }

    const response = await request.post('/users/login', {
      data: { email, password }
    });

    if (!response.ok()) {
      throw new Error(`API login failed: ${response.status()}`);
    }

    const loginData = await response.json();

    if (!loginData.token) {
      throw new Error('Authentication token was not returned.');
    }

    const apiClient = new ContactApi(request, loginData.token);

    await use(apiClient);
  }
});

module.exports = { test, expect };
