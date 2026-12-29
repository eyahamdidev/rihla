# Rihla — Product vision

Status: current. This document states the rules every later decision is measured against.

## 1. What Rihla is

Rihla (رحلة) is an immersive, game-based learning platform for the Tunisian secondary school:
1ère secondaire, 2ème secondaire, 3ème secondaire, and 4ème secondaire (Baccalauréat).
It covers every pathway and section of those years.

The student does not open an online classroom. The student enters a world.
Each subject is its own game-like universe with its own setting, story, characters, mechanics and progression.
All of these worlds are connected through one home place: **The Nexus**.

## 2. The central principle

> The experience IS the way the student learns.

- The official Tunisian curriculum is the foundation. The game is how the student lives it.
- Never trade academic accuracy for engagement.
- Never trade engagement for laziness when a better way to teach the same idea exists.
- A story mission must teach a real chapter objective. A chapter is not "done" because it has a story and a button.
- **Islamic Education (Pensée islamique) is excluded.** No world, no chapter, no export, no route.

## 3. Two layers of story

- **Layer A — The Nexus.** The shared base. A mysterious place with gateways to subject worlds.
  The student arrives as a new explorer and discovers worlds one by one.
  An overarching mystery links the worlds: archives lose knowledge, worlds disconnect, records are incomplete.
  The mystery is a backdrop. A student must be able to learn one subject without following it.
- **Layer B — Subject worlds.** Each subject has its own world, visual identity, premise, characters,
  storyline, mission structure, interaction mechanics, progression and assessment.
  No two subjects share the same formula. History is not Maths with old dates. Chemistry is not Physics with colours.

## 4. The four years

| Year | Student stage | What the product must provide |
| --- | --- | --- |
| 1ère secondaire | Discovery | Entry to the Nexus. Short common core. Foundations and exploration. Sport pathway accounted for. |
| 2ème secondaire | Choice | Five pathways: Lettres, Sciences, Technologie de l'informatique, Économie et services, Sport. Worlds adapt to the chosen pathway. |
| 3ème secondaire | Specialisation | Seven sections: Lettres, Mathématiques, Sciences expérimentales, Sciences techniques, Sciences de l'informatique, Économie et gestion, Sport. Missions become harder and connected. |
| 4ème secondaire | Mastery | Baccalauréat preparation. A dedicated **Bac Mode**: official papers, correction schemes, timed simulations, revision by chapter, weakness detection, personalised plan, readiness assessment. |

Academic readiness is demonstrated by academic work, never by finishing a story.
The experience can be adapted to a section (context, examples, challenges) but official objectives are never changed or invented.

## 5. The learning loop for one chapter

Adapted per subject, never forced into one shape:

1. Invitation — the situation or problem.
2. Experience — explore, manipulate, experiment, investigate.
3. Explanation — the real lesson: vocabulary, method, worked reasoning.
4. Interruption — the student can ask the companion at any moment.
5. Guided practice — apply with help.
6. Independent challenge.
7. Academic connection — official terminology, expected method, curriculum link.
8. Examination challenge — a real Tunisian exam question, with the expected answer and the marking logic.
9. Mastery assessment — proof of understanding, not clicks or time spent.

## 6. The three AI roles

| Role | Job | Hard rule |
| --- | --- | --- |
| **Learning Companion** | Tutor inside the lesson. Knows the chapter and what was already explained. Can be interrupted. Re-explains, gives examples, finds misconceptions. | Helps without giving every answer. Never leaves the chapter context. |
| **Bibliothécaire** | Finds passages in official textbooks and approved material. Cites book and page. | Never fabricates a citation. Says "I found nothing" when the source is silent. Keeps sourced text separate from explanation. |
| **Learning Analyst** | Tracks mastery, weak concepts, repeated errors, misconceptions, prerequisites, exam readiness. | Never confuses time or clicks with mastery. |

The app must stay usable when AI is unavailable.

## 7. Progression and rewards

- A stamp, badge or unlocked area means demonstrated learning.
- No reward for clicking through. No leaderboard that shames weaker students.
- Progress is personal: mastery, discoveries, milestones, knowledge collections.
- Struggle is not punished.

## 8. Interface direction

Not Moodle, not an LMS, not a school portal, not a quiz app, not a card dashboard.
Reference quality (not layouts): Linear, Notion, Arc, Raycast, Perplexity, polished exploration games.

Needed screens: onboarding (year, pathway, section only when it applies), the Nexus, subject world,
chapter mission, learning experience, contextual Bibliothécaire, personal progression.
Mobile and desktop. Accessibility, readability, performance are requirements.

## 9. Language and curriculum rules (from the existing product, kept unless changed)

- Interface chrome in French.
- Arabic-medium content is in Arabic, right to left, in Arabic only.
- French and English chapters are in the language of the book.
- No "en préparation" or placeholder text shown as content.
- No hardcoded solvers presented as teaching.
- Every chapter shown to a student must have real content, or must not be shown as ready.

## 10. Definition of done for one chapter

A chapter is complete only when all of these exist and were checked:

- Official title, chapter number and source reference (book, edition/year, page).
- Year, pathway/section applicability.
- Learning objectives, concepts, prerequisites, expected terminology and method.
- A narrative mission that serves those objectives.
- A real learning experience with a subject-appropriate interaction.
- Guided practice and an independent challenge.
- A real examination-style question with an expected answer and marking criteria.
- A mastery assessment that measures the objectives.
- The Bibliothécaire has the source text for this chapter.
- Tested on mobile and desktop.
