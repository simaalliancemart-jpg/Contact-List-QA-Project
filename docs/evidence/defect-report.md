# Defect Investigation Report

## Project: Contact List QA Project

**Testing Type:** Manual API Testing and Automated UI/API Testing  
**Status:** Investigation Completed  
**Result:** No Confirmed Defects Found in the Investigated Areas

## 1. Objective

The objective of this investigation was to identify reproducible defects in the Contact List Application through API validation testing and contact management operations.

## 2. Investigation Summary

The following scenarios were tested:

| Test Scenario | Actual Result | Status |
|---|---|---|
| Invalid email | API returned 400 Bad Request | Passed |
| Missing firstName | API rejected the request | Passed |
| Missing lastName | API rejected the request | Passed |
| Invalid phone number | API returned validation error | Passed |
| Invalid birthdate | API returned validation error | Passed |
| Valid birthdate | API returned 201 Created | Passed |

## 3. Findings

All investigated validation scenarios behaved as expected.

- Invalid input data was rejected by the API.
- Valid birthdate data was accepted.
- The API returned appropriate validation responses.
- No reproducible application defect was confirmed during these investigations.

## 4. Defect Summary

| Metric | Result |
|---|---:|
| Confirmed defects | 0 |
| Validation scenarios investigated | 6 |
| Confirmed defects requiring bug reports | 0 |

## 5. Limitation

This report covers only the investigated scenarios. It does not prove that the entire application is defect-free.

The assignment target of identifying five or more defects was not achieved during this investigation.

Further exploratory testing may identify additional issues.

## 6. Conclusion

The investigated API validation and valid contact creation scenarios behaved as expected. No confirmed defects were found in these areas.

This report records the actual testing outcome without reporting expected validation behavior as application defects.