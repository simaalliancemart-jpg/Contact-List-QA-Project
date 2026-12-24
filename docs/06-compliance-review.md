# 06 — Requirements and Design Compliance Review

## 1. Purpose

This document checks whether the system architecture, data model, and interface specifications cover the requirements defined in `docs/01-srs.md`.

The review identifies:

- Requirements covered by the design.
- Requirements that need further verification.
- Missing or unclear design details.
- Additional design decisions not directly specified in the SRS.
- Requirement mapping errors and documentation gaps.

## 2. Review Scope

The review covers:

- Functional Requirements (FR-01 to FR-25).
- API Requirements (API-01 to API-08).
- Non-Functional Requirements (NFR-01 to NFR-10).
- System architecture.
- Data model.
- API interface specifications.

## 3. Functional Requirement Compliance

| Requirement ID | Actual Requirement | Design Coverage | Status |
|---|---|---|---|
| FR-01 | Register a new account | IF-01 | Covered |
| FR-02 | Accept first name and last name during registration | IF-01 | Covered |
| FR-03 | Require a valid email during registration | IF-01 | Covered |
| FR-04 | Require a password during registration | IF-01 | Covered |
| FR-05 | Validate registration information | IF-01 | Covered |
| FR-06 | Login using email and password | IF-02 | Covered |
| FR-07 | Authenticate valid credentials | IF-02 | Covered |
| FR-08 | Reject invalid login credentials | IF-02 | Covered |
| FR-09 | Display an authentication error message | IF-02 | Covered |
| FR-10 | Protect contact operations from unauthorized access | IF-03 to IF-07 | Covered |
| FR-11 | Display authenticated user's contact list | IF-03 | Covered |
| FR-12 | Open contact creation form | IF-04 | Needs UI verification |
| FR-13 | Enter contact first name and last name | IF-04 | Covered |
| FR-14 | Enter contact birthdate | IF-04 | Covered |
| FR-15 | Enter contact email | IF-04 | Covered |
| FR-16 | Enter contact phone number | IF-04 | Covered |
| FR-17 | Enter contact address information | IF-04 | Covered |
| FR-18 | Validate required contact information | IF-04 | Covered |
| FR-19 | Save a new contact with valid information | IF-04 | Covered |
| FR-20 | View individual contact details | IF-05 | Covered |
| FR-21 | Edit an existing contact | IF-06 | Covered |
| FR-22 | Save updated contact information | IF-06 | Covered |
| FR-23 | Delete an existing contact | IF-07 | Covered |
| FR-24 | Display updated contact list after operations | IF-03, IF-04, IF-06, IF-07 | Needs further verification |
| FR-25 | Cancel contact creation or editing | IF-08 | Needs UI verification |

**Note:** Covered means a corresponding design or interface description exists. It does not prove that every requirement has passed testing.

## 4. API Requirement Compliance

| Requirement ID | Actual API Requirement | Design Coverage | Status |
|---|---|---|---|
| API-01 | Provide login API accepting email and password | IF-02 | Covered |
| API-02 | Return authentication token after successful login | IF-02 | Covered |
| API-03 | Reject login requests with invalid credentials | IF-02 | Covered |
| API-04 | Retrieve authenticated user's contacts | IF-03 | Covered |
| API-05 | Create a new contact | IF-04 | Covered |
| API-06 | Update an existing contact | IF-06 | Covered |
| API-07 | Delete an existing contact | IF-07 | Covered |
| API-08 | Reject unauthorized contact management requests | IF-03 to IF-07 | Covered |

### API Validation Requirements

The SRS also specifies API validation expectations:

- Validate required request fields.
- Validate email addresses.
- Validate phone numbers and birthdates.
- Return appropriate HTTP status codes.
- Return meaningful error messages.

These expectations are addressed in the interface specifications and API test design. Individual validation behaviors still require execution evidence.

## 5. Non-Functional Requirement Compliance

| Requirement ID | Actual Quality Area | Design Consideration | Status |
|---|---|---|---|
| NFR-01 | Page loading response time | Measure page loading under normal network conditions | Needs verification |
| NFR-02 | API response time | Measure API response time under normal load | Needs verification |
| NFR-03 | Unauthorized access protection | Authentication and access control | Needs verification |
| NFR-04 | Password protection in API responses | Check API responses for exposed passwords | Needs verification |
| NFR-05 | Authentication token for protected APIs | Bearer authentication documented | Partially verified |
| NFR-06 | Simple and user-friendly interface | UI usability testing | Needs verification |
| NFR-07 | Understandable validation and error messages | UI and API validation testing | Needs verification |
| NFR-08 | Modern browser compatibility | Playwright multi-browser test design | Needs execution |
| NFR-09 | Handle invalid requests without unexpected crashes | Negative API testing | Needs verification |
| NFR-10 | Maintain accurate contact information | Create, update, and delete testing | Needs verification |

## 6. Design Gaps and Risks

| ID | Finding | Impact | Action |
|---|---|---|---|
| GAP-01 | Exact database implementation is not available | Medium | Treat the data model as a logical model |
| GAP-02 | Token expiration behavior is not verified | High | Add token expiration tests |
| GAP-03 | Cross-user contact access is not verified | High | Add authorization tests |
| GAP-04 | Update response contains null values for omitted fields | Medium | Investigate update behavior |
| GAP-05 | Performance requirements have no measurable time threshold | Medium | Define measurable performance targets |
| GAP-06 | Accessibility is not explicitly specified in the SRS | Medium | Treat accessibility testing as an additional quality activity |
| GAP-07 | Browser compatibility requires execution evidence | Medium | Run tests on supported browsers |
| GAP-08 | FR-24 requires confirmation that the contact list refreshes after operations | Medium | Verify UI behavior after create, update, and delete |

## 7. SRS Documentation Gaps

| ID | Finding | Required Action |
|---|---|---|
| SRS-GAP-01 | Individual requirements do not contain P1/P2/P3 priorities | Add priority values in a future SRS revision |
| SRS-GAP-02 | Individual requirements do not contain separate testable acceptance criteria | Add measurable acceptance criteria |
| SRS-GAP-03 | Performance requirements use the phrase "acceptable response time" without a numerical target | Define measurable response-time thresholds |
| SRS-GAP-04 | API validation expectations are listed separately without individual API requirement IDs | Consider adding detailed validation requirement IDs |

**Important:** These are documentation gaps identified during review. They do not automatically mean the application itself is defective.

## 8. Design-Only Decisions

The following decisions support testability and maintainability. They are additional project design decisions and are not directly stated as requirements in the SRS.

| Design ID | Design Decision | Reason |
|---|---|---|
| DESIGN-R1 | Use Playwright Test for UI and API automation | Maintain a consistent automation framework |
| DESIGN-R2 | Use environment variables for credentials | Protect sensitive information |
| DESIGN-R3 | Separate UI and API test directories | Improve project organization |
| DESIGN-R4 | Generate HTML test reports | Make execution results easier to review |
| DESIGN-R5 | Use GitHub Actions for CI execution | Automate test execution |

## 9. DESIGN-R1 Review Log

| Review ID | Finding | Decision | Reason |
|---|---|---|---|
| DESIGN-R1-01 | One framework should support UI and API testing | Accepted | Playwright supports both |
| DESIGN-R1-02 | Credentials should not be hardcoded | Accepted | Protects sensitive information |
| DESIGN-R1-03 | UI and API tests should be separated | Accepted | Improves maintainability |
| DESIGN-R1-04 | HTML reports should be generated | Accepted | Helps review test results |
| DESIGN-R1-05 | CI should execute automated tests | Accepted | Supports repeatable execution |

## 10. Compliance Review Findings and Decisions

| Review ID | Finding | Decision | Reason |
|---|---|---|---|
| CR-01 | Previous FR-12 to FR-19 mapping did not match the original SRS | Changed | Corrected using actual SRS descriptions |
| CR-02 | Previous API-01 mapping incorrectly described registration | Changed | API-01 is the login API |
| CR-03 | Previous NFR mapping included requirements not present in the SRS | Changed | Restored the original NFR-01 to NFR-10 meanings |
| CR-04 | Every requirement should have a priority | Accepted | Add P1/P2/P3 priorities in a future SRS revision |
| CR-05 | Every requirement should have testable acceptance criteria | Accepted | Improve requirement testability |
| CR-06 | Performance requirements need measurable thresholds | Accepted | Define measurable response-time targets |
| CR-07 | Accessibility testing was included as an additional quality activity | Accepted | Keep it separate from the original SRS requirements |
| CR-08 | Logical data model should not be presented as the verified database schema | Accepted | Actual database implementation is not available |
| CR-09 | FR-24 needs evidence that the contact list refreshes after operations | Accepted | Add UI verification |

## 11. Review Conclusion

The corrected compliance mapping now follows the actual requirement descriptions in `docs/01-srs.md`.

The architecture and interface documents provide design coverage for the functional and API requirements.

However, design coverage does not prove implementation or runtime compliance.

The review identified documentation gaps involving requirement priorities, individual acceptance criteria, and measurable performance targets.

Security, performance, usability, compatibility, reliability, and data integrity requirements still need appropriate test execution evidence.

The identified gaps and risks will be tracked during test planning, execution, and final reporting.