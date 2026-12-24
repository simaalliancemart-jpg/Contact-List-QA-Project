# 03 — Data Model and Data Flow Diagrams

## 1. Purpose

This document describes the logical data model and data flows of the Contact List Application.

It includes:

- Level-0 Data Flow Diagram (Context Diagram)
- Level-1 Data Flow Diagram
- Logical data stores
- Entity Relationship Diagram (ERD)
- Data entities, keys, and relationships
- Data flow test ideas

**Important:** The diagrams represent a proposed logical model based on observed application behavior and available API operations. The actual internal database structure has not been verified.

---

## 2. System Data Overview

The Contact List Application allows users to:

- Register an account.
- Log in using email and password.
- Receive an authentication token.
- View their contact list.
- Create new contacts.
- View contact details.
- Update existing contacts.
- Delete contacts.

The application uses authentication to protect contact-related operations.

**Known API base URL:**

`https://thinking-tester-contact-list.herokuapp.com`

---

## 3. Level-0 DFD — Context Diagram

### 3.1 Description

The Level-0 DFD represents the application as one main process and shows how external entities exchange data with it.

**External Entity:**
- User

**Main Process:**
- Contact List Application

**Main Data Flows:**
- Registration information
- Login credentials
- Authentication token
- Contact information
- Contact list and operation responses

### 3.2 Diagram

```mermaid
flowchart LR
    U[User]
    APP((Contact List Application))

    U -->|Registration details| APP
    U -->|Email and password| APP
    APP -->|Registration or login response| U

    U -->|Authentication token and contact requests| APP
    APP -->|Contact list and contact details| U
    U -->|Create, update, delete requests| APP
    APP -->|Operation result or error response| U
```

### 3.3 Data Flow Explanation

| Flow ID | Source | Destination | Data |
|---|---|---|---|
| DF-01 | User | Application | Registration details |
| DF-02 | User | Application | Login email and password |
| DF-03 | Application | User | Registration/login response |
| DF-04 | User | Application | Authentication token |
| DF-05 | User | Application | Contact create/update/delete request |
| DF-06 | Application | User | Contact list and contact details |
| DF-07 | Application | User | Success or error response |

---

## 4. Level-1 DFD — Detailed Data Flow

### 4.1 Processes

The main application process is divided into the following logical processes:

| Process ID | Process Name | Description |
|---|---|---|
| P1 | User Registration | Accepts registration details and creates a user account |
| P2 | User Authentication | Validates login credentials and provides an authentication token |
| P3 | Contact Retrieval | Retrieves the authenticated user's contact list or contact details |
| P4 | Contact Creation | Validates and creates a new contact |
| P5 | Contact Update | Updates an existing contact |
| P6 | Contact Deletion | Deletes a selected contact |

### 4.2 Logical Data Stores

These are proposed logical data stores, not confirmed physical database tables.

| Data Store ID | Data Store Name | Description |
|---|---|---|
| D1 | User Data Store | Stores user account information |
| D2 | Contact Data Store | Stores contact information |
| D3 | Authentication Token Store | Represents authentication token/session information |
| D4 | Validation and Error Data | Represents validation results and error information |

**Verification note:** The actual storage mechanism, database tables, token storage, and error logging implementation are not publicly confirmed.

### 4.3 Level-1 DFD Diagram

```mermaid
flowchart TB
    U[User]

    P1((P1 User Registration))
    P2((P2 User Authentication))
    P3((P3 Contact Retrieval))
    P4((P4 Contact Creation))
    P5((P5 Contact Update))
    P6((P6 Contact Deletion))

    D1[(D1 User Data Store)]
    D2[(D2 Contact Data Store)]
    D3[(D3 Authentication Token Store)]
    D4[(D4 Validation and Error Data)]

    U -->|Registration details| P1
    P1 -->|New account information| D1
    P1 -->|Validation result| D4
    P1 -->|Registration response| U

    U -->|Email and password| P2
    P2 -->|Read user information| D1
    P2 -->|Token information| D3
    P2 -->|Login response and token| U
    P2 -->|Authentication errors| D4

    U -->|Token and contact list request| P3
    P3 -->|Validate token| D3
    P3 -->|Read contacts| D2
    P3 -->|Contact list or details| U

    U -->|Token and new contact data| P4
    P4 -->|Validate token| D3
    P4 -->|Save new contact| D2
    P4 -->|Validation result| D4
    P4 -->|Create response| U

    U -->|Token and updated contact data| P5
    P5 -->|Validate token| D3
    P5 -->|Update contact| D2
    P5 -->|Validation result| D4
    P5 -->|Update response| U

    U -->|Token and contact ID| P6
    P6 -->|Validate token| D3
    P6 -->|Delete selected contact| D2
    P6 -->|Delete response| U
```

### 4.4 Process Explanation

**P1 — User Registration**

1. User submits first name, last name, email, and password.
2. Application validates the submitted information.
3. A successful registration creates a user account.
4. The application returns a registration response.

Related requirements: FR-01 to FR-05.

**P2 — User Authentication**

1. User submits email and password.
2. Application checks the credentials.
3. Successful authentication returns a token.
4. Invalid credentials return an error response.

Related requirements: FR-06 to FR-10.

**P3 — Contact Retrieval**

1. User requests the contact list or a contact's details.
2. Application checks authentication.
3. Application retrieves the requested contact information.
4. The contact list or details are returned.

Related requirements: FR-11 and FR-20.

**P4 — Contact Creation**

1. User submits new contact information.
2. Application checks authentication and validates the data.
3. Valid contact information is saved.
4. The application returns a success response.

Related requirements: FR-12 to FR-19.

**P5 — Contact Update**

1. User selects an existing contact.
2. User changes contact information.
3. Application validates and processes the update.
4. The application returns the update result.

Related requirements: FR-21 to FR-22.

**P6 — Contact Deletion**

1. User selects a contact for deletion.
2. Application processes the delete request.
3. The application returns a deletion response.

Related requirements: FR-23 to FR-24.

---

## 5. Entity Relationship Diagram (ERD)

### 5.1 Logical Entities

The following entities are proposed from the application's visible features and API behavior.

| Entity | Purpose |
|---|---|
| User | Represents a registered application user |
| Contact | Represents a contact belonging to a user |
| Authentication Token | Represents an authentication token associated with a user |

### 5.2 ER Diagram

```mermaid
erDiagram
    USER ||--o{ CONTACT : owns
    USER ||--o{ AUTHENTICATION_TOKEN : has

    USER {
        string userId PK
        string firstName
        string lastName
        string email
        string passwordHash "Implementation verify"
    }

    CONTACT {
        string contactId PK
        string userId FK
        string firstName
        string lastName
        date birthdate
        string email
        string phone
        string street1
        string street2
        string city
        string stateProvince
        string postalCode
        string country
    }

    AUTHENTICATION_TOKEN {
        string tokenId PK
        string userId FK
        string tokenValue "Sensitive"
        datetime createdAt "Verify"
        datetime expiresAt "Verify"
    }
```

### 5.3 Entity Description

#### Entity 1: User

Represents a registered application user.

| Attribute | Description |
|---|---|
| userId | Proposed unique user identifier; actual field name [verify] |
| firstName | User's first name |
| lastName | User's last name |
| email | User's email address |
| passwordHash | Proposed secure password representation; implementation [verify] |

**Primary Key:** userId (proposed)

#### Entity 2: Contact

Represents a contact created and managed by a user.

| Attribute | Description |
|---|---|
| contactId | Proposed unique contact identifier; actual field name [verify] |
| userId | Proposed reference to the owning user |
| firstName | Contact's first name |
| lastName | Contact's last name |
| birthdate | Contact's birth date |
| email | Contact's email address |
| phone | Contact's phone number |
| street1 | First street address |
| street2 | Second street address |
| city | City |
| stateProvince | State or province |
| postalCode | Postal or ZIP code |
| country | Country |

**Primary Key:** contactId (proposed)

**Foreign Key:** userId (proposed)

#### Entity 3: Authentication Token

Represents authentication information associated with a user.

| Attribute | Description |
|---|---|
| tokenId | Proposed token record identifier |
| userId | Proposed reference to the user |
| tokenValue | Authentication token value; sensitive |
| createdAt | Token creation time [verify] |
| expiresAt | Token expiration time [verify] |

**Primary Key:** tokenId (proposed)

**Foreign Key:** userId (proposed)

**Security note:** Actual token storage and database representation are not verified. Tokens must not be committed to the repository or included in public evidence.

### 5.4 Relationships and Cardinality

| Relationship | Cardinality | Explanation |
|---|---|---|
| User to Contact | One-to-Many (1:M) | One user can own multiple contacts |
| User to Authentication Token | One-to-Many (1:M) | A user may have multiple authentication tokens over time |

**Verification note:** The actual foreign key names, database constraints, and token lifecycle rules require backend/database verification.

---

## 6. Data Validation and Integrity Considerations

The following validation behavior has been observed during application/API testing:

| Data | Observed Validation |
|---|---|
| First Name | Required when creating a contact |
| Last Name | Required when creating a contact |
| Registration Email | Invalid email format is rejected |
| Registration Password | Required; short password is rejected |
| Contact Email | Invalid email format is rejected |
| Contact Phone | Invalid phone format is rejected |
| Contact Birthdate | Invalid date format is rejected |

Other database-level constraints, uniqueness rules, and data retention rules require further verification.

---

## 7. Data Flow Test Ideas

The following test ideas are derived from the logical data model and observed application behavior.

| Test ID | Test Idea | Expected Result | Related Requirement |
|---|---|---|---|
| DF-TC-01 | Register a user with valid information | Account is created successfully | FR-01 to FR-05 |
| DF-TC-02 | Register with an invalid email | Validation error is returned | FR-01 to FR-05 |
| DF-TC-03 | Log in with valid credentials | Authentication token is returned | FR-06 to FR-10 |
| DF-TC-04 | Log in with invalid credentials | Login is rejected | FR-06 to FR-10 |
| DF-TC-05 | Retrieve contacts with a valid token | Contact list is returned | FR-11 |
| DF-TC-06 | Retrieve contacts without a token | Request is rejected with an authentication error | FR-11 |
| DF-TC-07 | Create a contact with valid information | Contact is created successfully | FR-12 to FR-19 |
| DF-TC-08 | Create a contact without a required first name | Validation error is returned | FR-12 to FR-19 |
| DF-TC-09 | Update an existing contact | Updated information is returned or displayed | FR-21 to FR-22 |
| DF-TC-10 | Delete an existing contact and retrieve the list again | Deleted contact is no longer present in the list | FR-23 to FR-24 |

---

## 8. Data Security Considerations

1. Passwords must not be stored or exposed as plain text. Actual implementation requires verification.
2. Authentication tokens must be treated as sensitive data.
3. Contact operations should require valid authentication.
4. A user should not be able to access another user's private contacts.
5. Invalid or missing input should be handled through appropriate validation responses.
6. Secrets and credentials must not be committed to GitHub.

**Verification status:** Cross-user access control, password storage implementation, and token expiration behavior require additional verification.

---

## 9. Open Questions and Verification Items

| ID | Verification Item | Status |
|---|---|---|
| DV-01 | Confirm actual database technology and schema | [verify] |
| DV-02 | Confirm actual User primary key field name | [verify] |
| DV-03 | Confirm actual Contact primary key field name | [verify] |
| DV-04 | Confirm how Contact ownership is stored | [verify] |
| DV-05 | Confirm authentication token storage mechanism | [verify] |
| DV-06 | Confirm token expiration and renewal behavior | [verify] |
| DV-07 | Confirm database-level email uniqueness constraint | [verify] |
| DV-08 | Confirm whether users can access only their own contacts | [verify] |

---

## 10. Conclusion

This document provides a logical view of the Contact List Application's data flow and data relationships.

The Level-0 DFD explains the interaction between the user and the application. The Level-1 DFD breaks down the main registration, authentication, and contact management processes. The ERD represents the proposed relationships between User, Contact, and Authentication Token entities.

The diagrams and data model will support test design, API testing, data validation, security testing, and traceability.

Actual backend database details remain subject to verification.