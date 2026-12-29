# Technical Baseline (Phase 2)

Date: 2026-12-29

## 1. Commands

- `npm run dev` — Vite dev server.
- `npm run build` — Vite production build.
- `npm run preview` — preview the build.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run test:smoke` — Node test runner over `test/smoke.test.ts`.

## 2. Typecheck result (2026-12-29)

Command: `npm run typecheck`
Exit code: 2 (errors remain).

Errors (all pre-existing, not introduced by Phase 2):
- `src/lessons/HistoireLesson.tsx`: `dir` is not a known property of `Scene` (2 sites).
- `src/lessons/MathsLesson.tsx`: missing type declarations for `three` (1 site); comma-operator misuse in JSX (1 site, repeated).

Two further files (`src/lessons/InformatiqueLesson.tsx`, `src/lessons/TechnologieLesson.tsx`)
had 448 syntax errors and are excluded from typecheck in `tsconfig.json` until
they are rewritten. They are not imported by the app.

No new type errors were introduced by Phase 2 changes (only `package.json`,
`tsconfig.json`, `scripts/smoke.mjs`, `test/smoke.test.ts`, `.gitignore` and docs).

## 3. Smoke test result (2026-12-29)

Command: `npm run test:smoke`
Result: 5 tests, 0 failures.
Checks: subject list (12, no Islamic Education), chapter counts and numbering
(163 total), Arabic flags, lesson wiring (4), corpus file validity (11 files).

## 4. Build result (2026-12-29)

Command: `npm run build`
Result: success. Output in `dist/`. One warning about chunk size (>500 kB) for
the main bundle; not a failure.

## 5. Dependencies added in Phase 2

- `typescript@5.6.3` (dev)
- `@types/react@18.3.12` (dev)
- `@types/react-dom@18.3.1` (dev)

Removed (unused, and incompatible with React 18):
- `@react-three/fiber`
- `@react-three/drei`

No other dependencies were added (D11).

## 6. Process cleanup

See `docs/12-process-cleanup.md`. All ~20 duplicate `server.py` processes on
port 8765 were stopped. One controlled server was restarted and verified
responding on `http://127.0.0.1:8765/api/ask`.

## 7. Git

See `docs/11-git-preparation.md`. A dedicated repository was initialised in
`AI_ED/` (the previous repository root was the user's `Documents/` folder,
which contained unrelated projects and credential files). 67 files staged.
No commit created yet (awaiting approval).
