# Design Compliance Review (`DESIGN-R1`)

Reviewed `docs/02-architecture.md`, `docs/03-data-model.md`, and `docs/04-interfaces.md` against `docs/01-srs.md` v1.2.

## 1. P1 Requirement Compliance Matrix
| SRS ID | Requirement Summary | Design Coverage | Status | Action |
| :--- | :--- | :--- | :--- | :--- |
| `FR-AUTH-01` | Valid user registration | `IF-01`, `P1.0`, `USER` | Compliant | None |
| `FR-AUTH-02` | Duplicate email rejected | `IF-01`, ERD `USER.email UK` | Compliant | None |
| `FR-AUTH-03` | Registration required fields | `IF-01`, `01-srs.md` v1.2 | Compliant | Verify all 12 error locators in UI test |
| `FR-AUTH-05` | Valid customer login | `IF-02`, Auth Flow step 2 | Compliant | None |
| `FR-AUTH-06` | Invalid login rejected | `IF-02`, `docs/evidence/login-error.png` | Compliant | None |
| `FR-AUTH-09` | Logout invalidates session | `IF-04`, Auth Flow step 5 | Compliant | Add post-logout `/users/me` `401` check |
| `FR-AUTH-10` | Protected `/account` redirect | Arch §2, `01-srs.md` v1.2 | Compliant | Automate redirect test in `tests/ui/` |
| `FR-CAT-01` | Paginated product catalog | `IF-06`, `P2.0`, `PRODUCT` | Compliant | None |
| `FR-CAT-02` | Keyword product search | `IF-07`, `P2.0` | Compliant | None |
| `FR-CAT-05` | Filter products by category | `IF-06`, `IF-10`, `CATEGORY` | Compliant | None |
| `FR-PROD-01` | View product detail page | `IF-08`, `PRODUCT` | Compliant | None |
| `FR-PROD-03` | Adjust quantity stepper | `IF-11`, `CART_ITEM` | Partial | UI-only stepper behavior not modeled in `IF-11`; cover in `ProductPage` POM |
| `FR-CART-01` | Add product to cart | `IF-11`, `P3.0`, `CART` | Compliant | None |
| `FR-CART-02` | View cart items and total | `IF-11`, DFD `P3.0`, Data Idea #4 | Compliant | None |
| `FR-CART-03` | Update item quantity in cart | `IF-12`, `CART_ITEM` | Compliant | None |
| `FR-CART-04` | Remove item from cart | `IF-12`, `CART_ITEM` | Compliant | None |
| `FR-CHK-01` | Checkout step 1 & guest prompt | `IF-15`, `P4.0` | Partial | Ensure checkout UI steps (Cart -> Sign In -> Address -> Payment) are modeled in `CheckoutPage` |
| `FR-CHK-02` | Checkout billing address validation | `P4.0`, `IF-15` | Compliant | Cover missing address fields in UI & API |
| `FR-CHK-03` | Complete checkout with payment | `IF-14`, `IF-15`, `INVOICE` | Compliant | None |
| `FR-ACC-04` | View customer order history | `IF-15`, `INVOICE` | Compliant | None |
| `FR-ACC-06` | Submit valid contact form | `IF-16`, `P5.0` | Compliant | None |
| `API-01..05, 07, 09..11` | Core P1 REST API contracts | `IF-01..16`, `02-architecture.md` §3 | Compliant | Implement contract tests in `tests/api/` |
| `NFR-01..10` | Performance, security, a11y, CI | `05-adr/0001`, `05-adr/0002` | Compliant | Enforce via axe-core, timing, and secret-hygiene checks |

## 2. Design Elements Not Requested by Any SRS Requirement
1. **`/sales-stream` (SSE endpoint)** in `02-architecture.md` §3 — Present in `openapi.json` and live footer toggle, but out of customer P1/P2 SRS scope. Action: Keep in endpoint inventory for completeness; do not automate.
2. **`/reports/*` (7 Admin report endpoints)** in `02-architecture.md` §3 — Admin analytics; out of customer SRS scope. Action: Marked "Out of customer scope".
3. **`/totp/setup` and `/totp/verify`** in `02-architecture.md` §2 — Optional 2FA not in SRS. Action: Documented for awareness; excluded from test suite.
4. **`/postcode-lookup`** in `02-architecture.md` §3 — Supporting endpoint in `openapi.json`; not required by SRS. Action: Excluded from automation.
