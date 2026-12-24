# Contact List App — Test Scenarios

## 1. Document Information

| Item | Details |
|---|---|
| Project | Contact List App |
| Document | Test Scenarios |
| Version | 1.0 |
| Format | Given / When / Then |
| Source | Contact List App SRS |
| Status | Draft |

**Priority Note:** P1/P2 priorities are provisional QA-assigned priorities from the QA Strategy v2. They are not original priorities defined in the SRS.

## 2. Registration Scenarios

### TS-REG-01 — Register with valid information

- **Requirement:** FR-01, FR-02, FR-03, FR-04, FR-05
- **Priority:** P2

**Given** the user is on the registration page and has valid registration information.

**When** the user enters first name, last name, a valid email, and a valid password, then submits the form.

**Then** the application should create the account and provide an appropriate success response.

### TS-REG-02 — Register without first name

- **Requirement:** FR-02, FR-05
- **Priority:** P2

**Given** the user is on the registration page.

**When** the user leaves the first name field empty and submits the form.

**Then** the application should reject the request and show appropriate validation feedback.

### TS-REG-03 — Register without last name

- **Requirement:** FR-02, FR-05
- **Priority:** P2

**Given** the user is on the registration page.

**When** the user leaves the last name field empty and submits the form.

**Then** the application should reject the request and show appropriate validation feedback.

### TS-REG-04 — Register with invalid email

- **Requirement:** FR-03, FR-05
- **Priority:** P2

**Given** the user is on the registration page.

**When** the user enters an invalid email address and submits the form.

**Then** the application should reject the invalid email.

### TS-REG-05 — Register without password

- **Requirement:** FR-04, FR-05
- **Priority:** P2

**Given** the user is on the registration page.

**When** the user leaves the password field empty and submits the form.

**Then** the application should reject the request and display an appropriate validation message.

### TS-REG-06 — Register with short password

- **Requirement:** FR-04, FR-05
- **Priority:** P2

**Given** the user is on the registration page.

**When** the user enters a password shorter than the application's minimum allowed length.

**Then** the application should reject the password.

## 3. Login and Authentication Scenarios

### TS-AUTH-01 — Login with valid credentials

- **Requirement:** FR-06, FR-07, API-01, API-02
- **Priority:** P1

**Given** a registered user is on the login page.

**When** the user enters valid email and password and submits the form.

**Then** the application should authenticate the user and display the contact list.

### TS-AUTH-02 — Login with invalid password

- **Requirement:** FR-08, FR-09, API-03
- **Priority:** P1

**Given** a registered user is on the login page.

**When** the user enters a valid email with an incorrect password.

**Then** the application should reject the login and display an appropriate error message.

### TS-AUTH-03 — Login with unregistered email

- **Requirement:** FR-08, FR-09, API-03
- **Priority:** P1

**Given** the user is on the login page.

**When** the user enters an unregistered email and submits the form.

**Then** the application should reject the login attempt.

### TS-AUTH-04 — Login with empty credentials

- **Requirement:** FR-06, FR-08, FR-09
- **Priority:** P1

**Given** the user is on the login page.

**When** the user submits the form without entering email and password.

**Then** the application should prevent successful authentication and provide appropriate feedback.

### TS-AUTH-05 — Access contact API without token

- **Requirement:** FR-10, API-08, NFR-03, NFR-05
- **Priority:** P1

**Given** the user does not have a valid authentication token.

**When** the user sends a request to a protected contact endpoint without an Authorization header.

**Then** the API should reject the request with an unauthorized response.

### TS-AUTH-06 — Access contact API with invalid token

- **Requirement:** FR-10, API-08, NFR-03, NFR-05
- **Priority:** P1

**Given** the user has an invalid or expired authentication token.

**When** the user sends a request to a protected contact endpoint.

**Then** the API should reject the request.

### TS-AUTH-07 — Logout and access protected page

- **Requirement:** FR-10, NFR-03, NFR-05

- **Priority:** P1

**Given** the user is logged in and viewing the contact list.

**When** the user logs out and attempts to revisit the protected contact list page.

**Then** the application should prevent access to the protected page and require authentication.

## 4. Contact List and Retrieval Scenarios

### TS-CON-01 — Retrieve authenticated user's contacts

- **Requirement:** FR-11, API-04
- **Priority:** P1

**Given** the user is authenticated with a valid token.

**When** the user sends GET `/contacts`.

**Then** the API should return the authenticated user's contact list successfully.

### TS-CON-02 — Retrieve individual contact details

- **Requirement:** FR-20
- **Priority:** P1

**Given** the user is authenticated and has an existing contact ID.

**When** the user requests the individual contact details.

**Then** the application should return the corresponding contact information.

## 5. Contact Creation Scenarios

### TS-CREATE-01 — Create contact with valid information

- **Requirement:** FR-12, FR-13, FR-19, API-05
- **Priority:** P1

**Given** the user is authenticated and the contact creation form is available.

**When** the user enters valid first and last names and submits the form.

**Then** the application should create the contact and display it in the contact list.

### TS-CREATE-02 — Create contact without first name

- **Requirement:** FR-13, FR-18, API-05
- **Priority:** P2

**Given** the user is authenticated and the contact form is open.

**When** the user leaves first name empty and submits the form.

**Then** the application should reject the contact creation request.

### TS-CREATE-03 — Create contact without last name

- **Requirement:** FR-13, FR-18, API-05
- **Priority:** P2

**Given** the user is authenticated and the contact form is open.

**When** the user leaves last name empty and submits the form.

**Then** the application should reject the contact creation request.

### TS-CREATE-04 — Create contact with invalid email

- **Requirement:** FR-15, FR-18, API-05
- **Priority:** P2

**Given** the user is authenticated and the contact form is open.

**When** the user enters an invalid email address and submits the form.

**Then** the application should reject the invalid email value.

### TS-CREATE-05 — Create contact with invalid phone

- **Requirement:** FR-16, FR-18, API-05
- **Priority:** P2

**Given** the user is authenticated and the contact form is open.

**When** the user enters an invalid phone number and submits the form.

**Then** the application should reject the invalid phone value.

### TS-CREATE-06 — Create contact with invalid birthdate

- **Requirement:** FR-14, FR-18, API-05
- **Priority:** P2

**Given** the user is authenticated and the contact form is open.

**When** the user enters an invalid birthdate and submits the form.

**Then** the application should reject the invalid birthdate.

## 6. Contact Update Scenarios

### TS-UPDATE-01 — Update existing contact

- **Requirement:** FR-21, FR-22, API-06
- **Priority:** P1

**Given** the user is authenticated and an existing contact is available.

**When** the user edits the contact information and saves the changes.

**Then** the application should update the contact and display the updated information.

### TS-UPDATE-02 — Update contact with invalid email

- **Requirement:** FR-15, FR-21, FR-22, API-06
- **Priority:** P2

**Given** the user is editing an existing contact.

**When** the user enters an invalid email and submits the update.

**Then** the application should reject the invalid email value.

### TS-UPDATE-03 — Verify unchanged contact data

- **Requirement:** FR-21, FR-22, NFR-10
- **Priority:** P1

**Given** the user has an existing contact with multiple populated fields.

**When** the user updates one field and saves the contact.

**Then** the application should preserve other fields according to the supported update behavior.

## 7. Contact Deletion Scenarios

### TS-DELETE-01 — Delete existing contact

- **Requirement:** FR-23, FR-24, API-07
- **Priority:** P1

**Given** the user is authenticated and an existing contact is available.

**When** the user selects the delete action and confirms deletion.

**Then** the application should delete the selected contact and update the contact list.

### TS-DELETE-02 — Verify deleted contact is unavailable

- **Requirement:** FR-23, FR-24, API-07
- **Priority:** P1

**Given** a contact has been deleted successfully.

**When** the user retrieves the contact list or requests the deleted contact.

**Then** the deleted contact should no longer appear as an active contact.

## 8. Contact Form and Cancellation Scenarios

### TS-FORM-01 — Cancel contact creation

- **Requirement:** FR-12, FR-25
- **Priority:** P2

**Given** the user has opened the contact creation form.

**When** the user enters some information and selects Cancel.

**Then** the application should close the form without creating the contact.

### TS-FORM-02 — Cancel contact editing

- **Requirement:** FR-21, FR-25
- **Priority:** P2

**Given** the user is editing an existing contact.

**When** the user changes some fields and selects Cancel.

**Then** the application should discard the unsaved changes and preserve the existing contact information.

## 9. API Security and Data Scenarios

### TS-API-01 — Verify authentication token in successful login response

- **Requirement:** API-01, API-02
- **Priority:** P1

**Given** the user has valid login credentials.

**When** the user sends a valid login API request.

**Then** the response should contain an authentication token.

### TS-API-02 — Verify unauthorized contact creation

- **Requirement:** API-05, API-08
- **Priority:** P1

**Given** the request does not contain a valid authentication token.

**When** the user sends POST `/contacts`.

**Then** the API should reject the request.

### TS-API-03 — Verify contact data after update

- **Requirement:** API-06, NFR-10
- **Priority:** P1

**Given** a contact has been updated successfully.

**When** the user retrieves the contact details.

**Then** the returned data should reflect the saved update.

### TS-API-04 — Verify contact deletion response

- **Requirement:** API-07, FR-23
- **Priority:** P1

**Given** an existing contact is available.

**When** the user sends an authorized DELETE request for that contact.

**Then** the API should return an appropriate successful response and the contact should no longer be available.

## 10. Scenario Summary

| Category | Scenario Count |
|---|---:|
| Registration | 6 |
| Authentication | 7 |
| Contact List and Retrieval | 2 |
| Contact Creation | 6 |
| Contact Update | 3 |
| Contact Deletion | 2 |
| Form Cancellation | 2 |
| API Security and Data | 4 |
| **Total** | **32** |

## 11. Notes

- These scenarios describe expected behavior based on the SRS.
- Exact expected messages and validation rules should be confirmed against the application.
- API and UI execution results must be recorded separately.
- A scenario is not considered passed until it has been executed and evidence is available.
- Detailed test steps and test data will be documented in the Test Cases document.