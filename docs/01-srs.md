# Toolshop — Software Requirements Specification v1.2

## Change History
| Version | Date | Change | Source |
| :--- | :--- | :--- | :--- |
| 1.0 | 2026-12-26 | Initial SRS drafted from live Toolshop exploration and OpenAPI v5.0.0 spec | `docs/evidence/feature-inventory.md`, `docs/evidence/openapi.json` |
| 1.1 | 2026-12-26 | Applied SRS-R1 review decisions: clarified DOB format, cart creation vs add, payment options `[verify]`, `DELETE /carts/{cartId}`, `PUT/PATCH` profile, and `NFR-01` timing measure | `docs/00-ai-review-log.md` (SRS-R1) |
| 1.2 | 2026-12-26 | Verified 10 `[verify]` items in live Toolshop UI/API: confirmed 9 items/page, exact error strings, guest redirect, and 401/404 payloads | Live verification (`docs/evidence/empty-search.png`, `docs/evidence/contact-error.png`) |

## 1. Introduction
### 1.1 Purpose
This Software Requirements Specification (SRS) defines the functional, API, and non-functional requirements for **Practice Software Testing — Toolshop** (`https://practicesoftwaretesting.com`) to guide QA planning, test design, and Playwright UI/API automation.

### 1.2 Scope
- **In Scope:** User registration and authentication, product catalog browsing/searching/filtering/sorting, product details and specs, shopping cart management, guest/authenticated checkout and invoicing, user account (profile, favorites, invoices), contact form, and core REST API endpoints.
- **Out of Scope:** Live payment gateway settlement (simulated via `/payment/check`), email SMTP delivery verification, and third-party hosting infrastructure.

### 1.3 Glossary
- **SRS / FR / NFR / API:** Software Requirements Specification / Functional / Non-Functional / API Requirement.
- **P1 / P2 / P3:** Priority 1 (release-critical), Priority 2 (important), Priority 3 (nice to have).
- **`[verify]`:** Unconfirmed behaviour that must be checked against the live app in Task A7.

### 1.4 References
- Live UI: `https://practicesoftwaretesting.com`
- OpenAPI 3.0 Spec: `docs/evidence/openapi.json` (Toolshop API v5.0.0)
- Feature Inventory: `docs/evidence/feature-inventory.md`

## 2. Overall Description
- **User Classes:**
  - **Guest:** Unauthenticated visitor browsing catalog, using cart, submitting contact messages, or guest checkout.
  - **Customer:** Registered, authenticated user with JWT Bearer token managing favorites, profile, and order invoices.
  - **Admin:** Privileged user managing products, categories, brands, users, and reports.
- **Environment & Constraints:** Angular SPA frontend communicating with a Laravel REST API (`https://api.practicesoftwaretesting.com`). Automated tests run on Chromium, Firefox, and WebKit.
- **Assumptions:** Public demo environment resets periodically; automated tests must create isolated test users and clean up created resources.

---

## 3. Functional Requirements

### 3.1 Area 1: Authentication & Registration (`AUTH`)
| ID | Requirement | Priority | Acceptance Criteria | Source |
| :--- | :--- | :--- | :--- | :--- |
| FR-AUTH-01 | User registration with valid details | P1 | Submitting valid first name, last name, DOB (`YYYY-MM-DD`), address, phone, unique email, and valid password returns HTTP `201` and redirects to `/auth/login`. | Screen: Register, API: `POST /users/register` |
| FR-AUTH-02 | Duplicate email registration rejected | P1 | Registering with an already existing email returns HTTP `422` and displays a validation error message without creating a duplicate account. | API: `POST /users/register`, Assumption `[verify]` |
| FR-AUTH-03 | Registration required-field validation | P1 | Submitting the registration form with empty required fields blocks submission and displays 12 field-level `[data-test$="-error"]` messages. | Screen: Register (verified A7) |
| FR-AUTH-04 | Password policy enforcement on registration | P2 | Submitting a weak password that violates Toolshop's password policy fails validation with an explicit password error message. | Assumption `[verify]` |
| FR-AUTH-05 | Valid customer login | P1 | Entering registered email and password and clicking `[data-test="login-submit"]` returns HTTP `200` with `access_token` and navigates to `/account`. | Screen: Login, API: `POST /users/login` |
| FR-AUTH-06 | Invalid credentials login rejected | P1 | Entering wrong email or password displays `[data-test="login-error"]` with text `"Invalid email or password"` and returns HTTP `401`. | Screen: Login (`docs/evidence/login-error.png`) |
| FR-AUTH-07 | Empty login fields validation | P2 | Clicking login with empty email or password displays `[data-test="email-error"]` (`"Email is required"`) and `[data-test="password-error"]` (`"Password is required"`). | Screen: Login (verified A7) |
| FR-AUTH-08 | Forgot password request | P2 | Submitting a registered email on `/auth/forgot-password` calls `POST /users/forgot-password` and returns a confirmation message. | Screen: Login, API: `POST /users/forgot-password` |
| FR-AUTH-09 | User logout invalidates session | P1 | Clicking Sign Out calls `GET /users/logout`, clears the stored JWT token, and redirects to `/auth/login` or `/`. | API: `GET /users/logout` `[verify]` |
| FR-AUTH-10 | Protected account route redirects guest | P1 | Navigating directly to `/account` without a valid token redirects the user to `/auth/login`. | Screen: `/account` (verified A7) |

### 3.2 Area 2: Product Catalog, Search, Filter & Sort (`CAT`)
| ID | Requirement | Priority | Acceptance Criteria | Source |
| :--- | :--- | :--- | :--- | :--- |
| FR-CAT-01 | Display paginated product catalog on home page | P1 | Loading `/` renders 9 paginated product cards per page with `[data-test="product-name"]` and price, fetched from `GET /products`. | Screen: Home, API: `GET /products` (verified A7) |
| FR-CAT-02 | Keyword product search | P1 | Entering `"Pliers"` in `[data-test="search-query"]` and clicking `[data-test="search-submit"]` displays only products matching `"Pliers"` in their name/description. | Screen: Home, API: `GET /products/search` |
| FR-CAT-03 | Empty / no-match search result handling | P2 | Searching for `"xyznonexistent999"` displays 0 product cards and `"There are no products found."`. | Screen: Home (`docs/evidence/empty-search.png`, verified A7) |
| FR-CAT-04 | Reset search filter | P2 | Clicking `[data-test="search-reset"]` clears the search input and restores the full default product list. | Screen: Home |
| FR-CAT-05 | Filter products by category | P1 | Selecting a category checkbox under `[data-test="filters"]` updates the grid to show only products belonging to that category. | Screen: Home |
| FR-CAT-06 | Filter products by brand | P2 | Selecting a brand checkbox under `[data-test="filters"]` updates the grid to show only products of that brand. | Screen: Home |
| FR-CAT-07 | Sort products by name and price | P2 | Selecting `Name (A - Z)`, `Name (Z - A)`, `Price (Low - High)`, or `Price (High - Low)` in `[data-test="sort"]` reorders displayed products accordingly. | Screen: Home |
| FR-CAT-08 | Category navigation menu filtering | P2 | Clicking a category link (e.g., `[data-test="nav-hand-tools"]`) navigates to `/category/:slug` and displays only products in that category. | Screen: Home |

### 3.3 Area 3: Product Details & Comparison (`PROD`)
| ID | Requirement | Priority | Acceptance Criteria | Source |
| :--- | :--- | :--- | :--- | :--- |
| FR-PROD-01 | View product detail page | P1 | Clicking any product card opens `/product/:id` showing `[data-test="product-name"]`, `[data-test="unit-price"]`, `[data-test="product-description"]`, and `[data-test="co2-rating-badge"]`. | Screen: Product Detail |
| FR-PROD-02 | View product specifications table | P2 | When a product has specs, `[data-test="product-specs"]` renders `[data-test="spec-row"]` entries with name, value, and unit. | Screen: Product Detail, API: `GET /products/{productId}/specs` |
| FR-PROD-03 | Adjust product quantity with stepper buttons | P1 | Clicking `[data-test="increase-quantity"]` increments `[data-test="quantity"]` by 1; clicking `[data-test="decrease-quantity"]` decrements it down to a minimum of `1`. | Screen: Product Detail |
| FR-PROD-04 | Prevent zero or negative quantity input | P2 | Entering `0` or `-1` in `[data-test="quantity"]` prevents adding invalid quantity to cart or resets/disables submission. | Screen: Product Detail `[verify]` |
| FR-PROD-05 | Add product to comparison list | P3 | Clicking `[data-test="add-to-compare"]` adds the product to the comparison list and shows a confirmation toast. | Screen: Product Detail `[verify]` |
| FR-PROD-06 | View related products | P3 | Product detail page displays related items returned by `GET /products/{productId}/related`. | API: `GET /products/{productId}/related` |

### 3.4 Area 4: Shopping Cart (`CART`)
| ID | Requirement | Priority | Acceptance Criteria | Source |
| :--- | :--- | :--- | :--- | :--- |
| FR-CART-01 | Add product to cart | P1 | Clicking `[data-test="add-to-cart"]` creates a cart (`POST /carts`) if none exists, then adds the item (`POST /carts/{id}`), increments the navbar cart badge, and shows a confirmation toast. | Screen: Product Detail, API: `POST /carts`, `POST /carts/{id}` |
| FR-CART-02 | View cart line items and total | P1 | Navigating to `/checkout` displays each added item's title, quantity, unit price, line total, and overall cart total. | API: `GET /carts/{cartId}` `[verify]` |
| FR-CART-03 | Update item quantity in cart | P1 | Changing an item's quantity in the cart calls `PUT /carts/{cartId}/product/quantity` and recalculates line and cart totals. | API: `PUT /carts/{cartId}/product/quantity` |
| FR-CART-04 | Remove item from cart | P1 | Clicking the remove button for an item calls `DELETE /carts/{cartId}/product/{productId}` and removes the row from the cart. | API: `DELETE /carts/{cartId}/product/{productId}` |
| FR-CART-05 | Out-of-stock product cannot be added | P2 | On an out-of-stock product, `[data-test="add-to-cart"]` is disabled and an `"Out of stock"` notice is shown. | Assumption `[verify]` |

### 3.5 Area 5: Checkout & Invoicing (`CHK`)
| ID | Requirement | Priority | Acceptance Criteria | Source |
| :--- | :--- | :--- | :--- | :--- |
| FR-CHK-01 | Checkout step 1 — cart review & sign-in prompt | P1 | Authenticated users can proceed past Sign In step; guests are prompted to sign in, register, or continue as guest. | API: `POST /invoices/guest` `[verify]` |
| FR-CHK-02 | Checkout billing address validation | P1 | Submitting billing address with missing required fields (street, city, country, postal code) blocks progression to payment. | Assumption `[verify]` |
| FR-CHK-03 | Complete checkout with valid payment | P1 | Selecting a payment method (e.g., Bank Transfer / Cash on Delivery `[verify]`) and confirming calls `POST /payment/check` and `POST /invoices`, displaying an invoice number. | API: `POST /payment/check`, `POST /invoices` |
| FR-CHK-04 | Guest checkout creates guest invoice | P2 | Completing checkout as a guest calls `POST /invoices/guest` and returns HTTP `201` with an invoice number. | API: `POST /invoices/guest` |
| FR-CHK-05 | Download invoice PDF | P2 | Requesting invoice PDF calls `GET /invoices/{invoice_number}/download-pdf` and returns a valid PDF binary response. | API: `GET /invoices/{invoice_number}/download-pdf` |

### 3.6 Area 6: My Account, Favorites & Contact (`ACC`)
| ID | Requirement | Priority | Acceptance Criteria | Source |
| :--- | :--- | :--- | :--- | :--- |
| FR-ACC-01 | Add product to favorites as authenticated user | P2 | Authenticated user clicking `[data-test="add-to-favorites"]` calls `POST /favorites` and saves the product to `/account/favorites`. | Screen: Product Detail, API: `POST /favorites` |
| FR-ACC-02 | Guest cannot add favorites | P2 | Unauthenticated user clicking `[data-test="add-to-favorites"]` receives an unauthorized error message (`"Unauthorized, can not add product to your favorite list."`). | API: `POST /favorites` `[verify]` |
| FR-ACC-03 | Remove product from favorites | P2 | Removing a favorite on `/account/favorites` calls `DELETE /favorites/{favoriteId}` and removes it from the list. | API: `DELETE /favorites/{favoriteId}` |
| FR-ACC-04 | View customer order history (invoices) | P1 | Navigating to `/account/invoices` calls `GET /invoices` and lists only the logged-in customer's invoices. | API: `GET /invoices` |
| FR-ACC-05 | Customer profile update | P2 | Updating profile fields on `/account/profile` calls `PUT` or `PATCH /users/{userId}` and persists changes across page reload. | API: `PUT/PATCH /users/{userId}` |
| FR-ACC-06 | Submit contact form with valid data | P1 | Filling first name, last name, email, subject, and a message >= 50 characters on `/contact` and clicking `[data-test="contact-submit"]` returns HTTP `200`/`201` and shows a success confirmation. | Screen: Contact, API: `POST /messages` |
| FR-ACC-07 | Contact form message minimum length validation | P2 | Submitting `/contact` with a message shorter than 50 characters displays `[data-test="message-error"]` with `"Message must be minimal 50 characters"`. | Screen: Contact (`docs/evidence/contact-error.png`, verified A7) |

---

## 4. API Requirements
| ID | Requirement | Priority | Acceptance Criteria | Source |
| :--- | :--- | :--- | :--- | :--- |
| API-01 | `POST /users/register` creates user | P1 | Valid payload returns `201` with user object (`id`, `email`); missing fields return `422`. | `openapi.json` |
| API-02 | `POST /users/login` issues JWT | P1 | Valid credentials return `200` with `access_token`, `token_type: "bearer"`, `expires_in`; invalid credentials return `401`. | `openapi.json` |
| API-03 | `GET /users/me` returns authenticated profile | P1 | Valid Bearer token returns `200` with current user details; missing/invalid token returns `401`. | `openapi.json` |
| API-04 | `GET /products` & `GET /products/search` | P1 | Returns `200` with `data` array and pagination metadata; `?q=<term>` filters results by term. | `openapi.json` |
| API-05 | `GET /products/{productId}` | P1 | Valid ID returns `200` with product object; nonexistent ID returns `404`. | `openapi.json` |
| API-06 | `GET /categories/tree` & `GET /brands` | P2 | Returns `200` with array of categories/brands. | `openapi.json` |
| API-07 | Cart lifecycle (`POST /carts`, `POST /carts/{id}`, `GET`, `PUT`, `DELETE`) | P1 | Creating cart returns `201` with `id`; adding/updating/deleting items reflects in `GET /carts/{cartId}`; `DELETE /carts/{cartId}` cleans up the cart. | `openapi.json` |
| API-08 | `POST /favorites` & `DELETE /favorites/{id}` | P2 | Authenticated request returns `201` / `200` or `204`; unauthenticated request returns `401`. | `openapi.json` |
| API-09 | `POST /invoices` & `GET /invoices` | P1 | Authenticated user creating invoice returns `201` with `invoice_number`; `GET /invoices` returns only that user's invoices. | `openapi.json` |
| API-10 | Data isolation on `GET /invoices/{invoiceId}`, `GET /favorites/{favoriteId}`, & `GET /users/{userId}` | P1 | User A requesting User B's invoice, favorite, or user record returns `403` or `404` (never `200` with User B's data). | `openapi.json` `[verify]` |
| API-11 | `POST /messages` contact endpoint | P1 | Valid contact payload returns `200`/`201`; invalid email or short message returns `422`. | `openapi.json` |
| API-12 | `POST /payment/check` | P2 | Valid payment check payload returns `200` with payment status message. | `openapi.json` |

---

## 5. Non-Functional Requirements
| ID | Category | Requirement | Measure |
| :--- | :--- | :--- | :--- |
| NFR-01 | Performance | Home catalog page load | Navigating to `/` renders `[data-test="product-name"]` in under `3000 ms` measured via Playwright timing. |
| NFR-02 | Performance | Search API response time | `GET /products/search?q=pliers` responds with HTTP `200` in under `1500 ms`. |
| NFR-03 | Security | Password masking | Password inputs on `/auth/login` and `/auth/register` use `type="password"` so characters are masked. |
| NFR-04 | Security | Auth token protection | Unauthenticated requests to `/users/me`, `/favorites`, and `/invoices` return HTTP `401`. |
| NFR-05 | Security | Cross-user data isolation | User A cannot read or modify User B's invoices, favorites, or profile via UI or API (`401`/`403`/`404`). |
| NFR-06 | Accessibility | WCAG 2.1 AA smoke compliance | Critical pages (`/`, `/auth/login`, `/contact`) have `0` critical axe-core violations. |
| NFR-07 | Compatibility | Cross-browser support | All P1 UI flows pass on Chromium, Firefox, and WebKit latest Playwright engines. |
| NFR-08 | Reliability | Test suite determinism | Full automated suite passes `3` consecutive runs with `< 5%` flakiness. |
| NFR-09 | Usability | Form validation feedback | Every required form field displays a visible error message within `1 second` of invalid submission. |
| NFR-10 | Maintainability | Secret hygiene | `0` credentials, API keys, or `.env` files exist in Git commit history. |

---

## 6. Live Verification Log (Task A7)
1. `FR-CAT-01` (**Confirmed**): Home catalog renders exactly `9` product cards on initial load.
2. `FR-CAT-03` (**Confirmed**): Searching `"xyznonexistent999"` displays `"There are no products found."` (`docs/evidence/empty-search.png`).
3. `FR-AUTH-07` (**Confirmed**): Empty login shows `"Email is required"` and `"Password is required"`.
4. `FR-AUTH-10` (**Confirmed**): Guest navigating to `/account` redirects to `https://practicesoftwaretesting.com/auth/login`.
5. `FR-ACC-07` (**SRS gap resolved**): Exact error message is `"Message must be minimal 50 characters"` (`docs/evidence/contact-error.png`).
6. `FR-AUTH-03` (**Confirmed**): Empty registration submit triggers `12` `[data-test$="-error"]` field validation messages.
7. `API-03` / `NFR-04` (**Confirmed**): `GET /users/me` without token returns `401 {"message":"Unauthorized"}`.
8. `API-08` (**Confirmed**): `POST /favorites` without token returns `401 {"message":"Unauthorized"}`.
9. `API-09` (**Confirmed**): `GET /invoices` without token returns `401 {"message":"Unauthorized"}`.
10. `API-05` (**Confirmed**): `GET /products/00000000000000000000000000` returns `404 {"message":"Requested item not found"}`.
