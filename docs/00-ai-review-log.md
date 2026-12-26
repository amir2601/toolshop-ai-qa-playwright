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
