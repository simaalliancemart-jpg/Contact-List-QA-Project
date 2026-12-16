
# AGENTS.md

# Project: Contact List App — QA Automation

## 1. Project Overview
This is an AI-driven QA Engineering project for the Contact List App.

The goal is to perform complete software testing, including:
- Requirement Analysis
- Software Requirements Specification (SRS)
- System Design
- Manual Testing
- UI Automation Testing
- API Testing
- Defect Reporting
- Test Execution and Reporting

## 2. Application
- Application: Contact List App
- URL: https://thinking-tester-contact-list.herokuapp.com/
- Project Type: Web Application with REST API

## 3. Technology Stack
- Programming Language: JavaScript
- Automation Framework: Playwright
- Test Types: UI Testing and API Testing
- Version Control: Git and GitHub
- CI/CD: GitHub Actions
- Documentation: Markdown

## 4. Project Structure
- docs/: QA documentation
- docs/prompts/: Reusable AI prompts
- docs/evidence/: Screenshots and test evidence
- docs/05-adr/: Architecture Decision Records
- src/pages/: Page Object classes
- src/api/: API helper classes
- src/fixtures/: Reusable test fixtures
- tests/ui/: UI automation tests
- tests/api/: API automation tests
- .github/workflows/: CI/CD workflows

## 5. Coding Rules
- Use JavaScript and Playwright.
- Follow Page Object Model (POM).
- Use reusable functions and meaningful names.
- Keep UI and API tests separate.
- Use stable locators.
- Avoid duplicate code.
- Write clear assertions.
- Keep test data independent.
- Use environment variables for secrets.

## 6. API Rules
- Never invent API endpoints, request fields, or response structures.
- Verify endpoints using official API documentation.
- Use only confirmed HTTP methods and request formats.
- Mark uncertain information with [verify].

## 7. Testing Rules
- Every test case must have a unique ID.
- Every test must reference an SRS requirement ID.
- Include positive, negative, and boundary tests.
- Verify actual results against expected results.
- Do not hide genuine application defects.
- Never weaken assertions just to make tests pass.

## 8. Security Rules
- Never commit passwords, tokens, or secrets.
- Store credentials only in .env.
- Keep .env in .gitignore.
- Use .env.example for placeholder variables.

## 9. AI Collaboration Rules
- AI drafts; the human makes final decisions.
- Explain proposed changes before implementation.
- Do not modify files without reviewing the requirements.
- Record AI decisions and corrections in docs/00-ai-review-log.md.
- Record AI usage in docs/00-ai-usage-log.md.
- Do not assume unverified application behaviour.

## 10. Documentation Rules
- Keep documentation clear and professional.
- Maintain traceability between requirements and tests.
- Record all important changes.
- Use meaningful Git commit messages.
