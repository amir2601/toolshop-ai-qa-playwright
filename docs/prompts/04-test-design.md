# Prompt 04 — BDD Acceptance Criteria & Test Cases

Using `docs/01-srs.md` and `docs/07-qa-strategy.md`:
1. Create Gherkin `.feature` files in `docs/09-acceptance/` covering every P1 and P2 requirement (30+ scenarios), tagged with `@FR-...` / `@API-...` / `@NFR-...`.
2. Generate `docs/10-test-cases.csv` with 80+ test cases containing: `ID,SRS_ID,Technique,Priority,Type,Preconditions,Steps,Test_Data,Expected_Result`.
Include explicit sets for Equivalence Partitioning (EP), Boundary Value Analysis (BVA), Decision Table (DT), and State Transition (ST).
