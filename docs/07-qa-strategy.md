# QA Strategy v2 — Toolshop (`practicesoftwaretesting.com`)

## 1. Scope & Objectives
Validate all P1 and P2 functional, API, and non-functional requirements for Toolshop (`docs/01-srs.md` v1.2) using an automated Playwright UI + API test suite, plus exploratory defect hunting on `with-bugs.practicesoftwaretesting.com`.

## 2. Risk Analysis Table
| Risk ID | Risk Description | Impact | Likelihood | Priority | SRS ID(s) | Mitigation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `RSK-01` | Broken authentication or session leak allows guest access to `/account` or `/invoices` | High | Medium | P1 | `FR-AUTH-05`, `FR-AUTH-10`, `NFR-04` | Automated negative auth UI + API `401` tests on every push |
| `RSK-02` | Cross-user data exposure (User A reads User B's invoice or profile) | High | Medium | P1 | `API-10`, `NFR-05` | Dedicated two-user data-isolation API test (`User A` vs `User B`) |
| `RSK-03` | Cart total calculation mismatch or lost cart items during checkout | High | Medium | P1 | `FR-CART-01`..`04`, `FR-CHK-03` | E2E checkout journey verifying UI totals against `GET /carts/{id}` |
| `RSK-04` | Search or category/brand filters return wrong or stale products | Medium | Medium | P1 | `FR-CAT-02`, `FR-CAT-05`, `FR-CAT-06` | Network-synchronized UI filter tests + `GET /products/search` API tests |
| `RSK-05` | Public demo DB reset invalidates hardcoded test accounts | High | High | P1 | `FR-AUTH-01`, `NFR-08` | Dynamic API user registration in `auth.setup.js` (`05-adr/0002`) |
| `RSK-06` | Cross-browser rendering or locator breakage on Firefox/WebKit | Medium | Medium | P1 | `NFR-07` | Run P1 UI suite across Chromium, Firefox, and WebKit |
| `RSK-07` | Critical accessibility barriers (missing labels, contrast) on core pages | Medium | Medium | P2 | `NFR-06` | Run `@axe-core/playwright` smoke scan on `/`, `/auth/login`, `/contact` |
| `RSK-08` | Rate limiting (`429`) from excessive parallel API calls in CI | Medium | Low | P2 | `NFR-08` | Reuse `storageState` for UI tests and limit CI workers to `2` |

## 3. Test Mix & Levels
- **API Contract & Integration Tests (`tests/api/`):** ~45% of suite (`30+` tests) — fast, deterministic checks for Auth, Products, Categories/Brands, Carts, Favorites, Invoices, Contact, and Data Isolation.
- **UI Functional & E2E Tests (`tests/ui/`):** ~50% of suite (`40+` tests) — POM-driven browser tests covering Auth, Catalog, Product Detail, Cart, Checkout, Contact, and full E2E purchase flow.
- **Accessibility & Performance Checks:** ~5% of suite — `@axe-core/playwright` WCAG 2.1 AA smoke checks (`NFR-06`) and page load / API timing assertions (`NFR-01`, `NFR-02`).

## 4. Entry & Exit Criteria
### Entry Criteria
- `docs/01-srs.md` v1.2, `docs/05-adr/*`, and `docs/06-compliance-review.md` approved.
- Live Toolshop UI (`practicesoftwaretesting.com`) and API (`api.practicesoftwaretesting.com`) return HTTP `200`.

### Exit Criteria (Measurable)
- **100%** of P1 requirements have at least one passing automated test (`docs/13-traceability.md`).
- **>= 95%** overall test pass rate across **3 consecutive** full-suite runs (`NFR-08`).
- **0** critical `axe-core` accessibility violations on `/`, `/auth/login`, and `/contact` (`NFR-06`).
- **0** secrets or `.env` files in Git history (`NFR-10`).
- All open defects logged with reproduction steps and evidence (`docs/12-defect-summary.md`).
