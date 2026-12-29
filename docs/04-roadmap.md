# Implementation roadmap

Status: Draft. Phases follow the product vision. Each phase has a gate: the next phase starts only when the gate is met.

## Phase 1 — Audit (done, 2026-12-29)

Deliverables: `01-audit-report.md`, this roadmap, decision log, curriculum and narrative drafts.
Gate: audit report reviewed by Eya. **No application code changed.**

## Phase 2 — Curriculum architecture

- Version control: first commit of the current state, before any change.
- Minimal safety net: `npm run typecheck` (tsc), one small smoke test, and `vite build` check.
- Clean up operational state: stop the stale `server.py` processes, keep one.
- Design and write the curriculum data model (types + schema).
- Verify the 1ère secondaire chapter lists against the CNP books already in `tools/.books` (title + page + edition).
- Build the stream matrix skeleton (all streams; cells = verified allocation or Missing).
- Research subject allocations for 2ème pathways and 3ème/4ème sections from official sources; flag gaps.
- Remove the Islamic Education data block.
- Write migration plan from `subjects.ts` to the new curriculum files.

Gate: every 1ère chapter has a source reference; the matrix has no invented cells; types compile.

## Phase 3 — Universe and story bibles

- Finalise the Nexus concept and the overarching mystery, tied to the four years.
- Write a complete story bible per subject (world, role, storyline, characters, mechanics, chapter mapping, arcs).
- Section adaptation notes for each world.

Gate: each bible passes the "would a student choose this for fun?" review and does not contradict one objective.

## Phase 4 — Learning experience architecture

- Define the reusable engines (animated explanation, experiment, investigation, code, conversation, debate, simulation…).
- For each subject choose the matching engine(s); no single universal quiz engine.
- Define the chapter experience template per subject: invitation → experience → explanation → interruption → practice → challenge → academic link → exam → mastery.
- Prototype the two hardest engines to prove feasibility.

Gate: a written spec per engine + working prototype of at least one.

## Phase 5 — Product and interface redesign

- Onboarding: name, year; pathway chosen in 2ème; section chosen in 3ème. Never asked before it applies.
- The Nexus as the home. Subject worlds with distinct shells. Chapter mission screen. Contextual Bibliothécaire. Progression view.
- Shared design system, mobile first check.
- Preserve working parts: turtle interpreter, 3D protractor scenes, sounds, stamps.

Gate: a student can go from onboarding to a chapter mission on mobile and desktop without instructions.

## Phase 6 — Educational content

- Depth-first vertical slice: one subject world, 3–4 chapters, 100% complete (definition of done in vision doc).
- Then the remaining 1ère chapters. Then 2ème, 3ème, 4ème.
- A chapter is never marked complete on a title, a screen or a placeholder.

Gate: each published chapter meets every line of the definition of done and has an exam question with a marking guide.

## Phase 7 — AI integration

- **Bibliothécaire**: source-first retrieval; quotes come from the manual; page comes from metadata; "not found" when absent. Remove the page-rewriting regex and hardcoded solver.
- **Learning Companion**: chapter context, interruption, re-explaining, misconception detection, no full answers.
- **Learning Analyst**: mastery per concept; weak concepts; revision plan; exam readiness.
- Evaluation set of ~50 questions per subject to test hallucination and citation accuracy.

Gate: citation accuracy measured; no fabricated page in the test set; app works when AI is down.

## Phase 8 — Testing and validation

- Automated checks for curriculum integrity (no duplicates, every chapter has objectives + source).
- Student journey tests: 1ère → 2ème pathways → 3ème/4ème sections → Bac mode.
- Mobile/desktop, accessibility, performance, error states.
- A chapter ledger that shows content status honestly.

Gate: full test matrix green on the real app.

## Current proposal: next step

Start Phase 2 with the smallest safe sequence:

1. First git commit of the current state (needs Eya's OK because it touches version control).
2. Add typecheck + smoke test + build script; confirm they pass.
3. Write the curriculum schema and verify the 1ère data against the CNP PDFs.
4. Research 2ème/3ème/4ème official subject allocations and write the matrix with explicit gaps.
5. Decide the first vertical-slice subject (recommendation: **Informatique** — the turtle interpreter is already real — or **Maths**, which already has the 3D protractor and the most corpus pages).
