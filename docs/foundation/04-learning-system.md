# 04 — Learning Content Model and Adaptive Learning

**Status:** Proposed learning-system baseline. Educational content requires review by qualified early-years educators and local-language reviewers.

## 1. Learning philosophy

NovaKidz should support development through playful, purposeful, age-appropriate experiences. It complements relationships, conversation, physical activity, books and real-world exploration; it is not a replacement for them.

Initial audience: ages 2–5. Future expansion: ages 6–12.

Age bands are starting guidance, not fixed ability labels. Parents can adjust the suggested level, and activities should offer accessible alternatives.

## 2. Five learning pillars

1. **Language and literacy:** listening, sounds, vocabulary, oral language, letters, stories and emergent reading.
2. **Mathematics and logic:** quantity, counting, comparison, patterns, shape, spatial reasoning and early problem-solving.
3. **Creativity and expression:** drawing, music, imaginative play, storytelling, making and open-ended expression.
4. **Science and discovery:** observation, nature, animals, materials, cause and effect, curiosity and simple investigations.
5. **Social and emotional development:** emotion recognition, empathy, cooperation, communication, self-regulation and confidence.

Each activity must map to at least one measurable learning objective. A colourful interaction without a learning purpose is entertainment content, not a learning activity.

## 3. Activity types

- Interactive game.
- Story/read-along.
- Short video with a purposeful follow-up.
- Listening and speaking activity.
- Reading/letter activity.
- Creative/open-ended activity.
- Parent-child offline activity.

Avoid building a single generic game engine that tries to support every interaction. Use a small set of tested activity templates with validated configuration schemas.

## 4. Activity content contract

Every activity version must define:

- Stable activity ID and immutable version.
- Title, summary and intended age range.
- Learning pillar and one or more learning objectives.
- Prerequisite skills where appropriate.
- Difficulty and estimated duration.
- Learning intent and observable success criteria.
- Materials and interaction type.
- Child-facing instructions and audio guidance.
- Example/demo state.
- Feedback for correct, incorrect and partial responses.
- Hint policy and retry behaviour.
- Completion criteria.
- Accessibility alternatives (audio, text, visual, motor interaction).
- Media assets and usage rights.
- Translation state for each supported locale.
- Educational, language, safety and accessibility review state.

A published activity version is immutable. Updates create a new version. Progress records retain the exact version used.

## 5. Age-sensitive experience

### Ages 2–3
- Very short, simple interactions.
- Large touch targets and clear audio/visual cues.
- Recognition, naming, matching and exploration.
- No reliance on independent reading.
- Adult co-play encouraged.

### Ages 3–4
- Simple multi-step interactions.
- Vocabulary, sound awareness, counting and sorting.
- More opportunities for choice and explanation.
- Short sequences with gentle repetition.

### Ages 4–5
- Early phonological awareness, letters and number concepts.
- Patterns, classification and simple reasoning.
- More open-ended creative tasks.
- Early multi-step problem solving.

These are design starting points, not rigid developmental norms. Educational reviewers must validate the actual content and difficulty.

## 6. Instructional activity flow

A typical guided activity:

1. **Welcome:** clear context and a short learning purpose.
2. **Model:** demonstrate the action without over-explaining.
3. **Try:** let the child respond.
4. **Feedback:** specific, warm and informative.
5. **Scaffold:** offer a hint, smaller step or alternative representation.
6. **Practise:** vary the example to check transfer rather than memorisation.
7. **Reflect/celebrate:** acknowledge effort and learning.
8. **Connect:** optionally offer a parent-child real-world activity.

Do not make every activity a test. Some activities should be exploratory, creative and open-ended.

## 7. Learning event model

Capture only events needed to understand learning:
- Activity started.
- Response submitted.
- Hint requested/used.
- Activity completed.
- Activity abandoned.
- Parent-child activity marked complete, if enabled.

For a response event, store:
- Child profile ID.
- Activity version and objective ID.
- Outcome category (correct, incorrect, partial, not applicable).
- Attempt number.
- Bounded duration.
- Timestamp.

Do not collect raw voice, face, video, free-form chat or precise behavioural telemetry by default. Do not infer personality, intelligence, diagnosis or sensitive traits.

## 8. Initial adaptive logic

Begin with explainable rules, not machine-learning recommendations.

For each objective, maintain a small evidence window and a mastery state:
- **Not started:** insufficient evidence.
- **Emerging:** early successful attempts with substantial support.
- **Practising:** mixed evidence or frequent scaffolding.
- **Demonstrated:** repeated success across varied examples with little or no support.
- **Needs review:** evidence is old, inconsistent or indicates a skill should be revisited.

Illustrative initial rules (to be calibrated through educator-led pilot testing):
- One correct answer is not mastery.
- Demonstrated mastery requires repeated success on varied items, preferably across more than one session.
- Repeated errors trigger a simpler representation or hint, not a punishment.
- If a child struggles, reduce task complexity and provide a worked example.
- If a child succeeds consistently, introduce a slightly more challenging variation.
- If evidence is insufficient, do not assign a negative label.

Store the ruleset/model version used to calculate mastery so changes can be audited and compared.

## 9. Progression engine

A pathway is a sequence or graph of learning objectives, not simply a list of games.

The engine should:
- Check prerequisites.
- Select an activity appropriate to the child's current objective and age band.
- Avoid excessive repetition of the same interaction.
- Mix practice with exploration.
- Revisit skills after a reasonable interval.
- Allow parent and educator overrides.
- Never lock a child out of creative or exploratory activities because of a score.

Do not use streak loss, countdowns, scarcity timers or shame-based feedback.

## 10. Rewards and engagement

Use:
- Private badges.
- Stars for effort and milestones.
- Progress maps.
- Collectible themes.
- Optional family challenges.
- Celebrations for improvement and persistence.

Do not use public leaderboards for preschool children. Do not make rewards dependent on daily attendance or extended screen use. Do not create manipulative variable-reward loops or purchase pressure.

The primary engagement measure should be meaningful learning and positive family experience, not time-on-screen.

## 11. Language and localisation

Initial locales: English (en), Arabic (ar), Indonesian (id).

- Store translations independently from activity logic.
- Support RTL layouts and mirrored navigation where appropriate.
- Provide reviewed audio and text for each language.
- Allow family-selected learning and audio languages.
- Review vocabulary, examples, names, images and cultural context with local reviewers.
- Do not auto-publish machine translations.
- Missing translations must fall back safely and visibly; never show raw translation keys.

## 12. Educational quality assurance

Before publication, reviewers verify:
- Objective is developmentally appropriate.
- Activity actually teaches or practises that objective.
- Instructions are understandable.
- Feedback is accurate, supportive and specific.
- Difficulty and retry paths are appropriate.
- No misleading claims about a child's ability.
- Media is licensed and suitable.
- Accessibility alternatives are provided.
- Translation is accurate and culturally suitable.
- Parent guidance is available where useful.

Track reviewer, decision, date and content version. Re-review materially changed content.

## 13. Product success measures

Use a balanced scorecard:
- Learning objective progress, interpreted cautiously.
- Ability to apply a skill to a new example.
- Completion and abandonment patterns.
- Hint and retry patterns.
- Parent-reported usefulness and confidence.
- Accessibility task success.
- Content quality defects and translation issues.
- Safety/privacy incidents.

Do not optimise solely for session length, daily active use or streak retention. Collect only the analytics needed for these measures and aggregate wherever possible.

## 14. Evidence and review

The learning approach should be reviewed against established early-years guidance, including intentional instruction, shared reading, vocabulary, mathematical concepts and social-emotional development. The US Institute of Education Sciences practice guides are useful evidence inputs, but curriculum decisions must also account for local educational contexts and languages.

Useful starting references:
- [IES Foundational Skills to Support Reading for Understanding](https://ies.ed.gov/ncee/wwc/PracticeGuide/21)
- [IES Teaching Math to Young Children](https://ies.ed.gov/ncee/wwc/PracticeGuide/18)
- [Head Start Early Learning Outcomes Framework](https://headstart.gov/school-readiness/article/head-start-early-learning-outcomes-framework)
- [WHO Guidelines on Physical Activity, Sedentary Behaviour and Sleep for Children Under 5](https://www.who.int/publications/i/item/9789241550536)

The content library should not be described as clinically validated or guaranteed to improve developmental outcomes unless appropriate evidence supports that exact claim.
