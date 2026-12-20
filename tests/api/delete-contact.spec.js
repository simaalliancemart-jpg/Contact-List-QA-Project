
const { test, expect } = require('@playwright/test');

test('Delete Contact API - Authorized User', async ({ request }) => {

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

  // Step 3: Create a Test Contact
  const createResponse = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      firstName: 'Delete',
      lastName: 'Testing',
    },
  });

  expect(createResponse.status()).toBe(201);

  const createdContact = await createResponse.json();
  const contactId = createdContact._id;

  // Step 4: Delete Contact
  const deleteResponse = await request.delete(`/contacts/${contactId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(deleteResponse.status()).toBe(200);

  // Step 5: Verify Contact is Deleted
  const getResponse = await request.get('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(getResponse.status()).toBe(200);

  const contacts = await getResponse.json();

  const deletedContact = contacts.find(
    contact => contact._id === contactId
  );

  expect(deletedContact).toBeUndefined();

  console.log('Delete Contact Status:', deleteResponse.status());
  console.log('Deleted Contact ID:', contactId);
  console.log('Contact deletion verified successfully');

});
