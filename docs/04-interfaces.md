# 04 — Interface Specifications

## 1. Purpose

This document describes the API interfaces of the Contact List Application.

It defines the known API operations, request formats, observed responses, authentication requirements, error cases, and contract test ideas.

**API Base URL:**

`https://thinking-tester-contact-list.herokuapp.com`

Specifications are based on observed API operations. Behavior that has not been verified is marked `[verify]`.

## 2. Interface Summary

| Interface ID | Interface Name | HTTP Method | Endpoint | Authentication |
|---|---|---|---|---|
| IF-01 | User Registration | POST | `/users` | No |
| IF-02 | User Login | POST | `/users/login` | No |
| IF-03 | Get Contact List | GET | `/contacts` | Yes |
| IF-04 | Create Contact | POST | `/contacts` | Yes |
| IF-05 | Get Contact Details | GET | `/contacts/{id}` | Yes |
| IF-06 | Update Contact | PUT | `/contacts/{id}` | Yes |
| IF-07 | Delete Contact | DELETE | `/contacts/{id}` | Yes |
| IF-08 | Cancel Contact Form | N/A | UI operation | No API request expected |

**Endpoint verification note:** Contact details, update, and delete endpoints were confirmed using Chrome DevTools Network inspection.

---

## 3. Interface Specifications

### IF-01 — User Registration

**Purpose:** Create a new user account.

| Property | Specification |
|---|---|
| Method | POST |
| Endpoint | `/users` |
| Authentication | Not required |
| Related SRS | FR-01 to FR-05 |

**Request Body:**

```json
{
  "firstName": "Test",
  "lastName": "User",
  "email": "test.user@example.com",
  "password": "TestPassword123"
}
```

**Expected Success Response:**

- HTTP Status: `201 Created` [verify]
- A successful registration response is returned.
- The response may include user information.

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Missing first name | Validation error |
| Missing last name | Validation error |
| Missing email | Validation error |
| Invalid email format | Validation error |
| Missing password | Validation error |
| Password below minimum length | Validation error |
| Duplicate email | Error response [verify] |

**Contract Test Ideas:**

1. Verify successful registration with valid data.
2. Verify required field validation.
3. Verify invalid email validation.
4. Verify short password validation.
5. Verify duplicate email behavior [verify].

### IF-02 — User Login

**Purpose:** Authenticate an existing user and receive an authentication token.

| Property | Specification |
|---|---|
| Method | POST |
| Endpoint | `/users/login` |
| Authentication | Not required |
| Related SRS | FR-06 to FR-10 |

**Request Body:**

```json
{
  "email": "test.user@example.com",
  "password": "TestPassword123"
}
```

**Observed Success Response:**

- HTTP Status: `200 OK`
- Authentication token is returned.

**Example Response Structure:**

```json
{
  "token": "<authentication-token>"
}
```

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Incorrect email | Authentication error |
| Incorrect password | Authentication error |
| Missing email | Validation error [verify] |
| Missing password | Validation error |
| Invalid request body | Error response [verify] |

**Contract Test Ideas:**

1. Verify login with valid credentials.
2. Verify login with incorrect credentials.
3. Verify missing password validation.
4. Verify token is returned after successful login.

### IF-03 — Get Contact List

**Purpose:** Retrieve contacts belonging to the authenticated user.

| Property | Specification |
|---|---|
| Method | GET |
| Endpoint | `/contacts` |
| Authentication | Required |
| Related SRS | FR-11 |

**Request Headers:**

```http
Authorization: Bearer <authentication-token>
```

**Request Body:** None.

**Observed Success Response:**

- HTTP Status: `200 OK`
- Response format: JSON Array.
- Contact records are returned.
- Observed contact fields include `_id`, `firstName`, `lastName`, `birthdate`, `email`, `phone`, `street1`, `street2`, `city`, `stateProvince`, `postalCode`, `country`, `owner`, and `__v`.

**Authentication Observation:**

- Authorization header was present in the request.
- Bearer token was used.

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Missing authentication token | `401 Unauthorized` |
| Invalid token | Authentication error [verify] |
| Expired token | Authentication error [verify] |

**Contract Test Ideas:**

1. Verify contact list retrieval with a valid token.
2. Verify unauthenticated request is rejected.
3. Verify response is valid JSON.
4. Verify contact records contain expected fields.

### IF-04 — Create Contact

**Purpose:** Create a new contact for the authenticated user.

| Property | Specification |
|---|---|
| Method | POST |
| Endpoint | `/contacts` |
| Authentication | Required |
| Related SRS | FR-12 to FR-19 |

**Request Headers:**

```http
Authorization: Bearer <authentication-token>
Content-Type: application/json
```

**Observed Request Payload:**

```json
{
  "firstName": "mst",
  "lastName": "sima"
}
```

**Observed Success Response:**

- HTTP Status: `201 Created`
- A JSON object containing the created contact information was returned.
- Observed fields included `_id`, `firstName`, `lastName`, `owner`, and `__v`.

**Example Response Structure:**

```json
{
  "_id": "<contact-id>",
  "firstName": "mst",
  "lastName": "sima",
  "owner": "<owner-id>",
  "__v": 0
}
```

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Missing authentication token | Authentication error |
| Missing first name | `400 Bad Request` |
| Missing last name | `400 Bad Request` |
| Invalid email | `400 Bad Request` |
| Invalid phone | `400 Bad Request` |
| Invalid birthdate | `400 Bad Request` |

**Contract Test Ideas:**

1. Verify successful contact creation.
2. Verify missing first name validation.
3. Verify missing last name validation.
4. Verify invalid email validation.
5. Verify invalid phone validation.
6. Verify invalid birthdate validation.
7. Verify unauthorized contact creation is rejected.

### IF-05 — Get Contact Details

**Purpose:** Retrieve details of one selected contact.

| Property | Specification |
|---|---|
| Method | GET |
| Endpoint | `/contacts/{id}` |
| Authentication | Required |
| Related SRS | FR-20 |

**Request Headers:**

```http
Authorization: Bearer <authentication-token>
```

**Request Body:** None.

**Observed Success Response:**

- HTTP Status: `200 OK`
- The selected contact details were returned.
- The request was observed after selecting View Details in the application.

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Missing authentication token | Authentication error |
| Invalid contact ID | Error response [verify] |
| Non-existing contact ID | Error response [verify] |
| Access to another user's contact | Access denied [verify] |

**Contract Test Ideas:**

1. Retrieve an existing contact.
2. Verify response contains expected contact fields.
3. Verify behavior for an invalid contact ID.
4. Verify access control for another user's contact [verify].

### IF-06 — Update Contact

**Purpose:** Update an existing contact.

| Property | Specification |
|---|---|
| Method | PUT |
| Endpoint | `/contacts/{id}` |
| Authentication | Required |
| Related SRS | FR-21 to FR-22 |

**Request Headers:**

```http
Authorization: Bearer <authentication-token>
Content-Type: application/json
```

**Observed Request Payload:**

```json
{
  "firstName": "mstUpdated",
  "lastName": "sima"
}
```

**Observed Success Response:**

- HTTP Status: `200 OK`
- Updated contact information was returned.
- The response included `_id`, `firstName`, `lastName`, `owner`, and `__v`.
- Other contact fields that were not included in the observed request payload appeared as `null` in the response.

**Important Observation:**

The behavior of omitted fields requires further investigation to determine whether the application clears those fields during an update.

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Missing authentication token | Authentication error |
| Invalid contact ID | Error response [verify] |
| Invalid email format | Validation error [verify] |
| Invalid phone format | Validation error [verify] |
| Non-existing contact ID | Error response [verify] |

**Contract Test Ideas:**

1. Update an existing contact.
2. Verify updated values through a subsequent GET request.
3. Verify update without authentication is rejected.
4. Verify invalid field values are handled correctly.
5. Verify behavior when optional fields are omitted.

### IF-07 — Delete Contact

**Purpose:** Delete an existing contact.

| Property | Specification |
|---|---|
| Method | DELETE |
| Endpoint | `/contacts/{id}` |
| Authentication | Required |
| Related SRS | FR-23 to FR-24 |

**Request Headers:**

```http
Authorization: Bearer <authentication-token>
```

**Request Body:** None.

**Observed Success Response:**

- HTTP Status: `200 OK`
- Response message: `Contact deleted`

**Observed Persistence Check:**

- The Contact List was refreshed after deletion.
- The deleted contact was no longer displayed.

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Missing authentication token | Authentication error |
| Invalid contact ID | Error response [verify] |
| Non-existing contact ID | Error response [verify] |
| Access to another user's contact | Access denied [verify] |

**Contract Test Ideas:**

1. Delete an existing contact.
2. Verify successful deletion response.
3. Retrieve the contact list and confirm the deleted contact is absent.
4. Verify unauthenticated deletion is rejected.

### IF-08 — Cancel Contact Form

**Purpose:** Allow the user to leave the contact form without saving changes.

| Property | Specification |
|---|---|
| Interface Type | UI interaction |
| Method | N/A |
| Endpoint | No API request expected |
| Authentication | User must be logged in to access the contact form |
| Related SRS | FR-25 |

**Input:**

- User clicks the Cancel button.

**Expected Behavior:**

- The form is closed or the user returns to the previous page.
- Unsaved changes are not submitted.
- No contact creation or update request should be sent.

**Error Cases:**

| Scenario | Expected Result |
|---|---|
| Cancel an empty form | Return to previous page |
| Cancel after entering data | Unsaved data is discarded |
| Cancel during edit | Existing saved contact remains unchanged |

**Contract/UI Test Ideas:**

1. Verify cancel button navigation.
2. Verify cancel does not create a contact.
3. Verify cancel does not update an existing contact.

---

## 4. Common API Response and Error Handling

| HTTP Status | Meaning | Observed or Expected |
|---|---|---|
| 200 OK | Request successful | Observed for login, contact retrieval, update, and deletion |
| 201 Created | Resource created | Observed for contact creation |
| 400 Bad Request | Invalid input or validation failure | Observed during validation tests |
| 401 Unauthorized | Missing or invalid authentication | Observed for unauthenticated contact requests |
| 404 Not Found | Resource not found | [verify] |
| 500 Internal Server Error | Unexpected server error | [verify] |

**Note:** Status codes are described according to observed results or expected behavior. They are not claimed as verified unless explicitly marked as observed.

---

## 5. Authentication Contract

Contact-related API requests require an authentication token.

**Authentication Flow:**

1. Submit credentials to `POST /users/login`.
2. Receive the authentication token.
3. Store the token securely in the test runtime.
4. Send the token in the Authorization header.
5. Verify that requests without valid authentication are rejected.

Example:

```http
Authorization: Bearer <authentication-token>
```

**Security Rules:**

- Never commit real tokens to GitHub.
- Do not include real credentials in test reports.
- Use environment variables for credentials.
- Do not print sensitive authentication values in logs.

---

## 6. Interface-to-Requirement Traceability

| Interface ID | Related SRS Requirements |
|---|---|
| IF-01 | FR-01 to FR-05 |
| IF-02 | FR-06 to FR-10 |
| IF-03 | FR-11 |
| IF-04 | FR-12 to FR-19 |
| IF-05 | FR-20 |
| IF-06 | FR-21 to FR-22 |
| IF-07 | FR-23 to FR-24 |
| IF-08 | FR-25 |

---

## 7. Open Verification Items

| ID | Verification Item | Status |
|---|---|---|
| IF-V01 | Confirm exact GET contact-by-ID endpoint | Verified — GET `/contacts/{id}` returned 200 OK |
| IF-V02 | Confirm exact PUT endpoint and response status | Verified — PUT `/contacts/{id}` returned 200 OK |
| IF-V03 | Confirm exact DELETE endpoint and response status | Verified — DELETE `/contacts/{id}` returned 200 OK |
| IF-V04 | Confirm behavior for non-existing contact IDs | [verify] |
| IF-V05 | Confirm access control for another user's contact | [verify] |
| IF-V06 | Confirm token expiration behavior | [verify] |
| IF-V07 | Confirm duplicate email registration behavior | [verify] |

---

## 8. Conclusion

This document defines the known interfaces of the Contact List Application and provides a foundation for API contract testing.

The interface specifications cover registration, authentication, contact retrieval, contact creation, contact details, contact update, contact deletion, and the UI cancel operation.

Chrome DevTools verification confirmed the observed HTTP methods, response status codes, request payloads, response structures, authentication header presence, and logout route protection for the tested workflows.

Unverified behavior remains explicitly identified so that test design and execution can distinguish confirmed application behavior from assumptions.