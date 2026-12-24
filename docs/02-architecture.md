# Contact List App — System Architecture

## 1. System Overview

The Contact List App is a web-based contact management application.

Users can:
- Register a new account.
- Log in using email and password.
- View their contact list.
- Create new contacts.
- View individual contact details.
- Update existing contacts.
- Delete contacts.

The application consists of a browser-based User Interface (UI) and a REST API.

## 2. Technology and Architecture

| Component | Technology |
|---|---|
| Application Type | Web Application |
| Frontend | Browser-based UI |
| Backend Interface | REST API |
| API Base URL | https://thinking-tester-contact-list.herokuapp.com |
| Automation Framework | Playwright |
| Programming Language | JavaScript |
| Test Framework | @playwright/test |
| CI/CD | GitHub Actions |
| Authentication | Bearer Token |
| Test Data | User-created test data |

Backend framework, database technology, and internal hosting architecture: [verify].

## 3. System Context Diagram

The following diagram represents the high-level interaction between the user, web application, REST API, and data storage.

```text
+----------------------+
|         User         |
+----------------------+
           |
           | User Actions
           v
+----------------------+
|  Contact List Web UI |
+----------------------+
           |
           | HTTP Requests
           v
+----------------------+
|      REST API        |
+----------------------+
           |
           | Data Operations
           v
+----------------------+
|     Data Storage     |
+----------------------+
```

Note: The internal database and backend implementation have not been independently verified.

## 4. Main Application Modules

| Module | Description | Related SRS |
|---|---|---|
| Registration | Create a new user account | FR-01 to FR-05 |
| Login | Authenticate an existing user | FR-06 to FR-10 |
| Contact List | View saved contacts | FR-11 |
| Create Contact | Add a new contact | FR-12 to FR-19 |
| View Contact Details | View individual contact details | FR-20 |
| Update Contact | Edit contact information | FR-21, FR-22 |
| Delete Contact | Remove a contact | FR-23, FR-24 |
| Cancel Operation | Cancel contact creation or editing | FR-25 |

Note: Requirement ID mappings should be checked against the exact requirement descriptions in docs/01-srs.md.

## 5. API Endpoint Inventory

The following endpoints were identified through manual API testing and available project information.

| Method | Endpoint | Purpose | Related SRS |
|---|---|---|---|
| POST | /users | Register a new user | FR-01 to FR-05 |
| POST | /users/login | Authenticate user | FR-06 to FR-10 |
| GET | /contacts | Retrieve contact list | FR-11 |
| POST | /contacts | Create a contact | FR-12 to FR-19 |
| GET | /contacts/{id} | Retrieve contact details | FR-20 [verify] |
| PUT | /contacts/{id} | Update a contact | FR-21, FR-22 |
| DELETE | /contacts/{id} | Delete a contact | FR-23, FR-24 |

### API Verification Notes

- POST /users was verified during registration testing.
- POST /users/login was verified and returned an authentication token.
- GET /contacts was verified during contact retrieval testing.
- POST /contacts was verified during contact creation testing.
- Update and Delete operations were tested using contact-specific API requests in Postman.
- The exact request URL format and contact ID parameter should be confirmed against the API documentation.
- GET /contacts/{id} requires further verification.
- The complete API endpoint inventory must be checked against the available Postman documentation.

## 6. Authentication Flow

1. User opens the Login page.
2. User submits an email address and password.
3. The application sends a POST request to /users/login.
4. The API validates the supplied credentials.
5. If credentials are valid, the API returns an authentication token.
6. The client uses the token as a Bearer token for protected contact operations.
7. Requests without valid authentication return HTTP 401 Unauthorized.

### Authentication Test Observations

| Scenario | Observed Result |
|---|---|
| Valid login credentials | HTTP 200 OK and authentication token |
| Invalid login credentials | Login rejected |
| Request without authentication token | HTTP 401 Unauthorized |

Token expiration and refresh behaviour: [verify].

Token storage mechanism in the application: [verify].

## 7. Test Seams and Interfaces

The following interfaces represent the main testing points of the application.

| Interface ID | Interface / Module | Testing Method | Related SRS |
|---|---|---|---|
| IF-01 | User Registration | UI and API | FR-01 to FR-05 |
| IF-02 | User Login | UI and API | FR-06 to FR-10 |
| IF-03 | Retrieve Contact List | UI and API | FR-11 |
| IF-04 | Create Contact | UI and API | FR-12 to FR-19 |
| IF-05 | View Contact Details | UI | FR-20 |
| IF-06 | Update Contact | UI and API | FR-21, FR-22 |
| IF-07 | Delete Contact | UI and API | FR-23, FR-24 |
| IF-08 | Cancel Contact Operation | UI | FR-25 |

## 8. Testability Risks

| Risk ID | Testability Risk | Potential Impact |
|---|---|---|
| R-01 | Application database may be periodically purged | Test data may disappear and tests may become unstable |
| R-02 | Shared test data may affect test results | Tests may produce inconsistent results |
| R-03 | Authentication token may expire | API test execution may fail |
| R-04 | External application availability may change | Automated test execution may be interrupted |
| R-05 | Backend implementation details are not fully documented | Limited visibility into internal system behaviour |
| R-06 | API endpoint documentation may be incomplete | Incorrect endpoint assumptions may affect API tests |

## 9. Architecture Assumptions and Open Questions

The following items require further investigation:

- Backend framework: [verify]
- Database technology: [verify]
- Complete API endpoint inventory: [verify]
- Registration API request and response schema: [verify]
- Contact retrieval by individual ID: [verify]
- Token expiration and refresh behaviour: [verify]
- Authentication token storage mechanism: [verify]
- Internal backend and database architecture: [verify]

## 10. References

- Application: https://thinking-tester-contact-list.herokuapp.com
- API Base URL: https://thinking-tester-contact-list.herokuapp.com
- Software Requirements Specification: docs/01-srs.md
- Feature Inventory: docs/evidence/feature-inventory.md
- API Automation Tests: tests/api/
- UI Automation Tests: tests/ui/
- Test Framework: Playwright with JavaScript
- CI Platform: GitHub Actions