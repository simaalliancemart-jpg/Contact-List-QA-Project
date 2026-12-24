
const validContact = {
  firstName: 'QA',
  lastName: 'Tester',
  birthdate: '1995-05-15',
  email: 'qatester@example.com',
  phone: '1234567890',
  street1: '123 Test Street',
  street2: '',
  city: 'Dhaka',
  stateProvince: 'Dhaka',
  postalCode: '1207',
  country: 'Bangladesh'
};

const invalidContact = {
  firstName: '',
  lastName: 'Tester'
};

module.exports = {
  validContact,
  invalidContact
};
