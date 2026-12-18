# Stage 8H — Parent-controlled age selection

**Status:** Implemented in the isolated Stage 8 branch for Preview 8 review only.  
**Approval status:** Product, educator, native-language, accessibility and safeguarding reviews remain outstanding. This implementation does not approve content for publication.

## Purpose

Make the learning experience responsive to the age range selected by a parent or guardian, while keeping the setting simple, reversible and free of child-profile data.

## Age bands

The selector preserves the current curriculum's three early-years bands and adds two future-facing bands:

| Age band | Current experience |
|---|---|
| 2–3 | Available. Smaller learning sets, simpler counting choices and three introductory activities. |
| 3–4 | Available. Intermediate learning sets, a wider counting range and four activities, including the visual growth sequence. |
| 4–5 | Available. Full current early-years learning sets, the broadest counting range and all five activities, including the kindness activity. |
| 6–8 | Not yet available. Clear message shown; no 2–5 activities are presented as suitable. |
| 9–12 | Not yet available. Clear message shown; no 2–5 activities are presented as suitable. |

The existing curriculum catalogue remains defined for ages 2–5. The two older bands are navigation placeholders only; they do not imply that objectives or reviewed activities exist for those ages.

## Interaction

- A collapsible **Grown-up settings** panel appears in the Learning Room.
- A parent or guardian can select an age band at any time.
- The choice immediately changes the visible learning set and activity options for supported ages.
- Changing the age band resets the current tile selection and letter-set position.
- The setting is held only in client-side component state. It is not written to local storage, cookies, analytics, a database or a child profile.
- Navigating away from the Learning Room resets the setting to the preview default of ages 4–5.

## Safeguards and limitations

- This is a prototype interaction, not parent authentication, identity verification, age assurance or consent.
- The collapsible panel is a usability cue, not a security boundary; a child could open it.
- No real child or family information is requested or stored.
- The age bands 6–8 and 9–12 remain unavailable until age-appropriate objectives, activities, instructions, feedback and translations are authored and reviewed.
- The activity catalogue and all existing content approval gates remain unchanged.
- No production site, database, authentication, DNS, domain or production deployment is changed.

## Automated validation results

For branch validation commit `5c17905427d12a48913838b725bf23dc6fa2dd24`:

- Stage 8 workflow run `47639599379`: successful.
- Production Worker bundle build: successful.
- Playwright Chromium suite: **68 passed**.
- Isolated Preview 8 deployment: successful.
- Preview 8 Worker version 21: `53047f54-e083-4fe7-8113-bdcc91d28a35` (100% traffic).
- Preview URL: https://preview-8.novakidz55.workers.dev

The automated suite includes the following coverage:



1. The age selector is available in English, Indonesian and Arabic.
2. Arabic layout remains right-to-left.
3. Ages 2–3 receive smaller learning sets and a reduced activity selection.
4. Ages 3–4 receive intermediate learning sets.
5. Ages 6–8 and 9–12 receive an unavailable-state message rather than early-years activities.
6. Navigating away and returning resets the selection, demonstrating that no persistent child profile is created.

Automated tests do not replace educator review, native-speaker review, physical-device checks or assistive-technology testing.

## Review required

- Early-years educator: confirm the age-band distinctions and the suitability of each currently exposed activity.
- Indonesian and Arabic native speakers: review all new parent-facing labels and notices, including Arabic RTL.
- Accessibility reviewer: inspect keyboard operation, screen-reader labels, focus visibility, contrast and touch targets.
- Safeguarding reviewer: confirm that the age setting and unavailable states are clear and do not imply secure parent verification.
- Owner: review the Preview 8 implementation before any merge decision.

**Decision:** Keep PR #14 draft and unmerged. This Stage 8H addition is for isolated preview review only; no publication or production launch is authorised.


## Owner review follow-up — clearer activity progression

A further code review found that ages 3–4 and 4–5 still exposed the same activity list. The progression now increases in visible steps: ages 2–3 see three introductory activities; ages 3–4 see four, adding the visual growth sequence; ages 4–5 see all five, including the kindness activity. Automated regression coverage checks the activity count and age-specific availability. These are prototype distinctions only and still require educator validation before any suitability claim or publication.


## Verified follow-up — distinct activity progression

This update supersedes earlier activity-progression details above where they conflict.

- Ages 2–3: three introductory activities (sound, counting and garden).
- Ages 3–4: four activities, adding the visual growth sequence.
- Ages 4–5: all five activities, including the kindness activity.
- Learning tile sets and counting choices also increase across the supported age bands.
- Stage 8 workflow run 47689213789 (run #71): successful.
- Production Worker bundle build: successful.
- Playwright Chromium suite: **68 passed**.
- Preview 8 Worker version 23: `31f31d44-6ad3-4de6-abdc-0b9f843e6586`, deployed at 100% traffic.
- Application-code validation commit: `f654c067d3b007dbaaf394799a17a147dfb61501`.
- A subsequent documentation-only commit records this result; it does not change application code.

These distinctions are prototype-level curriculum presentation choices, not validated developmental prescriptions. Qualified educator review remains required. Owner device review, native-language review, assistive-technology review and safeguarding review remain open. PR #14 remains draft and unmerged; no production change is authorised.


## Additional interaction and counting-quality corrections

A code review found two prototype issues and addressed them:

- The counting prompt previously asked how many apples could be counted while always treating three as the correct answer. It now asks the child to find a group containing the age-band target: two apples for ages 2–3, three for ages 3–4 and four for ages 4–5. The prompt is localised in English, Indonesian and Arabic, and the correct response follows the selected target.
- Changing the age band now resets the current activity, answer and garden selections. A previously selected activity that is not available in the newly selected age band cannot silently reappear when switching back.

Regression tests cover age-specific counting prompts/answers and state reset. These are interaction-quality corrections only; they do not constitute educator approval of developmental suitability.


## Stage 8H — structured human-review handoff

This section turns the outstanding review gates into a repeatable evidence-based review. Reviewers should use the current isolated Preview 8 build, record findings against the exact screen/activity, and distinguish a blocking issue from a suggestion.

### Review environment

- Preview: https://preview-8.novakidz55.workers.dev
- Latest recorded Preview 8 Worker version: `33ffe900-0cc7-4711-92f6-2ed2f841e772`
- Latest validated application-code commit: `a8cd0346c664a367ac15850fa55ac1ae60c0d086`
- Review only the isolated preview. Do not enter real child or family information.
- Recheck the version above before each formal review session; if the preview changes, record the version actually reviewed.

### Review sequence and acceptance evidence

| Gate | Reviewer task | Evidence required to close |
|---|---|---|
| Owner device review | On a physical iPhone, open Play → Grown-up settings. Switch through 2–3, 3–4 and 4–5; test Count the Fruit; switch to 6–8 and 9–12; check layout, touch response and unavailable messaging. | Device/model, browser and OS; preview version; pass/fail; exact reproduction steps for each issue. |
| Educator review | Review each activity exposed to ages 2–3, 3–4 and 4–5, including instructions, expected response, feedback, participation demands and any implied developmental claim. | Reviewer qualifications; activity-by-activity decision; age-band rationale; required changes; explicit approval or rejection. |
| Indonesian language review | Review every child-facing and parent-facing Indonesian string in context, including counting prompts, feedback and unavailable states. | Native-speaker reviewer; string/screen reference; correction list; approval status. |
| Arabic language and RTL review | Review Arabic wording, grammar, child suitability, number/count phrasing, punctuation, mixed-direction content and visual RTL order in context. | Native-speaker reviewer; string/screen reference; RTL findings; correction list; approval status. |
| Accessibility review | Test keyboard-only use, focus order/visibility, screen-reader names and announcements, semantic structure, contrast, zoom/reflow, touch target size and reduced-motion behaviour where applicable. | Assistive technology, browser, OS and device tested; WCAG 2.2 AA issue list with reproduction steps; explicit reviewer conclusion. |
| Safeguarding/content review | Check that age selection is not presented as verified parental control, that older bands are honestly unavailable, and that no activity contains coercive, shaming, unsafe or misleading content. | Reviewer identity/role; findings by screen/activity; required mitigations; explicit approval or rejection. |

### Finding format

Record each finding with:

- **ID:** unique review reference
- **Gate:** owner / educator / Indonesian / Arabic-RTL / accessibility / safeguarding
- **Location:** age band, activity and screen
- **Severity:** blocker / major / minor / suggestion
- **Observed:** what happened, using neutral factual wording
- **Expected:** what should happen
- **Reproduction:** shortest repeatable steps
- **Evidence:** screenshot or assistive-technology/device details, with personal information excluded
- **Disposition:** open / fixed / accepted with rationale / not reproducible
- **Retest:** reviewer and result after correction

### Closure rules

1. A gate is closed only when its named reviewer has recorded an explicit decision and supporting evidence. Silence, automated test success or general positive feedback is not a substitute.
2. All blockers and major findings must be fixed and retested before merge-readiness assessment.
3. Minor findings must be fixed or explicitly accepted with a written rationale by the owner and relevant reviewer.
4. Educator approval is required before making developmental-suitability claims or publishing curriculum activities.
5. Native Indonesian and Arabic approval is required before treating those translations as publication-ready.
6. Accessibility review must identify the tested assistive technologies and devices; automated browser tests alone cannot establish WCAG conformance.
7. Safeguarding approval and explicit owner merge approval remain separate decisions.
8. Until all required gates are closed, keep PR #14 draft/unmerged and Preview 8 isolated. Do not begin Stage 9 implementation or change production.

### Review record

| Gate | Status | Reviewer / date | Evidence or issue reference |
|---|---|---|---|
| Owner physical-device review | Pending formal evidence | — | — |
| Qualified educator | Pending | — | — |
| Indonesian native-speaker review | Pending | — | — |
| Arabic native-speaker and RTL review | Pending | — | — |
| Accessibility / assistive technology | Pending | — | — |
| Safeguarding / content publication | Pending | — | — |
| Owner merge approval | Not requested | — | — |

**Current decision:** This handoff is review preparation only. It does not record any review as passed, grant content publication approval, authorise merging, or authorise production deployment.


## Owner review update — reported results

Owner feedback recorded on 7 December 2026:

| Review area | Owner-reported result | Formal status / next step |
|---|---|---|
| Overall product experience and Learning Room | Perfect | Owner review passed at a high level; retain feedback as owner acceptance of the current experience. |
| Qualified educator review | Pending | Still requires a qualified early-years educator and activity-by-activity evidence. |
| Indonesian language | All OK | Owner-reported pass; independent native-speaker review remains outstanding unless the owner is acting in that qualified capacity and records the review evidence. |
| Arabic language and RTL | All OK | Owner-reported pass; independent native-speaker review remains outstanding unless the owner is acting in that qualified capacity and records the review evidence. |
| Mobile usability | OK | Owner-reported mobile review passed. Exact device, OS and browser were not supplied. |
| PC / desktop usability | Pending | Complete a desktop browser review at common viewport sizes, including navigation, age selection, activity layout, overflow and keyboard focus. |
| Safeguarding | Looks OK | Preliminary owner impression only; formal safeguarding/content-publication review remains outstanding. |

The owner feedback is useful product-review evidence, but it must not be represented as an independent educator, language, accessibility or safeguarding certification. The mobile check does not close desktop review or assistive-technology accessibility testing.

### Remaining work after owner feedback

1. Complete PC/desktop review and record browser, OS, viewport and findings.
2. Obtain qualified educator review of each exposed activity and its age-band suitability.
3. Obtain formal accessibility/assistive-technology review.
4. Obtain formal safeguarding/content-publication review.
5. Reconcile all findings, fix blockers/major issues, retest and then prepare a merge-readiness assessment.

**Current decision:** Owner's initial product and mobile review is recorded as positive. Indonesian and Arabic are recorded as owner-reported OK. Educator and desktop reviews remain pending; formal accessibility and safeguarding reviews remain open. PR #14 remains draft/unmerged and production remains untouched.


## Desktop browser smoke review — 7 December 2026

An assistant-operated desktop browser smoke review was completed against the isolated Preview 8 URL.

**Environment**
- Browser: Chromium / Chrome for Testing 159.0.8154.6
- Viewport: desktop window, 1280 × 800 display
- Preview URL: https://preview-8.novakidz55.workers.dev
- Preview version intended for this review: `33ffe900-0cc7-4711-92f6-2ed2f841e772`
- Review scope: visible layout and basic pointer interaction; not a formal cross-browser or accessibility audit.

**Observed checks**
- Overview page loaded and navigation to Play / Learning Room worked.
- Learning Room content remained within the page container at the tested desktop size.
- Grown-up settings expanded and collapsed; the age selector was visible and usable.
- Ages 6–8 displayed the unavailable-content notice rather than the 2–5 activities.
- Returning to ages 4–5 showed the learning tiles and five activity choices.
- Count the Fruit displayed the age-4–5 prompt (“Find the group with 4 apples.”), with the 2/3/4/5 options visible.
- Selecting the four-apple option produced the supportive “Lovely exploring!” response.
- No obvious clipped controls, broken layout or horizontal overflow was observed in the screens inspected.

**Result:** Desktop browser smoke review passed for the inspected flows at 1280 × 800. This is not the owner's own PC review, does not cover other desktop browsers or viewport sizes, and does not establish keyboard/screen-reader accessibility or WCAG conformance. Owner PC review remains pending if cross-device confirmation is desired. Formal accessibility, educator and safeguarding reviews remain open.

No application code was changed and no deployment was performed for this review.


## Assistant-operated desktop review — expanded — 7 December 2026

A broader desktop smoke review was completed against the current isolated Preview 8 application.

**Environment**
- Browser: Google Chrome 158.0.8127.107
- Desktop environment: Ubuntu Linux
- Display: 1280 × 800; Chrome maximised
- Browser zoom checked: 100%, 110%, 175% and 200%
- Preview URL: https://preview-8.novakidz55.workers.dev
- Preview 8 Worker version: `a9a00d3f-b0aa-412c-bdda-dd39ff56726b`
- Application code baseline: `56c1f585ed50eea2d7846c2d895ce87c175d2aeb`
- Documentation-only branch head at time of review: `13c90192274529b4a98a9426f308f5a0d3508cee`

**Desktop navigation and page checks**
- Overview loaded; navigation to Play, Parents and Admin completed without a visible navigation error.
- Play hero, Learning Room, grown-up settings and age selector displayed without obvious clipping.
- Parents page displayed the grown-up continuation prompt. Activating it revealed the prototype grown-up content; the page explicitly states this is not identity verification and that no sign-in, family records, consent records or progress data are connected.
- Admin page displayed the Create / Review / Localise / Publish workflow and explicitly states the route is public and has no staff authentication or administrative capabilities.
- At 100% zoom, the Learning Room used a five-column learning-tile layout for the tested age 4–5 state. At higher zoom, the tile grid reflowed to fewer columns; no obvious horizontal overflow was observed in the inspected views.
- At 175% and 200% zoom, Arabic activity content remained right-aligned and readable within the page width. This was a visual reflow smoke check, not a formal WCAG reflow test.

**Age-band and activity checks**
- Ages 2–3: selector changed correctly; only The Little Sound Hunt was exposed in the activity area.
- Ages 3–4: Count the Fruit and A Kindness Moment were exposed. Three apple controls could be selected; the 3/3 progress state revealed the 2/3/4 answer choices, and selecting 3 produced supportive feedback.
- Ages 4–5: Imagine a Garden, From Seed to Plant and A Kindness Moment were exposed. Garden choices supported multiple selections and updated the summary; seed sequence advanced to the next picture; kindness response selection produced a gentle, non-coercive follow-up.
- Ages 6–8 and 9–12: both displayed the unavailable-content notice rather than exposing the 2–5 activities.
- No obvious clipping or horizontal overflow was observed in the inspected age-band and activity screens.

**Localization and keyboard smoke checks**
- Indonesian learning language displayed localized learning tiles and activity copy. Garden choices and the seed sequence fit the desktop layout in the inspected state.
- Arabic learning language displayed the activity content right-to-left. Garden choices and kindness prompts/actions aligned from the right; no obvious truncation or clipping was seen in the inspected states.
- Keyboard Tab navigation visibly focused the kindness response and action controls. Pressing Enter activated the focused action and revealed its response.
- This does not test screen-reader announcements, full keyboard coverage across the site, contrast with measurement tools, or all focus sequences.

**Result**
- Assistant-operated desktop smoke review: **passed for the inspected flows** at the stated environment and version.
- No blocking desktop visual or pointer-interaction defect was identified in the inspected scope.
- Owner's own PC confirmation remains pending; the owner has said they will check as soon as possible.
- This is not a cross-browser audit, a physical-device test on the owner's computer, a screen-reader audit, WCAG 2.2 AA certification, safeguarding approval or educator certification.
- No application code was changed and no deployment was performed for this review.

**Outstanding**
1. Owner to confirm on their own PC and report any differences, browser/device details and reproduction steps.
2. Complete formal assistive-technology/accessibility review.
3. Complete formal safeguarding/content review.
4. File the educator's written activity-by-activity approval record when available.


## Desktop targeted retest after contrast adjustment — 7 December 2026

A small visual-accessibility correction darkened the shared muted-text token from #687486 to #5f6b7b. Code review had found that the previous muted colour fell below the 4.5:1 normal-text contrast target on some pale notice and canvas surfaces. The updated token clears 4.5:1 against the tested canvas, principle-note and prototype-notice colours.

After the new Preview 8 deployment, the assistant reloaded the Overview page at 1280 × 800 and inspected the page hero, environment cards, child-environment notice and footer. The page rendered normally; the slightly darker secondary text remained visually consistent with the design and no new clipping or layout change was observed.

- New Preview 8 Worker version: `2ae65d28-b72b-4014-a93e-e7ed2b9e1ac3`
- Code commit: `d8e415fc2964dc5d1b9e6466649bf49621361436`
- Stage 8 workflow #47805472615: successful; **81 passed, 0 failed**.
- Isolated runtime workflow #47805481927: successful; **81 passed, 0 failed**.

The broad desktop smoke review above was performed on the previous Worker version; this was a targeted post-change check, not a repeat of every desktop flow. Owner's own PC confirmation remains pending. Formal accessibility/assistive-technology and safeguarding reviews remain open.
