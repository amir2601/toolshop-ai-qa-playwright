# ADR 0001: Test Automation Framework Choice

## Status
Accepted

## Context
We need a single automation framework for Toolshop (`practicesoftwaretesting.com`) supporting UI tests across Chromium, Firefox, and WebKit, direct REST API testing, accessibility scanning (`axe-core`), and GitHub Actions CI reporting.

## Options Considered
1. **Playwright Test (JavaScript)**
   - Pros: Native multi-browser support (Chromium, Firefox, WebKit), built-in `APIRequestContext` for REST API tests, auto-waiting locators, `storageState` auth reuse, native HTML reporter + trace viewer, `@axe-core/playwright` integration.
   - Cons: Node.js ecosystem only; requires installing browser binaries in CI.
2. **Cypress**
   - Pros: Good developer experience and time-travel UI.
   - Cons: No WebKit/Safari parity on Linux CI in the same runner model; weaker multi-tab/API-first ergonomics compared to Playwright.
3. **Selenium WebDriver + Mocha**
   - Pros: Broad language support and W3C standard.
   - Cons: Requires manual driver/wait management, separate HTTP client (`axios`/`supertest`), and custom reporting setup.

## Decision
Use **Playwright Test (JavaScript)** with `@axe-core/playwright`.

## Consequences
- Both UI (`tests/ui/`) and API (`tests/api/`) tests run in one unified `npx playwright test` command and produce one consolidated HTML report artifact in CI.
- All P1 UI tests can run across Chromium, Firefox, and WebKit out of the box (`NFR-07`).
