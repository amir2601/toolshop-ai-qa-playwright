# Requirements Traceability Matrix (`B10`)

**P1 Coverage:** 28 / 28 P1 requirements covered by acceptance scenarios, test cases, and automated Playwright tests (**100% P1 coverage**).

| SRS ID | Priority | Acceptance Scenario (`docs/09-acceptance/`) | Test Case ID(s) (`docs/10-test-cases.csv`) | Automated Test (`tests/`) | Status |
| :--- | :---: | :--- | :--- | :--- | :--- |
| `FR-AUTH-01` | P1 | `auth.feature`: Register new customer | `TC-AUTH-001` | `tests/ui/auth.ui.spec.js` | Passed |
| `FR-AUTH-02` | P1 | `auth.feature`: Reject duplicate email | `TC-AUTH-002` | `tests/ui/auth.ui.spec.js` | Passed |
| `FR-AUTH-03` | P1 | `auth.feature`: Block empty registration | `TC-AUTH-003` | `tests/ui/auth.ui.spec.js` | Passed |
| `FR-AUTH-04` | P2 | `auth.feature`: Reject weak password | `TC-AUTH-004`, `TC-AUTH-005` | Covered via API/BVA | Manual/API |
| `FR-AUTH-05` | P1 | `auth.feature`: Valid customer login | `TC-AUTH-006` | `tests/ui/auth.ui.spec.js` | Passed |
| `FR-AUTH-06` | P1 | `auth.feature`: Reject invalid login | `TC-AUTH-007`, `TC-AUTH-008` | `tests/ui/auth.ui.spec.js` | Passed |
| `FR-AUTH-07` | P2 | `auth.feature`: Empty login errors | `TC-AUTH-009`..`011` | `tests/ui/auth.ui.spec.js` | Passed |
| `FR-AUTH-08` | P2 | `auth.feature`: Forgot password | `TC-AUTH-012` | `tests/api/auth.api.spec.js` | Passed |
| `FR-AUTH-09` | P1 | `auth.feature`: Sign out invalidates session | `TC-AUTH-013` | `tests/ui/checkout-and-account.ui.spec.js` + `auth.api.spec.js` | Passed |
| `FR-AUTH-10` | P1 | `auth.feature`: Redirect guest from `/account` | `TC-AUTH-014` | `tests/ui/auth.ui.spec.js` | Passed |
| `FR-CAT-01` | P1 | `catalog.feature`: Paginated catalog | `TC-CAT-001`, `TC-CAT-010` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-CAT-02` | P1 | `catalog.feature`: Keyword search | `TC-CAT-002` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-CAT-03` | P2 | `catalog.feature`: Empty search state | `TC-CAT-003` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-CAT-04` | P2 | `catalog.feature`: Reset search | `TC-CAT-004` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-CAT-05` | P1 | `catalog.feature`: Filter by category | `TC-CAT-005` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-CAT-06` | P2 | `catalog.feature`: Filter by brand | `TC-CAT-006` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-CAT-07` | P2 | `catalog.feature`: Sort products | `TC-CAT-007`, `TC-CAT-008` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-CAT-08` | P2 | `catalog.feature`: Nav category menu | `TC-CAT-009` | `tests/ui/catalog.ui.spec.js` | Passed |
| `FR-PROD-01` | P1 | `cart-and-product.feature`: Product details | `TC-PROD-001` | `tests/ui/product-and-cart.ui.spec.js` | Passed |
| `FR-PROD-02` | P2 | `cart-and-product.feature`: Product specs | `TC-PROD-002` | `tests/ui/product-and-cart.ui.spec.js` + `catalog.api.spec.js` | Passed |
| `FR-PROD-03` | P1 | `cart-and-product.feature`: Qty stepper | `TC-PROD-003`, `TC-PROD-004` | `tests/ui/product-and-cart.ui.spec.js` | Passed |
| `FR-PROD-04` | P2 | `cart-and-product.feature`: Zero qty guard | `TC-PROD-005`, `TC-PROD-006` | Covered in `10-test-cases.csv` | Planned |
| `FR-PROD-05` | P3 | — | `TC-PROD-007` | `tests/ui/product-and-cart.ui.spec.js` | Passed |
| `FR-PROD-06` | P3 | — | `TC-PROD-008` | Covered in `10-test-cases.csv` | Planned |
| `FR-CART-01` | P1 | `cart-and-product.feature`: Add to cart | `TC-CART-001` | `tests/ui/product-and-cart.ui.spec.js` | Passed |
| `FR-CART-02` | P1 | `cart-and-product.feature`: View cart | `TC-CART-002` | `tests/ui/product-and-cart.ui.spec.js` | Passed |
| `FR-CART-03` | P1 | `cart-and-product.feature`: Update cart qty | `TC-CART-003` | `tests/ui/product-and-cart.ui.spec.js` | Passed |
| `FR-CART-04` | P1 | `cart-and-product.feature`: Remove from cart | `TC-CART-004` | `tests/ui/product-and-cart.ui.spec.js` | Passed |
| `FR-CART-05` | P2 | — | `TC-CART-005` | Covered in `10-test-cases.csv` | Planned |
| `FR-CHK-01` | P1 | `checkout-and-account.feature`: Checkout flow | `TC-CHK-001` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `FR-CHK-02` | P1 | `checkout-and-account.feature`: Billing validation | `TC-CHK-002` | `tests/ui/checkout-and-account.ui.spec.js` (`proceed-3` disabled check) | Passed |
| `FR-CHK-03` | P1 | `checkout-and-account.feature`: E2E checkout | `TC-CHK-003`, `TC-CHK-004` | `tests/ui/checkout-and-account.ui.spec.js` | Flaky (`DEF-05`) |
| `FR-CHK-04` | P2 | `checkout-and-account.feature`: Guest invoice | `TC-CHK-005` | `tests/api/cart-and-checkout.api.spec.js` | Known Fail (`DEF-02`) |
| `FR-CHK-05` | P2 | `checkout-and-account.feature`: Invoice PDF | `TC-CHK-006` | Covered in `10-test-cases.csv` | Planned |
| `FR-ACC-01` | P2 | `checkout-and-account.feature`: Add favorite | `TC-ACC-001` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `FR-ACC-02` | P2 | `checkout-and-account.feature`: Guest favorite | `TC-ACC-002` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `FR-ACC-03` | P2 | `checkout-and-account.feature`: Remove favorite | `TC-ACC-003` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `FR-ACC-04` | P1 | `checkout-and-account.feature`: Order history | `TC-ACC-004` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `FR-ACC-05` | P2 | `checkout-and-account.feature`: Profile update | `TC-ACC-005` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `FR-ACC-06` | P1 | `checkout-and-account.feature`: Valid contact | `TC-ACC-006` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `FR-ACC-07` | P2 | `checkout-and-account.feature`: Short contact msg | `TC-ACC-007`, `TC-ACC-008` | `tests/ui/checkout-and-account.ui.spec.js` | Passed |
| `API-01`..`08` | P1/P2 | `api-and-nfr.feature` | `TC-API-001`..`022` | `tests/api/auth`, `catalog`, `cart-and-checkout`, `account-isolation` | Passed |
| `API-09` | P1 | `api-and-nfr.feature` | `TC-API-023`..`025` | `tests/api/cart-and-checkout.api.spec.js` | Partial (`DEF-05`) |
| `API-10` | P1 | `api-and-nfr.feature`: Data isolation | `TC-API-026`, `TC-API-027` | `tests/api/account-isolation.api.spec.js` | Passed |
| `API-11` | P1/P2 | `api-and-nfr.feature` | `TC-API-028`, `TC-API-029` | `tests/api/account-isolation.api.spec.js` | `DEF-01` tracked |
| `API-12` | P2 | `api-and-nfr.feature` | `TC-API-030` | `tests/api/cart-and-checkout.api.spec.js` | Passed |
| `NFR-01`..`10` | P1/P2 | `api-and-nfr.feature` | `TC-NFR-001`..`003`, `TC-AUTH-015` | `tests/ui/a11y.ui.spec.js`, `catalog.api.spec.js`, `product-and-cart.ui.spec.js` | Partial (`DEF-03`) |
