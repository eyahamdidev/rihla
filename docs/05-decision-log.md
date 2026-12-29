# Decision log

One entry per decision that affects the product or the architecture.
Format: date, decision, reason, trade-off, status.

## 2026-12-29 — Phase 1

| # | Decision | Reason | Trade-off | Status |
| --- | --- | --- | --- | --- |
| D1 | No application code changed in Phase 1. | The vision asks for an audit first. A refactor before understanding is risky. | Nothing visible improves yet. | Done |
| D2 | Keep React 18 + TypeScript + Vite 5 + React Router 6, CSS as is for now. | Stack works, no reason to migrate. | None today. | Accepted |
| D3 | Docs go to a new `docs/` folder; no existing project file is replaced. | No docs existed. | None. | Done |
| D4 | Status tags (Verified / Partial / Missing / Unverified / Draft) in all docs. | Prevents claiming unverified curriculum as fact. | Slightly slower to write. | Accepted |
| D5 | Chapter titles for 1ère are treated as **Unverified** until checked against the CNP books with page numbers. | They came from earlier work without stored citations. | Re-check costs time. | Accepted |
| D6 | Islamic Education block in `subjects.ts` must be deleted in Phase 2. | Product rule: excluded everywhere. | None. | Pending |
| D7 | Bibliothécaire must become source-first (quote and page from the manual metadata). The LLM may explain, but it may not produce citations. | Current LLM-first flow can show a wrong page as a citation. | Answers will be less fluent; needs better retrieval. | Proposed |
| D8 | Build a vertical slice in 1ère before spreading to 4 years. | 4 years × pathways × sections is too large to do breadth-first. One complete chapter is the best proof. | Years 2–4 wait. | Proposed — needs Eya's agreement |
| D9 | First git commit before any code change; add a typecheck script and a minimal smoke test. | Repository has no commits and no tests. No rollback today. | Small time cost. | Pending Eya's OK (touches git and env) |
| D10 | Stop the 20+ stale `server.py` processes and keep one controlled instance. | Multiple servers on 8765 give unpredictable answers. | Restart needed. | Pending |
| D11 | Do not add new dependencies (state library, UI kit, test framework with heavy config) until a concrete need exists. | Vision says avoid unnecessary dependencies. | Some work done by hand. | Accepted |

## How to add an entry

Append a row with the date, the decision, why, the trade-off and the status (Proposed / Accepted / Done / Rejected).
When a proposed decision is rejected, keep the row with status Rejected and the reason.

## Phase 2 decisions

- D12: Mathematics is the first vertical slice (Eya's choice). Informatique is
  second, after Mathematics is validated.
- D13: TypeScript typecheck added with `tsc --noEmit`; two corrupted unused
  lesson files are excluded until rewritten. Pre-existing errors in
  `HistoireLesson.tsx` and `MathsLesson.tsx` are documented, not fixed.
- D14: Removed unused `@react-three/fiber` and `@react-three/drei` (incompatible
  with React 18 and unused in code).
- D15: A dedicated git repository was created in `AI_ED/`; the parent
  `Documents/` repository is not used.
- D16: Corpus for `arabe` mixes the standard book with the Sport-section book;
  to be split before Arabe world work.
- D17: SVT chapter list in `subjects.ts` is missing one official chapter
  ("Les agents pathogènes et les maladies infectieuses"); to be fixed in Phase 3.
- D18: Informatique's 6 entries are a Rihla sequence based on the 2018-2019
  curriculum, not official chapter titles.
- D19: No web research was possible on 2026-12-29; 2ème-4ème allocations remain
  Unverified.
