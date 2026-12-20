
# UI Automation Testing Summary

## 1. Assignment Title

Contact List App – Playwright UI Automation Testing

## 2. Objective

The objective of this assignment is to automate the main user interface functionalities of the Contact List Application using Playwright.

The automation tests verify login, contact creation, contact updating, and contact deletion functionalities.

## 3. Tools & Technologies

- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Chromium Browser
- Git & GitHub

## 4. UI Automated Test Cases

| Test Case | Description | Expected Result |
|---|---|---|
| TC-UI-01 | Login with valid credentials | User should log in successfully |
| TC-UI-02 | Login with invalid credentials | Error message should be displayed |
| TC-UI-03 | Create a new contact | New contact should be created |
| TC-UI-04 | Update an existing contact | Contact information should be updated |
| TC-UI-05 | Delete an existing contact | Contact should be deleted successfully |

## 5. Test Execution Results

Test Framework: Playwright

Total Test Cases: 5

Passed: 5

Failed: 0

Status: All UI automation tests passed successfully.

Execution Command:

```bash
npx.cmd playwright test tests/ui/
```

## 6. Test Evidence

The Playwright HTML report and test execution screenshots are maintained in the `docs/evidence/` folder.

## 7. Conclusion

Successfully completed UI automation testing for the Contact List Application using Playwright.

All five automated UI test cases passed successfully, covering the main contact management functionalities.
