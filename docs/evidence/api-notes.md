
# Contact List App — API Notes

## 1. API Base URL

https://thinking-tester-contact-list.herokuapp.com

## 2. User APIs

### API Test 01 — Login

- Method: POST
- Endpoint: /users/login
- Request Body: Email and Password (JSON)
- Status Code: 200 OK
- Response: JSON containing authentication token
- Result: PASS

## 3. Contact APIs

### API Test 02 — Get Contact List

- Method: GET
- Endpoint: /contacts
- Authorization: Bearer Token
- Status Code: 200 OK
- Response: JSON containing contact list
- Actual Result: Successfully retrieved the contacts created by the test user.
- Result: PASS

### API Test 03 — Add New Contact

- Method: POST
- Endpoint: /contacts
- Authorization: Bearer Token
- Request Body: JSON
- Status Code: 201 Created
- Response: JSON containing newly created contact data
- Actual Result: New contact was successfully created.
- Result: PASS

### API Test 04 — Update Contact

- Method: PUT
- Endpoint: /contacts/{contactId}
- Authorization: Bearer Token
- Request Body: JSON
- Status Code: 200 OK
- Response: JSON containing updated contact data
- Actual Result: Existing contact was successfully updated.
- Result: PASS

### API Test 05 — Delete Contact

- Method: DELETE
- Endpoint: /contacts/{contactId}
- Authorization: Bearer Token
- Status Code: 200 OK
- Response: "contact deleted"
- Actual Result: The test contact was successfully deleted.
- Result: PASS

### API Test 06 — Verify Deleted Contact

- Method: GET
- Endpoint: /contacts
- Authorization: Bearer Token
- Status Code: 200 OK
- Response: Empty JSON array []
- Actual Result: The deleted contact was no longer available in the contact list.
- Result: PASS

### API Test 07 — Get Contact List Without Authentication

- Method: GET
- Endpoint: /contacts
- Authorization: No Auth
- Status Code: 401 Unauthorized
- Response: {"error": "Please authenticate."}
- Expected Result: API should reject the request without authentication.
- Actual Result: API returned 401 Unauthorized and rejected the request.
- Result: PASS

### API Test 08 — Login with Invalid Credentials

- Method: POST
- Endpoint: /users/login
- Authorization: No Auth
- Request Body: Invalid email and password
- Status Code: 401 Unauthorized
- Response: Please pass the correct auth credential
- Expected Result: API should reject invalid login credentials.
- Actual Result: API returned 401 Unauthorized and rejected the login request with an appropriate error message.
- Result: PASS

### API Test 09 — Add Contact Without Authentication

- Method: POST
- Endpoint: /contacts
- Authorization: No Auth
- Request Body: Valid contact data
- Status Code: 401 Unauthorized
- Response: {"error": "Please authenticate."}
- Expected Result: API should reject contact creation without authentication.
- Actual Result: API rejected the request and did not create the contact.
- Result: PASS

### API Test 10 — Add Contact with Missing First Name

- Method: POST
- Endpoint: /contacts
- Authorization: Bearer Token
- Request Body: Valid contact data with empty firstName
- Status Code: 400 Bad Request
- Response: Contact validation failed: firstName is required.
- Expected Result: API should reject contact creation when First Name is missing.
- Actual Result: API returned a 400 validation error because firstName was empty.
- Result: PASS

### API Test 11 — Add Contact with Missing Last Name

- Method: POST
- Endpoint: /contacts
- Authorization: Bearer Token
- Request Body: Valid contact data with empty lastName
- Status Code: 400 Bad Request
- Response: Contact validation failed: lastName is required.
- Expected Result: API should reject contact creation when Last Name is missing.
- Actual Result: API returned a 400 validation error because lastName was empty.
- Result: PASS

### API Test 12 — Add Contact with Invalid Email

- Method: POST
- Endpoint: /contacts
- Authorization: Bearer Token
- Request Body: Valid contact data with invalid email format
- Status Code: 400 Bad Request
- Response: Contact validation failed: email: Email is invalid.
- Expected Result: API should reject an invalid email format.
- Actual Result: API returned a 400 validation error because the email format was invalid.
- Result: PASS

### API Test 13 — Add Contact with Invalid Phone Number

- Method: POST
- Endpoint: /contacts
- Authorization: Bearer Token
- Request Body: Valid contact data with invalid phone number
- Status Code: 400 Bad Request
- Response: Contact validation failed: phone: Phone number is invalid.
- Expected Result: API should reject an invalid phone number.
- Actual Result: API returned a 400 validation error because the phone number was invalid.
- Result: PASS

### API Test 14 — Add Contact with Invalid Birthdate

- Method: POST
- Endpoint: /contacts
- Authorization: Bearer Token
- Request Body: Valid contact data with invalid birthdate
- Status Code: 400 Bad Request
- Response: Contact validation failed: birthdate: Birthdate is invalid.
- Expected Result: API should reject an invalid birthdate.
- Actual Result: API returned a 400 validation error because the birthdate was invalid.
- Result: PASS

### API Test 15 — Update Contact Without Authentication

- Method: PUT
- Endpoint: /contacts/{contactId}
- Authorization: No Auth
- Request Body: Valid contact data
- Status Code: 401 Unauthorized
- Response: {"error": "Please authenticate."}
- Expected Result: API should reject contact updates without authentication.
- Actual Result: API rejected the update request because authentication was missing.
- Result: PASS

### API Test 16 — Delete Contact Without Authentication

- Method: DELETE
- Endpoint: /contacts/{contactId}
- Authorization: No Auth
- Status Code: 401 Unauthorized
- Response: {"error": "Please authenticate."}
- Expected Result: API should reject contact deletion without authentication.
- Actual Result: API rejected the delete request because authentication was missing.
- Result: PASS

### API Test 17 — Register with Short Password

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Valid registration data with a 6-character password
- Status Code: 400 Bad Request
- Response: Password is shorter than the minimum allowed length (7).
- Expected Result: API should reject passwords shorter than 7 characters.
- Actual Result: API returned a 400 validation error because the password contained only 6 characters.
- Result: PASS

### API Test 18 — Register with Minimum Length Password

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Valid registration data with a 7-character password
- Status Code: 201 Created
- Response: New user successfully registered.
- Expected Result: API should accept a password containing exactly 7 characters.
- Actual Result: API successfully registered the user with a 7-character password.
- Result: PASS

### API Test 19 — Register with Duplicate Email

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Registration data with an already registered email
- Status Code: 400 Bad Request
- Response: Email address is already in use.
- Expected Result: API should reject registration with a duplicate email address.
- Actual Result: API returned a 400 error because the email address was already registered.
- Result: PASS

### API Test 20 — Register with Empty Email

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Registration data with empty email
- Status Code: 400 Bad Request
- Response: Email is invalid.
- Expected Result: API should reject registration with an empty email.
- Actual Result: API returned a 400 validation error because the email field was empty.
- Result: PASS

### API Test 21 — Register with Invalid Email Format

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Registration data with invalid email format
- Status Code: 400 Bad Request
- Response: Email is invalid.
- Expected Result: API should reject an invalid email format.
- Actual Result: API returned a 400 validation error because the email format was invalid.
- Result: PASS

### API Test 22 — Register Without Password

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Registration data without password
- Status Code: 400 Bad Request
- Response: Password is required.
- Expected Result: API should reject registration when password is missing.
- Actual Result: API returned a 400 validation error because the password field was missing.
- Result: PASS

### API Test 23 — Register with Empty Password

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Registration data with empty password
- Status Code: 400 Bad Request
- Response: Password is required.
- Expected Result: API should reject registration with an empty password.
- Actual Result: API returned a 400 validation error because the password was empty.
- Result: PASS

### API Test 24 — Register with Valid Long Password

- Method: POST
- Endpoint: /users
- Authorization: No Auth
- Request Body: Valid registration data with an 8-character password
- Status Code: 201 Created
- Expected Result: API should accept a password longer than the minimum length.
- Actual Result: API successfully registered the user with an 8-character password.
- Result: PASS

### API Test 25 — Login with Newly Registered User

- **Method:** POST
- **Endpoint:** `/users/login`
- **Authorization:** No Auth
- **Request Body:** Valid email and password of the newly registered user.
- **Status Code:** `200 OK`
- **Response:** Authentication token returned successfully.
- **Expected Result:** User should log in successfully and receive an authentication token.
- **Actual Result:** Login successful. Authentication token was returned.
- **Result:** PASS

## 4. Authentication

- Authentication Type: Bearer Token
- Token Source: Login API response
- Token is stored locally in Postman.
- Sensitive credentials and tokens must not be committed to GitHub.

## 5. Request and Response Examples

### Login API
- Request: Email and Password
- Response: Authentication token in JSON format

### Get Contact List API
- Request: GET /contacts
- Response: JSON contact list

### Add New Contact API
- Request: POST /contacts
- Response: JSON containing newly created contact data

## 6. Error Responses

- More negative API tests are pending.
