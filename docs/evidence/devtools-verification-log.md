# DevTools Verification Log

## 1. Purpose

This document records browser-based verification performed using Chrome DevTools Network tab for the Contact List App.

## 2. Environment

- Application: Contact List App
- Base URL: https://thinking-tester-contact-list.herokuapp.com
- Browser: Google Chrome
- Tool: Chrome DevTools – Network
- Verification Type: UI and REST API observation

## 3. Verification Results

| ID | Verification Item | Observed Result | Status |
|---|---|---|---|
| DV-01 | Load Contact List | GET `/contacts` | Verified |
| DV-02 | Contact List Response Status | 200 OK | Verified |
| DV-03 | Contact List Response Structure | JSON Array | Verified |
| DV-04 | Contact List Authentication | Authorization Bearer header present | Verified |
| DV-05 | View Contact Details | GET `/contacts/{id}` | Verified |
| DV-06 | Contact Details Response Status | 200 OK | Verified |
| DV-07 | Create Contact Request | POST `/contacts` | Verified |
| DV-08 | Create Contact Response Status | 201 Created | Verified |
| DV-09 | Create Contact Request Payload | `firstName`, `lastName` | Verified |
| DV-10 | Create Contact Response Fields | `_id`, `firstName`, `lastName`, `owner`, `__v` | Verified |
| DV-11 | Update Contact Request | PUT `/contacts/{id}` | Verified |
| DV-12 | Update Contact Response Status | 200 OK | Verified |
| DV-13 | Update Contact Request Payload | `firstName`, `lastName` | Verified |
| DV-14 | Update Contact Response | Updated contact fields returned; other fields were null | Verified |
| DV-15 | Delete Contact Request | DELETE `/contacts/{id}` | Verified |
| DV-16 | Delete Contact Response Status | 200 OK | Verified |
| DV-17 | Delete Contact Response Message | `Contact deleted` | Verified |
| DV-18 | Delete Persistence Check | Deleted contact absent after refreshing Contact List | Verified |
| DV-19 | Logout Route Protection | Refreshing Contact List URL redirected to Login Page | Verified |
| DV-20 | Logout API Access Check | No GET `/contacts` request observed after redirect | Observed |

## 4. Important Observations

1. Contact List API returned a JSON Array.
2. Authenticated Contact List requests included an Authorization Bearer header.
3. Contact creation returned HTTP 201 Created.
4. Contact update returned HTTP 200 OK.
5. Contact deletion returned HTTP 200 OK with the message `Contact deleted`.
6. The deleted contact was no longer visible after refreshing the Contact List.
7. After logout, refreshing the Contact List URL redirected the browser to the Login Page.
8. The observed update response contained null values for contact fields that were not included in the update payload. This behavior requires further investigation to determine whether omitted fields are cleared by the application.

## 5. Evidence Files

Screenshots captured during verification are stored in this folder:

`docs/evidence/`

- Create Contact request and response screenshots
- Update Contact request and response screenshots
- Delete Contact request and response screenshots

Other previously captured Contact List and Contact Details screenshots should also be retained here.

## 6. Limitations

- Login request details were not fully captured during the initial inspection.
- Logout protection was verified through browser redirection; an unauthenticated API request was not directly confirmed.
- Only the observed test data and browser session were used.
- The verification does not establish the complete internal database behavior.

## 7. Conclusion

Chrome DevTools Network inspection confirmed the observed HTTP methods, response status codes, request payloads, response structures, authentication header presence, and logout route protection for the tested Contact List App workflows.

These findings will be used to update the architecture, interface documentation, and SRS verification history.