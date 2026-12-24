# Contact List App — QA Strategy v2

## 1. Document Information

| Item | Details |
|---|---|
| Project | Contact List App |
| Document | QA Strategy v2 |
| Version | 2.0 |
| Application Type | Web Application + REST API |
| Testing Approach | Risk-Based Testing |
| Automation Tool | Playwright |
| API Testing Tool | Playwright API / Postman |
| Review Status | AI-assisted review; human decisions documented |

## 2. QA Objectives

The objectives of this QA strategy are to:

- Verify that users can register and log in successfully.
- Verify authentication and authorization for protected contact operations.
- Validate contact creation, viewing, updating, and deletion.
- Verify API request and response behavior.
- Detect functional, validation, security, and usability issues.
- Maintain traceability between SRS requirements and test cases.
- Execute automated tests consistently through local execution and CI.

## 3. Requirement Priority Classification

The original SRS does not assign individual P1, P2, or P3 priorities. The following priorities are provisional QA-assigned priorities based on business impact and risk.

| Priority | Meaning | Requirement Examples |
|---|---|---|
| P1 | Critical business functionality or access control | FR-06 to FR-10, FR-11, FR-19, FR-21 to FR-24, API-01 to API-08 |
| P2 | Important supporting functionality and validation | FR-01 to FR-05, FR-12 to FR-18, FR-20, FR-25 |
| P3 | Usability, compatibility, and lower-risk quality attributes | NFR-01, NFR-02, NFR-06, NFR-07, NFR-08 |

NFR-03, NFR-04, NFR-05, and NFR-09 are treated as high-risk quality requirements and receive P1 security or reliability testing attention.

These priorities are QA decisions and should be reviewed with the project owner.

## 4. Risk Assessment

Risk Score = Impact × Likelihood.

Scale:
- Impact: 1 (Low) to 5 (Critical)
- Likelihood: 1 (Rare) to 5 (Very Likely)

| Risk ID | Risk Description | Related SRS | Impact | Likelihood | Score | Priority | Mitigation |
|---|---|---|---:|---:|---:|---|---|
| R-01 | Unauthorized users may access contact data | FR-10, API-08, NFR-03, NFR-05 | 5 | 3 | 15 | P1 | Test missing and invalid authentication |
| R-02 | Login may fail for valid credentials | FR-06, FR-07, API-01, API-02 | 5 | 3 | 15 | Positive and negative login tests |
| R-03 | Contact creation may save incomplete or invalid data | FR-13 to FR-19, API-05 | 4 | 4 | 16 | Required-field and boundary validation |
| R-04 | Contact update may overwrite or lose existing information | FR-21, FR-22, API-06, NFR-10 | 4 | 3 | 12 | Verify updated and unchanged fields |
| R-05 | Contact deletion may remove the wrong record | FR-23, FR-24, API-07 | 5 | 2 | 10 | Verify target ID and list after deletion |
| R-06 | API validation may accept invalid data | FR-18, API-05, API-06, NFR-09 | 4 | 4 | 16 | Test invalid email, phone, and birthdate |
| R-07 | Password or authentication information may be exposed | NFR-04, NFR-05 | 5 | 2 | 10 | Inspect API responses and authentication handling |
| R-08 | Application may behave differently across browsers | NFR-08 | 3 | 3 | 9 | Cross-browser execution |
| R-09 | Application response may be too slow | NFR-01, NFR-02 | 3 | 3 | 9 | Measure response time under a defined test environment |
| R-10 | Error messages may be unclear to users | FR-09, NFR-07 | 2 | 3 | 6 | Review validation and authentication messages |

Risk scores are planning estimates, not measured production statistics.

## 5. Testing Scope

### 5.1 In Scope

- User registration.
- Login and logout.
- Authentication and authorization.
- Contact list retrieval.
- Contact creation.
- Contact details retrieval.
- Contact update.
- Contact deletion.
- Required-field and format validation.
- API response status and response body validation.
- Negative and unauthorized API requests.
- Basic browser compatibility.
- Basic accessibility checks.
- Automated UI and API regression tests.

### 5.2 Out of Scope

- Production load and stress testing.
- Formal penetration testing.
- Database administration and direct database testing.
- Third-party infrastructure testing.
- Mobile native application testing.

## 6. Test Approach and Test Mix

| Test Type | Purpose | Planned Coverage |
|---|---|---|
| Functional UI | Verify user-facing features | Registration, login, contact CRUD |
| API Testing | Verify REST API behavior | Login, contacts CRUD, validation |
| Negative Testing | Verify invalid input handling | Missing fields, invalid formats, wrong credentials |
| Security Testing | Verify basic access protection | Missing token, invalid token, protected endpoints |
| End-to-End Testing | Verify complete user workflows | Login → Create → Update → Delete |
| Data Integrity | Verify contact information consistency | Create, retrieve, update, and delete |
| Cross-Browser | Verify supported browser behavior | Chromium, Firefox, WebKit where available |
| Accessibility | Identify basic accessibility issues | Automated axe checks where configured |

### 6.1 Automation Targets

The assignment target is:

- At least 25 automated UI tests.
- At least 20 automated API tests.
- End-to-end workflow coverage.
- Data isolation between tests.
- Accessibility checks.
- P1 UI tests executed in Chromium, Firefox, and WebKit.
- Full automated suite executed three times.

Current automation counts must be reported separately from these targets. A target must not be described as completed until the corresponding tests have been implemented and executed.

## 7. Test Environment and Test Data

### Environment

- Application: Contact List App
- API Base URL: `https://thinking-tester-contact-list.herokuapp.com`
- Automation: Playwright
- Language: JavaScript
- Runtime: Node.js
- Browser: Chromium, Firefox, WebKit
- CI: GitHub Actions

### Test Data Rules

- Use environment variables for test credentials.
- Do not commit `.env` or authentication tokens.
- Generate unique email addresses for registration tests.
- Create test contacts using unique test data.
- Avoid depending on records created by another test.
- Clean up created test records after execution where possible.

## 8. Entry Criteria

Testing may begin when:

1. Application URL is accessible.
2. Required test environment variables are configured.
3. Playwright dependencies are installed.
4. Test files and configuration are available.
5. Test accounts are available.
6. Basic application workflows can be accessed.
7. No unresolved environment issue blocks all test execution.

## 9. Exit Criteria

The testing cycle may be considered complete when:

1. At least 25 UI tests and 20 API tests are implemented.
2. All planned P1 test cases have been executed.
3. All P1 test cases pass, or remaining failures have documented approval and risk acceptance.
4. P1 requirements have traceable test cases and execution results.
5. The full automated suite has been executed three times.
6. Results from all three executions are documented.
7. All identified defects have a recorded severity, priority, and status.
8. No unresolved critical or high-risk defect remains without documented acceptance.
9. CI execution results are recorded.
10. A final test summary report is prepared.

## 10. Requirement Traceability

| Requirement Group | Coverage Approach | Priority |
|---|---|---|
| FR-01 to FR-05 | Registration and input validation | P2 |
| FR-06 to FR-10 | Login and authentication protection | P1 |
| FR-11 to FR-12 | Contact list and creation form | P1/P2 |
| FR-13 to FR-18 | Contact input and validation | P2 |
| FR-19 to FR-20 | Contact creation and details | P1 |
| FR-21 to FR-24 | Update, delete, and list consistency | P1 |
| FR-25 | Cancel creation and editing | P2 |
| API-01 to API-08 | API authentication and contact operations | P1 |
| NFR-01 to NFR-10 | Performance, security, usability, compatibility, reliability, and data integrity | Risk-based |

A detailed requirement-to-test-case mapping will be maintained in the traceability matrix.

## 11. AI Review Findings — STRATEGY-R1

| Finding ID | Review Finding | Decision | Reason |
|---|---|---|---|
| STRATEGY-R1-01 | Original SRS does not define individual requirement priorities | Accepted | QA priorities are added provisionally |
| STRATEGY-R1-02 | Risk scores need a defined scoring method | Accepted | Impact × Likelihood is documented |
| STRATEGY-R1-03 | Security risks need higher testing attention | Accepted | Authentication protects user contact data |
| STRATEGY-R1-04 | UI and API automation targets should be measurable | Accepted | Explicit test counts are documented |
| STRATEGY-R1-05 | Entry criteria should be defined | Accepted | Prevents testing in an unusable environment |
| STRATEGY-R1-06 | Exit criteria should be measurable | Accepted | Provides objective completion conditions |
| STRATEGY-R1-07 | Cross-browser testing should be included | Accepted | NFR-08 identifies supported browsers |
| STRATEGY-R1-08 | Accessibility testing should be included | Accepted | Adds quality coverage beyond basic functionality |
| STRATEGY-R1-09 | Performance thresholds are missing from the SRS | Accepted | Actual response-time limits require stakeholder agreement |
| STRATEGY-R1-10 | All planned test targets should be reported as completed | Rejected | A target is not evidence of implementation or execution |

## 12. Limitations and Open Questions

- The SRS does not define measurable performance thresholds.
- The SRS does not assign individual priorities.
- The actual database schema is not directly verified.
- Full penetration testing is outside this project's scope.
- Browser coverage depends on the available execution environment.
- Accessibility coverage depends on the configured automated checks.

These limitations should be reviewed before final sign-off.

## 13. Strategy Approval

This QA Strategy v2 defines a risk-based approach for testing the Contact List App.

The strategy will be updated if new requirements, risks, or test results change the testing scope or priorities.

**Document Status:** Draft for project review.