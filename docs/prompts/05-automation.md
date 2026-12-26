# Prompt 05 — Playwright POM & API Automation

Using `docs/05-adr/0001-framework.md`, `docs/05-adr/0002-test-data-and-auth.md`, and `docs/10-test-cases.csv`:
Implement Page Objects in `src/pages/`, API client in `src/api/`, and fixtures in `src/fixtures/`.
Write 40+ UI tests in `tests/ui/` and 30+ API tests in `tests/api/`, including:
- 1+ full end-to-end purchase journey
- 1+ data-isolation test (User A cannot access User B's orders/cart/profile)
- 1+ accessibility smoke test using `@axe-core/playwright`
Every test title or tag must cite its SRS ID and TC ID. Never hardcode credentials; read from `.env`.
