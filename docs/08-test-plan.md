# Test Plan — Toolshop (`practicesoftwaretesting.com`)

## 1. Scope
- **In Scope:** Customer-facing UI and REST API for Authentication & Registration (`FR-AUTH-01`..`10`), Catalog/Search/Filter/Sort (`FR-CAT-01`..`08`), Product Details (`FR-PROD-01`..`04`), Shopping Cart (`FR-CART-01`..`05`), Checkout & Invoicing (`FR-CHK-01`..`05`), Account/Favorites/Contact (`FR-ACC-01`..`07`), API contracts (`API-01`..`12`), and NFRs (`NFR-01`..`10`).
- **Out of Scope:** Admin CRUD endpoints (`POST /products`, `DELETE /users`), live SMTP inbox checks, and real payment settlement.

## 2. Test Approach & Levels
- **API Contract & Integration Testing (`tests/api/`):** Direct HTTP validation via Playwright `APIRequestContext` covering status codes, JSON schemas, auth boundaries, and two-user data isolation.
- **UI Functional & E2E Testing (`tests/ui/`):** Page Object Model (POM) tests covering user flows, form validation, cart/checkout E2E, and cross-browser parity.
- **Accessibility & Performance Checks:** `@axe-core/playwright` WCAG 2.1 AA smoke scans (`NFR-06`) and timing assertions (`NFR-01`, `NFR-02`).

## 3. Environments
- **Primary UI:** `https://practicesoftwaretesting.com`
- **Primary API:** `https://api.practicesoftwaretesting.com`
- **Defect-Hunting Target (B9):** `https://with-bugs.practicesoftwaretesting.com`
- **Browsers:** Chromium, Firefox, WebKit (Playwright latest)
- **CI:** GitHub Actions (`ubuntu-latest`, Node 20)

## 4. Schedule & Roles
- **Part A (Design & Strategy):** Completed (`A1`–`A10`).
- **Part B (Test Design, Automation & Reporting):**
  - `B1`–`B4`: Test Plan, Gherkin Acceptance Criteria, 80+ Test Cases, `TC-R1` Review.
  - `B5`–`B7`: Playwright Framework, 70+ Automated Tests, GitHub Actions CI.
  - `B8`–`B11`: 3x Execution Analysis, Defect Reports, Traceability Matrix, Test Summary.
- **Roles:** Individual QA Engineer (test design, review decisions, automation, defect verification) + AI Assistant (drafting, code scaffolding, review).

## 5. Risks & Mitigations
- **Public DB resets:** Mitigated via dynamic API user registration (`05-adr/0002-test-data-and-auth.md`).
- **Rate limiting (`429`):** Mitigated via `storageState` auth reuse and `workers: 2` in CI.
- **Async Angular rendering:** Mitigated via Playwright auto-retrying assertions and response waits.

## 6. Entry, Exit & Suspension Criteria
- **Entry:** `01-srs.md` v1.2, `06-compliance-review.md`, and `07-qa-strategy.md` v2 complete; target URLs return HTTP `200`.
- **Exit:** 100% P1 SRS coverage in `13-traceability.md`, >= 95% pass rate across 3 consecutive runs, 0 critical axe violations, 0 secrets in Git.
- **Suspension:** Suspend automated runs if `practicesoftwaretesting.com` or `api.practicesoftwaretesting.com` returns `5xx` for > 5 minutes or blocks CI runner IPs.

## 7. Deliverables
- `docs/09-acceptance/*.feature`, `docs/10-test-cases.csv`, `src/`, `tests/`, `.github/workflows/tests.yml`, `docs/11-execution-report.md`, `docs/12-defect-summary.md`, `docs/13-traceability.md`, `docs/14-test-summary.md`.
