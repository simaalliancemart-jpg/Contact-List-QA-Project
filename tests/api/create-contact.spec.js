
const { test, expect } = require('@playwright/test');

test('Create Contact API - Authorized User', async ({ request }) => {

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

  expect(token).toBeTruthy();

  // Step 3: Create Contact
  const response = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },

    data: {
      firstName: 'Automation',
      lastName: 'Tester',
      birthdate: '1995-05-15',
      email: 'automation.tester@example.com',
      phone: '1234567890',
      street1: 'Test Street',
      city: 'Dhaka',
      stateProvince: 'Dhaka',
      postalCode: '1200',
      country: 'Bangladesh',
    },
  });

  // Step 4: Verify Response
  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody).toHaveProperty('_id');
  expect(responseBody.firstName).toBe('Automation');
  expect(responseBody.lastName).toBe('Tester');

  console.log('Create Contact Status:', response.status());
  console.log('Created Contact ID:', responseBody._id);

});
