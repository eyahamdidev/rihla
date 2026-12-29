# Phase 1 — Repository audit report

Date: 2026-12-29. Project folder: `C:/Users/eyaha/Documents/AI_ED`.
Method: read all source files, corpus metadata, backend code, live ports, build output.
No application code was changed during this audit.

---

## 1. What Rihla currently is

A **single-page demo for 1ère année secondaire only**, built with React 18 + TypeScript + Vite 5 + React Router 6 (HashRouter).
It has a "travel notebook" look (paper textures, stamps, serif + Arabic display fonts) in French chrome.

Current flow: Cover (first name) → Home (12 subject cards) → Subject page (chapter list + method sheet)
→ Chapter page (stub) or Lesson page (4 subjects wired) → stamp in localStorage.
"Le Bibliothécaire" is a chat drawer that calls a local Python server, which calls Ollama (`qwen3:1.7b`) with a per-subject prompt.

There is **no academic year, pathway or section concept** in the product or the data.
There is **no game world, no Nexus, no narrative layer, no missions**. Each subject is a list of chapter titles.

Stack (Verified):
- Frontend: `src/` — 5 pages, 4 shared components, 13 lesson files, 3 CSS files, 1 data file (~12,750 lines total).
- Backend: `backend/server.py` — one 181-line Python HTTP server, no framework, no auth.
- Tools: `tools/` — OCR and corpus build scripts, `.books` (169 MB of CNP PDFs), `.ocr` (OCR JSON).
- Data: `src/data/subjects.ts` (964 lines), `src/data/corpus/*.json` (11 files, 4.3 MB).
- No tests, no linter, no typecheck script. `package.json` has only `dev`, `build`, `preview`.

Running at audit time (Verified by netstat):
- Vite dev servers on 127.0.0.1:5177 (PID 3840) and 127.0.0.1:5173 (PID 24108).
- Ollama on 11434.
- **About 20+ stale `server.py` processes all bound to 127.0.0.1:8765** (multiple PIDs listed). This is an operational problem, not a normal state.

---

## 2. What already works

| Item | Evidence | Status |
| --- | --- | --- |
| Cover with first name, stored in browser | `src/pages/Cover.tsx`, `src/lib/progress.ts` (`rihla.v1`) | Verified |
| Home grid of 12 subjects with chapter counts (163 titles total) | `src/data/subjects.ts`, rendered in `Home.tsx` | Verified |
| Subject page: units, chapter list, method sheet, example questions | `src/pages/SubjectPage.tsx` | Verified |
| Chapter page routing and prev/next links | `src/pages/ChapterPage.tsx` | Verified (page opens, content is a stub) |
| Maths lesson: 16 scenes, 3D drag protractor, recap, exam question | `src/lessons/MathsLesson.tsx` | Verified in code and in browser (earlier check) |
| Informatique lesson "La tortue de Sidi Bou": real turtle interpreter, missions, stamp award | `src/lessons/ItLesson.tsx`, `src/lib/turtle.ts` | Verified in code |
| SvT and Histoire lessons render | `SvtLesson.tsx`, `HistoireLesson.tsx` | Verified |
| 11 textbook corpora with page numbers | `src/data/corpus/*.json` | Verified (metadata) |
| Extractive BM25 search with "not found" answer | `src/lib/rag.ts` | Verified in code |
| Bibliothécaire drawer with manual selector and suggested questions | `src/components/Librarian.tsx` | Verified |
| Local reference: `tools/.books` PDFs, `tools/.ocr` partial OCR | `tools/` | Verified on disk |
| `vite build` works and produced `dist/` | `dist/` dated 2026-12-19 | Verified (build exists; not re-run this phase) |
| WebAudio sounds, mute toggle | `src/lib/sound.ts` | Verified |

---

## 3. What is incomplete or false in the current build

| Problem | Evidence | Impact |
| --- | --- | --- |
| **Chapter pages are stubs but claim to be complete lessons.** Text says "Épisode disponible" and "Ce chapitre est une leçon complète" with no episode on the page. | `ChapterPage.tsx` lines 55-75 | Student sees a false promise. 163 chapters opened → 0 have a chapter lesson. |
| **Only 4 of 12 subjects have `lesson` data**, so `/lecon/<id>` redirects home for the other 8. | `subjects.ts` \u007bleson\u007d at maths (143), svt (201), histoire (656), it (927); `LessonPage.tsx` redirect | 8 lesson files exist but are unreachable. Technologie has no lesson at all. |
| **Only the IT lesson awards a stamp.** The other wired lessons end with `console.log('Lesson finished')` or a local state that is never saved. | `awardStamp` called only in `ItLesson.tsx:129`; `STAMPS` has 4 entries in `progress.ts` | Progression is mostly decorative. |
| **Unwired lesson files are low quality.** Anglais: generated template per unit, `alert('Read the text')`, generic "Page 12 du manuel CNP" quote. Français: `alert('Lire la phrase')`. Most lessons have no inputs — only next/prev buttons. | `AnglaisLesson.tsx:55-80`, `FrancaisLesson.tsx:27-40`, grep count of inputs = 0 except Maths canvas and IT | These 8 files cannot be presented as finished content. |
| **Home French text is corrupted** and says 13 subjects while the grid shows 12. | `Home.tsx`: "Bonjour name - Carnet annee", "rightarrow", "Les 13 matires de la annee", "LEPS ne figure pas dans cette dm." | Visible quality failure on the first screen. |
| **Cover says "4 leçons complètes" and "13 matières"** — wrong on both counts. | `Cover.tsx` | Stale copy. |
| **Bibliothécaire is LLM-first.** The frontend calls the backend LLM, builds a fake `RagResult` with `quote: ''`, `page: 0`, and only falls back to the extractive search on error. | `Librarian.tsx:37-83` | Page citations are not guaranteed. The RAG banner "no language model writes the answer" is no longer true. |
| **Backend hides citation risk.** Prompt injection of sources plus regex that replaces any unknown page number with the first chunk page; if no keyword found it uses the first 3 chunks; maths always returns pages 198–208. | `server.py` `find_relevant_chunks`, `ask_ollama` | A wrong page can be shown as a citation. Violates the Bibliothécaire rule. |
| **Frontend fallback has hardcoded content.** `rag.ts` contains a hardcoded linear-equation solver and a hardcoded quote with page 198 for maths. | `rag.ts` lines ~160-230 | Contradicts the "no hardcoded solver" rule. |
| **Pensée islamique block still in code.** Excluded from exports, router, backend, corpus — but its data block remains in `subjects.ts:824`. | `subjects.ts` | Must be removed when data is refactored. |
| **No tests, no linter, no typecheck script.** No automated way to check a change. | `package.json` | Every change is manual. |
| **No git commits.** `git status` shows all files untracked; branch `master` has no commits; repo root appears to be a parent folder. | git status/log | No version history, no rollback. |
| **20+ stale Python servers** on port 8765. | netstat | Unpredictable answers, resource leak. |
| **Vite config says port 5173**, real server on 5177. Logs show "Port 5174 is in use". | `vite.config.ts`, `dev.log` | Confusing start-up; not a defect by itself. |
| **Backend has no auth and allows all origins.** | `server.py` headers `Access-Control-Allow-Origin: *` | Acceptable for local demo; must change before any public deployment. |
| **Screenshots folder is empty.** `dist/` is 10 days older than last source edit? `dist` 14:11 vs source 14:10 — same time, fine. | `screenshots/`, `dist/` | Not a defect. |

---

## 4. What should be preserved

- React + TypeScript + Vite + React Router stack (working, light).
- CSS design system direction (paper, ink, stamp, tones) and the 3 CSS files as the base of a new visual system.
- `progress.ts` store shape (name, stamps) and localStorage persistence idea.
- `lib/turtle.ts` interpreter and `ItLesson.tsx` as the proof that a real interactive chapter works.
- `MathsLesson.tsx` scenes that already use 3D interaction (e.g. the protractor).
- `components/lesson.tsx` stage structure (EpisodePlayer, Recap, ModelAnswer, Award) as a starting point for the engine, not as the only pattern.
- Corpus files and `tools/` OCR pipeline: real CNP PDFs with page numbers are the most valuable asset of the project.
- `rag.ts` tokenizer, normalisation and BM25 logic — keep as the extractive search layer.
- The 12 subject chapter titles for 1ère (as an unverified draft to re-check against sources).
- Sound module, Glyph/Stamp components.

## 5. What should be redesigned

- **Home / Cover → Onboarding + Nexus.** The card grid does not match the product vision.
- **Theme per subject.** Today every subject uses the same notebook layout inside a tone class. Each subject world needs its own identity.
- **Lesson engine.** One 4-stage template is stretched over all subjects. Needs per-subject interaction engines (experiment, investigation, lab, code, debate…).
- **Lesson entry point.** A single "leçon d'essai" per subject is not the model. Every chapter is the unit.
- **Data model.** `subjects.ts` has no year/pathway/section/objectives/sources. This is the core structural change.
- **AI layer.** Bibliothécaire must become source-first; Companion and Analyst do not exist yet.
- **Progression.** Stamps exist but almost nothing awards them. Needs mastery-based progress, saved locally at least.

## 6. What is missing from the curriculum

- Years 2ème, 3ème, 4ème: **missing entirely**.
- Pathways and sections and their subject allocations: **missing**.
- Optional subjects and section-specific chapters: **missing**.
- Learning objectives, competencies, prerequisites, terminology, methods per chapter: **missing**.
- Source references per chapter (book, edition, page, confidence): **missing**.
- Examination questions and correction schemes: **missing** (only 1 sample question per lesson file).
- Sport, third languages, Philosophy, Economics, Management, Music, Visual Arts: **missing** (need to confirm which are actually prescribed per year/section).
- Curriculum versioning: **missing**.
- The 1ère chapter titles exist but were copied without stored citations → **Unverified**.

## 7. What is missing from the narrative and gameplay

- The Nexus: **missing**.
- Overarching mystery: **missing**.
- Subject story bibles (world, student role, storyline, characters, mechanics, arcs over 4 years): **missing**.
- Any narrative content inside lessons: **missing** (lessons are explanation sheets).
- Mission structure, chapter mission screen: **missing**.
- Section-specific narrative adaptation: **missing**.
- Learning Companion and Learning Analyst: **missing**.

## 8. Architectural changes needed

1. **Curriculum data layer**: typed, versioned, per year/pathway/section; explicit chapter resources and sources; separated from UI. See `02-curriculum-architecture.md`.
2. **Content model for chapters**: each chapter points to a learning experience module and to its assessments.
3. **Subject world registry**: each subject has its own route segment, palette, shell, engines and progress area.
4. **Routing**: `/annee/:year`, `/parcours` selection, `/nexus`, `/monde/:subject`, `/chapitre/:id`, `bac`.
5. **Progression store**: per student/year/subject/chapter mastery, not just a list of stamps; migration from `rihla.v1`.
6. **AI service**: separate three endpoints (companion, librarian, analyst), source-first retrieval with citations, no hardcoded answers; keep the local Python server as a thin layer or replace later — do not add a framework without a reason.
7. **Testing**: unit tests for curriculum data integrity and AI citation rules; component tests; E2E on a real student journey.
8. **Version control**: first commit before any refactor.

## 9. Proposed implementation roadmap

Detailed in `04-roadmap.md`. Summary:

- Phase 2: curriculum model + verified 1ère mapping + section matrix skeleton.
- Phase 3: Nexus + story bible per subject (1ère level first).
- Phase 4: learning engines and per-subject interaction design.
- Phase 5: Nexus and world UI, onboarding with year/pathway/section.
- Phase 6: real content, chapter by chapter, starting with 1ère.
- Phase 7: AI triad, source-first.
- Phase 8: full-year and section test matrix.

Recommended build order: **vertical slice first** — one complete subject world with 3–4 real chapters end to end (candidate: Informatique "La tortue" already works, or Maths). Then repeat the pattern. Do not spread thin across 4 years before one chapter is truly complete.

## 10. Highest-risk decisions

| Risk | Why it matters | Proposed handling |
| --- | --- | --- |
| **Curriculum source accuracy** across years/sections | A wrong subject allocation or chapter list makes the platform worthless and misleading. Tunisian programme documents and section timetables change. | Store source + year + page + confidence for every claim. Flag gaps. Start with official ministry/CNP sources; never infer a syllabus from an old timetable. |
| **Scope**: 4 years × pathways × sections × ~15 subjects | Could stall forever if built breadth-first. | Depth-first vertical slice in 1ère; expand only after the model and one world are solid. |
| **AI cost and reliability** | LLM page citations are currently unreliable; a local 1.7B model is weak; cloud models cost money. | Source-first answers with extractive quotes; LLM only for explanation, clearly separated from citations; evaluate with test questions. |
| **Persistence / accounts** | Today progress is only in the browser. Multi-year progress and Bac prep need student accounts later. | Keep localStorage now, design the store so a backend sync can be added without rework. |
| **Game quality vs. content volume** | Each subject world needs a distinct, good game; a generic template would violate the vision. | Define engines before building; allow one world at a time; measure against "would a student open this for fun". |
| **Rights over textbooks and exam papers** | CNP PDFs and past papers have usage rights. | Check permissions before any public deployment; keep corpus local until then. |
| **No version control / no tests** today | Any refactor can destroy working code, and regressions stay invisible. | First commit and a small test harness before Phase 2 code changes. |

## Unverified items in this audit

- Whether `vite build` passes today was not re-run (only the existing `dist/` was checked).
- Exact chapter titles for 1ère were not checked page by page against the PDFs in this phase.
- Whether every corpus file matches its named book page for page was not checked.
- Which subjects are compulsory/optional in each 2ème pathway and 3ème/4ème section was not researched in this phase.
