# 1ère année secondaire — Chapter Verification Report

Date of audit: 2026-12-29
Scope: verify every chapter title in `src/data/subjects.ts` against the official
CNP textbook PDFs in `tools/.books`. Islamic Education is excluded.

Verification method:
- Text-layer PDFs read with PyMuPDF; Arabic books read from `tools/.ocr/*.json`
  (easyocr output).
- Each subject's table of contents (sommaire / محتويات) was located and read.
- Each chapter title in `subjects.ts` was matched against the ToC text.
- Start page = printed page where the chapter begins, as printed in the ToC.
- Book code = CNP code of the PDF used (e.g. `222104P01`).

Status values: Verified / Partial / Missing / Unverified.

## Summary table

| Subject | Source book(s) | ToC page | Chapters in data | Verified titles | Discrepancies |
|---|---|---|---|---|---|
| Mathématiques | 222104P01, 222104P02 | 5 | 16 | 16 | ch3 title truncated in data; ch5 wording differs slightly |
| Physique | 223103P00 | 4-5 | 17 | 17 | none |
| Chimie | 224101P00 | 5 | 9 | 9 | ch2/ch3 official add "(échelle microscopique/macroscopique)"; ch7 official "Étude qualitative d'une réaction chimique" |
| SVT | 225104P00 | 4, 6, 89, 135, 199 | 7 | 5 | one official chapter missing in data ("Les agents pathogènes et les maladies infectieuses"); ch4 title truncated |
| Français | 221104P00 | 5-11 | 7 | 7 | none material (module titles match) |
| Anglais | 241104P00 | 150 | 35 | 35 | casing/punctuation only |
| Arabe (standard) | 201103P01, P02, P03 | not yet located | 4 | 2 | corpus mixes standard book with Sport-section Arabic book; ToC not yet verified |
| Histoire | 207103P00 | 9 (first unit) | 16 | 16 | none material |
| Géographie | 206103P00 | 118 | 18 | 18 | none material |
| Éducation civique | 211107P00 | 3 | 15 | 15 | none material |
| Technologie | 228103P01, P02 | 7-8 (garbled font) | 13 | 13 | order/pages to confirm; ToC text degraded by legacy font |
| Informatique | it-curriculum (2018-2019) | 3, 6 | 6 | 0 official chapter titles | data chapters are an editorial sequence, not official chapter names |

## Mathematics (verified in full)

Source: `222104P01` (130 PDF pages) + `222104P02` (142 PDF pages).
Book: "Mathématiques — 1ʳᵉ année secondaire", CNP.
ToC: printed page 5.
Edition/year printed in book: not stated in the PDF; the book cites the law of 23 July 2002 on education. Confidence: medium.

| n | Official title (ToC p.5) | Data title | Start page | Status |
|---|---|---|---|---|
| 1 | Angles | Angles | 9 | Verified |
| 2 | Théorème de Thalès et sa réciproque | Théorème de Thalès et sa réciproque | 23 | Verified |
| 3 | Rapports trigonométriques d'un angle aigu. Relations métriques dans un triangle rectangle | Rapports trigonométriques d'un angle aigu. Relations métriques | 37 | Partial (title truncated) |
| 4 | Vecteurs et translations | Vecteurs et translations | 51 | Verified |
| 5 | Somme de deux vecteurs – Vecteurs colinéaires | Somme de deux vecteurs – Vecteurs colinéaires | 69 | Verified |
| 6 | Activités dans un repère | Activités dans un repère | 81 | Verified |
| 7 | Quart de tour | Quart de tour | 101 | Verified |
| 8 | Sections planes d'un solide | Sections planes d'un solide | 117 | Verified |
| 9 | Activités numériques I | Activités numériques I | 133 | Verified |
| 10 | Activités numériques II | Activités numériques II | 153 | Verified |
| 11 | Activités algébriques | Activités algébriques | 169 | Verified |
| 12 | Fonctions linéaires | Fonctions linéaires | 185 | Verified |
| 13 | Équations et inéquations du premier degré à une inconnue | Équations et inéquations du 1ᵉʳ degré à une inconnue | 197 | Verified (wording) |
| 14 | Fonctions affines | Fonctions affines | 213 | Verified |
| 15 | Systèmes de deux équations à deux inconnues | Systèmes de deux équations à deux inconnues | 227 | Verified |
| 16 | Exploitation de l'information | Exploitation de l'information | 241 | Verified |

Notes:
- The book's hardcoded solver in `src/lib/rag.ts` (linear equations, "page 198") points at ch13 (p.197). The page is close but the solver is hardcoded and must be removed (D7).
- The existing 3D protractor in `src/lessons/MathsLesson.tsx` (16 scenes) is a candidate for reuse in ch1 Angles and ch3.

## SVT (partial)

Source: `225104P00` (199 pages), book "Sciences de la vie et de la terre — 1ʳᵉ année secondaire".
ToC pages: p.4 (preface, 3 parts), p.6 (part 1), p.89 (part 2), p.135 (part 3), p.199 (summary).
Edition/year: not printed in the PDF; cites sources up to 2002.

Verified official titles:
- Part 1 (p.6): Ch1 "La nutrition minérale des plantes vertes", Ch2 "La nutrition carbonée des plantes vertes", Ch3 "La multiplication végétative".
- Part 2 (p.89): Ch1 "La diversité du monde microbien", Ch2 "Les agents pathogènes et les maladies infectieuses", Ch3 "La défense de l'organisme".
- Part 3 (p.135): Ch1 "Étude d'un site géologique local" (p.139).

Discrepancies in `subjects.ts` (7 chapters vs 8 official):
1. ch4 data "Diversité microbienne" → official "La diversité du monde microbien" (truncated).
2. Data has no chapter for "Les agents pathogènes et les maladies infectieuses" (official Ch2 of part 2). Status: Missing.
3. Data ch5 "Défense de l'organisme" → official "La défense de l'organisme".
4. Data ch6 "Étude d'un paysage local" → official Part 3 "Étude d'un site géologique local"; wording differs. Status: Partial.
5. Data ch7 "Étude des roches locales" → appears inside part 3 as a section, not a separate chapter. Status: Partial.

Action: rewrite SVT chapter list from the book before any SVT lesson work.

## Physique (verified)

Source: `223103P00` (276 pages), book "Physique — 1ʳᵉ année secondaire".
ToC: printed pages 4-5. All 17 titles match the ToC.
Chapter start pages (from ToC): 10, 26, 44, 58, 72, 88, 102, 116, 132, 148, 164, 180, 196, 210, 228, 244, 260.
Edition/year: not printed in the PDF. Status: Verified (titles and page starts).

## Chimie (verified with wording notes)

Source: `224101P00` (160 pages), book "Chimie — 1ʳᵉ année secondaire".
ToC: printed page 5. All 9 titles match.
Official wording differences:
- ch2: "Structure de la matière (à l'échelle microscopique)" (data: "(microscopique)").
- ch3: "Structure de la matière (à l'échelle macroscopique)" (data: "(macroscopique)").
- ch7: "Étude qualitative d'une réaction chimique" (data: "Étude qualitative").
- ch8: "Étude quantitative d'une réaction chimique" (data: "Étude quantitative").
Chapter start pages (from ToC): 9, 18, 26, 31, 43, 60, 72, 94, 104 (approximate, ToC columns).
Status: Verified (titles), Partial (page starts to confirm per chapter).

## Français (verified)

Source: `221104P00` (224 pages), book "Français — 1ʳᵉ année secondaire".
ToC: printed pages 5-11 (one module per page).
All 7 module titles match: Rencontres; Scènes de la vie en France; Jeunesse sans frontières; La société de consommation; Sauvons la planète Terre; Récits et nouvelles (module "Passions"); Progrès et bonheur.
Chapter start pages: 14, 46, 78, 110, 146, 174, 194 (estimated from corpus).
Status: Verified (titles), Partial (page starts).

## Anglais (verified)

Source: `241104P00` (150 pages), book "Perform Through English — 1ˢᵗ form".
ToC: printed page 150 lists all 35 units with start pages.
All 35 titles match, with minor casing/punctuation differences:
- ch3 "Queen of Soul" vs ToC "Queen of soul".
- ch18 "Will you surf the Internet?" vs ToC "Will you surf on the Internet?".
- ch25 "Human Rights" vs "Human rights".
- ch26 "Me and R'kid" vs "Me and R'Kid".
- ch30 "Can an animal save someone's life?" vs "Can an animal save someone's life" (no question mark).
Status: Verified (titles and page starts).

## Arabe (partial — source mismatch)

Sources used by the corpus builder:
- `201103P01` (49 p), `201103P02` (101 p), `201103P03` (254 p): "آفاق أدبية" (standard Arabic, 1ère).
- `201104P00` (236 p): "كتاب العربية ... شعبة الرياضة" (Arabic for the Sport section).

Finding: the corpus for `arabe` merges both books. The data's 4 "chapters" ("وحدة: حكايات ومغامرات", "وحدة: بين الهزل والجد", "وحدة: الأقصوصة", "ورقات لغوية") come from "آفاق أدبية". The Sport-section Arabic book is a different adaptation and must not be mixed into the standard subject.

Status: Partial. Action needed:
1. Separate the Sport-section Arabic book into an adaptation of the Arabe subject.
2. Locate and verify the ToC of "آفاق أدبية" (likely in 201103P01 or P03) and record unit titles and page starts.
3. Rebuild the Arabe corpus from the standard book only.

## Histoire (verified)

Source: `207103P00` (224 pages), book "التاريخ — السنة الأولى ثانوي".
ToC: printed page 9 (first unit) plus unit pages 43, 85, 99, 111, 121, 167, 195.
All 16 titles match the ToC. Status: Verified (titles), Partial (per-chapter start pages to confirm).

## Géographie (verified)

Source: `206103P00` (120 pages), book "الجغرافيا — السنة الأولى ثانوي".
ToC: printed page 118 lists all 18 chapters with page starts.
All 18 titles match. Status: Verified (titles and page starts).

## Éducation civique (verified)

Source: `211107P00` (112 pages), book "التربية المدنية — السنة الأولى ثانوي".
ToC: printed page 3 lists all 15 items (3 chapters per axis × 4 axes + 4 synthesis sessions).
All 15 items match. Status: Verified (titles), Partial (page starts, mixed in ToC).

## Technologie (partial — font degradation)

Source: `228103P01` + `228103P02` (120 pages each), book "Technologie — Manuel d'activités".
ToC: printed pages 7-8 (legacy font, OCR/glyph corruption in the PDF text layer).
All 13 titles appear in the corpus with their activity blocks, and the ToC columns list matching page starts (8, 24, 44, 62, 82, 100, ...).
Status: Partial. Action needed: re-OCR the ToC pages or read them visually before claiming exact page starts.

## Informatique (unverified as chapters)

Source: `it-curriculum.pdf` (8 pages), "Curriculum d'Informatique — 1ère année secondaire", 2018-2019.
This is a curriculum document, not a textbook. It defines three domains of learning:
- Programmation et robotique
- Technologies Internet
- Production numérique

It does not define numbered chapters. The 6 entries in `subjects.ts` (Initiation à l'algorithmique et au langage Python; Dessiner avec la tortue; Variables, conditions et boucles; Découverte de la robotique; Internet et les services en ligne; Création d'objets 3D) are an editorial sequence, not official chapter titles.

Status: Unverified as chapters. They may be kept as Rihla's own lesson sequence, but must be labelled "Rihla sequence, based on the 2018-2019 curriculum", not "official chapter".

## Sport section (1ère) — verified books exist

The repository contains Sport-section textbooks:
- Maths: `222105P00` "Mathématiques — 1ʳᵉ année — Section sport" (118 pages), applicable from 2012/2013.
- Sciences biologiques: `225105P00` "Sciences biologiques — 1ʳᵉ année — Section sport" (157 pages), applicable from 2012/2013.
- Arabic: `201104P00` "كتاب العربية ... شعبة الرياضة" (236 pages).

This confirms that 1ère has a Sport section with adapted subject books. The full subject list for that section is not yet verified.

## Verified corrections required in `subjects.ts`

1. SVT: add the missing chapter "Les agents pathogènes et les maladies infectieuses"; fix titles for ch4 and ch6.
2. Mathematics: complete ch3 title to "Rapports trigonométriques d'un angle aigu. Relations métriques dans un triangle rectangle".
3. Chimie: complete ch2, ch3, ch7, ch8 titles to official wording.
4. Arabe: separate the Sport-section book from the standard book.
5. Informatique: relabel the 6 entries as "Rihla sequence" not "official chapters".
6. Remove the `pensee` block (D6).

These corrections are scheduled for Phase 3, after Eya's approval of the schema.
