# System Architecture — Toolshop (`practicesoftwaretesting.com`)

## 1. Context Diagram
```mermaid
flowchart LR
    Guest["Guest / Customer Browser"] -->|"HTTPS (Angular SPA)"| UI["Toolshop Web UI\npracticesoftwaretesting.com"]
    Admin["Admin Browser"] -->|"HTTPS (Admin SPA)"| UI
    UI -->|"HTTPS REST + JWT Bearer"| API["Toolshop REST API\napi.practicesoftwaretesting.com"]
    API -->|"SQL / ORM"| DB[("MySQL / Relational DB\nUsers, Products, Carts, Invoices")]
    API -->|"SSE Stream"| SSE["/sales-stream\nLive Sales Events"]
    API -->|"Simulated"| Pay["Payment Check\n/payment/check"]
    API -->|"PDF Engine"| PDF["Invoice PDF Generator\n/invoices/{id}/download-pdf"]
    Tests["Playwright Test Suite\nUI + API + axe-core"] -->|"Browser + HTTP"| UI
    Tests -->|"APIRequestContext"| API
```

## 2. Authentication Flow (JWT Bearer)
1. User registers via `POST /users/register` (`FR-AUTH-01`, `API-01`).
2. User logs in via `POST /users/login` with `{ email, password }` (`FR-AUTH-05`, `API-02`).
3. API returns `{ access_token, token_type: "bearer", expires_in }`.
4. Angular SPA stores the JWT and sends `Authorization: Bearer <access_token>` on protected requests (`/users/me`, `/favorites`, `/invoices`, `/users/{id}`).
5. Token refresh is supported via `GET /users/refresh`; logout invalidates the token via `GET /users/logout` (`FR-AUTH-09`).
6. Optional 2FA is exposed via `POST /totp/setup` and `POST /totp/verify`.

## 3. API Endpoint Inventory (from `docs/evidence/openapi.json`)
| Group | Method & Path | Auth | SRS ID(s) |
| :--- | :--- | :--- | :--- |
| **User** | `POST /users/register` | Public | `FR-AUTH-01`, `FR-AUTH-02`, `API-01` |
| **User** | `POST /users/login` | Public | `FR-AUTH-05`, `FR-AUTH-06`, `API-02` |
| **User** | `POST /users/forgot-password` | Public | `FR-AUTH-08` |
| **User** | `POST /users/change-password` | Bearer | `FR-ACC-05` `[verify]` |
| **User** | `GET /users/me` | Bearer | `FR-AUTH-05`, `API-03`, `NFR-04` |
| **User** | `GET /users/logout` | Bearer | `FR-AUTH-09` |
| **User** | `GET /users/refresh` | Bearer | `API-02` |
| **User** | `GET /users`, `GET /users/search`, `QUERY /users/search` | Admin | Out of customer scope |
| **User** | `GET /users/{userId}`, `PUT /users/{userId}`, `PATCH /users/{userId}`, `DELETE /users/{userId}` | Bearer/Admin | `FR-ACC-05`, `API-10`, `NFR-05` |
| **Product** | `GET /products`, `QUERY /products`, `GET /products/search`, `QUERY /products/search` | Public | `FR-CAT-01`, `FR-CAT-02`, `API-04` |
| **Product** | `GET /products/{productId}`, `GET /products/{productId}/related` | Public | `FR-PROD-01`, `FR-PROD-06`, `API-05` |
| **Product** | `POST /products`, `PUT/PATCH/DELETE /products/{productId}` | Admin | Out of customer scope |
| **Product Spec** | `GET /products/{productId}/specs`, `GET /products/{productId}/specs/{specId}`, `GET /product-specs/names` | Public | `FR-PROD-02` |
| **Product Spec** | `POST/PUT/DELETE /products/{productId}/specs*` | Admin | Out of customer scope |
| **Category** | `GET /categories`, `GET /categories/tree`, `QUERY /categories/tree`, `GET /categories/tree/{categoryId}`, `GET/QUERY /categories/search` | Public | `FR-CAT-05`, `FR-CAT-08`, `API-06` |
| **Category** | `POST/PUT/PATCH/DELETE /categories*` | Admin | Out of customer scope |
| **Brand** | `GET /brands`, `GET /brands/{brandId}`, `GET/QUERY /brands/search` | Public | `FR-CAT-06`, `API-06` |
| **Brand** | `POST/PUT/PATCH/DELETE /brands*` | Admin | Out of customer scope |
| **Cart** | `POST /carts`, `POST /carts/{id}`, `GET /carts/{cartId}`, `PUT /carts/{cartId}/product/quantity`, `DELETE /carts/{cartId}/product/{productId}`, `DELETE /carts/{cartId}` | Public (cart ID) | `FR-CART-01`..`04`, `API-07` |
| **Favorite** | `GET /favorites`, `POST /favorites`, `GET /favorites/{favoriteId}`, `DELETE /favorites/{favoriteId}` | Bearer | `FR-ACC-01`..`03`, `API-08`, `API-10` |
| **Invoice** | `GET /invoices`, `POST /invoices`, `GET /invoices/{invoiceId}`, `PUT/PATCH /invoices/{invoiceId}`, `PUT /invoices/{invoiceId}/status`, `GET/QUERY /invoices/search` | Bearer | `FR-CHK-03`, `FR-ACC-04`, `API-09`, `API-10` |
| **Invoice** | `POST /invoices/guest` | Public | `FR-CHK-01`, `FR-CHK-04` |
| **Invoice** | `GET /invoices/{invoice_number}/download-pdf`, `GET /invoices/{invoice_number}/download-pdf-status` | Bearer | `FR-CHK-05` |
| **Payment** | `POST /payment/check` | Public/Bearer | `FR-CHK-03`, `API-12` |
| **Contact** | `POST /messages`, `POST /messages/{messageId}/attach-file` | Public/Bearer | `FR-ACC-06`, `FR-ACC-07`, `API-11` |
| **Contact** | `GET /messages`, `GET /messages/{messageId}`, `POST /messages/{messageId}/reply`, `PUT /messages/{messageId}/status` | Bearer/Admin | `API-11` |
| **Misc** | `GET /images`, `GET /postcode-lookup`, `GET /sales-stream`, `GET /reports/*`, `POST /totp/*` | Public/Admin | Supporting endpoints |

## 4. Test Seams
- **API Seeding & Cleanup Seam:** `POST /users/register` + `POST /users/login` lets each test run create fresh isolated users via API without touching shared accounts. `DELETE /carts/{cartId}` and `DELETE /favorites/{favoriteId}` clean up test state.
- **Stable DOM Attributes (`data-test`):** Nearly all interactive controls expose `[data-test="..."]` attributes, decoupling tests from CSS framework changes.
- **Direct API Context (`APIRequestContext`):** Playwright can bypass the UI to verify backend state (`GET /carts/{id}`, `GET /invoices`, `GET /favorites`) against what the UI renders.
- **Deliberate Buggy Environment:** `https://with-bugs.practicesoftwaretesting.com` provides a dedicated seam for negative/defect-hunting validation (`B9`).

## 5. Testability Risks
| ID | Risk | Impact | Mitigation |
| :--- | :--- | :--- | :--- |
| TR-01 | **Shared public demo state / periodic DB reset** | Pre-seeded test accounts or products may disappear or be modified by other users. | Dynamically register unique test users per run via `POST /users/register` and fetch live product IDs via `GET /products`. |
| TR-02 | **Angular SPA async rendering & debounce** | Search and filter clicks may resolve slightly after DOM click, causing race conditions. | Wait on `page.waitForResponse` for `/products` or assert Playwright auto-retrying locators instead of fixed sleeps. |
| TR-03 | **Cart ID stored in browser `sessionStorage`/`localStorage`** | API-created carts are not automatically visible in UI unless storage is synced or cart is created via UI. | Use UI for cart UI tests, or inject cart ID / `storageState` in fixtures. |
| TR-04 | **Rate limiting on public hosted demo** | Parallel workers hammering `/users/register` or `/users/login` could trigger HTTP `429`. | Reuse authenticated `storageState` (`auth.setup.js`) and cap CI workers to `2`. |
| TR-05 | **Email/SMTP & PDF async generation** | Forgot-password emails cannot be verified via inbox; invoice PDF status may be async (`download-pdf-status`). | Verify HTTP status/response payload on forgot-password and poll `download-pdf-status` before downloading PDF. |
