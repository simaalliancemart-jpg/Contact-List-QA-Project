
# Software Requirements Specification (SRS)

## Project Name: Contact List App

### 1. Introduction

#### 1.1 Purpose

The purpose of this Software Requirements Specification (SRS) document is to define the functional and non-functional requirements of the Contact List App.

This document will help developers, testers, and other stakeholders understand the expected behavior and features of the application.

#### 1.2 Scope

The Contact List App is a web-based application that allows users to:

- Register a new account.
- Log in using email and password.
- View their contact list.
- Add new contacts.
- View contact details.
- Edit existing contacts.
- Delete contacts.

The application also provides API endpoints to perform contact management operations.

#### 1.3 Intended Audience

This document is intended for:

- Software Developers
- QA Engineers
- Testers
- Project Stakeholders

#### 1.4 Document Overview

This document describes the application's functional requirements, API requirements, and non-functional requirements. It will serve as a reference for software testing and quality assurance activities.


## 2. System Overview

### 2.1 Product Perspective

The Contact List App is a web-based application that allows registered users to manage their personal contacts.

Users can interact with the application through a web browser. The application also provides REST API services for contact management operations.

### 2.2 Product Functions

The main functions of the application include:

- User Registration
- User Authentication
- User Login and Logout
- View Contact List
- Create New Contact
- View Contact Details
- Update Existing Contact
- Delete Contact

### 2.3 User Classes

The application has the following user classes:

**1. Registered User**
- Can log in using valid credentials.
- Can view their own contact list.
- Can create new contacts.
- Can edit existing contacts.
- Can delete contacts.

**2. New User**
- Can register an account.
- Can provide personal information during registration.

### 2.4 Operating Environment

The application can be accessed through modern web browsers such as:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge

The application requires an internet connection to communicate with its web server and API services.

### 2.5 Assumptions and Dependencies

- Users must have an internet connection.
- Users need valid login credentials to access protected contact management features.
- API requests require proper authentication.
- The application depends on its backend server and database to store and retrieve contact information.


## 3. Functional Requirements

Functional requirements describe the features and operations that the Contact List App must provide.

### 3.1 User Registration

| ID | Requirement |
|---|---|
| FR-01 | The system shall allow new users to register an account. |
| FR-02 | The system shall accept the user's first name and last name during registration. |
| FR-03 | The system shall require a valid email address during registration. |
| FR-04 | The system shall require a password during registration. |
| FR-05 | The system shall validate registration information before creating an account. |

### 3.2 User Authentication

| ID | Requirement |
|---|---|
| FR-06 | The system shall allow registered users to log in using email and password. |
| FR-07 | The system shall authenticate users with valid credentials. |
| FR-08 | The system shall reject login attempts with invalid credentials. |
| FR-09 | The system shall display an error message when authentication fails. |
| FR-10 | The system shall protect contact management operations from unauthorized access. |

### 3.3 Contact Management

| ID | Requirement |
|---|---|
| FR-11 | The system shall display the authenticated user's contact list. |
| FR-12 | The system shall allow users to open the contact creation form. |
| FR-13 | The system shall allow users to enter a contact's first name and last name. |
| FR-14 | The system shall allow users to enter a contact's birthdate. |
| FR-15 | The system shall allow users to enter a contact's email address. |
| FR-16 | The system shall allow users to enter a contact's phone number. |
| FR-17 | The system shall allow users to enter address information for a contact. |
| FR-18 | The system shall validate required contact information before saving. |
| FR-19 | The system shall save a new contact when valid information is submitted. |
| FR-20 | The system shall allow users to view individual contact details. |
| FR-21 | The system shall allow users to edit an existing contact. |
| FR-22 | The system shall save updated contact information. |
| FR-23 | The system shall allow users to delete an existing contact. |
| FR-24 | The system shall display the updated contact list after contact management operations. |
| FR-25 | The system shall allow users to cancel contact creation or editing. |


## 4. API Requirements

The Contact List App provides REST API endpoints to support user authentication and contact management operations.

### 4.1 Authentication API

| ID | API Requirement |
|---|---|
| API-01 | The system shall provide a login API that accepts user email and password. |
| API-02 | The system shall return an authentication token after successful login. |
| API-03 | The system shall reject login requests with invalid credentials. |

### 4.2 Contact Management API

| ID | API Requirement |
|---|---|
| API-04 | The system shall provide an API to retrieve the authenticated user's contacts. |
| API-05 | The system shall provide an API to create a new contact. |
| API-06 | The system shall provide an API to update an existing contact. |
| API-07 | The system shall provide an API to delete an existing contact. |
| API-08 | The system shall reject unauthorized contact management requests. |

### 4.3 API Validation

The API shall:

- Validate required request fields.
- Validate email addresses.
- Validate phone numbers and birthdates.
- Return appropriate HTTP status codes.
- Return meaningful error messages for invalid requests.


## 5. Non-Functional Requirements

Non-functional requirements describe the quality attributes and operational expectations of the Contact List App.

### 5.1 Performance

| ID | Requirement |
|---|---|
| NFR-01 | The application should load pages within an acceptable response time under normal network conditions. |
| NFR-02 | The API should respond to valid requests within an acceptable time under normal load. |

### 5.2 Security

| ID | Requirement |
|---|---|
| NFR-03 | The application shall protect contact management features from unauthorized access. |
| NFR-04 | User passwords shall not be exposed in API responses. |
| NFR-05 | Authentication tokens shall be required for protected API requests. |

### 5.3 Usability

| ID | Requirement |
|---|---|
| NFR-06 | The application should provide a simple and user-friendly interface. |
| NFR-07 | The application should display understandable validation and error messages. |

### 5.4 Compatibility

| ID | Requirement |
|---|---|
| NFR-08 | The application should work with modern web browsers such as Google Chrome, Mozilla Firefox, and Microsoft Edge. |

### 5.5 Reliability

| ID | Requirement |
|---|---|
| NFR-09 | The application should handle invalid requests without unexpected crashes. |
| NFR-10 | The application should maintain accurate contact information during create, update, and delete operations. |


## 6. Constraints and Limitations

The Contact List App has the following constraints:

- Users need an internet connection to access the application.
- Users must register and authenticate before accessing protected contact features.
- Contact management operations depend on the availability of the backend API.
- API requests must follow the expected request format.
- Users can only manage contacts associated with their authenticated account.

## 7. Acceptance Criteria

The Contact List App will be considered acceptable when:

- A new user can register with valid information.
- A registered user can log in successfully.
- Invalid login attempts are rejected with an appropriate error message.
- An authenticated user can view their contact list.
- A user can create a new contact successfully.
- A user can view individual contact details.
- A user can update an existing contact.
- A user can delete an existing contact.
- Unauthorized API requests are rejected.
- The application validates invalid input appropriately.

## 8. Conclusion

This SRS document defines the functional, API, and non-functional requirements of the Contact List App.

It will serve as a reference for test planning, test case design, manual testing, API automation, UI automation, and overall quality assurance activities.

## 9. Change History

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 23 December 2026 | Initial SRS containing 25 functional requirements, 8 API requirements, and 10 non-functional requirements. | Initial |
| 1.1 | 23 December 2026 | SRS review findings and requirement clarifications. Refer to the AI review log for individual findings and decisions. | Review |
| 1.2 | 23 December 2026 | Updated verification history based on Chrome DevTools observations. Confirmed HTTP methods and response codes for contact creation, update, and deletion; confirmed JSON Array response, `_id` and `owner` fields, Bearer Authorization header, and logout route protection. | Verified observations |

### Version 1.2 — Verification Notes

The following observations were added based on actual browser and Network tab testing:

1. `GET /contacts` returned HTTP 200 and a JSON Array.
2. `GET /contacts/{id}` returned HTTP 200.
3. `POST /contacts` returned HTTP 201 Created.
4. `PUT /contacts/{id}` returned HTTP 200 OK.
5. `DELETE /contacts/{id}` returned HTTP 200 OK with `Contact deleted`.
6. Contact List requests included an Authorization Bearer header.
7. After logout, accessing the Contact List URL redirected the user to the Login Page.
8. The update response contained null values for fields omitted from the update payload. Further investigation is required to determine the exact update behavior.

**Note:** These are observed test results. They do not imply that all requirements have been fully validated.