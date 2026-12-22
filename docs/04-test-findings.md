# Test Findings Documentation

**Project Name:** Contact List App

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to record and track bugs identified during manual and automated testing of the Contact List App.

### 1.2 Scope
This document covers bugs related to the Registration, Login, Contact Management, UI, and API functionalities.

### 1.3  Test Finding Format
Each test finding includes the following information:

- Finding ID
- Finding Title
- Module
- Environment
- Preconditions
- Steps to Reproduce
- Expected Result
- Actual Result
- Severity
- Priority
- Status
- Evidence

## 2. Test Findings (Not Defects)

### TF-001: Invalid Email Format Validation

| Field | Details |
|---|---|
| Finding ID | TF-001 |
| Finding Title | Invalid email format validation |
| Module | Registration / Contact API |
| Environment | Windows 11, Chrome, Contact List App API |
| Preconditions | API endpoint is accessible |
| Steps to Reproduce | 1. Send a POST request to the contact creation endpoint. 2. Provide an invalid email value (`invalid-email`). 3. Submit the request. |
| Expected Result | The system should reject the invalid email format with a clear validation message. |
| Actual Result | The API returned `400 Bad Request` with the message `Email is invalid`. |
| Severity | Not a defect – expected validation behavior |
| Priority | Not Applicable |
| Status | Negative Test Passed |
| Evidence | Postman API validation response |

### TF-002: Unauthorized API Access Validation

| Field | Details |
|---|---|
| Finding ID | TF-002 |
| Finding Title | Unauthorized API access validation |
| Module | Contact API |
| Environment | Windows 11, Postman, Contact List App API |
| Preconditions | No valid Bearer Token is provided |
| Steps to Reproduce | 1. Open Postman. 2. Send a GET request to `/contacts`. 3. Do not provide an Authorization token. |
| Expected Result | The API should reject the request and return `401 Unauthorized`. |
| Actual Result | The API returned `401 Unauthorized` with an authentication error message. |
| Severity | Not a defect – expected security behavior |
| Priority | Not Applicable |
| Status | Negative Test Passed |
| Evidence | Postman unauthorized API response |

## 3. Confirmed Defects

During the current testing activities, no confirmed application defects have been documented.

The API validation and unauthorized access scenarios behaved as expected. Therefore, these findings are recorded as successful negative tests rather than actual defects.

Further exploratory testing may identify additional defects in future testing cycles.

## 4. Test Findings Summary

| Finding ID | Test Scenario | Actual Result | Status |
|---|---|---|---|
| TF-001 | Invalid Email Validation | API returned 400 Bad Request | PASS |
| TF-002 | Unauthorized API Access | API returned 401 Unauthorized | PASS |

### Conclusion

The tested API validation and authentication scenarios behaved as expected. No confirmed defects were identified from these two scenarios.

All findings are documented based on actual test execution results.