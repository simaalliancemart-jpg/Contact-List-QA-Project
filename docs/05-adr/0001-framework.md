# ADR-0001: Test Automation Framework Selection

## 1. Status

Accepted

## 2. Date

23 December 2026

## 3. Context

The Contact List QA Project requires automated UI and API testing.

The selected framework should support:

- Browser-based UI automation.
- API testing.
- JavaScript test development.
- Test execution across multiple browsers.
- Assertions and test reporting.
- Integration with GitHub Actions.
- Reusable test code and maintainable project structure.

The project is developed using JavaScript and Playwright.

## 4. Decision

Playwright Test was selected as the primary test automation framework.

The project uses JavaScript for writing automated test cases.

Playwright is used for:

- UI automation.
- API testing.
- Browser interaction.
- Assertions.
- Test execution and reporting.

The HTML reporter is configured to generate test execution reports.

## 5. Alternatives Considered

| Framework | Advantages | Disadvantages |
|---|---|---|
| Playwright | Supports UI and API testing, multiple browsers, and built-in reporting | Requires learning asynchronous JavaScript |
| Selenium | Widely used and supports multiple programming languages | Requires additional setup for API testing and reporting |
| Cypress | Beginner-friendly UI testing experience | Different capabilities and workflow for API and cross-browser testing |

## 6. Consequences

### Positive Consequences

- One framework supports both UI and API automation.
- Chromium, Firefox, and WebKit testing are supported.
- Built-in assertions improve test readability.
- HTML reports help analyze test results.
- GitHub Actions integration supports CI execution.

### Negative Consequences

- JavaScript asynchronous programming must be understood.
- Browser-specific behavior may require additional investigation.
- Test data and authentication must be managed carefully.

## 7. Implementation

The project uses:

- Playwright Test
- JavaScript
- `playwright.config.js`
- UI tests under `tests/ui/`
- API tests under `tests/api/`
- HTML test reports
- GitHub Actions workflow

## 8. Review

The framework decision will be reviewed if project requirements change or if Playwright cannot support an important testing requirement.