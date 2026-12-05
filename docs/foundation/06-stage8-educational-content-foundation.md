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

The first catalogue contains 15 draft objectives, three per pillar. Each objective has a stable ID, one primary learning pillar, a plain-language statement, suggested age bands, observable evidence and explicit translation/review status.

These are initial planning examples, not educator-approved standards. They must be reviewed by qualified early-years educators and local-language reviewers before being used to make learning claims or published as finished curriculum.

## Activity templates

The reusable template set is deliberately broader than games:

- Interactive game.
- Story/read-along.
- Purposeful video with a follow-up.
- Listening and speaking.
- Letter/reading activity.
- Creative/open-ended activity.
- Parent-child offline activity.

Templates define required content fields. They are not a mandate to force every learning goal into a game.

## Stage 8B — activity contract and representative drafts

The activity contract is implemented in `poc/nextjs-vinext/lib/activity-library.ts`. It includes stable IDs and immutable versions, age bands, pillar/objective links, prerequisites, difficulty, duration, learning intent, observable success criteria, materials, interaction mode, child-facing instructions, audio guidance, demo state, feedback, hints, retry/completion criteria, accessibility alternatives, media rights, locale status and review state.

Five representative activities demonstrate different learning approaches across the five pillars:
- The Little Sound Hunt — story/listening.
- Count the Fruit — interactive counting.
- Imagine a Garden — open-ended creation.
- From Seed to Plant — purposeful video plus an observation follow-up.
- A Kindness Moment — parent-child offline conversation.

All five are synthetic draft examples. They are not approved curriculum, production content or a complete activity catalogue. Media assets are placeholders with rights pending; no external video is embedded or published by this milestone. No activity is presented as educator-validated.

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
- Do not autoplay or chain videos; every video must have a purposeful learning prompt and active follow-up.

## Current implementation boundary

The Stage 8 code catalogue and activity examples are static and synthetic. They have no database, accounts, child profiles, analytics, progress tracking, admin publishing or collection of personal data. All objective, activity, translation and review states remain draft until reviewed.

## Acceptance criteria

1. Five pillars are represented with stable IDs and descriptions.
2. Every pillar has draft objectives with age bands and observable evidence.
3. Activity templates describe the types of experiences the platform can support.
4. Representative activities cover all five pillars and pass schema/integrity validation.
5. Draft content is clearly distinguished from reviewed/published content.
6. Existing Stage 7 learning experiences and multilingual navigation remain intact.
7. Existing public video gallery, latest YouTube integration and grown-up-gated social links remain preserved in the existing public site; this POC does not replace or migrate them.
8. Automated build and browser tests pass; deployment is limited to isolated Preview 8.
9. No production, account, database or child-data changes are made.

## Review still required

Qualified early-years educators must validate objective wording, progression, age guidance and activity examples. Native/local-language reviewers must validate translations and examples. Media owners must clear rights before any media asset is used. This document and the initial catalogue are working drafts, not a final curriculum or legal/educational certification.
