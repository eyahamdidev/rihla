# Curriculum architecture

Status: **Draft** — target data model and research plan for Phase 2. Nothing here is implemented yet.

## 1. Problem with today's data

`src/data/subjects.ts` is a single TypeScript file with:
- one implicit year (1ère secondaire);
- one flat list of 12 subjects (Islamic Education block present but not exported);
- chapter titles only (no objectives, competencies, prerequisites, sources);
- the UI directly imports this file.

It cannot express years, pathways, sections, shared chapters, optional subjects or curriculum versions.

## 2. Target entities

| Entity | Purpose | Key fields |
| --- | --- | --- |
| `CurriculumVersion` | Program change safety | id, source year, effective date, status, notes |
| `Level` | School year | id (`1ere`, `2eme`, `3eme`, `4eme`), label, order |
| `Pathway` | 2ème pathways (5) | id, label, level |
| `Section` | 3ème/4ème sections (7) | id, label, levels, pathways it follows |
| `Stream` | The academic track a student belongs to in a year | level + pathway or section, e.g. `1ere/common`, `1ere/sport`, `2eme/sciences` |
| `Subject` | Discipline | id, name (fr), nameAr, language(s), shell/world id, glyph |
| `SubjectAllocation` | Which subject is taught where | subject, stream, status (compulsory/optional), hours if known, source |
| `Chapter` | Unit of study | id, subject, order, official title (fr/ar), source page, objectives[], concepts[], prerequisites[], status |
| `ChapterVariant` | Section-specific adaptation of a chapter | chapter, stream, extra objectives (must be official), context/application notes, exam format |
| `LearningModule` | The experience of one chapter | chapterId, engineId, scenes ref, assets, minutes |
| `Assessment` | Mastery check | chapterId, type (guided, challenge, mastery), criteria |
| `ExamItem` | Real exam-style question | chapterId, year/session, section, paper ref, question, expected answer, marking scheme, source |
| `SourceRef` | Citation | type (programme, textbook, exam, framework), title, publisher, year, page, url/file, confidence (verified/interpreted/missing) |
| `Resource` | Manual corpus entry | subject, book, page, text hash, chapterIds[] |

Shared content rule: chapters are identified by content (subject + official title + source page).
If two sections study the same official chapter, they share one `Chapter` and differ only by `ChapterVariant` (context/exam) unless the official programme differs.

## 3. What is verified today (and what is not)

- 1ère secondaire: 12 exported subject names and chapter title lists exist in `subjects.ts`.
  They have **no stored source page and no source edition** → status **Unverified**.
- 11 corpora exist in `src/data/corpus/*.json` with book title, language, page-indexed chunks.
  Their mapping to chapters is **not stored**.
- Years, pathways, sections, subject allocations, objectives, prerequisites, exam papers: **Missing**.
- Islamic Education: excluded by rule. Its data block in `subjects.ts` must be removed in Phase 2.

## 4. Source hierarchy for research

1. Ministry of Education programmes and official decrees (subject allocations, hours, options).
2. CNP textbooks (chapter lists, content, terminology) — the PDFs already in `tools/.books` plus official CNP catalogue.
3. Official Bac and regional/lycée exam papers with correction schemes.
4. Officially published competency frameworks.
5. Reputable supplementary sources only when 1–3 are unavailable — and tagged as lower confidence.

Rules:
- Never present an old timetable as proof of a current syllabus.
- Never fabricate a chapter, competency or subject allocation.
- Record source, publication year, page and confidence for every curriculum claim.
- When a source cannot be found, write **Missing — not verified** in the matrix.
- Keep curriculum in versioned files (e.g. `src/data/curriculum/v1/...json`) so a programme change touches data, not code.

## 5. Streams to cover

- 1ère: common first year, plus the Sport pathway where applicable.
- 2ème: Lettres, Sciences, Technologie de l'informatique, Économie et services, Sport.
- 3ème and 4ème: Lettres, Mathématiques, Sciences expérimentales, Sciences techniques, Sciences de l'informatique, Économie et gestion, Sport.

Each stream needs a matrix row per subject: compulsory / optional / not taught, with chapter list and source.

## 6. Phase 2 deliverables

1. JSON schema + TypeScript types for all entities above.
2. `1ère secondaire` curriculum file verified against CNP sources (title, page, source status for all 12 subjects).
3. Section matrix skeleton: all streams listed, every cell filled with verified subject allocation or marked Missing.
4. Gap list: what still needs a source or a decision.
5. Migration note: how to move from `subjects.ts` to the new files without breaking the running app.

## 7. Open questions for Phase 2

- Is the Sport pathway in 1ère a separate stream with a lighter common core? (Needs source.)
- Which third languages are prescribed, in which stream? (Needs source.)
- Which subjects are optional in each section? (Needs source.)
- What is the official edition/year of each CNP book in `tools/.books`? (Needs check of PDF front pages.)
