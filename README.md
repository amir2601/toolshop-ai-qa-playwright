# Toolshop Full AI-Driven QA Project (Assignment 18)

- **Application Under Test:** [Practice Software Testing — Toolshop](https://practicesoftwaretesting.com) (`https://api.practicesoftwaretesting.com`)
- **Buggy Target (Defect Hunting):** `https://with-bugs.practicesoftwaretesting.com`
- **AI Tool & Model:** Antigravity (Gemini)
- **Framework:** Playwright Test (JavaScript) + `@axe-core/playwright`

## Project Structure
- `AGENTS.md` — Project QA rules, `[verify]` policy, and no-secrets guardrails
- `.github/agents/qa-reviewer.md` — Independent QA Reviewer prompt/role
- `.github/workflows/tests.yml` — GitHub Actions CI pipeline with HTML report artifact
- `docs/prompts/` — Reusable prompts (`01-srs.md` .. `05-automation.md`)
- `docs/00-ai-usage-log.md` & `docs/00-ai-review-log.md` — AI usage & 40+ review findings
- `docs/01-srs.md` .. `docs/14-test-summary.md` — Complete Part A & Part B QA deliverables
- `src/` — Page Objects (`src/pages/`), API Client (`src/api/`), Auth Setup & Fixtures (`src/fixtures/`)
- `tests/api/` & `tests/ui/` — 33 API tests + 41 UI tests (E2E, data isolation, axe-core a11y, cross-browser `@P1`)

## Setup Steps
1. Clone the repository and enter the project directory:
   ```bash
   npm install
   npx playwright install chromium firefox webkit
   ```
2. Copy `.env.example` to `.env` (optional — `auth.setup.js` registers an isolated user automatically if `TEST_USER_EMAIL` is unset):
   ```bash
   cp .env.example .env
   ```

## How to Run Tests
- **Full suite (API + Chromium + Firefox `@P1` + WebKit `@P1`):**
  ```bash
  npx playwright test
  ```
- **API tests only:**
  ```bash
  npm run test:api
  ```
- **UI tests (Chromium):**
  ```bash
  npm run test:ui
  ```
- **View HTML report:**
  ```bash
  npx playwright show-report
  ```

## Demo Video
- **5-Minute Walkthrough Video:** [Watch Demo Video on Google Drive](https://drive.google.com/file/d/1erRWrw6lcBoxEz7f35eV40r_m0Nm3iVh/view?usp=sharing)
