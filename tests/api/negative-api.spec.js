
const { test, expect } = require('@playwright/test');

test('Get Contacts Without Authentication', async ({ request }) => {

  const response = await request.get('/contacts');

  expect(response.status()).toBe(401);

  const responseBody = await response.json();

  expect(responseBody.error).toBe('Please authenticate.');

  console.log('Unauthorized GET Status:', response.status());

});


test('Login With Invalid Credentials', async ({ request }) => {

  const response = await request.post('/users/login', {
    data: {
      email: 'wronguser@example.com',
      password: 'WrongPassword123',
    },
  });

  expect(response.status()).toBe(401);

  console.log('Invalid Login Status:', response.status());

});


test('Create Contact Without Authentication', async ({ request }) => {

  const response = await request.post('/contacts', {
    data: {
      firstName: 'Unauthorized',
      lastName: 'User',
    },
  });

  expect(response.status()).toBe(401);

  const responseBody = await response.json();

  expect(responseBody.error).toBe('Please authenticate.');

  console.log('Unauthorized POST Status:', response.status());

});
