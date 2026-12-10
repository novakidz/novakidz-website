# Stage 9B — Content, language and accessibility review matrix

**Release state:** Draft / not approved / not published
**Owner-confirmed reviews (10 Dec 2026):** Educator review and EN/ID/AR language review are accepted as complete by the project owner. Reviewer identity/qualification and dated activity-by-activity evidence have not yet been entered in this matrix.  
**Applies to:** Stage 9B Continue Beyond the Screen caregiver guides  
**Code baseline:** `stage9b/continue-beyond-screen`  
**Rule:** A passing build or automated test is not educator, safeguarding, language or accessibility approval.

## 1. Activity review matrix

| Activity | Age band | English source | Indonesian | Arabic | Educator review | Safeguarding review |
|---|---:|---|---|---|---|---|
| The Little Sound Hunt | 2–3 | Reviewed | Reviewed | Reviewed | Owner-confirmed complete | Pending |
| Count the Fruit | 3–4 | Reviewed | Reviewed | Reviewed | Owner-confirmed complete | Pending |
| Imagine a Garden | 4–5 | Reviewed | Reviewed | Reviewed | Owner-confirmed complete | Pending |
| From Seed to Plant | 4–5 | Reviewed | Reviewed | Reviewed | Owner-confirmed complete | Pending |
| A Kindness Moment | 3–5 | Reviewed | Reviewed | Reviewed | Owner-confirmed complete | Pending |

The project owner confirms that the English, Indonesian and Arabic versions have been reviewed for language and meaning. The owner is fluent in the reviewed languages. Treat these language reviews as complete for the current content baseline; any material content change requires re-review. Reviewer/date details can be added to the approval record for auditability.

## 2. Language review checklist

**Status: Owner-confirmed complete for EN, ID and AR (10 Dec 2026).** The owner confirms fluency in the reviewed languages. The checklist below is retained as the quality standard for future material edits.

For each of EN, ID and AR:

- [ ] A qualified reviewer checks meaning and age-appropriate vocabulary.
- [ ] Instructions are natural for caregivers in the intended locale.
- [ ] No wording adds a new developmental, medical or educational claim.
- [ ] Safety instructions retain the full meaning of the English source.
- [ ] Cultural examples and caregiver assumptions are appropriate.
- [ ] Reading level, tone and sentence length are suitable for quick caregiver use.
- [ ] Arabic spelling, punctuation, numerals, text direction and mixed-direction text are checked.
- [ ] Reviewer identity/role, date, locale and exact content version are recorded.
- [ ] Required corrections are applied and re-reviewed before approval.

## 3. Accessibility and interaction review

Automated Playwright coverage supplements, but does not replace, manual review.

Verified in CI run [#48248998381](https://github.com/novakidz/novakidz-website/actions/runs/48248998381) on commit `2218f6dc0612cd45397b0c998f1e466f52b9d897`:

- Keyboard-operable caregiver-guide disclosure: Enter opens and closes the guide and `aria-expanded` reflects the state.
- Narrow viewport check at 320px: no horizontal page overflow on EN, ID and AR play routes.
- Production Worker build and the complete Chromium Playwright regression suite passed.

These are automated browser checks only; the manual checks below remain pending.

- [ ] Complete all journeys with keyboard only; verify logical focus order and visible focus.
- [ ] Confirm every disclosure control announces its expanded/collapsed state.
- [ ] Confirm guide regions have useful accessible names and correct `lang` metadata.
- [ ] Test Arabic reading order with a screen reader and right-to-left navigation.
- [ ] Test at 200% zoom and narrow mobile widths without loss of content or horizontal scrolling.
- [ ] Check text and control contrast against WCAG 2.2 AA criteria.
- [ ] Test with NVDA and at least one of VoiceOver or TalkBack.
- [ ] Check touch target size and spacing on representative mobile devices.
- [ ] Confirm reduced-motion preferences are respected.
- [ ] Confirm the user can open, close and finish a guide without a forced response or saved child data.

## 4. Content safety review

For each activity, reviewer must explicitly assess:

- Age suitability and caregiver supervision.
- Small-parts, choking, food, plant, tool and environmental hazards.
- Sensory, speech, hearing, vision and motor-access alternatives.
- Whether any step pressures a child to disclose feelings or personal experiences.
- Whether the child can decline, pause or stop without penalty.
- Whether the caregiver is asked to do anything unsafe or beyond ordinary supervision.

## 5. Approval record

Record one entry per activity and per locale:

| Field | Required evidence |
|---|---|
| Activity ID and content version | Exact version/hash reviewed |
| Locale | EN, ID or AR |
| Reviewer | Name and relevant qualification/role |
| Review date | Date completed |
| Findings | Issues and requested changes |
| Decision | Draft / changes required / approved |
| Safeguarding check | Named reviewer and dated outcome |
| Re-review | Required after material changes |

No approval should be inferred from a reviewer being available, a conversation, a successful CI run or a prior version's sign-off. Material changes invalidate the affected approval until reviewed again.

## 6. Current engineering validation

CI covers dependency installation, production Worker build and Playwright browser regression. It does not provide manual assistive-technology, native-language, educator or safeguarding evidence. Educator and language reviews are owner-confirmed complete for the current baseline. Keep all five activities in draft state until safeguarding, manual accessibility, privacy/legal and remaining release checks are complete and the owner separately authorises release.
