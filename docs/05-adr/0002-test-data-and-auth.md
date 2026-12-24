# ADR-0002: Test Data and Authentication Strategy

## 1. Status

Accepted

## 2. Date

23 December 2026

## 3. Context

The Contact List Application requires authenticated API and UI testing.

Automated tests need valid user credentials and authentication tokens to access protected contact operations.

Test data must also be managed carefully to avoid exposing sensitive information or creating unnecessary test data.

## 4. Decision

The project uses environment variables for authentication credentials and API configuration.

The following environment variables are used:

- `BASE_URL`
- `API_EMAIL`
- `API_PASSWORD`

Actual credentials are stored in a local `.env` file and GitHub repository secrets.

The `.env` file is excluded from Git using `.gitignore`.

The `.env.example` file contains variable names and placeholder values only.

Authentication tokens must not be committed to the repository or included in public reports.

## 5. Test Data Strategy

The project uses test data for:

- User login.
- Contact creation.
- Contact retrieval.
- Contact update.
- Contact deletion.
- Negative API validation.

Tests should use unique contact data where necessary to reduce conflicts between test executions.

Created test contacts should be cleaned up when the test scenario requires it.

## 6. Authentication Strategy

The authentication workflow is:

1. Read credentials from environment variables.
2. Send a login request to the API.
3. Receive an authentication token.
4. Use the token for protected contact API operations.
5. Keep credentials and tokens out of Git-tracked files and public logs.

Tests without authentication should verify that protected operations reject unauthorized requests.

## 7. Alternatives Considered

| Option | Advantages | Disadvantages |
|---|---|---|
| Hardcoded credentials | Simple to implement | Exposes sensitive information |
| Environment variables | Keeps credentials outside source code | Requires local and CI configuration |
| Shared static test data | Easy to reuse | May cause test conflicts |
| Unique test data | Reduces conflicts between tests | Requires additional data management |

## 8. Consequences

### Positive Consequences

- Credentials are separated from source code.
- Authentication can be configured locally and in CI.
- Test data conflicts can be reduced.
- Sensitive tokens are less likely to be exposed.

### Negative Consequences

- Environment variables must be configured correctly.
- Missing credentials can cause test failures.
- Test data cleanup requires additional implementation.

## 9. Implementation

The project uses:

- `.env` for local configuration.
- `.env.example` for configuration documentation.
- `.gitignore` to exclude `.env`.
- GitHub Secrets for CI credentials.
- API authentication for protected contact operations.

## 10. Review

This decision will be reviewed if authentication requirements, test data management, or CI configuration changes.