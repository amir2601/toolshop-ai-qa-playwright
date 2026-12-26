# ADR 0002: Test Data Management & Authentication Strategy

## Status
Accepted

## Context
Toolshop is a shared public demo application whose database resets periodically. Tests must never rely on hardcoded shared accounts or modify other users' data, and no secrets may be committed to Git.

## Options Considered
1. **Static shared user credentials in `.env`**
   - Pros: Simple setup.
   - Cons: Fails if the public DB resets and wipes the user; parallel tests mutating profile/favorites/cart collide.
2. **UI-based registration before every test**
   - Pros: Fully isolated.
   - Cons: Slows down the suite significantly and introduces UI flakiness into test setup.
3. **Dynamic API user registration + `storageState` auth setup + API cleanup**
   - Pros: Fast (`POST /users/register` + `POST /users/login` takes < 500 ms), resilient to public DB resets, supports optional `.env` overrides, and keeps every test's data isolated.
   - Cons: Requires an API helper (`src/api/ToolshopApi.js`) and setup project (`auth.setup.js`).

## Decision
Use **Dynamic API registration + `storageState` auth setup (`auth.setup.js`)** backed by `.env` configuration (`.env.example` template only; `.env` is gitignored).

## Consequences
- `auth.setup.js` creates/logs in a fresh test user (or uses `TEST_USER_EMAIL`/`TEST_USER_PASSWORD` if provided), saves `playwright/.auth/user.json`, and shares it with authenticated UI projects.
- Data-isolation tests (`API-10`, `NFR-05`) create two distinct users (User A and User B) via API and verify cross-user access is denied.
- Tests clean up created carts (`DELETE /carts/{id}`) and favorites (`DELETE /favorites/{id}`) after execution.
