# NovaKidz Stage 9B — Reviewer Pack

**Purpose:** Provide a controlled review packet for the five “Continue Beyond the Screen” caregiver activities.  
**Release state:** Draft / unpublished. This pack is for review only; it is not an approval or release authorisation.  
**Review baseline (from 18 Dec 2026):** [RC1](RC1_REVIEW_BASELINE.md), application commit `6163d64497669d166513af660ae79fec373278a6`, review preview https://educator-preview.novakidz.pages.dev (see the RC1 baseline for access). Earlier baseline: `stage9b/continue-beyond-screen` with owner-confirmed educator and EN/ID/AR language reviews recorded 10 Dec 2026 (historical).  
**Important:** Review the source files at the RC1 commit. If content changes, record the new commit and repeat affected reviews.

## 1. What reviewers are being asked to assess

The five caregiver-led activities extend an idea from the Learning Room into an optional offline interaction. Participation is optional. The child may look, point, gesture, listen, speak, observe, pause or stop. No child response or activity progress is intended to be saved.

| # | Activity | Age band | Approx. time | Main learning experience |
|---|---|---:|---:|---|
| 1 | The Little Sound Hunt | 2–3 | 3 min | Notice a familiar everyday sound and connect it with a picture or word. |
| 2 | Count the Fruit | 3–4 | 4 min | Count three pictured apples together using one-to-one pointing. |
| 3 | Imagine a Garden | 4–5 | 5 min | Imagine or describe a garden without a single expected answer. |
| 4 | From Seed to Plant | 4–5 | 4 min | Observe visible features in a plant picture or established plant. |
| 5 | A Kindness Moment | 3–5 | 4 min | Discuss a caring response to a simple everyday situation. |

## 2. Complete activity content — authoritative three-language sources

The complete content must be reviewed in its implemented form, including the idea, preparation, materials, every step, accessibility alternatives, safety notes and optional reflection prompts. Do not review only the summaries in this pack.

- **English source and complete guide structure:** [continue-beyond-screen.tsx](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/poc/nextjs-vinext/components/continue-beyond-screen.tsx)
- **Indonesian and Arabic activity translations:** [offline-guide-locales.ts](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/poc/nextjs-vinext/lib/offline-guide-locales.ts)
- **Independent child-safeguarding review brief:** [STAGE9B_SAFEGUARDING_REVIEW_BRIEF.md](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/docs/stage9/STAGE9B_SAFEGUARDING_REVIEW_BRIEF.md)
- **Current review matrix and release gates:** [STAGE9B_REVIEW_MATRIX.md](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/docs/stage9/STAGE9B_REVIEW_MATRIX.md)

The application selects the guide language using the learning-language setting. Arabic guide content is marked RTL. Reviewers should inspect each of the five activities in EN, ID and AR, not assume that reviewing one sample validates the whole set.

## 3. Activity-specific safeguarding prompts

These prompts focus the independent safeguarding review; they do not predetermine its outcome.

### 1. The Little Sound Hunt — ages 2–3
- Are the suggested sounds gentle, familiar and appropriate for children with sensory sensitivities?
- Is the quiet/picture alternative equally valid?
- Is caregiver proximity and supervision clear?
- Is the prohibition on recording or uploading sounds clear in all three languages?

### 2. Count the Fruit — ages 3–4
- Could any wording encourage use of small food pieces or small loose objects?
- Are the pictured apples clearly the default, safest option?
- Are the alternative participation modes suitable for different motor, speech and learning needs?
- Is adult supervision explicit if real objects are used?

### 3. Imagine a Garden — ages 4–5
- Are seeds, soil, fertiliser, tools, unknown plants and small craft parts clearly unnecessary?
- Are drawing materials optional and adult-selected?
- Does the activity avoid implying there is a correct garden or a required finished drawing?
- Are non-drawing alternatives clear and genuinely usable?

### 4. From Seed to Plant — ages 4–5
- Is picture-based observation the safe default?
- Are loose seeds, small parts, soil additives, fertiliser, tools, unknown plants and tasting clearly excluded?
- Is adult supervision unambiguous?
- Are visual and verbal alternatives sufficient without requiring touch?

### 5. A Kindness Moment — ages 3–5
- Does the activity avoid pressuring a child to disclose personal experiences or feelings?
- Is it clear that different answers are acceptable and the child may skip the activity?
- Does it avoid making the child responsible for another person's emotions?
- Is the instruction to seek help from a trusted adult appropriate and clear?

## 4. Cross-activity review criteria

For every activity and locale, reviewers should assess:

- Age suitability, caregiver supervision and clarity of instructions.
- Physical hazards, choking risks, sensory load and environmental risks.
- Inclusive alternatives for speech, hearing, vision, motor and communication differences.
- The child's ability to decline, pause or stop without penalty.
- Whether any wording creates pressure, shame, fear, disclosure or an implied score.
- Translation fidelity for all safety and supervision statements; no added developmental, medical or educational claims.
- Natural caregiver language, cultural suitability, age-appropriate vocabulary and Arabic RTL/mixed-direction rendering.

## 5. Sign-off record — educator and language reviews

The project owner has already confirmed:
- Educator review of all five activities by the owner's first cousin, who is an educator (corrected 18 Dec 2026; previously recorded as "sister").
- EN/ID/AR language and meaning review of all five activities by the project owner, who is fluent in those languages.

These confirmations are recorded in the review matrix. Names and activity-level session dates were not supplied, so this pack does not invent them. Use the rows below to add missing audit details if the reviewers are comfortable supplying them.

| Activity | Educator reviewer / role | Date | Exact commit reviewed | Findings / changes | Decision |
|---|---|---|---|---|---|
| The Little Sound Hunt | Owner's first cousin — educator; name not recorded | Owner-confirmed 10 Dec 2026; session date not recorded | __________ | __________ | Owner-confirmed complete |
| Count the Fruit | Owner's first cousin — educator; name not recorded | Owner-confirmed 10 Dec 2026; session date not recorded | __________ | __________ | Owner-confirmed complete |
| Imagine a Garden | Owner's first cousin — educator; name not recorded | Owner-confirmed 10 Dec 2026; session date not recorded | __________ | __________ | Owner-confirmed complete |
| From Seed to Plant | Owner's first cousin — educator; name not recorded | Owner-confirmed 10 Dec 2026; session date not recorded | __________ | __________ | Owner-confirmed complete |
| A Kindness Moment | Owner's first cousin — educator; name not recorded | Owner-confirmed 10 Dec 2026; session date not recorded | __________ | __________ | Owner-confirmed complete |

### Language review log

Reviewer: Project owner (fluent in English, Indonesian and Arabic). Owner-confirmed complete on 10 Dec 2026 for the current baseline. Record any additional detail without changing the historical confirmation.

| Activity | EN reviewed | ID reviewed | AR reviewed | Exact version / commit | Notes |
|---|---|---|---|---|---|
| The Little Sound Hunt | Yes | Yes | Yes | __________ | __________ |
| Count the Fruit | Yes | Yes | Yes | __________ | __________ |
| Imagine a Garden | Yes | Yes | Yes | __________ | __________ |
| From Seed to Plant | Yes | Yes | Yes | __________ | __________ |
| A Kindness Moment | Yes | Yes | Yes | __________ | __________ |

## 6. Independent safeguarding sign-off — not yet completed

This section must be completed by an appropriately qualified independent child-safeguarding reviewer. Educator and language reviews do not substitute for this review.

**Reviewer name:** ____________________  
**Relevant qualification / role:** ____________________  
**Organisation (if applicable):** ____________________  
**Review date:** ____________________  
**Exact content commit reviewed:** ____________________

| Activity | Reviewed | Findings / required mitigation | Retest / evidence | Decision |
|---|---|---|---|---|
| The Little Sound Hunt | [ ] | __________ | __________ | Draft / changes required / approved |
| Count the Fruit | [ ] | __________ | __________ | Draft / changes required / approved |
| Imagine a Garden | [ ] | __________ | __________ | Draft / changes required / approved |
| From Seed to Plant | [ ] | __________ | __________ | Draft / changes required / approved |
| A Kindness Moment | [ ] | __________ | __________ | Draft / changes required / approved |

**Cross-activity decision:**  
[ ] Approved for the reviewed content baseline  
[ ] Approved subject to recorded mitigations  
[ ] Changes required — re-review required  
[ ] Not approved

**Reviewer comments:**  
__________________________________________________________________  
__________________________________________________________________

**Reviewer signature / written confirmation reference:** ____________________

## 7. Manual accessibility review — not yet completed

Record actual devices and assistive technologies; do not tick a check based only on automated CI.

| Check | Result | Device / AT / browser | Findings |
|---|---|---|---|
| Keyboard-only use and visible focus | Pending | __________ | __________ |
| Screen-reader names, headings and disclosure state | Pending | __________ | __________ |
| Arabic RTL and mixed-direction reading order | Pending | __________ | __________ |
| NVDA and VoiceOver or TalkBack | Pending | __________ | __________ |
| 200% zoom and narrow-screen reflow | Pending | __________ | __________ |
| WCAG 2.2 AA text/control contrast | Pending | __________ | __________ |
| Mobile touch targets and spacing | Pending | __________ | __________ |
| Reduced-motion behaviour | Pending | __________ | __________ |
| Pause/finish without forced response or saved child data | Pending | __________ | __________ |

**Tester:** ____________________  **Date:** ____________________  
**Findings and retest reference:** __________________________________________

## 8. Release boundary

All five activities remain draft and unpublished. PR #18 (Stage 9B into Stage 8) remains open, draft and unmerged. PR #28 (child-first remediation into Stage 9B) is a draft and unmerged. No production deployment, publication or merge is authorised.

**Framework storage exception. Owner-approved 18 Dec 2026, conditional; NOT cleared for release.** NovaKidz code uses no browser storage. The vinext 1.4.7 framework (verified at source tag `vinext@1.4.7`) uses tab-scoped `sessionStorage` for two reload-loop guards:

- `__vinext_rsc_initial_reload__`: removed on every successful page load. It is set only when the first page-data request fails. The value is the page path plus query string (for example `/en/play`). It is cleared on the next successful load or after the single retry.
- `__vinext_hard_navigation_target__`: removed on every successful page load. It is set only when the framework falls back to a full-page navigation. The value is the full target URL, including query string and fragment.

NovaKidz builds no URLs with query strings, and no child input reaches the URL. However, a visitor's arrival link could carry query parameters (for example campaign tags), and on those error paths they would be held in that tab's `sessionStorage`. The mechanism does not send them anywhere, and they are normally cleared when the tab closes. vinext's Pages Router shim (`next/router`) also contains `sessionStorage` scroll-restoration code (`__next`, `__next_scroll_*`). NovaKidz does not import `next/router`, and the runtime probes observed no such calls. There is no localStorage, cookie, cookieStore or IndexedDB use. CI enforces these limits (`child-first-activities` and `framework-storage` tests) and pins vinext 1.4.7, so an upgrade forces re-review. Privacy/legal clearance is required. Do not describe the app as using zero browser storage.

Safeguarding, manual accessibility, privacy/legal, asset-rights and production-operational reviews remain release gates. Any material change to activity wording, translations or safety instructions requires the affected reviews to be repeated. Final release requires a separate explicit owner decision.
