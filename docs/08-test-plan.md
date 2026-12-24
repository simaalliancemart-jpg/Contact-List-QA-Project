# Contact List App — Test Plan

## 1. Document Information

| Item | Details |
|---|---|
| Project | Contact List App |
| Document | Test Plan |
| Version | 1.0 |
| Test Type | Manual and Automated Testing |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| API Tool | Postman / Playwright API |
| Status | Draft |

## 2. Introduction

This Test Plan describes the testing activities for the Contact List App.

The application allows users to register, log in, and manage personal contacts through a web interface and REST API.

The purpose of this plan is to define the testing scope, approach, environment, resources, schedule, and completion criteria.

## 3. Test Objectives

The main objectives are:

1. Verify user registration and login.
2. Verify authentication and authorization.
3. Verify contact creation, retrieval, updating, and deletion.
4. Validate required fields and invalid input.
5. Verify API status codes and response data.
6. Identify functional and security-related defects.
7. Verify data consistency after contact operations.
8. Execute automated regression tests.
9. Record test results and defects.
10. Maintain requirement traceability.

## 4. Test Scope

### 4.1 In Scope

- User registration.
- Valid and invalid login.
- Authentication token handling.
- Unauthorized API requests.
- Contact list retrieval.
- Contact creation.
- Contact details retrieval.
- Contact updating.
- Contact deletion.
- Input validation.
- API positive and negative scenarios.
- End-to-end contact management.
- Basic accessibility checks.
- Browser compatibility testing.

### 4.2 Out of Scope

- Production load and stress testing.
- Formal penetration testing.
- Direct database testing.
- Third-party service testing.
- Native mobile application testing.

## 5. Test Items and Features

| Feature ID | Feature | Related Requirements |
|---|---|---|
| TI-01 | Registration | FR-01 to FR-05 |
| TI-02 | Login | FR-06 to FR-09 |
| TI-03 | Authentication | FR-10, API-01 to API-03 |
| TI-04 | Contact List | FR-11, API-04 |
| TI-05 | Create Contact | FR-12 to FR-19, API-05 |
| TI-06 | View Contact | FR-20 |
| TI-07 | Update Contact | FR-21 to FR-22, API-06 |
| TI-08 | Delete Contact | FR-23 to FR-24, API-07 |
| TI-09 | Authorization | API-08, NFR-03, NFR-05 |
| TI-10 | Quality Attributes | NFR-01 to NFR-10 |

## 6. Test Types and Techniques

### 6.1 Functional Testing

Verify that each application feature works according to its requirements.

### 6.2 API Testing

Verify API endpoints, request payloads, authentication, response status codes, and response data.

### 6.3 Negative Testing

Verify behavior with invalid credentials, missing fields, invalid formats, and unauthorized requests.

### 6.4 Boundary Value Analysis

Test values around validation boundaries, such as password minimum length and date or text field limits where defined.

### 6.5 Equivalence Partitioning

Divide input data into valid and invalid groups to reduce unnecessary test cases.

### 6.6 Decision Table Testing

Test combinations of login inputs, including valid and invalid email/password combinations.

### 6.7 State Transition Testing

Verify application behavior when moving between logged-out, logged-in, and logged-out-again states.

### 6.8 End-to-End Testing

Verify complete workflows such as login → create contact → update contact → delete contact.

### 6.9 Cross-Browser Testing

Run critical UI scenarios in Chromium, Firefox, and WebKit where supported.

### 6.10 Accessibility Testing

Run automated accessibility checks on selected application pages where configured.

## 7. Test Environment

| Item | Configuration |
|---|---|
| Application | Contact List App |
| Application URL | https://thinking-tester-contact-list.herokuapp.com |
| API Base URL | https://thinking-tester-contact-list.herokuapp.com |
| Operating System | Windows 11 |
| Runtime | Node.js |
| Language | JavaScript |
| Automation Framework | Playwright |
| Browsers | Chromium, Firefox, WebKit |
| API Testing | Postman and Playwright API |
| Version Control | Git and GitHub |
| CI | GitHub Actions |

## 8. Test Data Management

- Use valid and invalid test accounts.
- Use unique email addresses for registration tests.
- Use separate contact data for create, update, and delete tests.
- Store credentials in environment variables.
- Keep `.env` and authentication tokens out of Git.
- Avoid sharing test data between parallel tests.
- Clean up created test records when possible.
- Do not use real personal contact information.

## 9. Test Execution Approach

Testing will follow these steps:

1. Review requirements and acceptance criteria.
2. Identify test scenarios.
3. Design test cases using EP, BVA, decision tables, and state transitions.
4. Prepare test data.
5. Execute manual UI and API checks.
6. Implement automated UI and API tests.
7. Execute positive and negative test cases.
8. Record actual results and defects.
9. Re-test fixed defects.
10. Execute regression tests.
11. Generate test reports.
12. Update requirement traceability.

## 10. Test Deliverables

| Deliverable | Description |
|---|---|
| SRS | Software requirements |
| QA Strategy | Risk-based QA approach |
| Test Plan | Testing activities and scope |
| Test Scenarios | Given/When/Then scenarios |
| Test Cases | Detailed test cases |
| API Collection | API requests and assertions |
| Automation Scripts | UI and API automated tests |
| Bug Reports | Identified defects |
| Execution Reports | Test results |
| Traceability Matrix | Requirement-to-test mapping |
| Final Test Summary | Overall testing outcome |

## 11. Entry Criteria

Testing can begin when:

- Application is accessible.
- Requirements are available for review.
- Test environment is configured.
- Required test credentials are available.
- Playwright dependencies are installed.
- Test data is prepared.
- No blocking environment issue prevents execution.

## 12. Exit Criteria

Testing can be considered complete when:

- Planned test cases have been executed.
- Assignment targets of 25 UI and 20 API automated tests are achieved.
- P1 test cases have been executed and results recorded.
- P1 requirements have complete test traceability.
- Full automated suite has been executed three times.
- Defects have documented severity, priority, and status.
- Critical unresolved defects are addressed or formally accepted.
- CI results are documented.
- Final test summary is prepared.

These are completion targets, not claims that all activities have already been completed.

## 13. Defect Management

Each defect report should contain:

- Bug ID
- Title
- Description
- Preconditions
- Steps to reproduce
- Expected result
- Actual result
- Severity
- Priority
- Environment
- Evidence
- Status

Defects will be tracked and reviewed before final reporting.

## 14. Risks and Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Application unavailable | Test execution blocked | Retry later and record environment issue |
| Invalid or expired token | API tests fail | Obtain a fresh token using login |
| Shared test data | Unstable test results | Use unique test data |
| Browser installation issue | Cross-browser tests blocked | Verify browser dependencies |
| CI secret misconfiguration | CI execution fails | Verify secret names without exposing values |
| Incomplete requirements | Coverage gaps | Record assumptions and open questions |
| API behavior changes | Existing tests fail | Review responses and update tests with evidence |

## 15. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Engineer | Requirement review, test design, execution, and reporting |
| Developer / Application Owner | Application implementation and defect fixes |
| QA Reviewer | Review test artifacts and findings |
| AI Assistant | Support test design, review, and documentation |

This is an individual QA practice project. Roles describe responsibilities and do not imply that separate team members are assigned.

## 16. Test Schedule

| Phase | Activity | Status |
|---|---|---|
| Phase 1 | Requirement and architecture review | Completed / In progress |
| Phase 2 | Test strategy and test plan | In progress |
| Phase 3 | Test scenario and test case design | Planned |
| Phase 4 | UI and API automation | In progress |
| Phase 5 | Test execution and defect reporting | In progress |
| Phase 6 | Regression and CI verification | Planned |
| Phase 7 | Traceability and final report | Planned |

Actual completion status must be updated based on project evidence.

## 17. Approval

This Test Plan defines the planned testing activities for the Contact List App.

The plan may be updated when requirements, risks, or test results change.

**Document Status:** Draft for review.