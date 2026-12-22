# Test Plan Document

## Project Name: Contact List App

### 1. Introduction

#### 1.1 Purpose

The purpose of this Test Plan is to define the testing approach, scope, objectives, resources, and activities required to test the Contact List App.

This document describes how functional and API testing will be performed to verify that the application works as expected and meets the defined requirements.

#### 1.2 Project Overview

The Contact List App is a web-based application that allows users to register, log in, and manage their personal contacts.

Users can create, view, update, and delete contact information. The application also provides API endpoints to perform contact management operations.

#### 1.3 Testing Objectives

- Verify user registration and login functionality.
- Verify contact creation, viewing, updating, and deletion.
- Validate API responses and HTTP status codes.
- Verify authentication and authorization.
- Identify and report defects.
- Ensure the application meets the defined functional requirements.
- Automate UI and API test scenarios using Playwright.

### 2. Scope of Testing

#### 2.1 In Scope

The following features and functionalities are included in the testing scope:

**UI Testing:**
- User Registration
- User Login with valid credentials
- User Login with invalid credentials
- Contact List viewing
- Create New Contact
- Update Existing Contact
- Delete Existing Contact

**API Testing:**
- User Login API
- Get Contacts API
- Create Contact API
- Update Contact API
- Delete Contact API
- Unauthorized API access validation
- Invalid login validation
- API input validation

#### 2.2 Out of Scope

The following activities are not included in the current testing scope:

- Performance and Load Testing
- Security Penetration Testing
- Mobile Application Testing
- Cross-browser testing across multiple browsers
- Third-party service integration testing
- Database-level testing

### 3. Test Strategy

#### 3.1 Testing Approach

The project follows a combination of Manual Testing and Automation Testing.

**Manual Testing:**
- Explore application features manually.
- Verify registration and login functionality.
- Perform contact management operations.
- Validate API requests and responses using Postman.
- Check positive and negative test scenarios.

**Automation Testing:**
- Automate UI test scenarios using Playwright.
- Automate API test scenarios using Playwright APIRequest.
- Use assertions to verify expected results.
- Execute automated tests through Playwright Test Runner.
- Generate HTML test reports.

#### 3.2 Testing Types

The following testing types will be performed:

- Functional Testing
- UI Testing
- API Testing
- Positive Testing
- Negative Testing
- Regression Testing
- Authentication Testing

#### 3.3 Testing Tools

| Tool | Purpose |
|---|---|
| Playwright | UI and API Automation |
| Postman | Manual API Testing |
| Visual Studio Code | Code Editor |
| JavaScript | Automation Programming Language |
| Git and GitHub | Version Control |
| GitHub Actions | Continuous Integration (CI) |
| Chrome Browser | UI Testing |
| Markdown | Test Documentation |

### 4. Test Environment

#### 4.1 Hardware Environment

- Operating System: Windows 11
- Device: Desktop Computer
- Internet Connection: Required

#### 4.2 Software Environment

- Browser: Google Chrome
- Runtime Environment: Node.js
- Programming Language: JavaScript
- Automation Framework: Playwright
- API Testing Tool: Postman
- Code Editor: Visual Studio Code
- Version Control: Git and GitHub

#### 4.3 Application Environment

- Application Name: Contact List App
- Application URL: https://thinking-tester-contact-list.herokuapp.com
- API Base URL: https://thinking-tester-contact-list.herokuapp.com

#### 4.4 Test Execution Environment

- Local test execution using Playwright Test Runner.
- Automated test execution using GitHub Actions.
- HTML reports generated after test execution.

### 5. Test Deliverables

The following deliverables are prepared as part of this QA project:

1. Software Requirements Specification (SRS) Document.
2. Test Plan Document.
3. Manual API Testing Collection.
4. Automated API Test Scripts.
5. Automated UI Test Scripts.
6. Playwright HTML Test Report.
7. GitHub Actions CI Workflow.
8. Test Execution Evidence and Screenshots.
9. AI Usage Log.
10. AI Review Log.
11. GitHub Repository containing the QA project files.

#### 5.1 Expected Deliverables

- Documented test scenarios and test cases.
- Automated test execution results.
- Defect and validation findings.
- Test reports and supporting evidence.
- A structured and publicly accessible QA portfolio repository.

### 6. Entry and Exit Criteria

#### 6.1 Entry Criteria

Testing can begin when the following conditions are met:

- Application is accessible and available for testing.
- Test requirements and scope are defined.
- Test environment is properly configured.
- Required testing tools are installed.
- Valid test credentials are available.
- Test cases and test scenarios are prepared.

#### 6.2 Exit Criteria

Testing can be considered complete when the following conditions are met:

- All planned UI and API automated tests have been executed.
- All critical test scenarios have been verified.
- Test execution results are documented.
- Playwright HTML report is generated.
- No unresolved critical defects remain.
- Test evidence is collected and stored.
- Test documentation is completed.

### 7. Roles and Responsibilities

This is an individual QA project. The testing activities and project documentation are managed by a QA Engineer.

#### QA Engineer Responsibilities

- Analyze application requirements.
- Prepare the Test Plan and test scenarios.
- Perform manual UI and API testing.
- Design and execute automated UI tests.
- Design and execute automated API tests.
- Identify and document application defects.
- Maintain automation scripts.
- Generate and review test execution reports.
- Manage project files using Git and GitHub.
- Configure and monitor GitHub Actions CI workflow.
- Maintain project documentation and testing evidence.

### 8. Test Execution Schedule

The testing activities are organized into the following phases:

| Phase | Testing Activity | Status |
|---|---|---|
| Phase 1 | Requirement Analysis and Feature Identification | Completed |
| Phase 2 | SRS and Test Plan Documentation | Completed |
| Phase 3 | Manual API Testing using Postman | Completed |
| Phase 4 | API Automation using Playwright | Completed |
| Phase 5 | UI Automation using Playwright | Completed |
| Phase 6 | Full Test Suite Execution | Completed |
| Phase 7 | GitHub Actions CI Configuration | Completed |
| Phase 8 | Test Reports and Evidence Collection | Completed |
| Phase 9 | Final Documentation Review | Pending |

**Note:** The project follows a phased testing approach. Activities are completed progressively, and the final documentation review will be performed before project completion.

### 9. Risks and Mitigation

The following risks may affect the testing activities:

| Risk | Impact | Mitigation |
|---|---|---|
| Application server downtime | Testing may be interrupted. | Retry testing when the application becomes available. |
| Invalid or expired authentication token | API requests may fail. | Generate a new token through the login API. |
| Test data duplication | UI test results may become inconsistent. | Use unique test data or clean up test data when possible. |
| Automation script failures | Test execution may be interrupted. | Review error messages and debug the test scripts. |
| Network connectivity issues | API and UI tests may fail. | Check the internet connection and rerun tests. |
| Environment configuration issues | Automated tests may not run correctly. | Verify environment variables and project configuration. |

#### 9.1 Risk Management

Risks will be monitored throughout the testing process. Appropriate corrective actions will be taken whenever a risk affects test execution or results.

### 10. Test Plan Conclusion

This Test Plan defines the overall testing approach, scope, objectives, tools, environment, and activities for the Contact List App QA project.

Both manual and automated testing approaches are used to verify the application's UI functionality and API operations.

Playwright is used for UI and API automation, while Postman is used for manual API testing. GitHub Actions is configured to execute the automated test suite through a CI workflow.

The testing activities and results are documented to provide clear evidence of the application's behavior and support the overall quality assurance process.

This Test Plan will serve as a reference for organizing and evaluating the testing activities throughout the project.