
const { test, expect } = require('../../src/fixtures/testFixtures');
const { validContact } = require('../../src/fixtures/contactData');

test('Create Contact using API Client and Fixture', async ({ api }) => {
  const contactData = {
    ...validContact,
    lastName: `Fixture${Date.now()}`,
    email: `fixture${Date.now()}@example.com`
  };

  const response = await api.createContact(contactData);

  expect(response.status()).toBe(201);

  const createdContact = await response.json();

  expect(createdContact.firstName).toBe(contactData.firstName);
  expect(createdContact.lastName).toBe(contactData.lastName);

  const deleteResponse = await api.deleteContact(createdContact._id);

  expect(deleteResponse.status()).toBe(200);
});
