# Stage 9 — UX flows and screen requirements

**Status:** Design specification; not implementation approval  
**Branch:** `stage8/educational-content-foundation`  
**Related:** [Product specification](./PRODUCT_SPECIFICATION.md)

## 1. Design intent

The experience should make the offline continuation feel like a natural part of an activity, not a reward, upsell or compulsory second task. The child-facing interface stays calm and simple. Preparation, safety and detailed instructions are clearly presented for the adult.

### UX principles
- One primary action per screen.
- Short, concrete language; no long paragraphs on child-facing screens.
- Do not imply that a child must finish, answer or demonstrate learning.
- Adult guidance must be available before the activity begins.
- Offline steps remain usable if the digital introduction is skipped.
- Never use countdowns, streaks, scores, confetti or pressure copy.
- Preserve locale, age band and activity context when moving between screens.
- On Arabic routes, mirror layout only where directionality requires it; do not mirror universal icons or reorder meaningful sequences.

## 2. Navigation model

Activity detail is organised as a single continuous page with a clear section order:

1. Activity introduction
2. Digital exploration (existing Stage 8 activity)
3. Continue beyond the screen
4. Caregiver guide
5. Optional reflection
6. Finish / return to activities

The offline continuation is not hidden behind a completion reward. It is available from the activity introduction and from the end of the digital exploration.

## 3. Screen inventory

### S9-01 — Activity Explorer / activity selection
**Purpose:** Let a caregiver and child find a suitable activity.

**Content**
- Existing age guidance and activity cards.
- Activity title, short summary and age band.
- Small indication: “Includes an offline activity”.
- No ratings, scores, progress badges or popularity labels.

**Primary action:** Open activity.

**Requirements**
- Cards are keyboard-operable and have descriptive accessible names.
- Age band is visible as guidance, not proof of suitability or an eligibility gate.
- Do not imply educator approval while review state remains draft.
- Keep five current exposed activities as drafts until the existing release controls permit publication.

### S9-02 — Activity overview
**Purpose:** Set expectations and let the adult check the offline activity before starting.

**Content order**
1. Activity title and age range.
2. One-sentence learning intention, expressed as an opportunity rather than a guaranteed outcome.
3. Estimated digital and offline time, separately labelled as estimates.
4. “What you may need” summary, including “No special materials needed” where true.
5. Short safety / supervision preview.
6. Primary action: “Explore together”.
7. Secondary action: “See the offline activity”.

**Adult guidance**
- A visibly labelled caregiver section explains preparation and supervision.
- Do not require a parent identity prompt; existing age selector and parent prompt are not authentication or consent mechanisms.

### S9-03 — Digital exploration
**Purpose:** Preserve the existing Stage 8 interaction.

**Requirements**
- Do not rewrite or change the five Stage 8 activity mechanics as part of UX planning.
- Existing interaction must remain usable without a saved child profile.
- Provide a persistent or clearly available route to “Continue beyond the screen”.
- If the child stops, the offline activity remains accessible.
- Do not auto-advance into offline instructions.

### S9-04 — Continue beyond the screen
**Purpose:** Bridge from screen to real-world play.

**Content**
- Friendly transition statement: “Ready to explore together away from the screen?” Avoid implying the child must be ready.
- One short description of the offline idea.
- Estimated time.
- Materials / no-material alternative.
- Safety preview.
- Primary action: “Show me the steps”.
- Secondary action: “Not now”.

**Behaviour**
- “Not now” returns to activity overview or explorer without penalty.
- No prompt to keep the screen open while the child performs the offline activity.
- Where practical, offer a print-friendly view later; do not require it for MVP.

### S9-05 — Caregiver guide
**Purpose:** Give the adult everything needed to facilitate the activity safely.

**Content sections**
1. Before you begin — setup and supervision.
2. What you may need — materials and alternatives.
3. Try these steps — 3–5 numbered actions.
4. Make it accessible — non-speaking, seated, sensory or motor alternatives where appropriate.
5. Safety notes — concise and visible, not buried in a tooltip.
6. Let the child lead — permission to adapt, pause or stop.

**Requirements**
- Adult-facing content is explicitly labelled “For grown-ups”.
- Child-facing prompts use direct, simple language.
- Avoid ambiguous instructions about food, outdoor movement, tools or household materials.
- No physical-material recommendation is assumed safe without activity-specific review.
- Use semantic ordered lists and headings, not manually typed numerals.

### S9-06 — Optional reflection
**Purpose:** Offer a gentle conversation, not a test.

**Content**
- One or two optional open prompts, e.g. “What did you notice?” or “Would you like to show me something?”
- “You can talk, point, draw, gesture or skip.”
- “There is no right answer.”

**Requirements**
- No answer is required or stored.
- No free-text child response field.
- Avoid personal disclosure prompts and diagnostic language.
- Never frame the child as responsible for another person's wellbeing.

### S9-07 — Finish
**Purpose:** End clearly and without engagement pressure.

**Content**
- Neutral acknowledgement: “You explored together.”
- Primary action: “Back to activities”.
- Optional secondary action: “Explore another idea”.

**Requirements**
- No score, stars, streak, timer, completion percentage or forced feedback.
- Do not claim a learning outcome has been achieved.
- Do not ask the child to return tomorrow.

## 4. Journey maps

### Journey A — full digital-to-offline flow
Explorer → Activity overview → Digital exploration → Continue beyond the screen → Caregiver guide → Offline activity → Optional reflection → Finish.

### Journey B — offline-first
Explorer → Activity overview → See the offline activity → Caregiver guide → Offline activity → Optional reflection → Finish.

### Journey C — child stops early
Digital exploration → Stop / back → Activity overview → Offline activity remains available or return to Explorer. No warning, penalty or loss state.

### Journey D — caregiver needs an adaptation
Caregiver guide → Make it accessible → choose a suggested adaptation → continue or stop. The page must not require disclosure of a diagnosis or disability.

## 5. Component inventory

Proposed reusable components (names indicative; confirm repository conventions before coding):
- `ActivityOverview`
- `OfflineExtensionPreview`
- `CaregiverGuide`
- `MaterialsList`
- `SafetyNotes`
- `InclusiveAlternatives`
- `ReflectionPrompts`
- `ActivityFinish`

Prefer extending existing activity data and Activity Explorer components rather than creating parallel duplicated activity catalogues.

## 6. Content and visual hierarchy

- Child-facing prompt: strongest hierarchy, one idea at a time.
- Activity title and age range: clear but not overstated.
- Adult instructions: separate labelled region, visually quieter but readable.
- Safety: always visible before the relevant action; use plain language and no colour-only meaning.
- Alternatives: placed beside the step they adapt, not hidden at the bottom.
- Time estimates: explicitly “about” / “estimated”; never a countdown.

## 7. Responsive behaviour

### Mobile
- Single-column flow.
- Primary action spans available width where appropriate.
- Avoid sticky bottom actions that cover content or keyboard focus.
- Ensure long Arabic headings and translated labels wrap without clipping.
- Caregiver instructions remain readable at zoom and text enlargement.

### Tablet / desktop
- Content column should remain comfortably readable.
- Optional two-column layout may place caregiver overview beside materials/safety, but the step sequence remains linear.
- Do not use a sidebar that makes the child-facing activity appear like an admin dashboard.

## 8. Accessibility requirements

- Semantic landmarks, one clear page heading, ordered heading levels.
- Visible keyboard focus and logical focus order.
- All interactive cards and controls keyboard-operable.
- Do not rely on colour, sound, motion or icon alone to communicate meaning.
- Support 200% zoom and reflow without loss of content or function.
- Adequate contrast and readable line lengths.
- Reduced-motion preference respected; no required animation.
- Touch targets sized for young users and caregivers.
- Screen-reader announcements only for meaningful state changes; avoid noisy live regions.
- Arabic RTL reading order and punctuation tested with native/qualified reviewers.
- Manual testing with keyboard, VoiceOver/TalkBack/NVDA as applicable remains required.

## 9. Content-specific safety and inclusion checklist

Before a caregiver guide is approved:
- Materials are age-appropriate and optional alternatives exist.
- No choking hazards or small loose parts are required.
- No sharp tools, heat, chemicals, unknown plants, seeds or fertilisers are required.
- Food activities do not require tasting or handling small food pieces.
- Outdoor activities require adult supervision and a familiar safe environment.
- Sensory alternatives are offered where sound, touch, light or movement is involved.
- A child may decline, observe, pause or stop.
- No personal disclosure is required.
- The activity does not place responsibility for adult/peer emotions on the child.

## 10. UX acceptance checklist

A screen is ready for implementation review only when:
- [ ] Its purpose and primary action are clear.
- [ ] Child-facing and caregiver-facing content are distinguished.
- [ ] The activity can be skipped, paused or exited without penalty.
- [ ] Offline steps can be followed without the digital screen.
- [ ] Safety and materials are visible before starting.
- [ ] At least one feasible accessible alternative is documented where needed.
- [ ] English, Indonesian and Arabic strings are accounted for.
- [ ] Arabic RTL and long-string layouts are specified.
- [ ] Keyboard, screen reader, zoom and mobile behaviour are defined.
- [ ] No new child data collection is introduced.

## 11. Open design questions (resolve during implementation planning)
- Whether “Continue beyond the screen” should be a dedicated route or an anchored section; default recommendation is an anchored section within the activity route for simpler navigation and context retention.
- Whether printable cards are included in the first release; recommendation is defer until the core responsive caregiver guide is validated.
- Whether offline activity access should be available from Explorer without entering the digital activity; recommendation is yes.
- Whether any content requires different offline instructions by age band; educator review must decide rather than assuming one version fits all.

## 12. Explicit boundary
This document specifies UX behaviour and screens. It does not implement components, approve activity content, establish authentication/consent, or authorise publishing or production deployment.
