
const { test, expect } = require('@playwright/test');

test('Update Contact API - Authorized User', async ({ request }) => {

  // Step 1: Login
  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD,
    },
  });

  expect(loginResponse.status()).toBe(200);

  // Step 2: Get Token
  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  // Step 3: Create a Contact for Update
  const createResponse = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      firstName: 'Update',
      lastName: 'Before',
    },
  });

  expect(createResponse.status()).toBe(201);

  const createdContact = await createResponse.json();
  const contactId = createdContact._id;

  // Step 4: Update Contact
  const updateResponse = await request.put(`/contacts/${contactId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      firstName: 'Updated',
      lastName: 'After',
    },
  });

  // Step 5: Verify Updated Contact
  expect(updateResponse.status()).toBe(200);

  const updatedContact = await updateResponse.json();

  expect(updatedContact.firstName).toBe('Updated');
  expect(updatedContact.lastName).toBe('After');

  console.log('Update Contact Status:', updateResponse.status());
  console.log('Updated Contact ID:', contactId);

});
