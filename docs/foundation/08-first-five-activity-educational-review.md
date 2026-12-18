# Stage 8E — First Five Activities: Desktop Educational Review

**Status:** Internal desktop review — recommendations only; not educator-approved  
**Date:** 6 December 2026  
**Branch:** `stage8/educational-content-foundation`  
**Scope:** The five representative draft activities in `poc/nextjs-vinext/lib/activity-library.ts`  
**Basis:** The activity records, their linked objectives in `poc/nextjs-vinext/lib/learning-catalogue.ts`, and the Stage 8 educational-content and review-package documents.

## 1. Decision summary

None of the five activities is ready for child-facing publication or can be described as educator-validated. All five have draft review states. EN/AR/ID copy exists for the five launch activities; the owner reviewed it on 10 Dec (not independent); no locale is approved. Every listed media asset has rights pending.

| Activity | Pillar | Desktop decision | Main reason |
|---|---|---|---|
| The Little Sound Hunt | Language and literacy | **Revise before educator review** | The activity is a sound-matching interaction, not yet a complete story/read-along; audio asset and auditory-access details are incomplete |
| Count the Fruit | Mathematics and logic | **Revise before educator review** | The number range, item count, one-to-one progression and safe use of real fruit are not specified |
| Imagine a Garden | Creativity and expression | **Revise before educator review** | Strong open-ended intent, but the feedback model, tool/material boundaries and privacy treatment need clarification |
| From Seed to Plant | Science and discovery | **Hold pending redesign and safety review** | Video is not essential to the objective; seed handling and the accuracy of the growth explanation need stronger controls |
| A Kindness Moment | Social and emotional development | **Revise before educator review** | Good non-coercive intent, but the feedback still implies a right/wrong answer in a domain where several responses may be valid |

These decisions are internal content-design recommendations, not formal educational, clinical, safeguarding, accessibility or legal determinations.

## 2. Activity-by-activity findings

### 2.1 The Little Sound Hunt

**Record:** `activity-sound-hunt-001`  
**Age band:** 2–3  
**Linked objectives:** `lang-listen-01`, `lang-vocab-01`  
**Current intent:** Attend to familiar sounds and connect a sound with a named object.

**What is working**
- Short estimated duration (3 minutes) and introductory difficulty.
- Familiar sound-to-picture matching is concrete.
- Caregiver narration, pointing and spoken responses are already recognised as alternatives.
- Replay is optional and there is no score or penalty.

**Issues to resolve**
1. The record is typed as `story-read-along`, but it contains no `storyContent` pages or conversation prompts. As written, it is a listening-and-matching activity. Either provide a genuine short story structure or classify it as listening-speaking.
2. The media list contains an image placeholder, but the interaction depends on sound samples. Audio assets, source, rights, volume, duration and playback controls are not represented in the record.
3. Picture-only matching with caregiver narration is an alternative participation mode, but it does not assess the same auditory-attention objective. Do not treat it as equivalent evidence for `lang-listen-01`.
4. “Listen carefully” may be less accessible than a concrete invitation. Use a demonstration and allow the child to decline or stop. Avoid sudden, loud or startling sound effects.
5. The activity is restricted to ages 2–3 while its objectives span broader age bands. That is acceptable as a pilot choice, but the record should explain why this activity is intentionally limited to the youngest band.

**Recommended revision before educator review**
- Choose one clear format: a short narrated picture story with sound moments, or a listening-and-matching activity.
- Add audio asset metadata and rights status; keep playback user-initiated, quiet by default and easy to stop.
- Define a small, familiar sound set and avoid ambiguous sound-picture matches.
- State that a child may point, gesture, vocalise, speak, listen with an adult or stop; do not require speech.
- Keep auditory learning evidence distinct from visual/caregiver-supported participation.

**Decision:** Revise before educator review.

### 2.2 Count the Fruit

**Record:** `activity-count-the-fruit-001`  
**Age band:** 3–4  
**Linked objectives:** `math-count-01`, `math-quantity-01`  
**Current intent:** Practise one-to-one counting with a small visible group.

**What is working**
- The two linked objectives overlap at ages 3–4.
- The activity explicitly invites touching or moving one object at a time.
- Caregiver-supported counting, verbal response and a smaller group are supported.
- The retry language avoids failure labels and penalties.

**Issues to resolve**
1. “A small group” is not operationally defined. Specify the initial set size and how any progression changes; do not assume a fixed number range is suitable for every child.
2. One-to-one correspondence is named, but the activity does not explicitly check whether each item is counted once and only once, or whether the final number represents the total set.
3. “Tap-choice” does not fully describe the interaction of touching or moving each fruit. Clarify whether items are tapped, dragged, highlighted or physically moved, and ensure there is a non-drag alternative.
4. “Safe real fruit with an adult” is too broad as a safety instruction. Real food introduces choking, allergy, hygiene and eating-related considerations. The digital illustration version should be the default; any real-food extension requires caregiver selection and supervision and must not ask the child to taste or eat.
5. The feedback “Let's try slowly, one at a time” is broadly supportive, but avoid presenting a counting attempt as incorrect when the child may be exploring or using a different response mode.

**Recommended revision before educator review**
- Define the exact example set and intended counting sequence for the pilot.
- Add a clear one-to-one demonstration and a gentle way to revisit missed or double-counted items.
- Clarify the final “how many?” moment only if it is developmentally appropriate for the reviewed age range.
- Default to digital pictures; place any physical-food activity in an optional caregiver-led extension with explicit safety wording.
- Accept pointing, assisted movement, spoken number words or shared counting.

**Decision:** Revise before educator review.

### 2.3 Imagine a Garden

**Record:** `activity-imagine-a-garden-001`  
**Age band:** 4–5  
**Linked objectives:** `creative-mark-01`, `creative-express-01`  
**Current intent:** Encourage open-ended expression and communication about a creative choice.

**What is working**
- The activity explicitly has no single correct outcome.
- Children can draw, arrange elements or use caregiver-assisted alternatives.
- Completion is child-led; there is no retry requirement.
- The linked objectives cover creative exploration and expression.

**Issues to resolve**
1. The summary says the child will “describe one choice”, while the success criterion also accepts making or demonstrating an idea. Align the summary with the broader, non-verbal success criterion.
2. The feedback field has an “incorrect” branch (“There is no wrong garden. Try another idea if you like.”). An open-ended creation should not enter an incorrect-answer state at all.
3. “Crayons or approved drawing tools” needs a clear age-appropriate material boundary for the offline version. The digital version needs large targets and alternatives to precise drawing.
4. “Digital drawing surface or paper” combines two materially different experiences. Specify the supported digital interaction and the caregiver-led paper alternative separately.
5. The record does not say whether a child's artwork is saved, uploaded or shared. The prototype should not collect or publish artwork by default.

**Recommended revision before educator review**
- Make the child-facing prompt explicitly optional: create, point, arrange, describe, show or simply explore.
- Replace correct/incorrect feedback with neutral encouragement and optional curiosity prompts.
- Separate digital and offline instructions and define accessible controls.
- State that no artwork, voice or image is uploaded or shared in this prototype.
- Keep visual prompts optional; do not let preset elements narrow the range of acceptable creations.

**Decision:** Revise before educator review. This is one of the stronger candidates for a first pilot after revision.

### 2.4 From Seed to Plant

**Record:** `activity-seed-to-plant-001`  
**Age band:** 4–5  
**Linked objectives:** `science-observe-01`, `science-cause-01`  
**Current intent:** Introduce observation of plant growth and connect viewing to an active follow-up.

**What is working**
- The activity explicitly connects video viewing to an observation prompt.
- It says watching alone does not demonstrate the objective.
- Captions, still images, audio description and caregiver narration are included.
- Autoplay and chained videos are explicitly rejected.

**Issues to resolve**
1. A video is not necessary to achieve the stated observation objective. A still-image sequence and a real-world observation with an adult may provide a more direct, lower-screen approach.
2. “A seed in a clear container” is not sufficiently specific for preschool safety. Small seeds can be choking hazards. Do not invite children to handle loose seeds; use a sealed, adult-prepared transparent observation container or pictures.
3. The activity needs an educator-checked explanation of what changes during germination. Avoid implying that a plant simply appears or that a time-lapse shows the complete process without context.
4. “Short reviewed video” has no maximum duration or content specification. The source, licence, narration, captions and suitability must be reviewed before any video is used.
5. The objective link to cause and effect needs review. Observing a change over time does not automatically demonstrate that a child understands the cause of that change.

**Recommended revision before educator review**
- Make a still-image sequence the default digital experience; keep video optional and only if it adds clear educational value.
- Remove loose-seed handling from child instructions. Any physical observation must be prepared and supervised by an adult, with the child not handling small parts.
- Have an educator verify the scientific sequence, vocabulary and the exact observation prompt.
- Separate “noticing a change” from “explaining why it changed”; do not claim causal understanding from pointing alone.
- Keep the activity short, user-controlled and followed by an optional offline observation.

**Decision:** Hold pending redesign and safety review. Do not source or embed a video yet.

### 2.5 A Kindness Moment

**Record:** `activity-kindness-cards-001`  
**Age bands:** 3–4 and 4–5  
**Linked objectives:** `social-emotion-01`, `social-empathy-01`  
**Current intent:** Notice a feeling and consider a caring response in a supported conversation.

**What is working**
- A familiar adult leads the offline conversation.
- Speech, pointing, gesture and silence are accepted.
- The child is not required to disclose personal experiences.
- The record allows more than one possible feeling in the example and makes participation optional.

**Issues to resolve**
1. The “incorrect” feedback (“Let's think of another way together”) can imply that a child's feeling interpretation or response is wrong. This is especially unsuitable when several interpretations may be reasonable.
2. The success criterion combines two linked objectives with an “or”. A child might explore a helpful response without identifying a feeling, or identify a feeling without suggesting help. Define whether the activity is intended to practise both or either one.
3. The example “a toy falls” may have multiple emotional interpretations. Keep prompts open and avoid teaching that an adult-selected feeling is the only correct one.
4. “A helpful response” should not imply that a child is responsible for fixing another person's feelings or must intervene. Include asking a trusted grown-up for help as an option where appropriate.
5. Since the activity is parent-child offline, the illustrated card is optional. The activity should remain usable without an image asset.

**Recommended revision before educator review**
- Remove the correct/incorrect response model. Use open prompts such as “What might they be feeling?” and “What could someone do?”
- Accept multiple possible feelings and responses, including “I'm not sure” or choosing not to answer.
- Clarify whether the activity focuses on recognising feelings, considering caring responses, or both.
- Keep adult support explicit; never require disclosure or make the child responsible for another person's emotions.
- Provide a no-media version and retain the no-upload/no-recording boundary.

**Decision:** Revise before educator review. This is another strong candidate for a first pilot after revision.

## 3. Cross-activity issues

The following points apply across the five records and should be resolved before any pilot publication:

1. **Feedback contract:** The shared data shape requires `correct`, `incorrect` and `partial` feedback for every activity. That structure encourages answer-validation language even for open-ended creative and social-emotional experiences. Consider an activity-specific feedback model, such as supportive response, optional prompt and pause/stop guidance, rather than forcing every activity into correct/incorrect states.
2. **Review evidence:** The records store review states but not the reviewer identity, qualification/role, decision date, reviewed content version, rationale or evidence. The project documentation says those details should be recorded. A status alone is not an auditable review record.
3. **Translation state:** English is draft for all five; Arabic and Indonesian are not started. No translation is approved. Do not machine-translate and publish automatically.
4. **Media rights:** All five records contain at least one media asset with rights pending. The sound activity also needs an explicit audio asset record. No placeholder or unlicensed asset should reach the child-facing experience.
5. **Age-band design:** These are single or limited age-band examples, not a validated progression across ages 2–5. Do not imply that one activity or interaction is appropriate for every child in an age band.
6. **Offline extension:** Every activity should make clear what happens away from the screen and how a caregiver can participate without needing to collect or submit evidence.
7. **Accessibility:** Current alternatives are useful starting points, not proof of accessibility. Review keyboard/touch operation, motor alternatives, captions, non-audio pathways, contrast, text size and Arabic RTL in the actual interface.
8. **Child privacy:** No child voice, face, video, artwork, free-form response or progress data should be collected as part of this review or pilot unless separately designed, justified and approved. The present prototype's no-child-data boundary remains in force.

## 4. Suggested pilot order

This is a sequencing recommendation based on the current records and the amount of unresolved complexity—not a ranking of educational importance.

1. **Count the Fruit** — after number-set, interaction and real-food safety revisions.
2. **Imagine a Garden** — after removing incorrect-answer feedback and clarifying artwork/privacy behaviour.
3. **A Kindness Moment** — after neutralising feedback and clarifying the learning objective.
4. **The Little Sound Hunt** — after deciding whether it is a story or listening activity and completing audio/accessibility design.
5. **From Seed to Plant** — hold until the video-versus-still-image decision, science review and seed-handling safety are resolved.

The first three are the more practical candidates for a controlled review pilot because they can be designed without depending on audio or video media. They still require qualified review and must remain drafts until every release gate is complete.

## 5. Required next actions

### Content team
- Revise the five records against the activity-specific recommendations above.
- Keep changes versioned; do not overwrite the meaning of a previously reviewed version.
- Do not change any review state to approved or published.

### Educational reviewer
For each activity, record:
- Reviewer name and relevant qualification/role.
- Activity ID and exact version reviewed.
- Decision: revise, approve for pilot review, or reject.
- Age-band suitability and objective alignment.
- Specific evidence, requested changes and review date.

### Safety and accessibility reviewers
- Review physical materials, choking/allergy risks, adult supervision and stop/pause choices.
- Check the actual mobile experience and relevant alternatives, including non-audio participation and Arabic RTL.

### Localization reviewers
- Prepare English source copy for review first.
- Complete Arabic and Indonesian only after the source copy is stable.
- Record language reviewer, version, date and approval separately for each locale.

### Release control
- Keep the five activities out of any new child-facing release until all applicable review, translation, accessibility, safety and rights gates are evidenced.
- Preserve the current five child-facing guided experiences unchanged during this review.
- Continue using isolated Preview 8 only; no production deployment or merge is authorised by this document.

## 6. Overall recommendation

**Proceed with controlled revisions, not publication.** Start with Count the Fruit, Imagine a Garden and A Kindness Moment as the first three candidates for qualified review. Resolve the cross-activity feedback and review-evidence gaps before treating the activity library as an auditable publishing workflow.

This document is an internal desktop review of the current source records. It is not a substitute for qualified early-years educator review, native-language review, safeguarding assessment, accessibility testing or media-rights clearance.


## Version 2 implementation addendum — 7 December 2026

**Application baseline:** `d68e38e6c40f3dccdc24b13340476b6f503222e9` (implementation baseline; automated browser workflows were still running when this addendum was prepared).

The Stage 8H activity experience has been revised for the next review cycle:

| Activity | Current prototype age band | Version 2 design for review |
|---|---|---|
| The Little Sound Hunt | 2–3 | Caregiver-led bird sound or spoken prompt; no recorded audio, upload or recording. Picture naming is an alternative activity, not equivalent evidence of listening. |
| Count the Fruit | 3–4 | Three digital apples support one-to-one counting; after each has been touched once, the child is invited to consider the total. No real-food handling is required. |
| Imagine a Garden | 4–5 | Open-ended multi-select creation with no correct/incorrect outcome; optional caregiver-led paper extension; no artwork storage or sharing. |
| From Seed to Plant | 4–5 | Four still-picture stages (seed, root, shoot, young plant); no video or loose-seed handling. The stated intent is noticing visible change, not proving causal biological understanding. |
| A Kindness Moment | 3–4 and 4–5 | Multiple feelings and caring responses accepted; no forced disclosure and no responsibility placed on the child to fix another person's emotions; trusted-adult support is available. |

Visible guided-activity interface copy is implemented in English, Indonesian and Arabic, including Arabic RTL handling. This is not independent translation approval. The structured activity-library records remain draft, with their translation states not formally approved. No third-party media assets are included in these five current records.

**Disposition:** All five activities remain drafts. This implementation addendum records what the reviewer should inspect; it is not educator approval, accessibility approval, safeguarding approval, media-rights certification or permission to publish. Review findings must identify the exact content commit and deployed preview version.


## Preview 8 deployment checkpoint — 7 December 2026

- Application content baseline deployed: `d68e38e6c40f3dccdc24b13340476b6f503222e9` (the later workflow-only commit does not change application code).
- Workflow commit that performed the deployment: `c20ef25abe6dfc2c559732ec8e7f22bf96c8b987`.
- Preview 8 URL: https://preview-8.novakidz55.workers.dev/en/platform
- Cloudflare Worker version: `f78b925f-103c-4a42-b800-824b0033de92`.
- Cloudflare deployment ID: `7b92209f-b3b5-4805-bfda-7e67d1044e39`; deployed 7 December 2026 at 06:08:52 UTC.
- The production Worker bundle and isolated Preview 8 deployment steps succeeded. Browser tests were still running when this checkpoint was recorded; this is not a browser-test pass or a formal review sign-off.
- This is an isolated review deployment only. All five activities remain drafts and no production release is authorised.
