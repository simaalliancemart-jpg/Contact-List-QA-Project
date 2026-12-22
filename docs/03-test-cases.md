# Test Case Documentation

## Project Name: Contact List App

### 1. Introduction

This document contains the manual and automated test cases designed for the Contact List App.

The purpose of these test cases is to verify application functionality, validate API operations, identify defects, and ensure that the application behaves as expected.

### 2. Test Case Format

Each test case includes the following information:

| Field | Description |
|---|---|
| Test Case ID | Unique identifier for each test case |
| Test Scenario | Feature or functionality being tested |
| Preconditions | Conditions required before execution |
| Test Steps | Actions performed during testing |
| Test Data | Input data used for testing |
| Expected Result | Expected system behavior |
| Actual Result | Observed system behavior |
| Status | Pass or Fail based on execution |

### 3. Registration Test Cases

#### TC-001: Verify Registration with All Fields Empty

- **Test Case ID:** TC-001
- **Test Scenario:** Verify registration validation when all fields are empty.
- **Preconditions:** Registration page is open.
- **Test Steps:**
  1. Open the Registration page.
  2. Leave all input fields empty.
  3. Click the Submit button.
- **Test Data:** All fields empty.
- **Expected Result:** Required field validation messages should be displayed.
- **Actual Result:** Required field validation messages were displayed.
- **Status:** PASS

#### TC-002: Verify Registration with Invalid Email

- **Test Case ID:** TC-002
- **Test Scenario:** Verify registration using an invalid email address.
- **Preconditions:** Registration page is open.
- **Test Steps:**
  1. Enter First Name and Last Name.
  2. Enter an invalid email address.
  3. Enter a valid password.
  4. Click Submit.
- **Test Data:**
  - Email: `invalid-email`
- **Expected Result:** The system should reject the invalid email address.
- **Actual Result:** The application displayed an email validation error.
- **Status:** PASS

#### TC-003: Verify Registration with Empty Password

- **Test Case ID:** TC-003
- **Test Scenario:** Verify password required field validation.
- **Preconditions:** Registration page is open.
- **Test Steps:**
  1. Enter First Name, Last Name, and a valid email address.
  2. Leave the Password field empty.
  3. Click Submit.
- **Test Data:** Password: Empty
- **Expected Result:** The system should display a password required validation message.
- **Actual Result:** The application displayed a password required validation message.
- **Status:** PASS

#### TC-004: Verify Registration with Short Password

- **Test Case ID:** TC-004
- **Test Scenario:** Verify registration with a password shorter than the minimum allowed length.
- **Preconditions:** Registration page is open.
- **Test Steps:**
  1. Enter valid First Name, Last Name, and Email.
  2. Enter a password shorter than 7 characters.
  3. Click Submit.
- **Test Data:** Password: `Sim`
- **Expected Result:** The application should reject the short password.
- **Actual Result:** The application rejected the short password.
- **Status:** PASS

### 4. Login Test Cases

#### TC-005: Verify Login with Valid Credentials

- **Test Case ID:** TC-005
- **Test Scenario:** Verify login using valid email and password.
- **Preconditions:** A registered user account exists.
- **Test Steps:**
  1. Open the Login page.
  2. Enter a registered email address.
  3. Enter the correct password.
  4. Click the Submit button.
- **Test Data:** Valid registered email and password.
- **Expected Result:** The user should successfully log in and navigate to the Contact List page.
- **Actual Result:** The user successfully logged in and the Contact List page was displayed.
- **Status:** PASS

#### TC-006: Verify Login with Invalid Credentials

- **Test Case ID:** TC-006
- **Test Scenario:** Verify login using incorrect email and password.
- **Preconditions:** Login page is open.
- **Test Steps:**
  1. Enter an incorrect email address.
  2. Enter an incorrect password.
  3. Click Submit.
- **Test Data:**
  - Email: `wronguser@example.com`
  - Password: `WrongPassword123`
- **Expected Result:** The application should reject the login attempt and display an error message.
- **Actual Result:** The application displayed an incorrect username or password error.
- **Status:** PASS

#### TC-007: Verify Login with Empty Credentials

- **Test Case ID:** TC-007
- **Test Scenario:** Verify login validation when email and password are empty.
- **Preconditions:** Login page is open.
- **Test Steps:**
  1. Leave the email field empty.
  2. Leave the password field empty.
  3. Click Submit.
- **Test Data:** Email: Empty, Password: Empty.
- **Expected Result:** The application should prevent login and display appropriate validation messages.
- **Actual Result:** Not separately verified in the recorded test execution.
- **Status:** NOT EXECUTED

### 5. Contact List Test Cases

#### TC-008: Verify Contact List Display After Login

- **Test Case ID:** TC-008
- **Test Scenario:** Verify that the Contact List page is displayed after successful login.
- **Preconditions:** User has a valid registered account.
- **Test Steps:**
  1. Open the application.
  2. Enter valid login credentials.
  3. Click Submit.
  4. Observe the Contact List page.
- **Test Data:** Valid registered email and password.
- **Expected Result:** The Contact List page should be displayed successfully.
- **Actual Result:** The Contact List page was displayed after successful login.
- **Status:** PASS

#### TC-009: Verify Contact Information in Contact List

- **Test Case ID:** TC-009
- **Test Scenario:** Verify that saved contact information is displayed in the Contact List.
- **Preconditions:** User is logged in and at least one contact exists.
- **Test Steps:**
  1. Open the Contact List page.
  2. Find an existing contact.
  3. Verify the displayed contact information.
- **Test Data:** Existing saved contact information.
- **Expected Result:** The saved contact information should be displayed in the Contact List.
- **Actual Result:** Contact information was displayed in the Contact List.
- **Status:** PASS

### 6. Create Contact Test Cases

#### TC-010: Verify Contact Creation with Valid Information

- **Test Case ID:** TC-010
- **Test Scenario:** Verify that a user can create a new contact with valid information.
- **Preconditions:** User is logged in and on the Contact List page.
- **Test Steps:**
  1. Click the Add a New Contact button.
  2. Enter First Name and Last Name.
  3. Enter valid contact information.
  4. Click Submit.
  5. Verify the newly created contact in the Contact List.
- **Test Data:**
  - First Name: UIAutomation
  - Last Name: Tester
  - Email: uiautomation.tester@example.com
  - Phone: 1234567890
- **Expected Result:** The contact should be created successfully and displayed in the Contact List.
- **Actual Result:** The contact was created successfully and displayed in the Contact List.
- **Status:** PASS

#### TC-011: Verify Contact Creation with Empty First Name

- **Test Case ID:** TC-011
- **Test Scenario:** Verify validation when First Name is empty.
- **Preconditions:** User is logged in and the Add Contact page is open.
- **Test Steps:**
  1. Leave the First Name field empty.
  2. Enter a valid Last Name.
  3. Click Submit.
- **Test Data:** First Name: Empty
- **Expected Result:** The application should display a First Name required validation message.
- **Actual Result:** The application displayed a First Name required validation message.
- **Status:** PASS

#### TC-012: Verify Contact Creation with Empty Last Name

- **Test Case ID:** TC-012
- **Test Scenario:** Verify validation when Last Name is empty.
- **Preconditions:** User is logged in and the Add Contact page is open.
- **Test Steps:**
  1. Enter a valid First Name.
  2. Leave the Last Name field empty.
  3. Click Submit.
- **Test Data:** Last Name: Empty
- **Expected Result:** The application should display a Last Name required validation message.
- **Actual Result:** The application displayed a Last Name required validation message.
- **Status:** PASS

### 7. Update Contact Test Cases

#### TC-013: Verify Contact Update with Valid Information

- **Test Case ID:** TC-013
- **Test Scenario:** Verify that a user can update an existing contact.
- **Preconditions:** User is logged in and an existing contact is available.
- **Test Steps:**
  1. Open the Contact List page.
  2. Select an existing contact.
  3. Click the Edit Contact button.
  4. Update the First Name.
  5. Click Submit.
  6. Verify the updated contact information.
- **Test Data:**
  - Updated First Name: UpdatedUI
  - Last Name: Tester
- **Expected Result:** The contact information should be updated successfully.
- **Actual Result:** The contact was updated successfully and the updated information was displayed.
- **Status:** PASS

#### TC-014: Verify Contact Update with Empty First Name

- **Test Case ID:** TC-014
- **Test Scenario:** Verify validation when First Name is cleared during contact update.
- **Preconditions:** User is logged in and an existing contact is available.
- **Test Steps:**
  1. Open an existing contact.
  2. Click Edit Contact.
  3. Clear the First Name field.
  4. Click Submit.
- **Test Data:** First Name: Empty
- **Expected Result:** The application should display a First Name required validation message.
- **Actual Result:** Not separately verified during the recorded test execution.
- **Status:** NOT EXECUTED

### 8. Delete Contact Test Cases

#### TC-015: Verify Contact Deletion

- **Test Case ID:** TC-015
- **Test Scenario:** Verify that a user can delete an existing contact.
- **Preconditions:** User is logged in and an existing contact is available.
- **Test Steps:**
  1. Open the Contact List page.
  2. Select an existing contact.
  3. Click the Delete Contact button.
  4. Accept the confirmation dialog.
  5. Verify the deletion result.
- **Test Data:** Existing contact record.
- **Expected Result:** The selected contact should be deleted successfully and should no longer appear in the Contact List.
- **Actual Result:** The delete action was triggered and the application displayed the contact details page. Contact removal was not independently verified by the UI test.
- **Status:** PARTIALLY VERIFIED

#### TC-016: Verify Delete Confirmation Dialog

- **Test Case ID:** TC-016
- **Test Scenario:** Verify that a confirmation dialog appears before deleting a contact.
- **Preconditions:** User is logged in and an existing contact is available.
- **Test Steps:**
  1. Open an existing contact.
  2. Click the Delete Contact button.
  3. Observe the confirmation dialog.
- **Test Data:** Existing contact record.
- **Expected Result:** A confirmation dialog should appear before deletion.
- **Actual Result:** Not separately documented during the recorded test execution.
- **Status:** NOT EXECUTED

### 9. API Test Cases

#### TC-017: Verify Login API with Valid Credentials

- **Test Case ID:** TC-017
- **Test Scenario:** Verify login API with valid credentials.
- **Preconditions:** A registered user account exists.
- **Test Steps:**
  1. Send a POST request to `/users/login`.
  2. Provide valid email and password.
  3. Verify the response.
- **Expected Result:** API should return HTTP 200 OK with an authentication token.
- **Actual Result:** API returned HTTP 200 OK with an authentication token.
- **Status:** PASS

#### TC-018: Verify Get Contacts API with Valid Token

- **Test Case ID:** TC-018
- **Test Scenario:** Retrieve contacts using a valid authentication token.
- **Preconditions:** User is authenticated and has a valid token.
- **Test Steps:**
  1. Send a GET request to `/contacts`.
  2. Include the Bearer token in the Authorization header.
  3. Verify the response.
- **Expected Result:** API should return HTTP 200 OK with a contacts list.
- **Actual Result:** API returned HTTP 200 OK with a contacts list.
- **Status:** PASS

#### TC-019: Verify Create Contact API

- **Test Case ID:** TC-019
- **Test Scenario:** Create a new contact using the API.
- **Preconditions:** A valid authentication token is available.
- **Test Steps:**
  1. Send a POST request to `/contacts`.
  2. Include valid contact information.
  3. Verify the response.
- **Expected Result:** API should return HTTP 201 Created with the new contact information.
- **Actual Result:** API returned HTTP 201 Created.
- **Status:** PASS

#### TC-020: Verify Update Contact API

- **Test Case ID:** TC-020
- **Test Scenario:** Update an existing contact using the API.
- **Preconditions:** A valid authentication token and existing contact are available.
- **Test Steps:**
  1. Send a PUT request to the contact endpoint with the contact ID.
  2. Provide updated contact information.
  3. Verify the response.
- **Expected Result:** API should return HTTP 200 OK with updated contact information.
- **Actual Result:** API returned HTTP 200 OK with updated contact information.
- **Status:** PASS

#### TC-021: Verify Delete Contact API

- **Test Case ID:** TC-021
- **Test Scenario:** Delete an existing contact using the API.
- **Preconditions:** A valid authentication token and existing contact are available.
- **Test Steps:**
  1. Send a DELETE request to the contact endpoint with the contact ID.
  2. Verify the response.
  3. Retrieve the contact list to confirm deletion.
- **Expected Result:** API should return HTTP 200 OK and the deleted contact should no longer appear in the contact list.
- **Actual Result:** API returned HTTP 200 OK with a Contact deleted message. A subsequent GET request returned an empty list.
- **Status:** PASS

#### TC-022: Verify Get Contacts API Without Authentication

- **Test Case ID:** TC-022
- **Test Scenario:** Verify API access without an authentication token.
- **Preconditions:** API endpoint is available.
- **Test Steps:**
  1. Send a GET request to `/contacts` without an Authorization header.
  2. Verify the response.
- **Expected Result:** API should reject the request and return HTTP 401 Unauthorized.
- **Actual Result:** API returned HTTP 401 Unauthorized.
- **Status:** PASS

#### TC-023: Verify Login API with Invalid Credentials

- **Test Case ID:** TC-023
- **Test Scenario:** Verify login API with incorrect credentials.
- **Preconditions:** Login API is available.
- **Test Steps:**
  1. Send a POST request to `/users/login`.
  2. Provide incorrect login credentials.
  3. Verify the response.
- **Expected Result:** API should reject the login attempt and return HTTP 401 Unauthorized.
- **Actual Result:** API returned HTTP 401 Unauthorized.
- **Status:** PASS

#### TC-024: Verify Create Contact API Without Authentication

- **Test Case ID:** TC-024
- **Test Scenario:** Verify contact creation without an authentication token.
- **Preconditions:** API endpoint is available.
- **Test Steps:**
  1. Send a POST request to `/contacts` without an Authorization header.
  2. Provide contact information.
  3. Verify the response.
- **Expected Result:** API should reject the request and return HTTP 401 Unauthorized.
- **Actual Result:** API returned HTTP 401 Unauthorized.
- **Status:** PASS

### 10. API Validation Test Cases

#### TC-025: Verify Contact Creation Without First Name

- **Test Case ID:** TC-025
- **Test Scenario:** Verify API validation when First Name is missing.
- **Preconditions:** Valid authentication token is available.
- **Test Steps:**
  1. Send a POST request to `/contacts`.
  2. Omit the First Name field.
  3. Verify the response.
- **Expected Result:** API should return HTTP 400 Bad Request with a First Name required validation error.
- **Actual Result:** API returned HTTP 400 Bad Request with a First Name required validation error.
- **Status:** PASS

#### TC-026: Verify Contact Creation Without Last Name

- **Test Case ID:** TC-026
- **Test Scenario:** Verify API validation when Last Name is missing.
- **Preconditions:** Valid authentication token is available.
- **Test Steps:**
  1. Send a POST request to `/contacts`.
  2. Omit the Last Name field.
  3. Verify the response.
- **Expected Result:** API should return HTTP 400 Bad Request with a Last Name required validation error.
- **Actual Result:** API returned HTTP 400 Bad Request with a Last Name required validation error.
- **Status:** PASS

#### TC-027: Verify Contact Creation with Invalid Email

- **Test Case ID:** TC-027
- **Test Scenario:** Verify API validation with an invalid email address.
- **Preconditions:** Valid authentication token is available.
- **Test Steps:**
  1. Send a POST request to `/contacts`.
  2. Provide an invalid email address.
  3. Verify the response.
- **Test Data:** Email: `invalid-email`
- **Expected Result:** API should return HTTP 400 Bad Request with an email validation error.
- **Actual Result:** API returned HTTP 400 Bad Request with an Email is invalid validation error.
- **Status:** PASS

#### TC-028: Verify Contact Creation with Invalid Phone Number

- **Test Case ID:** TC-028
- **Test Scenario:** Verify API validation with an invalid phone number.
- **Preconditions:** Valid authentication token is available.
- **Test Steps:**
  1. Send a POST request to `/contacts`.
  2. Provide an invalid phone number.
  3. Verify the response.
- **Test Data:** Phone: `abc123`
- **Expected Result:** API should return HTTP 400 Bad Request with a phone number validation error.
- **Actual Result:** API returned HTTP 400 Bad Request with a Phone number is invalid validation error.
- **Status:** PASS

#### TC-029: Verify Contact Creation with Invalid Birthdate

- **Test Case ID:** TC-029
- **Test Scenario:** Verify API validation with an invalid birthdate.
- **Preconditions:** Valid authentication token is available.
- **Test Steps:**
  1. Send a POST request to `/contacts`.
  2. Provide an invalid birthdate.
  3. Verify the response.
- **Test Data:** Birthdate: `invalid-date`
- **Expected Result:** API should return HTTP 400 Bad Request with a birthdate validation error.
- **Actual Result:** API returned HTTP 400 Bad Request with a Birthdate is invalid validation error.
- **Status:** PASS

### 11. Test Execution Summary

#### 11.1 Test Case Summary

A total of 29 test cases have been documented for the Contact List App.

| Test Case Category | Test Case Count |
|---|---:|
| Registration Testing | 4 |
| Login Testing | 3 |
| Contact List Testing | 2 |
| Create Contact Testing | 3 |
| Update Contact Testing | 2 |
| Delete Contact Testing | 2 |
| API Testing | 8 |
| API Validation Testing | 5 |
| **Total** | **29** |

#### 11.2 Execution Status Summary

Based on the documented execution results:

| Status | Count |
|---|---:|
| PASS | 25 |
| PARTIALLY VERIFIED | 1 |
| NOT EXECUTED | 3 |
| **Total** | **29** |

#### 11.3 Conclusion

The test cases cover the major functional areas of the Contact List App, including user registration, authentication, contact management, API operations, and input validation.

Both positive and negative test scenarios have been documented.

Most of the recorded test cases passed successfully. Some scenarios require additional execution and verification before their final status can be confirmed.

This document provides a structured record of the testing activities and supports the QA project's test coverage and quality assessment.