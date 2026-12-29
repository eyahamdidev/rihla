# Mathematics World — Design Specification (draft)

Status: Design only. No implementation beyond the existing Maths lesson yet.
Subject world ID: `maths-world`.
Chosen as the first vertical slice (Eya's decision, Phase 2).

## 1. Narrative identity

Mathematics is the world of measure, pattern and proof. Its story is not
"numbers" but "the tools that let a person build, navigate and predict".
The learner is an apprentice measurer in a city that grows by geometry:
every chapter unlocks a new part of the city (a bridge, a tower, a market)
because the mathematics behind it has been mastered.

Tone: calm, precise, satisfying. Visuals favour clean lines, grids, light and
shadow, and physical objects (protractor, ruler, compass, dice, dice towers).

## 2. Four-year progression

- Year 1 (1ère): geometry and algebra foundations. Angles, Thalès,
  trigonometry, vectors, coordinates, linear/affine functions, equations,
  systems, data. (16 chapters, verified.)
- Year 2 (2ème): to be defined from the official programme (Unverified).
  Likely: advanced geometry, functions, statistics.
- Year 3 (3ème): to be defined (Unverified).
- Year 4 (4ème): Bac preparation (Unverified).

The 1ère chapters are the only verified content. Years 2-4 are placeholders
until the curriculum matrix is verified.

## 3. Relationship to the Nexus

- Nexus is the hub world. Mathematics is one of its gates.
- The Nexus shows the learner's overall progress across all subjects.
- Entering Mathematics World changes the visual theme, music and available
  mechanics, but progress and stamps are shared.
- Mathematics mastery stamps feed the Nexus (same `STAMPS` mechanism as today,
  extended per chapter).

## 4. Visual and interaction direction

- Primary colour: deep blue on warm paper (matches the existing Fraunces/IBM
  Plex Mono palette).
- Interaction style: manipulate real objects (drag the protractor, draw the
  vector, slide the point on the line). No multiple-choice as the main mechanic.
- Feedback: immediate visual consequence, then a short written explanation.
- The existing 3D protractor (`src/lessons/MathsLesson.tsx`) is a candidate
  for reuse in chapters 1 (Angles) and 3 (trigonometry).

## 5. Curriculum mapping (1ère)

See `docs/07-1ere-verification.md` (Mathematics section). 16 chapters, all
verified, with printed start pages.

## 6. Chapter learning architecture

Each chapter is one complete experience with five phases:

1. Hook (30 s): a short scene that poses the problem.
2. Teach: interactive explanation with manipulables.
3. Guided practice: 3-5 tasks with hints.
4. Independent assessment: 5-8 tasks, no hints, timed optional.
5. Mastery: a mastery criterion (e.g. 4/5 correct, no hint used) awards the
   chapter stamp.

No chapter may be marked complete without the assessment phase.

## 7. AI tutor requirements (Bibliothécaire, source-first)

- The tutor may explain using the textbook text only.
- Every answer must cite book code + printed page.
- The tutor must not produce a citation that is not in the source chunks.
- The tutor must not solve a full exercise for the learner; it may give the
  next step.
- The hardcoded linear-equation solver in `src/lib/rag.ts` must be removed
  (D7) before the Mathematics world ships.

## 8. First chapter to implement

Selected: Chapter 1 "Angles" (start page 9, book 222104P01).

Reasons:
- Short, visual, self-contained.
- Reuses the 3D protractor directly.
- Clear mastery criterion (measure 5 angles correctly).
- No dependency on later chapters.

Implementation is scheduled for Phase 3, step 1, after Eya validates this spec.

## 9. Out of scope for this spec

- Years 2-4 content (unverified).
- Other subjects' worlds.
- Scoring, leaderboards, multiplayer.
- Backend or database changes.
