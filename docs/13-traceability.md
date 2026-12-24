# 13 — Requirements Traceability Matrix (RTM)

## 1. Purpose

This document maps the Software Requirements Specification (SRS) requirements to test scenarios, automated test files, and execution status.

## 2. Status Definitions

- **Covered:** A related test exists and has been executed successfully.
- **Partial:** Some aspects are tested, but complete requirement coverage is not established.
- **Not Verified:** No sufficient execution evidence is available.
- **N/A:** Not directly applicable to the current automated test scope.

## 3. Functional Requirements Traceability

| Requirement ID | Feature | Related Test File(s) | Status |
|---|---|---|---|
| FR-01 | User registration | registration-page.spec.js, registration-validation.spec.js | Covered |
| FR-02 | Registration name fields | registration-validation.spec.js | Partial |
| FR-03 | Registration email validation | registration-invalid-email.spec.js | Covered |
| FR-04 | Registration password | registration-password-validation.spec.js | Covered |
| FR-05 | Registration validation | registration-validation.spec.js | Covered |
| FR-06 | Login using email/password | login.spec.js, login-pom.spec.js | Covered |
| FR-07 | Valid user authentication | login.spec.js | Covered |
| FR-08 | Invalid login rejection | login-validation.spec.js | Covered |
| FR-09 | Login error message | login-validation.spec.js | Covered |
| FR-10 | Protect contact operations | logout.spec.js, negative-api.spec.js | Covered |
| FR-11 | Display contact list | contact-list.spec.js | Covered |
| FR-12 | Open contact creation form | contact-form.spec.js, create-contact.spec.js | Covered |
| FR-13 | Contact first and last name | contact-firstname-validation.spec.js, contact-lastname-validation.spec.js | Covered |
| FR-14 | Contact birthdate | contact-validation.spec.js | Covered |
| FR-15 | Contact email | contact-email-validation.spec.js | Covered |
| FR-16 | Contact phone | contact-validation.spec.js | Covered |
| FR-17 | Contact address fields | contact-form.spec.js | Partial |
| FR-18 | Required contact validation | contact-validation.spec.js | Covered |
| FR-19 | Create new contact | create-contact.spec.js, create-contact-pom.spec.js | Covered |
| FR-20 | View contact details | contact-details.spec.js | Covered |
| FR-21 | Edit existing contact | edit-contact-page.spec.js, update-contact.spec.js | Covered |
| FR-22 | Save updated contact | update-contact.spec.js | Covered |
| FR-23 | Delete existing contact | delete-contact.spec.js | Covered |
| FR-24 | Updated contact list | contact-list.spec.js, create-contact.spec.js, update-contact.spec.js, delete-contact.spec.js | Partial |
| FR-25 | Cancel create/edit | cancel-contact.spec.js, cancel-edit-contact.spec.js | Covered |

## 4. API Requirements Traceability

| Requirement ID | API Feature | Related Test File(s) | Status |
|---|---|---|---|
| API-01 | Login API | login.spec.js | Covered |
| API-02 | Authentication token | login.spec.js | Covered |
| API-03 | Invalid login credentials | negative-api.spec.js | Covered |
| API-04 | Retrieve contacts | contacts.spec.js | Covered |
| API-05 | Create contact | create-contact.spec.js | Covered |
| API-06 | Update contact | update-contact.spec.js | Covered |
| API-07 | Delete contact | delete-contact.spec.js | Covered |
| API-08 | Unauthorized requests | contacts.spec.js, negative-api.spec.js | Covered |

## 5. Non-Functional Requirements Traceability

| Requirement ID | Category | Related Evidence | Status |
|---|---|---|---|
| NFR-01 | UI Performance | No measured response-time evidence recorded | Not Verified |
| NFR-02 | API Performance | No measured API response-time evidence recorded | Not Verified |
| NFR-03 | Unauthorized access protection | contacts.spec.js, logout.spec.js | Covered |
| NFR-04 | Password protection in API responses | Requires explicit response inspection evidence | Not Verified |
| NFR-05 | Authentication token protection | contacts.spec.js, negative-api.spec.js | Covered |
| NFR-06 | Usability | UI functional tests | Partial |
| NFR-07 | Validation and error messages | login-validation.spec.js, contact-validation.spec.js | Covered |
| NFR-08 | Browser compatibility | Cross-browser execution evidence required | Partial |
| NFR-09 | Invalid request handling | contact-validation.spec.js, negative-api.spec.js | Covered |
| NFR-10 | Contact data accuracy | create-contact.spec.js, update-contact.spec.js, delete-contact.spec.js | Covered |

## 6. Execution Summary

| Item | Result |
|---|---:|
| UI automated tests | 25 |
| API automated tests | 20 |
| Total automated tests | 45 |
| Full suite executions | 3 |
| Total successful executions | 135 |
| Reported failures | 0 |

Execution details are documented in `docs/evidence/execution-summary.md`.

## 7. Coverage Limitations

1. The SRS does not currently assign an explicit P1/P2/P3 priority to each requirement.
2. Some requirements have only partial evidence.
3. Performance requirements need measurable response-time testing.
4. Cross-browser compatibility needs separate execution evidence.
5. Password exposure and complete data accuracy need additional verification.

Therefore, this RTM does not claim 100% verified requirement coverage.

## 8. Conclusion

The RTM connects the project's SRS requirements with available UI and API automated tests.

The project contains 45 automated tests, and three full-suite executions were reported with 135 successful test executions.

Some non-functional requirements and partial functional areas still require additional evidence. This document records the current traceability status honestly and identifies remaining verification work.