# Stage 8 — Educational Content Foundation

**Status:** Working draft. This stage establishes a structured curriculum foundation; it does not certify educational content or authorise child-data collection.

## Objective

Move beyond a set of disconnected learning cards toward a coherent, age-sensitive learning experience for children aged 2–5. Every activity should have a clear learning purpose, connect to an objective, and use a suitable activity format.

## Five learning pillars

1. **Language and literacy** — listening, sounds, vocabulary, oral language, letters, stories and emergent reading.
2. **Mathematics and logic** — quantity, counting, comparison, patterns, shape, spatial reasoning and early problem-solving.
3. **Creativity and expression** — drawing, music, imaginative play, storytelling, making and open-ended expression.
4. **Science and discovery** — observation, nature, animals, materials, cause and effect, curiosity and simple investigations.
5. **Social and emotional development** — emotion recognition, empathy, cooperation, communication, self-regulation and confidence.

## Age bands

Age bands are flexible design guidance, not fixed ability labels or developmental diagnoses.

- **2–3:** very short interactions, large touch targets, recognition, naming, matching, exploration, clear audio/visual cues and adult co-play.
- **3–4:** simple multi-step interactions, vocabulary, sound awareness, counting, sorting, choice and gentle repetition.
- **4–5:** early phonological awareness and number concepts, patterns, classification, simple reasoning, creative tasks and early multi-step problem solving.

Parents and educators should be able to adjust suggested levels. Activities must offer accessible alternatives.

## Objective catalogue

The first catalogue contains 15 draft objectives, three per pillar. Each objective has:
- A stable ID.
- One primary learning pillar.
- A plain-language objective statement.
- Suggested age bands.
- Observable evidence that may indicate practice or understanding.
- Explicit translation and review status.

These are initial planning examples, not educator-approved standards. They must be reviewed by qualified early-years educators and local-language reviewers before being used to make learning claims or published as finished curriculum.

## Activity templates

The initial reusable template set is:
- Interactive game.
- Story/read-along.
- Purposeful video with a follow-up.
- Listening and speaking.
- Letter/reading activity.
- Creative/open-ended activity.
- Parent-child offline activity.

Templates define required content fields. They are not a mandate to force every learning goal into a game.

## Required activity content contract

A production activity version must eventually include:
- Stable activity ID and immutable version.
- Title, summary and intended age range.
- Learning pillar and one or more objectives.
- Prerequisite skills where appropriate.
- Difficulty and estimated duration.
- Learning intent and observable success criteria.
- Materials and interaction type.
- Child-facing instructions and audio guidance.
- Example/demo state.
- Correct, incorrect and partial feedback.
- Hint policy, retry behaviour and completion criteria.
- Accessibility alternatives.
- Media assets and usage rights.
- Translation status for each locale.
- Educational, language, safety and accessibility review state.

A published version must be immutable; changes create a new version.

## Instructional flow

A typical guided activity can use: Welcome → Model → Try → Feedback → Scaffold → Practise → Reflect/Celebrate → Connect to an optional real-world activity.

Not every activity should be a test. Exploration, creativity and child-led play are essential.

## Localisation and review

Initial locales remain English, Arabic and Indonesian. Activity logic and translations must be stored independently. Arabic must support RTL. Machine translations must not be auto-published. Missing translations must be visible to reviewers and must never surface as raw keys.

Before publication, reviewers should verify developmental suitability, objective alignment, understandable instructions, accurate and supportive feedback, retry paths, media rights, accessibility, translation quality and cultural suitability. Record reviewer, decision, date and version.

## Safeguards

- No black-box profiling or inferred intelligence/personality/diagnosis.
- No shame, streak loss, scarcity timers or public leaderboards for preschool children.
- Do not optimise for screen time or daily attendance.
- No raw voice, face, video or free-form chat collection by default.
- Do not collect child progress or personal data in this Stage 8 prototype.
- Rule-based progression, if later approved, must be explainable, cautious and educator-calibrated.

## Current implementation boundary

The Stage 8 code catalogue is static and synthetic. It has no database, accounts, child profiles, analytics, progress tracking, admin publishing or collection of personal data. All objective and translation states remain draft until reviewed.

## Acceptance criteria

1. Five pillars are represented with stable IDs and descriptions.
2. Every pillar has draft objectives with age bands and observable evidence.
3. Activity templates describe the types of experiences the platform can support.
4. Catalogue validation detects duplicate IDs, unknown pillars, missing age bands and missing evidence.
5. Draft content is clearly distinguished from reviewed/published content.
6. Existing Stage 7 learning experiences and multilingual navigation remain intact.
7. Automated build and browser tests pass; deployment is limited to isolated Preview 8.
8. No production, account, database or child-data changes are made.

## Review still required

Qualified early-years educators must validate the objective wording, progression and age guidance. Native/local-language reviewers must validate translations and examples. This document and the initial catalogue are working drafts, not a final curriculum or legal/educational certification.
