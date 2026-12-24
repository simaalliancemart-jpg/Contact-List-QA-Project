
const { test, expect } = require('@playwright/test');

test('Get Contact List API - Authorized User', async ({ request }) => {

  // Step 1: Login
  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD,
    },
  });

  expect(loginResponse.status()).toBe(200);

  // Step 2: Extract Authentication Token
  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  expect(token).toBeTruthy();

  // Step 3: Get Contact List
  const response = await request.get('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Step 4: Verify Response
  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(Array.isArray(responseBody)).toBeTruthy();

  console.log('Get Contacts Status:', response.status());
  console.log('Contact List:', responseBody);
});


test('Get Single Contact API - Authorized User', async ({ request }) => {

  // Step 1: Login
  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  // Step 2: Create a Contact
  const createResponse = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      firstName: 'Single',
      lastName: `Contact${Date.now()}`,
    },
  });

  expect(createResponse.status()).toBe(201);

  const createdContact = await createResponse.json();
  const contactId = createdContact._id;

  expect(contactId).toBeTruthy();

  // Step 3: Get Single Contact by ID
  const response = await request.get(`/contacts/${contactId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Step 4: Verify Response
  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody._id).toBe(contactId);
  expect(responseBody.firstName).toBe('Single');

  // Step 5: Cleanup
  const deleteResponse = await request.delete(`/contacts/${contactId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(deleteResponse.status()).toBe(200);
});


test('Get Single Contact API - Without Authentication', async ({ request }) => {

  const response = await request.get('/contacts/invalid-contact-id');

  expect(response.status()).toBe(401);

  const responseBody = await response.json();

  expect(responseBody.error).toBeTruthy();
});


test('Delete Contact API - Without Authentication', async ({ request }) => {

  // Step 1: Login to create test data
  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  // Step 2: Create a Contact
  const createResponse = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      firstName: 'Security',
      lastName: `Tester${Date.now()}`,
    },
  });

  expect(createResponse.status()).toBe(201);

  const contact = await createResponse.json();
  const contactId = contact._id;

  // Step 3: Try to Delete Without Authentication
  const response = await request.delete(`/contacts/${contactId}`);

  expect(response.status()).toBe(401);

  // Step 4: Cleanup using Authentication
  const cleanupResponse = await request.delete(`/contacts/${contactId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(cleanupResponse.status()).toBe(200);
});


test('Get Non-existing Contact API - Authorized User', async ({ request }) => {

  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  const response = await request.get(
    '/contacts/000000000000000000000000',
    {
      headers: {
        Authorization: `Bearer ${loginBody.token}`,
      },
    }
  );

  expect([400, 404]).toContain(response.status());
});


test('Update Contact API - Without Authentication', async ({ request }) => {

  // Step 1: Login
  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  // Step 2: Create Contact
  const createResponse = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      firstName: 'Security',
      lastName: `Upd${Date.now()}`,
    },
  });

const createResponseText = await createResponse.text();

console.log('Create Contact Status:', createResponse.status());
console.log('Create Contact Error:', createResponseText);

expect(createResponse.status(), createResponseText).toBe(201);
const contact = JSON.parse(createResponseText);

  const contactId = contact._id;

  // Step 3: Update Without Authentication
  const response = await request.put(`/contacts/${contactId}`, {
    data: {
      firstName: 'Updated',
    },
  });

  expect(response.status()).toBe(401);

  // Step 4: Cleanup
  const deleteResponse = await request.delete(`/contacts/${contactId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(deleteResponse.status()).toBe(200);
});
