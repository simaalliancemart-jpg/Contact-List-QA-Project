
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
