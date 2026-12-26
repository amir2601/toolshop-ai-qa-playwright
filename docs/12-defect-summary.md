# Defect Summary (`B9`)

All defects below were directly observed during automated test execution and live exploratory testing on `practicesoftwaretesting.com`, `api.practicesoftwaretesting.com`, and `with-bugs.practicesoftwaretesting.com`.

| Defect ID | Title | SRS ID | Severity | Environment | GitHub Issue | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `DEF-01` | Backend `POST /messages` accepts `< 50`-char message despite UI enforcing 50-char minimum | `API-11`, `FR-ACC-07` | Medium | `api.practicesoftwaretesting.com` | [#4](https://github.com/amir2601/toolshop-ai-qa-playwright/issues/4) | `TC-API-029` (`test.fail()`), `docs/evidence/contact-error.png` |
| `DEF-02` | `POST /invoices/guest` documented in OpenAPI v5.0.0 returns `404 Not Found` | `FR-CHK-04`, `API-09` | High | `api.practicesoftwaretesting.com` | [#5](https://github.com/amir2601/toolshop-ai-qa-playwright/issues/5) | `TC-CHK-005` (`test.fail()`), `docs/evidence/openapi.json` |
| `DEF-03` | `/auth/login` password visibility toggle button fails WCAG `button-name` (critical) | `NFR-06` | High | `practicesoftwaretesting.com/auth/login` | [#1](https://github.com/amir2601/toolshop-ai-qa-playwright/issues/1) | `TC-NFR-003` (`test.fail()`), `axe-core` scan |
| `DEF-04` | Contact page fails to render `[data-test="first-name"]` form field on buggy build | `FR-ACC-06` | High | `with-bugs.practicesoftwaretesting.com/contact` | [#2](https://github.com/amir2601/toolshop-ai-qa-playwright/issues/2) | `docs/evidence/defect-with-bugs-sort.png`, Playwright timeout log |
| `DEF-05` | `POST /invoices` rejects valid `US` address (`Austin, Texas, 78701`) with `422` city/country mismatch | `FR-CHK-03`, `API-09` | Medium | `api.practicesoftwaretesting.com` | [#3](https://github.com/amir2601/toolshop-ai-qa-playwright/issues/3) | `TC-API-023` failure log (`task-289`, `task-294`, `task-299`) |

---

## Detailed Defect Reports

### `DEF-01`: Backend `POST /messages` lacks 50-character minimum validation
- **SRS ID:** `API-11`, `FR-ACC-07` | **Severity:** Medium
- **Steps:** Send `POST https://api.practicesoftwaretesting.com/messages` with `message` of length `49`.
- **Expected:** HTTP `422` validation error matching UI rule (`"Message must be minimal 50 characters"`).
- **Actual:** API returns HTTP `200` and accepts the short message.

### `DEF-02`: `POST /invoices/guest` returns `404 Not Found`
- **SRS ID:** `FR-CHK-04`, `API-09` | **Severity:** High
- **Steps:** Create a cart via `POST /carts`, add an item, and send `POST https://api.practicesoftwaretesting.com/invoices/guest` per `openapi.json`.
- **Expected:** HTTP `201` with `invoice_number`.
- **Actual:** API returns HTTP `404`.

### `DEF-03`: Critical accessibility violation (`button-name`) on `/auth/login`
- **SRS ID:** `NFR-06` | **Severity:** High
- **Steps:** Open `https://practicesoftwaretesting.com/auth/login` and run `@axe-core/playwright`.
- **Expected:** `0` critical accessibility violations.
- **Actual:** `axe-core` reports a critical `button-name` violation because the password toggle button has no discernible text or `aria-label`.

### `DEF-04`: Contact form missing `[data-test="first-name"]` on `with-bugs`
- **SRS ID:** `FR-ACC-06` | **Severity:** High
- **Steps:** Navigate to `https://with-bugs.practicesoftwaretesting.com/contact` and attempt to fill `[data-test="first-name"]`.
- **Expected:** Contact form fields render and accept input.
- **Actual:** Locator `[data-test="first-name"]` times out after 30s (`TimeoutError`).

### `DEF-05`: `POST /invoices` rejects valid `US` address with `422`
- **SRS ID:** `FR-CHK-03`, `API-09` | **Severity:** Medium
- **Steps:** Register a user with `Austin, Texas, US, 78701`, create a cart, and call `POST /invoices` with `cash-on-delivery`.
- **Expected:** HTTP `201` with `invoice_number`.
- **Actual:** Returns HTTP `422` (`"The billing_country does not match the entered address. The city does not belong to the selected country."`).
