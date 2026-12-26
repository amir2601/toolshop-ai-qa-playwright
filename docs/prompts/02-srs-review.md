# Prompt 02 — SRS & Artifact Review

Act as the QA Reviewer defined in `.github/agents/qa-reviewer.md`.
Review `docs/01-srs.md` (or the target artifact) against `docs/evidence/openapi.json` and `docs/evidence/feature-inventory.md`.
Identify at least 10 concrete findings: ambiguous acceptance criteria, missing negative/boundary cases, unverified assumptions, or mismatches with the OpenAPI spec.
Output each finding with Severity (`High`/`Medium`/`Low`) and a proposed fix so the human can Accept, Change, or Reject it in `docs/00-ai-review-log.md`.
