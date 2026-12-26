# AI Review Log

All AI-generated artifacts are reviewed before acceptance. Every finding is recorded with its round, severity, human decision (`Accepted`, `Changed`, or `Rejected`), and rationale.

| ID | Round | Finding | Severity | Decision | Reason |
| :--- | :--- | :--- | :--- | :--- | :--- |
| REV-01 | SRS-R1 | `FR-AUTH-01` does not specify the required Date of Birth format (`YYYY-MM-DD`) or minimum age check. | Medium | Accepted | Added `YYYY-MM-DD` format expectation to `FR-AUTH-01` and marked age check `[verify]` for A7. |
| REV-02 | SRS-R1 | `FR-AUTH-04` assumes an 8-character password minimum without checking Toolshop's actual password rule. | High | Changed | Kept `[verify]` tag and changed wording to verify exact API/UI rule in A7 rather than hardcoding 8 chars prematurely. |
| REV-03 | SRS-R1 | `FR-CAT-01` says "at least 1 product card" but does not mention pagination page size (`9` items per page). | Low | Accepted | Updated `FR-CAT-01` to verify paginated grid and page controls. |
| REV-04 | SRS-R1 | `FR-CAT-05` and `FR-CAT-06` should be merged into one generic filter requirement to reduce test count. | Low | Rejected | Category and Brand filters hit different query parameters (`by_category`, `by_brand`) and UI sections; keeping them separate improves traceability. |
| REV-05 | SRS-R1 | `FR-PROD-05` (compare) and `FR-PROD-06` (related products) are P3 and should be deleted from SRS. | Low | Rejected | Keeping P3 requirements in the SRS documents full scope even if only P1/P2 are automated first. |
| REV-06 | SRS-R1 | `FR-CART-01` mentions `POST /carts` and `POST /carts/{id}` together without clarifying first-item vs subsequent-item flow. | Medium | Accepted | Clarified that first add creates a cart (`POST /carts`) and subsequent adds use `POST /carts/{id}`. |
| REV-07 | SRS-R1 | `FR-CHK-03` does not list the specific simulated payment method names supported in Toolshop. | Medium | Accepted | Added `[verify]` to confirm exact payment dropdown options (`Bank Transfer`, `Cash on Delivery`, `Credit Card`, `Buy Now Pay Later`, `Gift Card`) in A7. |
| REV-08 | SRS-R1 | `FR-ACC-05` uses `PUT /users/{userId}` only; OpenAPI also exposes `PATCH /users/{userId}`. | Low | Accepted | Updated `FR-ACC-05` Source to `PUT/PATCH /users/{userId}`. |
| REV-09 | SRS-R1 | `API-07` should include `DELETE /carts/{cartId}` for test data cleanup. | Medium | Accepted | Added `DELETE /carts/{cartId}` to `API-07` acceptance criteria. |
| REV-10 | SRS-R1 | `NFR-01` ("under 3.0 seconds on desktop broadband") is unmeasurable in CI without a concrete Playwright timing check. | Medium | Accepted | Clarified `NFR-01` to measure `page.goto('/')` until `[data-test="product-name"]` visible `< 3000 ms` in Playwright. |
| REV-11 | SRS-R1 | Suggest adding a requirement for Admin `POST /products` image upload. | Low | Rejected | Admin product creation is out of scope for customer-focused Week 2 automation; we already cover Admin/API via read-only checks. |
| REV-12 | SRS-R1 | `API-10` data isolation only mentions invoices; should also cover `GET /favorites/{favoriteId}` if IDs are accessed cross-user. | High | Accepted | Added `favorites` cross-user isolation check to `API-10` and `NFR-05`. |
| REV-13 | DESIGN-R1 | `02-architecture.md` includes `/sales-stream` SSE and `/reports/*` endpoints not mapped to any SRS requirement. | Low | Accepted | Documented in `06-compliance-review.md` §2 as out-of-customer-scope endpoints for completeness. |
| REV-14 | DESIGN-R1 | `FR-PROD-03` quantity stepper is a UI-only interaction not explicitly represented in `IF-11`. | Low | Accepted | Marked Partial in `06-compliance-review.md` and assigned to `ProductPage` POM. |
| REV-15 | DESIGN-R1 | Suggest adding GraphQL schema diagrams to `03-data-model.md`. | Low | Rejected | Toolshop exposes a REST OpenAPI 3.0 API only; GraphQL does not exist in this app. |
| REV-16 | DESIGN-R1 | `FR-CHK-01` multi-step checkout wizard needs explicit UI state coverage beyond `IF-15`. | Medium | Accepted | Assigned explicit step coverage to `CheckoutPage` POM. |
| REV-17 | STRATEGY-R1 | Initial strategy draft had no mitigation for public demo DB resets breaking static credentials. | High | Accepted | Added `RSK-05` and aligned with `05-adr/0002` dynamic API registration. |
| REV-18 | STRATEGY-R1 | Initial exit criteria said "all tests pass cleanly" without a measurable threshold. | Medium | Accepted | Replaced with 100% P1 coverage, >= 95% pass rate across 3 runs, and 0 critical axe violations. |
| REV-19 | STRATEGY-R1 | Suggest running k6 load tests for 500 concurrent users against `practicesoftwaretesting.com`. | High | Rejected | Running a 500-VU load test against a shared public demo site is unethical and could trigger IP bans/outages. |
| REV-20 | STRATEGY-R1 | Cross-browser testing was initially limited to Chromium only. | Medium | Accepted | Added `RSK-06` and configured P1 UI tests across Chromium, Firefox, and WebKit (`NFR-07`). |
| REV-21 | STRATEGY-R1 | Accessibility testing had no specific pages named. | Low | Accepted | Scoped `NFR-06` axe-core smoke checks to `/`, `/auth/login`, and `/contact`. |
| REV-22 | STRATEGY-R1 | Strategy missed rate-limiting risk from parallel Playwright workers. | Medium | Accepted | Added `RSK-08` capping CI workers to `2` and reusing `storageState`. |
| REV-23 | STRATEGY-R1 | Suggest testing real Stripe credit card settlement in checkout. | Medium | Rejected | Toolshop uses a simulated `/payment/check` endpoint; real payment gateway settlement is out of scope (`01-srs.md` §1.2). |
| REV-24 | STRATEGY-R1 | Strategy should explicitly require `storageState` auth reuse to speed up UI runs. | Low | Accepted | Added to `RSK-08` mitigation and `05-adr/0002`. |
| REV-25 | TC-R1 | `docs/10-test-cases.csv` initially lacked Boundary Value Analysis cases at exact `49` and `50` characters for `FR-ACC-07` / `FR-ACC-06`. | Medium | Accepted | Added `TC-ACC-006` (50 chars), `TC-ACC-007` (49 chars), and `TC-API-028`/`029`. |
| REV-26 | TC-R1 | `TC-AUTH-009..011` should be structured as a Decision Table covering all empty-field combinations on login. | Low | Accepted | Tagged `TC-AUTH-009..011` with `DT` covering email-empty, password-empty, and both-empty. |
| REV-27 | TC-R1 | `TC-API-026` only tested cross-user invoice access; cross-user profile (`GET /users/{userA_id}`) was missing. | High | Accepted | Added `TC-API-027` for cross-user profile isolation. |
| REV-28 | TC-R1 | Suggest removing `TC-API-019` (`DELETE /carts/{id}`) because users don't delete carts in the UI. | Low | Rejected | API cart deletion is essential for test data cleanup (`05-adr/0002`) and verifying `API-07`. |
| REV-29 | TC-R1 | `TC-PROD-003` and `TC-PROD-004` didn't test the lower boundary `qty=1` decrement guard. | Medium | Accepted | Added `TC-PROD-003` specifically testing decrement at `qty=1`. |
| REV-30 | TC-R1 | Suggest adding SQL injection payloads in `TC-CAT-002` search test. | Low | Rejected | Penetration/security fuzzing on a shared public demo site is out of scope and could trigger WAF blocks. |
| REV-31 | TC-R1 | `TC-CHK-002` (missing billing street) had vague expected result "fails". | Medium | Accepted | Clarified expected result: proceed action is blocked or validation error shown. |
| REV-32 | TC-R1 | Duplicate test case for `GET /products` pagination in both `FR-CAT-01` and `API-04`. | Low | Rejected | `TC-CAT-001` tests UI rendering (9 cards) while `TC-API-008` tests the REST JSON contract; both are needed. |
| REV-33 | TC-R1 | `TC-API-006` (`GET /users/me`) missed testing the negative unauthenticated `401` case. | High | Accepted | Added `TC-API-007` for missing Authorization header returning `401`. |
| REV-34 | TC-R1 | `TC-ACC-001` and `TC-ACC-003` didn't specify cleanup of created favorites. | Low | Accepted | Chained add -> delete state transition (`ST`) so test data is cleaned up. |
| REV-35 | TC-R1 | `TC-NFR-001` (page load) didn't specify what DOM element marks load completion. | Medium | Accepted | Defined completion as `[data-test="product-name"]` visible `< 3000 ms`. |
| REV-36 | TC-R1 | Suggest testing `POST /products` admin creation in `10-test-cases.csv`. | Low | Rejected | Admin product CRUD is out of scope (`01-srs.md` §1.2). |
| REV-37 | TC-R1 | `TC-CHK-003` and `TC-CHK-004` should verify an invoice number is displayed, not just a generic toast. | Medium | Accepted | Updated expected result to assert invoice number display. |
| REV-38 | TC-R1 | `TC-API-012` (`GET /products/invalid`) should check exact `404` message `"Requested item not found"`. | Low | Accepted | Updated expected result to exact `404 Requested item not found`. |
| REV-39 | TC-R1 | `TC-CAT-003` empty search test missed checking that `0` product cards are rendered. | Medium | Accepted | Updated expected result to `0 cards and "There are no products found."`. |
| REV-40 | TC-R1 | `TC-AUTH-014` (`/account` redirect) didn't specify target redirect URL `/auth/login`. | Medium | Accepted | Updated expected result to `Redirected to /auth/login`. |
