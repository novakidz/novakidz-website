# Stage 9 — Learning Beyond the Screen
## Product specification and implementation proposal

**Status:** Planning baseline — not implementation approval  
**Branch:** `stage9/learning-beyond-screen`  
**Parent baseline:** Stage 8 educational content foundation  
**Product promise:** Learning that continues beyond the screen.

---

## 1. Executive direction

Stage 9 connects a short, purposeful digital learning activity to a practical real-world experience that a child can do with a parent or caregiver. The screen introduces an idea; the child then explores, talks, moves, observes, creates or practises away from the device.

NovaKidz should not compete on time spent in the app. Its value is the quality of learning and interaction that happens because of it.

### Core loop

1. **Discover** — child and caregiver choose an age-appropriate activity.
2. **Explore** — the child completes a short digital introduction.
3. **Continue offline** — the app offers a simple real-world extension.
4. **Reflect together** — caregiver and child talk about what happened.
5. **Return by choice** — the family may explore another activity; no streak or pressure.

## 2. Product goals

- Turn digital prompts into meaningful offline play and learning.
- Make caregiver participation practical, clear and low-effort.
- Support developmentally appropriate language, early numeracy, curiosity, creativity, observation, movement and social-emotional learning.
- Make activities usable with ordinary household materials and accessible alternatives.
- Provide educators with a consistent activity structure that can be reviewed and maintained.
- Measure usefulness and learning quality without maximising screen time.

### Non-goals

- No social feed, public child profiles, chat, leaderboards, streaks or behavioural nudges.
- No advertising or monetisation directed at children.
- No camera, microphone, location, contacts or biometric collection for activities.
- No automated assessment or diagnosis of a child's development.
- No requirement for a child to disclose personal experiences or feelings.
- No parent dashboard, saved child progress or account system in the first Stage 9 release unless separately justified, reviewed and approved.

## 3. Primary users and needs

### Child (approx. ages 2–5 in the current content set)
Needs simple, playful, flexible activities with multiple valid ways to participate. The child should be able to observe, point, speak, move, draw or decline.

### Parent or caregiver
Needs a clear explanation of the purpose, a short list of steps, realistic time guidance, material/safety notes and alternatives. Instructions should not assume specialist knowledge or expensive materials.

### Educator/content reviewer
Needs age bands, learning intent, facilitation guidance, inclusion notes, safety considerations, offline extension, reflection prompts and a versioned review record.

## 4. Experience principles

1. **Screen as a doorway, not a destination.** Digital time should be purposeful and brief.
2. **Adult-supported, child-led.** The caregiver facilitates; the child chooses how to engage.
3. **No single correct response** for open-ended, creative or emotional activities.
4. **Low-preparation and low-cost.** Prefer household objects, observation and conversation.
5. **Inclusive by design.** Offer non-speaking, seated, sensory-considerate and motor-accessible alternatives where practical.
6. **Safety before novelty.** Avoid small loose parts, food hazards, sharp tools, unsupervised outdoor access, heat, chemicals and choking hazards.
7. **No data dependency.** Core activities must work without an account or child data collection.
8. **Respectful localisation.** Examples, vocabulary, caregiver roles and instructions require contextual review in English, Indonesian and Arabic/RTL.

## 5. Proposed information architecture

- **Learning Room:** existing digital activity experience.
- **Continue Beyond the Screen:** a clearly signposted extension after the digital activity.
- **Caregiver Guide:** purpose, preparation, steps, safety and inclusion alternatives.
- **Let's Talk:** optional reflection prompts.
- **Print at Home:** printable activity card or compact instruction sheet (later phase).

The offline extension must remain accessible without forcing account creation, progress saving or a return visit.

## 6. Activity experience and template

Every Stage 9 activity should use this content schema:

- Activity title and stable ID
- Intended age range and any prerequisite
- Learning domains and one or two observable intentions
- Estimated digital introduction time and offline activity time (clearly labelled estimates)
- Materials (with a no-material alternative)
- Caregiver preparation
- Child-led steps (normally 3–5)
- Safety and supervision notes
- Accessibility and sensory alternatives
- Language support / key vocabulary
- Optional reflection prompts
- Optional extension or simpler variation
- Educator review status, reviewer evidence and content version

### Standard activity page sequence

1. What we'll explore
2. Try it together (digital introduction)
3. Take it into the real world
4. Caregiver guidance and safety
5. Talk about it (optional)
6. Finish — no score, streak, timer or pressure

## 7. Stage 8 activity extensions — initial content backlog

These are proposals, not educator-approved activities. Retain existing Stage 8 draft status until reviewed.

| Existing activity | Proposed offline continuation | Learning opportunity | Key safety / inclusion condition |
|---|---|---|---|
| The Little Sound Hunt | Listen together for everyday sounds in a safe room or supervised familiar space; point, gesture or name what made each sound | Listening, attention, vocabulary, categorisation | No recording; avoid loud or startling sounds; offer visual/object-based alternative |
| Count the Fruit | Count a small set of pictured or large household objects together; use pointing or moving objects with adult supervision | One-to-one correspondence, number words | Do not use small food pieces or choking-size objects; non-food objects must be age-safe |
| Imagine a Garden | Draw, describe or arrange a pretend garden using large paper shapes or verbal imagination | Creativity, language, planning | No seeds, soil, fertiliser or small loose craft parts required; drawing can be replaced by conversation |
| From Seed to Plant | Observe a plant or adult-selected pictures and sequence what changes over time | Observation, sequencing, nature vocabulary | No handling seeds, soil additives or unknown plants required; no tasting plants |
| A Kindness Moment | Practise a simple, everyday helpful action with caregiver modelling, then discuss different ways people may feel | Empathy, social understanding, communication | No forced disclosure; child is not responsible for fixing another person's feelings; respect refusal |

Educator review must confirm age appropriateness, developmental value, cultural suitability, accessibility, safeguarding and all safety language before any extension is published.

## 8. Prioritisation

### Must — Stage 9 MVP
- A reusable offline-extension content model.
- Continue Beyond the Screen section for each approved activity.
- Caregiver guide with steps, preparation, time estimate, materials and safety notes.
- No-material and accessible participation alternatives.
- Optional reflection prompts.
- Clear distinction between child-facing prompts and adult-only safety guidance.
- English, Indonesian and Arabic/RTL support, with translation metadata and review workflow.
- Content versioning and educator approval state.
- No account or personal child data requirement.
- Responsive, keyboard-accessible and screen-reader-usable experience.

### Should — after MVP validation
- Print-friendly one-page activity cards.
- Curated themed pathways (e.g. sounds, counting, nature, creativity, kindness).
- Download/print pack for caregivers and educators.
- Caregiver feedback mechanism that does not collect child-identifying information.
- Educator content authoring workflow, subject to authentication and governance design.

### Later — separate discovery and approval
- Optional caregiver account and saved family preferences.
- Progress summaries, only if they support learning and pass privacy/legal review.
- Educator/classroom workspace.
- Additional age bands and learning domains.
- Offline-first/PWA capabilities.

## 9. Key user journeys

### Journey A — child and caregiver start an activity
1. Caregiver selects a suitable activity and checks the age guidance.
2. Child explores the short digital introduction with caregiver support.
3. The completion state offers “Continue beyond the screen”.
4. Caregiver reviews materials, safety and alternatives.
5. Child participates in their chosen way.
6. Caregiver may use an optional reflection prompt.
7. The family finishes; no score, streak, forced feedback or data submission.

### Journey B — caregiver starts with offline play
1. Caregiver opens an activity guide directly.
2. They can skip the digital introduction.
3. They follow the offline steps and optional reflection.
4. The guide works without signing in or saving progress.

### Journey C — educator reviews content
1. Reviewer receives a versioned activity packet.
2. Reviewer evaluates developmental intent, age suitability, safety, inclusion, cultural context and language.
3. Findings are recorded with reviewer qualifications and activity version.
4. Content remains draft until required reviews and owner approval are recorded.
5. Approved changes are versioned; previous approval does not automatically carry over to materially changed content.

## 10. Functional requirements and acceptance criteria

### F1 — Offline extension
- Each published Stage 9 activity has a distinct offline continuation.
- It can be understood without completing the digital activity first.
- Steps are short, concrete and caregiver-readable.
- The activity has a realistic no-material alternative.

### F2 — Caregiver guidance
- Preparation, materials, supervision and safety notes are visible before starting.
- Adult-only notes are visually and semantically distinct from child-facing prompts.
- Instructions avoid blame, pressure and developmental claims beyond the evidence.

### F3 — Inclusion
- No activity depends solely on speech, hearing, vision, fine motor control or standing.
- Alternatives are provided where the activity can reasonably support them.
- Users can stop, skip or adapt without penalty.

### F4 — Language and RTL
- All interface and activity content has explicit locale status: draft, in review, approved.
- Arabic pages use correct RTL direction and appropriate reading order.
- Translation approval is recorded separately from source-language approval.

### F5 — Privacy and security
- The MVP works without child accounts, names, birth dates, photos, audio, location or saved child profiles.
- No analytics event captures child-entered free text or identifying information.
- Any proposed data collection requires a documented purpose, minimisation assessment, retention decision, security review and qualified legal review before implementation.

### F6 — Accessibility and quality
- Keyboard operation, focus visibility, headings, labels, contrast, zoom/reflow and screen-reader semantics are manually tested.
- Touch targets and readable typography are tested on representative mobile devices.
- Automated tests supplement, but do not replace, manual review.

### F7 — Content governance
- Draft content cannot appear as approved/published content.
- Every approval refers to an exact content version and named reviewer/role.
- Material edits invalidate relevant approvals until re-review.
- Publishing remains a controlled owner decision.

## 11. Measurement framework

Measure product usefulness, not attention capture.

Candidate measures for a later privacy-reviewed implementation:
- Percentage of activities with an educator-approved offline extension.
- Caregiver-reported clarity and preparation burden (optional, anonymous, no child identifiers).
- Qualitative educator assessment of developmental relevance and inclusion.
- Content quality defects and safety issues found per review cycle.
- Completion of required language, accessibility and safeguarding reviews.

Do not optimise:
- Minutes on screen
- Daily active use or return frequency as standalone goals
- Streaks, compulsive return loops or number of taps
- Child ranking or comparison

Do not instrument child-level behavioural analytics in the MVP.

## 12. Technical approach — proposal

- Extend the existing activity content model rather than create a separate disconnected catalogue.
- Keep activity content declarative and locale-aware.
- Render digital introduction and offline continuation as related sections of one activity.
- Use static content for the first release; avoid backend persistence and user accounts.
- Provide print CSS for activity cards; PDF generation/download is a later decision.
- Add automated schema and locale completeness tests, plus Playwright coverage for the journeys and RTL.
- Keep draft/review/approved/published states explicit and fail closed: unapproved content is not exposed as published.
- Confirm architecture against the current repository before implementation; this document is not a claim that the proposed data model already exists.

## 13. Dependencies and launch gates

Before implementation:
- Confirm product scope and priority with owner.
- Obtain qualified educator input on the five proposed extensions.
- Define content approval roles and versioning.
- Review privacy implications and data minimisation for intended markets.

Before any Stage 9 content release:
- Educator review and safeguarding approval for each activity.
- Independent English, Indonesian and Arabic/RTL contextual review.
- Accessibility review on representative devices and assistive technologies.
- Asset rights clearance for any newly introduced media.
- Applicable legal review and owner release approval.

Stage 8 launch gates remain separately tracked in Issue #15 and are not closed by this Stage 9 proposal.

## 14. Risks and mitigations

- **Caregiver burden:** keep preparation low, steps short and materials optional.
- **Unsafe home activities:** standard safety checklist and educator review; avoid hazardous materials and small parts.
- **Cultural mismatch:** contextual reviewers, not literal translation alone.
- **Overclaiming learning outcomes:** describe opportunities, not guaranteed outcomes or diagnoses.
- **Privacy creep:** no child accounts or data collection in MVP; separate approval for any expansion.
- **Content drift:** versioned reviews and reapproval after material changes.
- **Scope expansion:** keep accounts, dashboards, analytics and classroom management out of MVP.

## 15. Explicit decisions requested

Owner decisions required before implementation:
1. Approve the product direction: screen-to-real-world learning loop.
2. Approve Stage 9 MVP scope: offline extension + caregiver guide + optional reflection + locale support, without accounts or child progress storage.
3. Confirm the initial content set: the five existing Stage 8 activities, subject to educator review.
4. Approve the must/should/later prioritisation.
5. Authorise a separate implementation plan and estimate after repository architecture review.

Until these decisions are recorded, this remains a planning specification. No Stage 9 application code, production change, PR merge or content publication is authorised.
