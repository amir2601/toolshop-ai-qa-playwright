# AI Usage Log

| Task | Tool and Model | Prompt File | What the AI Produced | What You Changed | Time Saved (Est.) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A1 | Antigravity (Gemini) | `AGENTS.md`, `docs/prompts/01-05` | Repo skeleton, rules file, reviewer agent, 5 reusable prompts, `.env.example`, `.gitignore`, log templates | Tailored rules to Toolshop URLs, added strict `[verify]` and no-secrets guardrails | 45 min |
| A2 | Antigravity (Gemini) | `docs/prompts/01-srs.md` | `docs/01-srs.md` v1.0 (42 FRs across 6 areas, 12 API reqs, 10 NFRs) + `docs/evidence/feature-inventory.md` | Verified live `[data-test]` locators and login error text before finalizing; tagged all assumptions with `[verify]` | 90 min |
| A3 | Antigravity (Gemini) | `docs/prompts/02-srs-review.md` | 12 SRS-R1 review findings | Accepted 8, Changed 1, Rejected 3 with documented rationale; updated SRS to v1.1 | 35 min |
| A4 | Antigravity (Gemini) | `docs/prompts/03-architecture-and-data.md` | `docs/02-architecture.md` with context diagram, full endpoint inventory, auth flow, test seams, 5 testability risks | Mapped every endpoint from `openapi.json` to SRS IDs and added rate-limit/demo-state mitigations | 45 min |
| A5 | Antigravity (Gemini) | `docs/prompts/03-architecture-and-data.md` | `docs/03-data-model.md` with Level-0/1 DFDs, 8-entity ERD, and 10 data-model test ideas | Verified entity fields (`CART`, `INVOICE`, `FAVORITE`) against `openapi.json` schemas | 60 min |
| A6 | Antigravity (Gemini) | `docs/prompts/03-architecture-and-data.md` | `docs/04-interfaces.md` with 16 interface specs (`IF-01`..`IF-16`) and contract tests | Checked HTTP status codes and auth requirements against OpenAPI spec | 45 min |
| A7 | Antigravity (Gemini) | `docs/01-srs.md` §6 | Verified 10 `[verify]` items against live Toolshop UI & API; captured `empty-search.png` & `contact-error.png` | Updated `01-srs.md` to v1.2 with exact error strings and HTTP status codes | 40 min |
| A8 | Antigravity (Gemini) | `docs/prompts/03-architecture-and-data.md` | `05-adr/0001-framework.md` and `05-adr/0002-test-data-and-auth.md` | Verified 3 real options per ADR and enforced `.env` + dynamic API user seeding | 30 min |
| A9 | Antigravity (Gemini) | `.github/agents/qa-reviewer.md` | `docs/06-compliance-review.md` (`DESIGN-R1`) | Mapped all P1 reqs and documented 4 out-of-scope API areas | 30 min |
| A10 | Antigravity (Gemini) | `docs/prompts/02-srs-review.md` | `docs/07-qa-strategy.md` v2 + 8 `STRATEGY-R1` findings | Rejected unethical 500-VU load test on public demo; added measurable exit criteria | 40 min |
| B1 | Antigravity (Gemini) | `docs/07-qa-strategy.md` | `docs/08-test-plan.md` | Aligned environments, suspension criteria, and schedule with Toolshop | 25 min |
| B2 | Antigravity (Gemini) | `docs/prompts/04-test-design.md` | 5 Gherkin `.feature` files in `docs/09-acceptance/` (38 scenarios) | Added `@FR-`/`@API-`/`@NFR-` tags and exact verified error strings | 45 min |
| B3 | Antigravity (Gemini) | `docs/prompts/04-test-design.md` | `docs/10-test-cases.csv` (85 test cases across EP, BVA, DT, ST) | Balanced UI + API cases and added two-user isolation cases | 60 min |
| B4 | Antigravity (Gemini) | `docs/prompts/02-srs-review.md` | 16 `TC-R1` review findings (total 40 findings across all rounds) | Rejected out-of-scope fuzzing/admin tests; tightened BVA & assertions | 35 min |
| B5 | Antigravity (Gemini) | `docs/prompts/05-automation.md` | `playwright.config.js`, `src/api/ToolshopApi.js`, 7 POM classes in `src/pages/`, `src/fixtures/auth.setup.js` | Verified every `[data-test]` locator against live Toolshop DOM | 60 min |
| B6 | Antigravity (Gemini) | `docs/prompts/05-automation.md` | 4 API spec files (33 tests) + 5 UI spec files (41 tests) incl. E2E, data isolation, axe-core | Fixed `house_number` in Register/Checkout, cart badge sync, and tagged 3 real app defects with `test.fail()` | 90 min |
| B7 | Antigravity (Gemini) | `docs/08-test-plan.md` | `.github/workflows/tests.yml` | Configured `ubuntu-latest`, Node 20, 3 browsers, GitHub Secrets, and HTML report artifact | 15 min |
| B8 | Antigravity (Gemini) | `npx playwright test` | `docs/11-execution-report.md` (3 consecutive full-suite runs: 113/115 = 98.26%) | Verified real run outputs and documented `TC-CHK-003` / `TC-API-023` behavior | 30 min |
| B9 | Antigravity (Gemini) | `tests/` + `with-bugs` | `docs/12-defect-summary.md` (5 verified defects: `DEF-01`..`DEF-05`) | Reproduced each defect directly against live API/UI before logging | 35 min |
| B10 | Antigravity (Gemini) | `docs/01-srs.md`, `docs/10-test-cases.csv` | `docs/13-traceability.md` (100% P1 coverage across 28 P1 reqs) | Verified every SRS ID mapped to scenario, TC, and automated test | 30 min |
| B11 | Antigravity (Gemini) | `docs/11`..`13` | `docs/14-test-summary.md` + `README.md` (with 6 concrete AI-error reflections) | Added Conditional Go decision and real examples caught during execution | 30 min |
