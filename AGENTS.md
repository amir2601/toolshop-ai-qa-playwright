# Project Rules — Toolshop QA Automation (Assignment 18)

## Application Under Test
- **App:** Practice Software Testing — Toolshop
- **UI Base URL:** `https://practicesoftwaretesting.com`
- **API Base URL:** `https://api.practicesoftwaretesting.com`
- **Buggy UI URL (for defect hunting B9):** `https://with-bugs.practicesoftwaretesting.com`
- **OpenAPI Spec:** `docs/evidence/openapi.json`

## Tech Stack
- **Test Runner:** Playwright Test (`@playwright/test`) with JavaScript (CommonJS)
- **Accessibility:** `@axe-core/playwright`
- **CI:** GitHub Actions (`.github/workflows/tests.yml`)

## Engineering & QA Rules
1. **Never invent endpoints, fields, or error messages.** Every endpoint, payload, status code, and UI message must be verified against `docs/evidence/openapi.json` or the live app in `docs/evidence/`.
2. **Everything traces to an SRS ID.** Every architecture section, interface (`IF-xx`), Gherkin scenario, test case (`TC-...`), automated test, and defect report must cite an SRS ID (e.g., `FR-AUTH-01`, `API-01`, `NFR-01`).
3. **Mark uncertainty with `[verify]`.** Never guess silently. Any unverified assumption must be tagged `[verify]` and checked in the live app.
4. **No secrets in Git or prompts.** Credentials live only in `.env` (gitignored) or GitHub Actions Secrets. Never commit passwords, API keys, or tokens.
5. **Test Independence & Cleanup:** Tests must create their own test data via API/fixtures and clean up created resources where supported. Never modify or delete other users' data.
6. **Reliable Locators:** Prefer `[data-test="..."]`, `getByRole()`, and `getByLabel()`. Avoid brittle CSS class chains or XPath.
7. **Assertions:** Never weaken an assertion to make a failing test pass. A failing test on a valid expectation is a potential defect.
