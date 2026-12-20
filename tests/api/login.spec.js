
const { test, expect } = require('@playwright/test');

test('Login API - Valid Credentials', async ({ request }) => {
    console.log('Email Loaded:', process.env.API_EMAIL);
    console.log('Password Loaded:', Boolean(process.env.API_PASSWORD));

  const response = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD,
    },
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody).toHaveProperty('token');

});
