# Test Summary Report & AI Reflection (`B11`)

## 1. Executive Summary & Results
- **Application:** Toolshop (`https://practicesoftwaretesting.com` & `https://api.practicesoftwaretesting.com`)
- **Automated Suite:** 74 unique tests (41 UI + 33 API), executing **115 total test runs** per invocation (including `@P1` cross-browser runs on Firefox & WebKit).
- **3-Run Stability:** **113 / 115 passed (98.26%)** across 3 consecutive runs (`docs/11-execution-report.md`).
- **P1 Coverage:** **100%** (28 / 28 P1 requirements traced in `docs/13-traceability.md`).

## 2. Open Defects & Risks
- **5 Defects Logged (`docs/12-defect-summary.md`):**
  - `DEF-01` (Medium): `POST /messages` backend accepts `< 50` chars.
  - `DEF-02` (High): `POST /invoices/guest` returns `404` despite being in OpenAPI v5.0.0.
  - `DEF-03` (High): `/auth/login` fails `axe-core` critical `button-name` check.
  - `DEF-04` (High): `with-bugs` contact page fails to render `[data-test="first-name"]`.
  - `DEF-05` (Medium): `POST /invoices` intermittently rejects `US` address with `422` city/country validation.

## 3. Go / No-Go Recommendation
**Conditional Go:** Core customer journeys (registration, login, catalog search/filter/sort, cart CRUD, data isolation, and cross-browser Firefox/WebKit P1 flows) are stable. Recommend fixing `DEF-02` (guest checkout endpoint) and `DEF-03` (login accessibility) before production release.

---

## 4. Reflection: Where the AI Was Wrong & How We Caught It (5+ Concrete Examples)
1. **Missing `house_number` in `RegisterPage.js` & `CheckoutPage.js`:** The AI initially omitted `[data-test="house_number"]` when scaffolding the registration and checkout Page Objects. Running `TC-AUTH-001` and `TC-CHK-003` against the live app immediately exposed `"House number is required"` and a disabled `"Proceed to checkout"` button.
2. **`country` `<select>` Element vs Text Input:** The AI generated `checkout.country.fill('US')` assuming it was a text input, and later assumed the `<option>` label matched `'US'`. Playwright's `error-context.md` DOM snapshot revealed it was a `<select>` with full country names (`"United States of America (the)"`).
3. **`POST /users/register` Duplicate Email Status (`422` vs `409`):** The AI assumed Laravel returned `422` for duplicate email registration. Live API execution of `TC-API-003` returned `409 Conflict`, which we verified and updated in the test and review log.
4. **`POST /invoices` Required `payment_details` & City/Country Coupling:** The AI's initial `buildBillingPayload()` omitted `payment_details: {}` and paired `"Dhaka"` with `"US"`. Live API execution returned `422` with the exact validation rule (`"The city does not belong to the selected country"`).
5. **Frontend vs Backend Contact Validation Mismatch (`DEF-01`):** The AI assumed `POST /messages` enforced the same 50-character minimum as the Angular contact form. Running `TC-API-029` against the live API proved the backend returned `200 OK` for a 49-character message, uncovering a real API validation gap.
6. **Angular Async Re-render Timing in `HomePage.sortBy()`:** The AI waited only for the `/products` HTTP `200` response before reading DOM prices, causing `TC-CAT-007` to read stale pre-sort prices. Inspecting the failure showed Angular needed a short tick to re-render the sorted cards.
