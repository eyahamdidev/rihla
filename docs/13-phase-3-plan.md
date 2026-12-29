# Phase 3 — Implementation Plan (proposed)

Date: 2026-12-29
Prerequisite: Phase 2 foundations validated by Eya.

## 3.0 Gate (before any code)

- Eya approves the curriculum schema (`docs/06-curriculum-schema.md`).
- Eya approves the Mathematics world spec (`docs/09-mathematics-world-spec.md`).
- Eya confirms the first chapter: Mathematics ch1 "Angles".
- Eya confirms public vs private GitHub repository.

## 3.1 Curriculum corrections (data only, no app code)

1. Fix SVT chapter list (add "Les agents pathogènes et les maladies infectieuses"; fix ch4/ch6 titles).
2. Complete Mathematics ch3 title.
3. Complete Chimie ch2/ch3/ch7/ch8 titles.
4. Split the Arabe corpus into standard and Sport-section books.
5. Relabel Informatique's 6 entries as "Rihla sequence".
6. Remove the `pensee` block from `src/data/subjects.ts` (D6).
7. Add a migration script from `subjects.ts` to the schema JSON.

## 3.2 Technical foundations

1. Fix the pre-existing type errors in `HistoireLesson.tsx` and `MathsLesson.tsx`.
2. Rewrite or replace `InformatiqueLesson.tsx` and `TechnologieLesson.tsx`.
3. Remove the hardcoded solver in `src/lib/rag.ts` (D7); make the Bibliothécaire source-first.
4. Add a second smoke test that validates the curriculum JSON against the schema.

## 3.3 Mathematics vertical slice

1. Implement chapter 1 "Angles" as a complete experience:
   - Hook, teach (reuse 3D protractor), guided practice, independent assessment,
     mastery criterion (4/5 correct, no hint).
   - Award the chapter stamp via `awardStamp`.
2. Wire it in `LessonPage.tsx` and `subjects.ts` (`lesson: { id: 'maths', ... }`).
3. Add a second chapter only after ch1 is validated by Eya.

## 3.4 Research (parallel)

- Complete the 2ème/3ème/4ème subject allocations (web search when available).
- Verify publication years of CNP textbooks.
- Verify the Arabe "آفاق أدبية" ToC.

## 3.5 Deliverables for Phase 3 review

- Working Mathematics ch1 in the app.
- Updated curriculum data (verified facts only).
- Updated decision log.
- Git commit of Phase 3 changes.

## Out of scope (Phase 4+)

- Other subject worlds.
- Nexus hub redesign.
- Bac Mode.
- Multi-year progression.
- Scoring, leaderboards, accounts.
