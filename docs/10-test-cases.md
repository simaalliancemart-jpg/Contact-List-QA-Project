# Contact List App — Detailed Test Cases

## 1. Document Information

| Item | Details |
|---|---|
| Project | Contact List App |
| Document | Detailed Test Cases |
| Version | 1.0 |
| Total Test Cases | 55 |
| Test Design Techniques | EP, BVA, Decision Table, State Transition |
| Status | Draft |

**Priority Note:** P1/P2/P3 are provisional QA-assigned priorities from QA Strategy v2, not original priorities from the SRS.

## 2. Test Environment

- Application: https://thinking-tester-contact-list.herokuapp.com
- API Base URL: https://thinking-tester-contact-list.herokuapp.com
- Browser: Chromium
- Operating System: Windows 11
- Automation: Playwright
- API Testing: Postman / Playwright API
- Test credentials: Stored in environment variables.

## 3. Registration Test Cases

### TC-REG-001 — Register with valid information

- **Requirement:** FR-01 to FR-05
- **Priority:** P2
- **Technique:** EP
- **Precondition:** User is on the registration page.
- **Test Data:** Unique valid email and valid password.
- **Steps:**
  1. Open the registration page.
  2. Enter first name.
  3. Enter last name.
  4. Enter valid email.
  5. Enter valid password.
  6. Submit the form.
- **Expected Result:** Account should be created successfully.

### TC-REG-002 — Register with empty first name

- **Requirement:** FR-02, FR-05
- **Priority:** P2
- **Technique:** EP
- **Precondition:** Registration page is open.
- **Steps:**
  1. Leave first name empty.
  2. Fill all other required fields with valid data.
  3. Submit the form.
- **Expected Result:** Registration should be rejected with appropriate validation feedback.

### TC-REG-003 — Register with empty last name

- **Requirement:** FR-02, FR-05
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Enter first name.
  2. Leave last name empty.
  3. Fill other required fields.
  4. Submit.
- **Expected Result:** Registration should be rejected.

### TC-REG-004 — Register with invalid email

- **Requirement:** FR-03, FR-05
- **Priority:** P2
- **Technique:** EP
- **Test Data:** `invalid-email`
- **Steps:**
  1. Enter valid names.
  2. Enter invalid email.
  3. Enter valid password.
  4. Submit.
- **Expected Result:** Invalid email should be rejected.

### TC-REG-005 — Register without password

- **Requirement:** FR-04, FR-05
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Enter valid first name, last name, and email.
  2. Leave password empty.
  3. Submit.
- **Expected Result:** Password-required validation should appear.

### TC-REG-006 — Register with password below minimum length

- **Requirement:** FR-04, FR-05
- **Priority:** P2
- **Technique:** BVA
- **Test Data:** Password shorter than the observed minimum of 7 characters.
- **Steps:**
  1. Enter valid registration details.
  2. Enter a password shorter than 7 characters.
  3. Submit.
- **Expected Result:** Application should reject the short password.

### TC-REG-007 — Register with password at minimum length

- **Requirement:** FR-04, FR-05
- **Priority:** P2
- **Technique:** BVA
- **Test Data:** Password containing exactly 7 characters.
- **Steps:**
  1. Enter valid registration details.
  2. Enter a 7-character password.
  3. Submit.
- **Expected Result:** Password should pass the minimum-length validation if the observed 7-character rule is confirmed.

## 4. Login and Authentication Test Cases

### TC-AUTH-001 — Login with valid credentials

- **Requirement:** FR-06, FR-07, API-01, API-02
- **Priority:** P1
- **Technique:** EP
- **Precondition:** Registered account exists.
- **Steps:**
  1. Open login page.
  2. Enter valid email.
  3. Enter valid password.
  4. Click Submit.
- **Expected Result:** User should be authenticated and redirected to the contact list.

### TC-AUTH-002 — Login with incorrect password

- **Requirement:** FR-08, FR-09, API-03
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Enter registered email.
  2. Enter incorrect password.
  3. Submit.
- **Expected Result:** Login should fail with an appropriate error.

### TC-AUTH-003 — Login with unregistered email

- **Requirement:** FR-08, FR-09, API-03
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Enter an unregistered email.
  2. Enter a password.
  3. Submit.
- **Expected Result:** Authentication should fail.

### TC-AUTH-004 — Login with empty email

- **Requirement:** FR-06, FR-08, FR-09
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Leave email empty.
  2. Enter password.
  3. Submit.
- **Expected Result:** Application should prevent successful login.

### TC-AUTH-005 — Login with empty password

- **Requirement:** FR-06, FR-08, FR-09
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Enter valid email.
  2. Leave password empty.
  3. Submit.
- **Expected Result:** Application should prevent successful login.

### TC-AUTH-006 — Login with both fields empty

- **Requirement:** FR-06, FR-08, FR-09
- **Priority:** P1
- **Technique:** Decision Table
- **Steps:**
  1. Open login page.
  2. Leave both fields empty.
  3. Submit.
- **Expected Result:** Login should fail.

### TC-AUTH-007 — Verify successful login API token

- **Requirement:** API-01, API-02
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Send POST `/users/login` with valid credentials.
  2. Inspect response status.
  3. Inspect response body.
- **Expected Result:** API should return success and an authentication token.

### TC-AUTH-008 — Access contacts without token

- **Requirement:** FR-10, API-08, NFR-03, NFR-05
- **Priority:** P1
- **Technique:** Negative Testing
- **Steps:**
  1. Send GET `/contacts` without Authorization header.
  2. Inspect response.
- **Expected Result:** API should reject the request with an unauthorized response.

### TC-AUTH-009 — Access contacts with invalid token

- **Requirement:** FR-10, API-08, NFR-03, NFR-05
- **Priority:** P1
- **Technique:** Negative Testing
- **Steps:**
  1. Send GET `/contacts` with an invalid Bearer token.
  2. Inspect response.
- **Expected Result:** API should reject the request.

### TC-AUTH-010 — Logout and revisit protected page

- **Requirement:** FR-10, NFR-03, NFR-05
- **Priority:** P1
- **Technique:** State Transition
- **Steps:**
  1. Log in successfully.
  2. Open contact list.
  3. Log out.
  4. Revisit the protected contact list URL.
- **Expected Result:** User should be redirected to login or otherwise prevented from viewing protected content.

## 5. Contact List and Retrieval Test Cases

### TC-CON-001 — Retrieve contacts with valid token

- **Requirement:** FR-11, API-04
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Obtain a valid authentication token.
  2. Send GET `/contacts` with Bearer token.
  3. Inspect response.
- **Expected Result:** API should return HTTP 200 and a contact list.

### TC-CON-002 — Retrieve individual contact

- **Requirement:** FR-20
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Obtain an existing contact ID.
  2. Send GET `/contacts/{id}`.
  3. Inspect response.
- **Expected Result:** API should return the requested contact details.

### TC-CON-003 — Retrieve contact using invalid ID

- **Requirement:** FR-20, NFR-09
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Send a contact retrieval request with an invalid ID.
  2. Inspect response.
- **Expected Result:** API should handle the invalid request without unexpected server failure.

## 6. Contact Creation Test Cases

### TC-CREATE-001 — Create contact with valid required fields

- **Requirement:** FR-12, FR-13, FR-19, API-05
- **Priority:** P1
- **Technique:** EP
- **Steps:**
  1. Log in.
  2. Open Add Contact.
  3. Enter first name and last name.
  4. Submit.
- **Expected Result:** Contact should be created successfully and appear in the contact list.

### TC-CREATE-002 — Create contact without first name

- **Requirement:** FR-13, FR-18, API-05
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Open Add Contact.
  2. Leave first name empty.
  3. Enter last name.
  4. Submit.
- **Expected Result:** Application should reject the contact and display required-field validation.

### TC-CREATE-003 — Create contact without last name

- **Requirement:** FR-13, FR-18, API-05
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Open Add Contact.
  2. Enter first name.
  3. Leave last name empty.
  4. Submit.
- **Expected Result:** Application should reject the contact.

### TC-CREATE-004 — Create contact with both names empty

- **Requirement:** FR-13, FR-18, API-05
- **Priority:** P2
- **Technique:** Decision Table
- **Steps:**
  1. Open Add Contact.
  2. Leave first name and last name empty.
  3. Submit.
- **Expected Result:** Required-field validation should prevent creation.

### TC-CREATE-005 — Create contact with invalid email

- **Requirement:** FR-15, FR-18, API-05
- **Priority:** P2
- **Technique:** EP
- **Test Data:** `invalid-email`
- **Steps:**
  1. Enter valid first and last names.
  2. Enter invalid email.
  3. Submit.
- **Expected Result:** API or UI should reject invalid email according to validation rules.

### TC-CREATE-006 — Create contact with invalid phone

- **Requirement:** FR-16, FR-18, API-05
- **Priority:** P2
- **Technique:** EP
- **Test Data:** `abc123`
- **Steps:**
  1. Enter valid names.
  2. Enter `abc123` in phone.
  3. Submit.
- **Expected Result:** Invalid phone should be rejected.

### TC-CREATE-007 — Create contact with invalid birthdate

- **Requirement:** FR-14, FR-18, API-05
- **Priority:** P2
- **Technique:** EP
- **Test Data:** `invalid-date`
- **Steps:**
  1. Enter valid names.
  2. Enter invalid birthdate through the API.
  3. Submit the request.
- **Expected Result:** API should reject invalid birthdate.

### TC-CREATE-008 — Create contact with optional fields empty

- **Requirement:** FR-13 to FR-19, API-05
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Enter valid first and last names.
  2. Leave other contact fields empty.
  3. Submit.
- **Expected Result:** Contact should be created if optional fields are allowed to remain empty.

### TC-CREATE-009 — Create contact with all supported fields

- **Requirement:** FR-13 to FR-19, API-05
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Enter first and last name.
  2. Enter valid birthdate, email, phone, and address information.
  3. Submit.
- **Expected Result:** Contact should be created with the supplied values.

### TC-CREATE-010 — Verify created contact in contact list

- **Requirement:** FR-19, FR-24, API-05
- **Priority:** P1
- **Technique:** State Transition
- **Steps:**
  1. Create a contact.
  2. Return to the contact list.
  3. Search for the created contact.
- **Expected Result:** Newly created contact should appear in the list.

## 7. Contact Update Test Cases

### TC-UPDATE-001 — Update contact first name

- **Requirement:** FR-21, FR-22, API-06
- **Priority:** P1
- **Technique:** State Transition
- **Steps:**
  1. Open an existing contact.
  2. Change first name.
  3. Save.
  4. Retrieve the contact again.
- **Expected Result:** Updated first name should be saved.

### TC-UPDATE-002 — Update contact email with invalid value

- **Requirement:** FR-15, FR-21, FR-22, API-06
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Open an existing contact.
  2. Enter invalid email.
  3. Save.
- **Expected Result:** Invalid email should be rejected.

### TC-UPDATE-003 — Update one field and verify other fields

- **Requirement:** FR-21, FR-22, NFR-10
- **Priority:** P1
- **Technique:** State Transition
- **Steps:**
  1. Retrieve an existing contact with multiple populated fields.
  2. Update only one field.
  3. Save.
  4. Retrieve the contact again.
- **Expected Result:** Other fields should follow the documented update behavior. Any unexpected loss of data should be recorded as a defect.

### TC-UPDATE-004 — Update contact with invalid phone

- **Requirement:** FR-16, FR-21, FR-22, API-06
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Open an existing contact.
  2. Enter invalid phone data.
  3. Save.
- **Expected Result:** Invalid phone should be rejected.

### TC-UPDATE-005 — Update contact with invalid birthdate

- **Requirement:** FR-14, FR-21, FR-22, API-06
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Open an existing contact.
  2. Enter invalid birthdate through the API.
  3. Submit update.
- **Expected Result:** API should reject invalid birthdate.

## 8. Contact Deletion Test Cases

### TC-DELETE-001 — Delete existing contact

- **Requirement:** FR-23, FR-24, API-07
- **Priority:** P1
- **Technique:** State Transition
- **Steps:**
  1. Create or select a test contact.
  2. Delete the contact.
  3. Confirm deletion if confirmation is requested.
- **Expected Result:** Contact should be deleted successfully.

### TC-DELETE-002 — Verify deleted contact is absent

- **Requirement:** FR-23, FR-24, API-07
- **Priority:** P1
- **Technique:** State Transition
- **Steps:**
  1. Delete an existing contact.
  2. Retrieve the contact list.
  3. Search for the deleted contact ID.
- **Expected Result:** Deleted contact should not appear in the active contact list.

### TC-DELETE-003 — Delete contact using invalid ID

- **Requirement:** API-07, NFR-09
- **Priority:** P2
- **Technique:** EP
- **Steps:**
  1. Send DELETE request using an invalid contact ID.
  2. Inspect response.
- **Expected Result:** API should handle the invalid ID appropriately without unexpected server failure.

## 9. Form Cancellation Test Cases

### TC-FORM-001 — Cancel contact creation

- **Requirement:** FR-12, FR-25
- **Priority:** P2
- **Technique:** State Transition
- **Steps:**
  1. Open contact creation form.
  2. Enter contact information.
  3. Select Cancel.
  4. Check contact list.
- **Expected Result:** Contact should not be created.

### TC-FORM-002 — Cancel contact editing

- **Requirement:** FR-21, FR-25
- **Priority:** P2
- **Technique:** State Transition
- **Steps:**
  1. Open an existing contact for editing.
  2. Change a field.
  3. Select Cancel.
  4. Retrieve the contact again.
- **Expected Result:** Unsaved changes should not be persisted.

## 10. API Security and Data Integrity Test Cases

### TC-API-001 — Create contact without token

- **Requirement:** API-05, API-08
- **Priority:** P1
- **Technique:** Negative Testing
- **Steps:**
  1. Send POST `/contacts` without Authorization header.
  2. Inspect response.
- **Expected Result:** API should reject the request with unauthorized response.

### TC-API-002 — Update contact without token

- **Requirement:** API-06, API-08
- **Priority:** P1
- **Technique:** Negative Testing
- **Steps:**
  1. Send PUT `/contacts/{id}` without Authorization header.
  2. Inspect response.
- **Expected Result:** API should reject the request.

### TC-API-003 — Delete contact without token

- **Requirement:** API-07, API-08
- **Priority:** P1
- **Technique:** Negative Testing
- **Steps:**
  1. Send DELETE `/contacts/{id}` without Authorization header.
  2. Inspect response.
- **Expected Result:** API should reject the request.

### TC-API-004 — Verify password is not returned in login response

- **Requirement:** NFR-04
- **Priority:** P1
- **Technique:** Security Testing
- **Steps:**
  1. Send a valid login request.
  2. Inspect response body.
  3. Check whether the password value is present.
- **Expected Result:** Password must not be exposed in the response body.

### TC-API-005 — Verify contact response does not expose password

- **Requirement:** NFR-04
- **Priority:** P1
- **Technique:** Security Testing
- **Steps:**
  1. Retrieve contacts using a valid token.
  2. Inspect response fields.
- **Expected Result:** User password must not appear in contact response data.

### TC-API-006 — Verify updated contact data

- **Requirement:** API-06, NFR-10
- **Priority:** P1
- **Technique:** State Transition
- **Steps:**
  1. Update an existing contact.
  2. Retrieve that contact.
  3. Compare saved data with the update request.
- **Expected Result:** Response should reflect the saved update behavior.

### TC-API-007 — Verify login API with invalid credentials

- **Requirement:** API-01, API-03
- **Priority:** P1
- **Technique:** Decision Table
- **Steps:**
  1. Send login request with invalid credentials.
  2. Inspect response status and body.
- **Expected Result:** API should reject invalid credentials.

### TC-API-008 — Verify unauthorized contact retrieval

- **Requirement:** API-04, API-08
- **Priority:** P1
- **Technique:** Negative Testing
- **Steps:**
  1. Send GET `/contacts` without token.
  2. Inspect response.
- **Expected Result:** API should reject unauthorized retrieval.

## 11. Cross-Browser and Quality Test Cases

### TC-QUALITY-001 — Verify login in supported browsers

- **Requirement:** NFR-08
- **Priority:** P3
- **Technique:** Compatibility Testing
- **Steps:**
  1. Open application in Chromium.
  2. Repeat in Firefox.
  3. Repeat in WebKit.
  4. Execute valid login.
- **Expected Result:** Login should work consistently in supported browsers.

### TC-QUALITY-002 — Verify contact list page response time

- **Requirement:** NFR-01
- **Priority:** P3
- **Technique:** Performance Observation
- **Steps:**
  1. Open contact list under a normal network condition.
  2. Record page load time.
  3. Repeat several times.
- **Expected Result:** Record the measured time and compare it with an agreed performance threshold. The SRS currently does not define a numerical threshold.

### TC-QUALITY-003 — Verify API response time

- **Requirement:** NFR-02
- **Priority:** P3
- **Technique:** Performance Observation
- **Steps:**
  1. Send GET `/contacts` under normal test conditions.
  2. Record response time.
  3. Repeat several times.
- **Expected Result:** Record measurements and compare them with an agreed performance threshold.

### TC-QUALITY-004 — Verify basic accessibility

- **Requirement:** NFR-06, NFR-07
- **Priority:** P3
- **Technique:** Accessibility Testing
- **Steps:**
  1. Open login page.
  2. Run configured accessibility checks.
  3. Review violations.
  4. Repeat on contact list and contact form where configured.
- **Expected Result:** Record accessibility findings and severity. Do not claim compliance without evidence.

### TC-QUALITY-005 — Verify application handles invalid requests

- **Requirement:** NFR-09
- **Priority:** P2
- **Technique:** Negative Testing
- **Steps:**
  1. Send malformed or incomplete API requests.
  2. Inspect response status and body.
  3. Check whether the application remains available.
- **Expected Result:** Application should return an appropriate error response without unexpected crash.

## 12. Decision Table — Login

| Condition / Rule | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Valid email | Yes | Yes | No | No |
| Valid password | Yes | No | Yes | No |
| Expected result | Login success | Login failure | Login failure | Login failure |

## 13. Boundary Value Analysis — Password

The observed registration behavior indicates a minimum password length of 7 characters. Confirm the exact boundary with the application before treating it as a permanent requirement.

| Test | Password Length | Expected Result |
|---|---:|---|
| BVA-01 | 6 characters | Reject |
| BVA-02 | 7 characters | Accept if other fields are valid |
| BVA-03 | 8 characters | Accept if other fields are valid |

## 14. Equivalence Partitioning — Email

| Partition | Example | Expected Result |
|---|---|---|
| Valid email | user@example.com | Accept |
| Missing @ | userexample.com | Reject |
| Missing domain | user@ | Reject |
| Empty value | Empty | Reject where required |
| Invalid format | invalid-email | Reject |

## 15. Execution Result Template

| Test Case ID | Actual Result | Status | Evidence | Defect ID |
|---|---|---|---|---|
| TC-AUTH-001 | To be executed | Not Run | Pending | N/A |
| TC-CREATE-001 | To be executed | Not Run | Pending | N/A |
| TC-UPDATE-001 | To be executed | Not Run | Pending | N/A |
| TC-DELETE-001 | To be executed | Not Run | Pending | N/A |

## 16. Test Case Summary

| Category | Test Case Count |
|---|---:|
| Registration | 7 |
| Login and Authentication | 10 |
| Contact List and Retrieval | 3 |
| Contact Creation | 10 |
| Contact Update | 5 |
| Contact Deletion | 3 |
| Form Cancellation | 2 |
| API Security and Data Integrity | 8 |
| Cross-Browser and Quality | 5 |
| **Total** | **53** |

## 17. Notes

- Test cases must be executed before assigning Pass or Fail.
- Actual results and evidence should be recorded after execution.
- Test data should be isolated where possible.
- Passwords and tokens must not be committed to GitHub.
- Any unexpected behavior should be investigated and documented as a defect.
- Test cases may be updated when requirements or application behavior change.

**Document Status:** Draft for execution.