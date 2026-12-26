# AI Usage Log

| Task | Tool and Model | Prompt File | What the AI Produced | What You Changed | Time Saved (Est.) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A1 | Antigravity (Gemini) | `AGENTS.md`, `docs/prompts/01-05` | Repo skeleton, rules file, reviewer agent, 5 reusable prompts, `.env.example`, `.gitignore`, log templates | Tailored rules to Toolshop URLs, added strict `[verify]` and no-secrets guardrails | 45 min |
| A2 | Antigravity (Gemini) | `docs/prompts/01-srs.md` | `docs/01-srs.md` v1.0 (42 FRs across 6 areas, 12 API reqs, 10 NFRs) + `docs/evidence/feature-inventory.md` | Verified live `[data-test]` locators and login error text before finalizing; tagged all assumptions with `[verify]` | 90 min |
