# Contact-List-QA-Project

QA Engineering Portfolio Project using Playwright, JavaScript, UI Testing, API Testing, and GitHub Actions.

## Project Overview

A complete AI-driven Quality Assurance (QA) project focused on manual testing, API testing, UI automation, and CI/CD using Playwright.

This project demonstrates a practical QA workflow for the Contact List Application. It includes requirement analysis, test planning, test case design, manual testing, API automation, UI automation, test reporting, and GitHub Actions integration.

## Application Under Test

- **Application:** Contact List App
- **API Base URL:** https://thinking-tester-contact-list.herokuapp.com
- **Automation Tool:** Playwright
- **Programming Language:** JavaScript

## Project Objectives

- Perform requirement analysis and identify test scenarios.
- Create a structured test plan and detailed test cases.
- Execute manual testing of the Contact List Application.
- Perform API testing using Postman and Playwright.
- Automate UI test cases using Playwright and JavaScript.
- Identify and document test findings.
- Generate HTML test execution reports.
- Integrate automated tests with GitHub Actions CI/CD.

## Testing Scope

- Registration and Login
- Contact List Management
- Create, Update, and Delete Contacts
- API Authentication and Authorization
- API Request and Response Validation
- Positive and Negative Testing
- UI Automation Testing

## Tools & Technologies

- JavaScript
- Playwright
- Node.js
- Postman
- Git & GitHub
- GitHub Actions
- Visual Studio Code

## Project Structure

```text
Contact-List-QA-Project/
├── .github/
│   └── workflows/
├── docs/
│   ├── prompts/
│   ├── evidence/
│   ├── 05-adr/
│   ├── 01-srs.md
│   ├── 02-test-plan.md
│   ├── 03-test-cases.md
│   ├── 04-test-findings.md
│   └── 05-test-execution-report.md
├── src/
│   ├── pages/
│   ├── api/
│   └── fixtures/
├── tests/
│   ├── ui/
│   └── api/
├── .env.example
├── .gitignore
├── AGENTS.md
├── package.json
└── playwright.config.js
```

## Test Execution Results

| Test Category | Total Tests | Passed | Failed |
|---|---:|---:|---:|
| API Automation | 8 | 8 | 0 |
| UI Automation | 5 | 5 | 0 |
| **Overall** | **13** | **13** | **0** |

- **Overall Automation Pass Rate:** 100%
- **Test Framework:** Playwright
- **CI/CD:** GitHub Actions
- **Execution Report:** Available in the GitHub Actions workflow artifacts.

## Project Documentation

Detailed project documents are available in the `docs/` directory:

1. Software Requirements Specification (SRS)
2. Test Plan
3. Test Cases
4. Test Findings
5. Test Execution Report

## How to Run the Tests Locally

1. Clone the repository.
2. Install dependencies.
3. Configure environment variables in a `.env` file using `.env.example` as a reference.
4. Install Playwright Chromium.
5. Run the tests.

**Commands:**

```bash
npm install
npx playwright install chromium
npx playwright test
```

**Note:** Never commit your `.env` file or expose credentials and API tokens.

## Key QA Skills Demonstrated

- Requirement Analysis
- Test Planning and Test Case Design
- Manual Testing
- API Testing
- UI Test Automation
- Positive and Negative Testing
- Bug and Test Finding Documentation
- Playwright with JavaScript
- Git and GitHub Version Control
- CI/CD with GitHub Actions

## Author

QA Engineering Portfolio Project

## Disclaimer

This project was created for educational and professional portfolio purposes. Testing results reflect the application behavior observed during project execution.