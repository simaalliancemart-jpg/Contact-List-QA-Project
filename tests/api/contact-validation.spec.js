
const { test, expect } = require('@playwright/test');

test('Create Contact API - Missing First Name', async ({ request }) => {

  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();
  const token = loginData.token;

  const response = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`
    },
    data: {
      lastName: 'ValidationTest',
      email: 'validation@example.com',
      phone: '1234567890'
    }
  });

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.errors.firstName).toBeDefined();
});


test('Create Contact API - Missing Last Name', async ({ request }) => {

  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();

  const response = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${loginData.token}`
    },
    data: {
      firstName: 'Validation',
      email: 'validation@example.com',
      phone: '1234567890'
    }
  });

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.errors.lastName).toBeDefined();
});


test('Create Contact API - Invalid Email', async ({ request }) => {

  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();

  const response = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${loginData.token}`
    },
    data: {
      firstName: 'Validation',
      lastName: 'Tester',
      email: 'invalid-email',
      phone: '1234567890'
    }
  });

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.errors.email).toBeDefined();
});


test('Create Contact API - Invalid Phone Number', async ({ request }) => {

  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();

  const response = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${loginData.token}`
    },
    data: {
      firstName: 'Validation',
      lastName: 'Tester',
      email: 'validation@example.com',
      phone: 'abc123'
    }
  });

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.errors.phone).toBeDefined();
});


test('Create Contact API - Invalid Birthdate', async ({ request }) => {

  const loginResponse = await request.post('/users/login', {
    data: {
      email: process.env.API_EMAIL,
      password: process.env.API_PASSWORD
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();

  const response = await request.post('/contacts', {
    headers: {
      Authorization: `Bearer ${loginData.token}`
    },
    data: {
      firstName: 'Validation',
      lastName: 'Tester',
      birthdate: 'invalid-date',
      email: 'validation@example.com',
      phone: '1234567890'
    }
  });

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.errors.birthdate).toBeDefined();
});
