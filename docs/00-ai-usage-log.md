# AI Usage Log

| Task | Tool and Model | Prompt File | What the AI Produced | What You Changed | Time Saved (Est.) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A1 | Antigravity (Gemini) | `AGENTS.md`, `docs/prompts/01-05` | Repo skeleton, rules file, reviewer agent, 5 reusable prompts, `.env.example`, `.gitignore`, log templates | Tailored rules to Toolshop URLs, added strict `[verify]` and no-secrets guardrails | 45 min |
| A2 | Antigravity (Gemini) | `docs/prompts/01-srs.md` | `docs/01-srs.md` v1.0 (42 FRs across 6 areas, 12 API reqs, 10 NFRs) + `docs/evidence/feature-inventory.md` | Verified live `[data-test]` locators and login error text before finalizing; tagged all assumptions with `[verify]` | 90 min |
| A3 | Antigravity (Gemini) | `docs/prompts/02-srs-review.md` | 12 SRS-R1 review findings | Accepted 8, Changed 1, Rejected 3 with documented rationale; updated SRS to v1.1 | 35 min |
| A4 | Antigravity (Gemini) | `docs/prompts/03-architecture-and-data.md` | `docs/02-architecture.md` with context diagram, full endpoint inventory, auth flow, test seams, 5 testability risks | Mapped every endpoint from `openapi.json` to SRS IDs and added rate-limit/demo-state mitigations | 45 min |
| A5 | Antigravity (Gemini) | `docs/prompts/03-architecture-and-data.md` | `docs/03-data-model.md` with Level-0/1 DFDs, 8-entity ERD, and 10 data-model test ideas | Verified entity fields (`CART`, `INVOICE`, `FAVORITE`) against `openapi.json` schemas | 60 min |
| A6 | Antigravity (Gemini) | `docs/prompts/03-architecture-and-data.md` | `docs/04-interfaces.md` with 16 interface specs (`IF-01`..`IF-16`) and contract tests | Checked HTTP status codes and auth requirements against OpenAPI spec | 45 min |
