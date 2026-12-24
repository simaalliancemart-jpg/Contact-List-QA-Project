
const { test, expect } = require('../../src/fixtures/testFixtures');

test('API Client - Get Contacts', async ({ api }) => {
  const response = await api.getContacts();

  expect(response.status()).toBe(200);

  const contacts = await response.json();

  expect(Array.isArray(contacts)).toBeTruthy();
});
