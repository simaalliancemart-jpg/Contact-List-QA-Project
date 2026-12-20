# API Automation Testing – Contact List App

## 1. Assignment Title

**Playwright API Automation Testing – Contact List Application**

## 2. Objective

The objective of this assignment is to automate the API testing of the Contact List Application using Playwright and JavaScript.

This project focuses on validating API functionalities such as user login, retrieving contacts, creating contacts, updating contacts, and deleting contacts.

It also includes negative API testing to verify how the application handles unauthorized requests and invalid login credentials.

## 3. Tools & Technologies

The following tools and technologies were used in this project:

- **Playwright:** API test automation and test execution.
- **JavaScript:** Programming language used to write automated test scripts.
- **Node.js:** JavaScript runtime environment.
- **Dotenv:** Used to manage environment variables securely.
- **VS Code:** Code editor.
- **Postman:** Manual API testing and response verification.
- **Git & GitHub:** Version control and project repository management.

## 4. Automated API Test Cases

The following API functionalities were automated:

| Test Case | Description |
|---|---|
| Login API | Verify login with valid credentials. |
| Get Contacts API | Verify retrieving the contact list with valid authentication. |
| Create Contact API | Verify creating a new contact. |
| Update Contact API | Verify updating an existing contact. |
| Delete Contact API | Verify deleting a contact and confirming its removal. |
| Negative API – Unauthorized GET | Verify GET request without authentication. |
| Negative API – Invalid Login | Verify login with invalid credentials. |
| Negative API – Unauthorized POST | Verify creating a contact without authentication. |

## 5. Test Execution Results

All automated API tests were executed successfully using Playwright.

- **Total Automated Tests:** 8
- **Passed:** 8
- **Failed:** 0
- **Execution Status:** All Tests Passed

The tests were executed using the following command:

```bash
npx.cmd playwright test tests/api/
```

Playwright HTML Report was generated to review the test execution results.

**Evidence:** `docs/evidence/api-playwright-report.png`

## 6. Conclusion

The API automation testing of the Contact List Application was completed successfully.

All eight automated tests passed, covering positive API scenarios and negative API scenarios.

This assignment helped improve practical knowledge of Playwright API testing, JavaScript, authentication handling, environment variables, API response validation, and automated test execution.