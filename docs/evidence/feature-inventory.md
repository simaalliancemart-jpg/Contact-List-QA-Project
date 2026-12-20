# Contact List App — Feature Inventory

## 1. Login
- Email field
- Password field
- Submit button

## 2. User Registration
- First Name field
- Last Name field
- Email field
- Password field
- Submit button
- Cancel button

## 3. Contact List
### Contact Information Display
- First Name
- Last Name
- Date of Birth
- Email
- Phone
- Address
- City
- State/Province
- Postal Code
- Country

## 4. Add New Contact
### Input Fields
- First Name
- Last Name
- Date of Birth
- Email
- Phone
- Street Address 1
- Street Address 2
- City
- State or Province
- Postal Code
- Country

### Buttons
- Submit
- Cancel

## 5. Contact Management Actions
- Users can create a new contact.
- Newly created contacts appear in the Contact List.
- Users can edit existing contacts.
- Users can delete existing contacts.

## 6. Field Validation Observations
- First Name is required.
- Last Name is required.
- A validation message appears when First Name or Last Name is empty.
- Other contact fields can be left empty while saving a contact.
- The application allows saving a contact with only the required name fields.

## 7. Verification Status
- Contact creation: Verified
- Contact list display: Verified
- Contact editing: Verified
- Contact deletion: Verified
- Required name validation: Verified
- Optional field behavior: Observed

### Required Field Validation

1. First Name is mandatory.
2. Last Name is mandatory.
3. If First Name is empty and Last Name is filled, validation message appears.
4. If Last Name is empty and First Name is filled, validation message appears.
5. If both First Name and Last Name are empty, validation message appears.
6. Contact can be saved when both name fields are filled and all other fields are empty.

## 8. Registration Validation Observations

1. Email is a required field.
2. Registration rejects an invalid email format.
3. Password is a required field.
4. An empty password triggers a validation message.

### Actual Validation Messages

- Invalid email:
  "User validation failed: email: Email is invalid"

- Empty password:
  "User validation failed: password: Path `password` is required."

### Additional Registration Validation

1. Submitting the registration form with all fields empty displays validation messages for required fields.
2. Password must contain at least 7 characters.
3. A password shorter than 7 characters is rejected.

### Actual Password Validation Message

"password: Path `password` (`Sim`) is shorter than the minimum allowed length (7)."

### Verification Status

- Invalid email validation: Verified
- Empty password validation: Verified
- Empty form validation: Verified
- Minimum password length: Verified (7 characters)

### Password Boundary Validation

- Password with fewer than 7 characters is rejected.
- Password with exactly 7 characters is accepted.
- Minimum password length is 7 characters.
- Boundary value 7 was verified successfully.

## 9. Login Validation Observations

1. Login requires an email address.
2. Login requires a password.
3. The application rejects incorrect login credentials.
4. An error message appears when incorrect credentials are submitted.

### Actual Error Message

"Incorrect username or password"

### Verification Status

- Incorrect email/password validation: Verified
- Login error message: Verified