# Curriculum Schema (v1.0) — Design Specification

Status: Draft (design only, no migration yet)
Date: 2026-12-29
Related decisions: D5 (versioning), D6 (remove pensee), D8 (depth-first slice)

## 1. Purpose

This schema is the single source of truth for what Rihla teaches. It separates
verified academic facts (title, source, page, objective) from creative design
(story, mechanics, visuals). It must support:

- Shared content across sections (e.g. common 1ère chapters).
- Section-specific adaptations (e.g. Sport section Maths).
- Optional subjects (third language, arts, music, sport).
- Prerequisites between chapters and subjects.
- Learning objectives per chapter.
- Source references (book code, edition, year, printed page).
- Examination resources (Bac subjects, exam chapters).
- Versioning (curriculum document version + Rihla content version).

## 2. Top-level document

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "RihlaCurriculum",
  "type": "object",
  "required": ["schemaVersion", "curriculumVersion", "country", "system", "years"],
  "properties": {
    "schemaVersion": { "type": "string", "pattern": "^1\\.0$" },
    "curriculumVersion": { "type": "string" },
    "country": { "const": "Tunisia" },
    "system": { "const": "enseignement secondaire" },
    "verifiedBy": { "type": "string" },
    "verifiedDate": { "type": "string", "format": "date" },
    "years": { "type": "array", "items": { "$ref": "#/$defs/Year" } },
    "subjects": { "type": "array", "items": { "$ref": "#/$defs/Subject" } },
    "chapters": { "type": "array", "items": { "$ref": "#/$defs/Chapter" } },
    "examination": { "$ref": "#/$defs/Examination" }
  }
}
```

## 3. Year

```json
{
  "Year": {
    "type": "object",
    "required": ["id", "label", "order"],
    "properties": {
      "id": { "enum": ["1", "2", "3", "4"] },
      "label": { "type": "string" },
      "order": { "type": "integer" },
      "paths": { "type": "array", "items": { "$ref": "#/$defs/Path" } },
      "sections": { "type": "array", "items": { "$ref": "#/$defs/Section" } },
      "commonSubjectIds": { "type": "array", "items": { "type": "string" } }
    }
  }
}
```

- Year 1: common subject list for all pupils, plus a separate `sport` section with adapted books (verified for Maths, SVT, Arabic).
- Year 2: five `paths` (Lettres, Sciences, Technologie de l'informatique, Économie et services, Sport).
- Years 3 and 4: seven `sections` (Lettres, Mathématiques, Sciences expérimentales, Sciences techniques, Sciences de l'informatique, Économie et gestion, Sport).

## 4. Path / Section

```json
{
  "Path": {
    "type": "object",
    "required": ["id", "label", "year"],
    "properties": {
      "id": { "type": "string" },
      "label": { "type": "string" },
      "year": { "const": 2 },
      "subjectIds": { "type": "array", "items": { "type": "string" } },
      "optionalSubjectIds": { "type": "array", "items": { "type": "string" } },
      "hoursPerWeek": { "type": "object", "additionalProperties": { "type": "number" } },
      "status": { "enum": ["verified", "partial", "missing", "unverified"] }
    }
  }
}
```

A `Section` is the same shape with `year` in {3, 4}.

## 5. Subject

```json
{
  "Subject": {
    "type": "object",
    "required": ["id", "label", "language", "hasRag"],
    "properties": {
      "id": { "type": "string" },
      "label": { "type": "string" },
      "language": { "enum": ["fr", "ar", "en"] },
      "hasRag": { "type": "boolean" },
      "worldId": { "type": ["string", "null"] },
      "isOptional": { "type": "boolean" },
      "appliesToSections": { "type": "array", "items": { "type": "string" } },
      "adaptations": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "sectionId": { "type": "string" },
            "sourceBookCode": { "type": "string" },
            "notes": { "type": "string" }
          }
        }
      }
    }
  }
}
```

- `worldId` links the subject to its world design spec (e.g. `maths-world`).
- `adaptations` lists section-specific textbook variants (e.g. Sport Maths uses book `222105P00`).
- Islamic Education (`pensee`) is excluded by rule and must never appear.

## 6. Chapter

```json
{
  "Chapter": {
    "type": "object",
    "required": ["id", "subjectId", "n", "title", "language", "source"],
    "properties": {
      "id": { "type": "string" },
      "subjectId": { "type": "string" },
      "n": { "type": "integer", "minimum": 1 },
      "title": { "type": "string" },
      "titleStatus": { "enum": ["verified", "partial", "unverified"] },
      "language": { "enum": ["fr", "ar", "en"] },
      "objectiveIds": { "type": "array", "items": { "type": "string" } },
      "prerequisiteChapterIds": { "type": "array", "items": { "type": "string" } },
      "source": { "$ref": "#/$defs/SourceRef" },
      "startPage": { "type": ["integer", "null"] },
      "tocPage": { "type": ["integer", "null"] },
      "hasLesson": { "type": "boolean" },
      "flagship": { "type": "boolean" },
      "status": { "enum": ["verified", "partial", "missing", "unverified", "draft"] }
    }
  }
}
```

- `id` format: `<subjectId>.c<n>` (e.g. `maths.c13`).
- `source` is mandatory for every chapter.
- `startPage` is the printed page where the chapter begins in the cited book; `null` if not verified.
- `tocPage` is the printed page of the table of contents that lists the title.

## 7. SourceRef

```json
{
  "SourceRef": {
    "type": "object",
    "required": ["bookCode", "title", "language"],
    "properties": {
      "bookCode": { "type": "string" },
      "title": { "type": "string" },
      "language": { "enum": ["fr", "ar", "en"] },
      "publisher": { "type": "string" },
      "edition": { "type": ["string", "null"] },
      "year": { "type": ["string", "null"] },
      "printedPage": { "type": ["integer", "null"] },
      "pdfFile": { "type": "string" },
      "confidence": { "enum": ["high", "medium", "low"] }
    }
  }
}
```

- `bookCode` is the CNP code (e.g. `222104P01`) or `it-curriculum` for the Informatics curriculum PDF.
- `year` is the publication year printed in the book; `null` if not printed.
- `confidence` records how the reference was checked.

## 8. Objective

```json
{
  "Objective": {
    "type": "object",
    "required": ["id", "subjectId", "text", "language", "source"],
    "properties": {
      "id": { "type": "string" },
      "subjectId": { "type": "string" },
      "chapterId": { "type": ["string", "null"] },
      "text": { "type": "string" },
      "language": { "enum": ["fr", "ar", "en"] },
      "source": { "$ref": "#/$defs/SourceRef" },
      "status": { "enum": ["verified", "partial", "unverified"] }
    }
  }
}
```

## 9. Examination

```json
{
  "Examination": {
    "type": "object",
    "properties": {
      "system": { "const": "Baccalauréat" },
      "subjectsBySection": {
        "type": "object",
        "additionalProperties": { "type": "array", "items": { "type": "string" } }
      },
      "status": { "enum": ["verified", "partial", "unverified", "missing"] }
    }
  }
}
```

## 10. Migration rules

1. Do not migrate `subjects.ts` until this schema is approved and a migration script exists.
2. The first migration target is Mathematics (1ère), chapter by chapter, verified against the book.
3. Do not duplicate a chapter across sections. Use `appliesToSections` on the Subject and `adaptations` for section-specific book variants.
4. Islamic Education must not be migrated. Its data block (`pensee`) is removed in Phase 2 cleanup.
5. A chapter without a `source` reference is not allowed in the committed data.
6. Status values are mandatory; `unverified` is a valid final state for a field.

## 11. Versioning

- `schemaVersion`: `1.0` for this document.
- `curriculumVersion`: Tunisian programme year (e.g. `2025-2026`) when known; otherwise `unknown`.
- `RihlaContentVersion`: separate counter for Rihla's own content (lessons, interactions). Starts at `0.1.0`.
- Changes to verified facts require a `verifiedDate` update and a decision-log entry.
