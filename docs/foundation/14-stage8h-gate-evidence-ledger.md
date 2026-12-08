# Stage 8H — Human Review Gate Evidence Ledger

**Status:** Active control document — review preparation and evidence tracking only  
**Branch:** `stage8/educational-content-foundation`  
**PR:** #14 — draft, open, unmerged  
**Last verified branch head:** `743645a8ceac17408470979b408015192cad1879`  
**Preview:** Preview 8 isolated environment  
**Production:** No production release or deployment authorised

## 1. Purpose and release rule

This ledger is the single working register for the remaining Stage 8H human-review and release gates. It makes the distinction between automated verification, owner feedback and independent professional review explicit.

**Stage 8H is not complete until all applicable gates have named reviewers, evidence tied to exact content and preview versions, documented decisions, remediation and retest records, and owner sign-off.** A green CI run, a successful preview deployment, a positive informal comment or an empty issue list does not close a human-review gate.

Until the required gates close:
- Keep PR #14 draft, open and unmerged.
- Keep Preview 8 isolated; do not deploy production.
- Do not begin Stage 9 implementation.
- Do not publish or describe any of the five activities as educator-approved.
- Do not introduce new activities, child accounts/profiles, child-data collection, engagement features or unrelated prototypes.
- Keep child testing and collection of child/family information out of this review process.

## 2. Verified engineering baseline

The following is the latest engineering state verified when this ledger was prepared:

| Item | Verified state |
|---|---|
| Repository | `novakidz/novakidz-website` |
| Branch | `stage8/educational-content-foundation` |
| Branch head | `743645a8ceac17408470979b408015192cad1879` |
| PR #14 | Open, draft, unmerged |
| Stage 8 workflow | Run #77 succeeded on the branch head |
| Isolated vinext PR validation | Run #122 succeeded on the branch head |
| Worker build | Passed |
| Automated browser tests | Passed |
| Preview 8 isolated deployment step | Passed in Stage 8 workflow |
| Production deployment | Not performed |

Evidence links:
- PR #14: https://github.com/novakidz/novakidz-website/pull/14
- Stage 8 workflow #77: https://github.com/novakidz/novakidz-website/actions/runs/47709430015
- PR validation #122: https://github.com/novakidz/novakidz-website/actions/runs/47709435690
- Branch head commit: https://github.com/novakidz/novakidz-website/commit/743645a8ceac17408470979b408015192cad1879

**Important:** The successful workflow confirms the automated build/test path and the isolated deployment step. It does not, by itself, prove the currently served Preview 8 content/version, Cloudflare access policy, reviewer access restrictions or any human-review outcome. Before inviting an external reviewer, record the exact live Worker version, confirm the preview URL and confirm that access is appropriate for a private review. Do not share credentials or real child information.

## 3. Current gate status

| Gate | Current status | What is still required |
|---|---|---|
| Product owner review | Partially recorded | Owner previously reported the overall experience and mobile use as positive; record exact device/browser/version and complete owner desktop review if still required |
| Early-years educator | **Pending — preliminary verbal OK reported; written review pending after product completion** | Obtain written activity-by-activity decisions tied to the completed content version; verify reviewer credentials and ages 2–5 experience; revise and retest |
| Accessibility | **Pending** | Formal review by a competent accessibility reviewer using assistive technologies and representative devices |
| Safeguarding | **Pending** | Independent review of physical safety, emotional safety, adult supervision, parent age selection and privacy boundaries |
| English source content | Draft / needs review | Approve source copy and age-appropriate instructions before translation sign-off |
| Indonesian localization | Owner-reported OK; independent review pending | Native/proficient reviewer records exact strings, context, corrections and approval |
| Arabic localization and RTL | Owner-reported OK; independent review pending | Native/proficient reviewer records wording, child suitability, mixed-direction behaviour and RTL approval |
| Media and usage rights | Pending per activity records | Verify licences/permissions and asset provenance for every included audio, image, illustration or video |
| Owner merge approval | Not requested | Only after all required gates close and evidence is reviewed |

The owner-reported Indonesian and Arabic checks are retained as useful product feedback. They are not represented as independent linguistic approval. The desktop smoke check recorded elsewhere is not a formal accessibility audit or a substitute for the owner's own PC review.

## 4. Activity-level disposition

All five activities remain draft content. No automatic approval is implied.

| Activity | Age band | Current disposition | Minimum exit condition |
|---|---|---|---|
| The Little Sound Hunt | 2–3 | Revise | Decide whether this is a story or listening/matching activity; clarify toddler-level instructions; complete audio provenance, user-controlled playback and meaningful non-audio participation/accessibility design |
| Count the Fruit | 3–4 | Revise | Define number sets and progression; demonstrate one-to-one correspondence; clarify response alternatives; use digital fruit by default and remove unsafe real-food assumptions |
| Imagine a Garden | 4–5 | Revise | Remove any correct/incorrect feedback; reduce cognitive load; support non-verbal and optional participation; define digital/offline tools and confirm artwork is not collected or shared |
| From Seed to Plant | 4–5 | **HOLD — redesign and safety review** | Prefer a still-image sequence; remove loose-seed handling from child instructions; have an educator verify science; document physical-safety review before any testing or pilot |
| A Kindness Moment | 3–5 | Revise | Accept multiple feelings and responses; remove judgemental feedback; avoid forced disclosure or responsibility for fixing others' emotions; provide trusted-adult support |

No activity may move from draft to approved/published based solely on this ledger or automated tests.

## 5. Gate A — Independent early-years educator

### Reviewer eligibility

Record and verify:
- Full name and preferred professional contact.
- Recognised qualification in Early Childhood Education, Early Childhood Development, preschool teaching or a closely related field.
- Relevant practical experience with children aged 2–5.
- Current role/institution, if disclosed and relevant.
- Conflict-of-interest declaration.
- Agreed scope, fee (if any), review date and deliverables.

Do not call a reviewer qualified until the qualification and relevant experience have been checked.

### Required review scope

The educator must assess each of the five activities independently, including:
- Proposed age band and developmental appropriateness across the full band.
- Learning intent and alignment with the linked objective.
- Clarity, length, vocabulary and suitability of child-facing instructions.
- Cognitive load, interaction, play value and progression.
- Response alternatives, child agency and inclusive participation.
- Feedback tone and whether any answer is implicitly judged.
- Physical/offline extensions and adult-supervision assumptions.
- Whether the activity should be revised, held, withdrawn or considered suitable for further review.

### Required educator evidence record

Complete one record per activity:

| Field | Required entry |
|---|---|
| Reviewer name | |
| Verified qualification and institution | |
| Relevant experience with ages 2–5 | |
| Conflict-of-interest declaration | |
| Activity title and ID | |
| Exact content/version or commit reviewed | |
| Age band assessed | |
| Exact Preview 8 Worker version and review date | |
| Developmental suitability and rationale | |
| Objective alignment and rationale | |
| Instruction clarity and cognitive load | |
| Play/interaction quality | |
| Child agency and response alternatives | |
| Feedback and emotional-safety observations | |
| Physical/offline safety observations | |
| Findings with severity and reproduction/context | |
| Overall decision: revise / suitable for further review / not suitable | |
| Required changes and conditions | |
| Reviewer signature or written confirmation | |

### Retest

After changes, the same educator should review the revised content/version or explicitly identify what can be accepted from evidence. Record the new version, date, findings closed, remaining findings and final decision. An initial review does not automatically approve a later version.

## 6. Gate B — Formal accessibility review

The review must be conducted by a person with demonstrable accessibility testing experience. Automated Playwright checks are supporting evidence only.

### Required test scope

- Keyboard-only navigation, logical focus order, visible focus and no keyboard traps.
- Screen-reader names, roles, states, group labels and live announcements.
- Touch target dimensions and spacing on representative mobile devices.
- Zoom/reflow, text resizing, contrast and readable typography.
- Motor alternatives to drag, precision drawing or rapid interactions.
- Non-audio participation, captions/transcripts and controllable audio where audio exists.
- Reduced motion and avoidance of unexpected movement or sound.
- Language attributes, Arabic RTL layout, mixed-direction text and reading order.
- Parent-facing age selection and unavailable-age messaging.
- WCAG 2.2 AA review, with criteria assessed and any exceptions explained.

### Required accessibility evidence

| Field | Required entry |
|---|---|
| Reviewer and accessibility qualifications | |
| Standard/version and scope | |
| Preview URL, Worker version and content commit | |
| Date and tested locale(s) | |
| Device, OS, browser and viewport | |
| Assistive technology and version | |
| Keyboard-only result | |
| Screen-reader result | |
| Zoom/reflow and contrast result | |
| Touch/motor alternatives result | |
| Audio/caption/non-audio result | |
| Arabic RTL result | |
| Findings and WCAG success-criterion references | |
| Overall conclusion and limitations | |
| Reviewer confirmation | |

Every blocker and major finding must be corrected and retested. Do not claim WCAG conformance unless the reviewer has assessed and documented the applicable scope.

## 7. Gate C — Safeguarding and content safety review

The safeguarding reviewer must have relevant child-safety, early-years safeguarding or child-protection expertise. Keep this review independent of the educator review unless the reviewer is explicitly qualified and engaged for both scopes.

### Required test scope

**Physical safety**
- No child-facing instruction to handle loose seeds or other small choking-risk objects.
- No unsafe food handling, tasting or eating assumptions in Count the Fruit.
- Clear adult preparation/supervision boundaries for any offline extension.
- No unreviewed physical materials, tools or activities introduced implicitly.

**Emotional and developmental safety**
- No shame, penalty, coercion or forced repetition.
- No correct/incorrect judgement for open-ended creative or social-emotional responses.
- No forced personal disclosure.
- No expectation that a child must fix another person's emotions or intervene without adult support.
- Clear permission to pause, decline or stop.

**Parent control, privacy and trust**
- Age selection is a parent-facing preference, not identity verification, age assurance or proof of consent.
- No child profile, account, behavioural tracking, voice, face, video, artwork upload, free-form child data or progress collection is introduced.
- No misleading safety, privacy or developmental claims.
- Review links and preview access are shared only with intended reviewers; no secrets or real child/family data are used.

### Required safeguarding evidence

| Field | Required entry |
|---|---|
| Reviewer and relevant qualification/role | |
| Scope and safeguarding standard/policy used | |
| Preview URL, Worker version and content commit | |
| Date and locales reviewed | |
| Activity-by-activity physical safety findings | |
| Activity-by-activity emotional safety findings | |
| Parent age-selection and supervision findings | |
| Privacy/data-boundary findings | |
| Severity, mitigations and required changes | |
| Retest evidence and residual risks | |
| Overall decision: approve for continued controlled review / revise / reject | |
| Reviewer confirmation | |

Any unresolved risk of harm is a blocker. A reviewer must explicitly state the scope and limitations of their conclusion.

## 8. Gate D — Localization and language quality

Localization is a separate approval for each locale, not a single combined pass.

### English source
- Approve the source wording, age-appropriate vocabulary, instructions, feedback and parent-facing explanations.
- Lock a source-copy version before final translation review.

### Indonesian
- Independent reviewer records fluency/qualification or native-level competence.
- Check natural child-facing language, age-appropriate vocabulary, clarity for parents, counting language and supportive feedback.
- Review actual interface context, not a spreadsheet of strings alone.

### Arabic and RTL
- Independent reviewer records fluency/qualification or native-level competence.
- Check grammar, child suitability, vocabulary, counting expressions, punctuation, numerals and mixed-direction content.
- Check visual RTL order, alignment, control order, screen-reader reading order and mixed Latin/Arabic labels in the actual interface.

### Required language evidence (repeat for each locale)

| Field | Required entry |
|---|---|
| Locale | en / id / ar |
| Reviewer and language qualifications | |
| Source-copy version | |
| Translation/string version or commit | |
| Preview Worker version and review date | |
| Screens and activity IDs reviewed | |
| Corrections and rationale | |
| Child-facing clarity and age suitability | |
| Parent-facing clarity | |
| Arabic RTL and mixed-direction result (if ar) | |
| Retest result | |
| Explicit decision: approved / revise / not approved | |
| Reviewer confirmation | |

No locale is publication-ready until its own review record is complete.

## 9. Gate E — Media and third-party rights

For every image, illustration, sound, narration, font or video that appears in an activity, record:
- Asset identifier and exact location/use.
- Creator, source and provenance.
- Licence/permission and any attribution requirements.
- Whether commercial use, modification and distribution are allowed.
- Expiry, territory or other restrictions if applicable.
- Reviewer/owner who checked the rights and date.

Unknown, placeholder or rights-pending assets must not be published. For From Seed to Plant, do not source or embed a video while the activity remains on hold.

## 10. Finding and retest template

Use one record for each distinct finding.

| Field | Entry |
|---|---|
| Finding ID | |
| Gate | Educator / accessibility / safeguarding / English / Indonesian / Arabic-RTL / media rights / owner |
| Activity, age band and screen | |
| Exact content commit and Preview Worker version | |
| Severity | Blocker / major / minor / suggestion |
| Observed behaviour or content | |
| Expected behaviour or standard | |
| Reproduction/context | |
| Evidence reference (no child personal data) | |
| Required correction | |
| Owner and target date | |
| Disposition | Open / fixed / accepted with rationale / not reproducible |
| Fix commit/version | |
| Retest reviewer and date | |
| Retest outcome | Pass / fail / further work |
| Residual risk and rationale | |

A finding is not closed merely because code was changed. The relevant reviewer must confirm the retest when the finding concerns their gate.

## 11. Review-session operational checklist

Before sending Preview 8 to any external reviewer:
- [ ] Verify the exact Preview 8 URL is serving the intended Stage 8 branch build.
- [ ] Record the deployed Worker version and application commit.
- [ ] Confirm the environment is isolated from production data, domains, services and secrets.
- [ ] Confirm access is limited to intended reviewers and does not expose administrative credentials.
- [ ] Confirm no real child/family information is requested or necessary.
- [ ] Provide the reviewer with scope, limitations, expected deliverables and a safe reporting channel.
- [ ] Freeze the reviewed content version during the session; if it changes, record the new version and restart/reconcile review.
- [ ] Keep a copy of each reviewer decision and findings register.

**Infrastructure note:** A previous deployment attempt was reported to have encountered Vercel collaborator/team permission friction. The current Stage 8 evidence is a successful isolated Cloudflare Preview 8 workflow, not proof that Vercel team permissions have been resolved. Do not alter Vercel membership, production settings or deployment permissions as part of this gate work unless a separate authorised need is established.

## 12. Gate closure and final owner decision

A gate can be marked **closed** only when:
1. The reviewer identity and relevant competence are recorded.
2. The exact content commit and preview version reviewed are recorded.
3. The scope and limitations are clear.
4. Findings have severity, disposition and retest evidence.
5. Required corrections are complete and verified by the relevant reviewer.
6. The reviewer has provided an explicit written conclusion.

### Final closure table

| Gate | Status | Reviewer | Evidence reference | Decision/date |
|---|---|---|---|---|
| Owner device/product review | In progress / partial | | | |
| Early-years educator | Pending | | | |
| Accessibility | Pending | | | |
| Safeguarding | Pending | | | |
| English source copy | Pending | | | |
| Indonesian localization | Pending independent review | | | |
| Arabic localization and RTL | Pending independent review | | | |
| Media/third-party rights | Pending | | | |
| Owner merge approval | Not requested | | | |

### Release decision

Only after the applicable gates are closed should the project owner request a formal merge-readiness assessment. That assessment must verify the final PR diff, all evidence records, unresolved issues, preview version, rollback plan and production separation.

**Current decision: NOT READY FOR MERGE OR PUBLICATION.** PR #14 remains draft/unmerged. Stage 9 remains blocked. Preview 8 remains review-only. No human gate is marked passed by this document.


## Owner-reported educator feedback — 7 December 2026

The project owner reports that one educator has reviewed the app informally and verbally said **“OK”**. The educator is expected to provide the written review once the app is complete, before the project proceeds to the next approval decision.

This is recorded as encouraging preliminary feedback, not formal gate closure. The written review, reviewer qualifications, exact content version, activity-by-activity rationale, review date and explicit decision have not yet been recorded in this repository.

**Required follow-through:** when the app is ready, request the promised written review against the exact deployed content version. Attach or transcribe the educator's activity-specific findings and decision into the review record. Until then, keep all five activities in draft/review status; do not claim educator approval, publication approval or merge readiness.


## 9. Version 2 engineering checkpoint — 7 December 2026

- Latest application-code baseline at checkpoint: `d68e38e6c40f3dccdc24b13340476b6f503222e9`.
- PR #14 remains open, draft and unmerged.
- Stage 8 workflow run #88: `https://github.com/novakidz/novakidz-website/actions/runs/47710777505`.
- Isolated POC validation run #135: `https://github.com/novakidz/novakidz-website/actions/runs/47710783469`.
- In the latest check, both workflows had completed the production Worker build and Chromium installation; the local Worker/browser-test step was still in progress. No test pass, preview deployment or current Worker version is claimed by this entry.
- The new activity experience maps age bands as follows: 2–3 Little Sound Hunt; 3–4 Count the Fruit and A Kindness Moment; 4–5 Imagine a Garden, From Seed to Plant and A Kindness Moment. Ages 6–8 and 9–12 have no activities in this prototype.
- Guided-activity UI copy is present in English, Indonesian and Arabic, with Arabic RTL support. Independent language review remains open.
- The five activity-library records remain drafts. No activity is approved or published by this implementation.
- Owner-reported verbal educator “OK” remains preliminary only. Written, activity-by-activity review is expected after the product is ready and must be tied to the reviewed commit and Preview 8 Worker version.

This checkpoint supersedes the older branch-head and CI claims in earlier sections where they conflict. Production remains untouched. Do not merge PR #14 or start Stage 9 until the applicable release gates are explicitly closed.


## Owner review update — 7 December 2026

The project owner now reports:
- All five activities are OK across the supported age groups and all three interface languages: English, Indonesian and Arabic.
- Mobile experience: OK.
- The educator is continuing to monitor the experience and will contact the project owner if an issue or alert arises.

This is owner-reported product feedback and is useful for the current review cycle. It does not constitute a written educator decision, independent localization approval, formal accessibility audit, or safeguarding sign-off. The educator's monitoring arrangement is not a substitute for the promised written, activity-by-activity review if formal educator approval is required for release.

### Engineering checkpoint at this update

- PR #14 head: `05fc147058886b6db933729ff3400d244003f58e` (documentation/index update).
- Latest Stage 8H application implementation baseline: `d68e38e6c40f3dccdc24b13340476b6f503222e9`.
- Current PR validation run #138: `https://github.com/novakidz/novakidz-website/actions/runs/47711326727`.
- At the time of this update, the production Worker build and Chromium installation had passed; the local Worker/browser-test step was still running. No browser-test pass or new Preview 8 deployment is claimed here.
- PR #14 remains open, draft and unmerged. Production remains untouched.

### Remaining controls

- Keep all five activities in draft/review status.
- Keep formal accessibility and safeguarding reviews open.
- Keep independent English, Indonesian and Arabic/RTL review evidence outstanding.
- Retain the exact-version written educator review requirement for formal gate closure; if the educator later provides a written alert-only monitoring arrangement rather than an activity-specific decision, record it as monitoring feedback, not approval.
- Do not merge PR #14, publish activities or begin Stage 9 until the required gates are evidenced and the owner explicitly authorises the next release decision.


## Verified Preview 8 deployment — 7 December 2026

- Review URL: https://preview-8.novakidz55.workers.dev/en/platform
- Application content baseline deployed: `d68e38e6c40f3dccdc24b13340476b6f503222e9`.
- Workflow-only deployment commit: `c20ef25abe6dfc2c559732ec8e7f22bf96c8b987`.
- Cloudflare Worker version: `f78b925f-103c-4a42-b800-824b0033de92`.
- Cloudflare deployment ID: `7b92209f-b3b5-4805-bfda-7e67d1044e39` (100% of Preview 8 traffic), created 7 December 2026 at 06:08:52 UTC.
- Stage 8 workflow run #90: https://github.com/novakidz/novakidz-website/actions/runs/47714339671. Build and isolated deployment steps succeeded; Chromium installation succeeded; the browser-test step was still in progress at this checkpoint. Do not record the browser suite as passed until the workflow reports a completed success.
- The previous run #89 was cancelled by a subsequent push while it was in progress; its build and deployment steps had succeeded. Run #90 is the current validation run for the workflow commit above.
- PR #14 remains open, draft and unmerged. No production deployment, merge, educator approval, accessibility approval, safeguarding sign-off or independent localization approval is implied.

This deployment is the current controlled review target. Record the exact Worker version in every external review. Keep all five activities in draft status until all required written gate evidence and owner release approval are complete.


## Educator review framework update — 7 December 2026

The external educator review pack now includes the supplied four-part lens: pre-reader orientation, exploration rather than performance pressure, developmental fit/flexibility, and emotional safety/warmth. It also includes activity-specific checkpoints and a blank written verdict record requiring one explicit decision per activity: Approved, Revisions Required or Rejected.

Documentation commit: `c651e6a1b5de2f908082ea4bd8dbf2179953a6aa` (educator review pack).

### Scope clarification

The current five exposed activities remain:
- The Little Sound Hunt — 2–3
- Count the Fruit — 3–4
- Imagine a Garden — 4–5
- From Seed to Plant — 4–5
- A Kindness Moment — 3–4 and 4–5

The supplied checkpoint list additionally names “Picture Matching.” No activity with that title or ID is in the current five-activity review scope. The activity library contains a separate draft catalogue item, “The Picture Detective” (`activity-story-picture-detective-001`), which is not the same title and is not currently exposed in the Learning Room review scope. These must not be treated as interchangeable. Owner confirmation is required before Picture Matching can be included in the educator's live review; until then it is recorded as a scope discrepancy, not an approved or rejected activity.

### Evidence status

- The supplied educator framework is accepted as the review criteria.
- No activity-specific written educator verdict has been supplied or inferred.
- No educator qualification or age-2–5 experience has been verified by this documentation update.
- All five activities remain draft. The educator gate remains pending.
- Separate formal accessibility, safeguarding, localization and media-rights gates remain open.
- PR #14 remains draft/open/unmerged; no production release is authorised.

The next educator evidence must identify the reviewer and qualifications, exact activity/content version, Preview 8 Worker version, date, findings, explicit verdict, rationale and required retest. Any revised activity must be reviewed against its revised version before approval.


## Automated validation result — Stage 8 workflow run #90

The completed result for workflow run #90 is **failure**. Build, isolated Preview 8 deployment and Chromium installation succeeded; the browser suite completed with **43 passed and 37 failed**. This supersedes the earlier in-progress checkpoint for run #90.

Run: https://github.com/novakidz/novakidz-website/actions/runs/47714339671

Initial log review shows a mixture of test-contract drift and UI interaction failures:
- Several catalogue assertions still expect the earlier Stage 8B contract (for example, a `purposeful-video` activity kind, version-1 records and older exact material strings), while the current five pilot activities are version 2 and use a revised no-video/safety model.
- Multiple browser tests expect legacy activity-picker labels and controls such as “Picture match”, “Count the fruit”, and a named “Explore” group; these selectors did not resolve in the tested UI.
- A publication-validation assertion expects a legacy uncleared-media error for an activity whose current media array is empty.
- The run also includes keyboard, locale and responsive tests that time out because their expected activity controls were not found. These cannot be dismissed as stale without checking the current rendered experience and updating tests to exercise the actual controls.

Do not weaken or delete assertions merely to make CI green. Reconcile each test against the current product requirements and UI: update obsolete expected copy/schema only where the current behaviour is intentional; retain or add equivalent checks for activity availability, age-band filtering, keyboard access, locale/RTL, touch targets, child-safe feedback and publication gates. Investigate any failure that reveals a real regression. Then rerun the complete suite.

The 43 passing tests do not offset the 37 failures. The automated validation gate remains open. The successful Preview 8 deployment is still isolated and does not imply production readiness. PR #14 remains draft/open/unmerged; all human-review gates remain open.


## 10. Latest verification update — 7 December 2026

This addendum supersedes earlier engineering-baseline values and any activity-disposition notes above that conflict with the current implemented Learning Room. Earlier entries are retained as historical review records, not current test results.

### Verified engineering state

| Item | Latest verified result |
|---|---|
| Branch head | `56c1f585ed50eea2d7846c2d895ce87c175d2aeb` |
| PR #14 | Open, draft, unmerged |
| Stage 8 educational-content workflow | Run #47793774770 — **success** |
| Isolated vinext PR validation | Run #47793782374 — **success** |
| Production Worker build | Passed |
| Stage 8 Playwright Chromium suite | **80 passed, 0 failed** |
| Isolated PR Playwright Chromium suite | **80 passed, 0 failed** |
| Preview 8 deployment | Successful |
| Preview 8 Worker version | `a9a00d3f-b0aa-412c-bdda-dd39ff56726b` |
| Preview URL | https://preview-8.novakidz55.workers.dev |
| Production deployment | Not performed |

Evidence:
- Stage 8 workflow #47793774770: https://github.com/novakidz/novakidz-website/actions/runs/47793774770
- Isolated PR validation #47793782374: https://github.com/novakidz/novakidz-website/actions/runs/47793782374
- Commit `56c1f585ed50eea2d7846c2d895ce87c175d2aeb`: https://github.com/novakidz/novakidz-website/commit/56c1f585ed50eea2d7846c2d895ce87c175d2aeb

The latest test-only commit reconciles two stale assertions with the current privacy copy and scopes the Arabic no-pressure response to its intended question group. The application behaviour was not weakened to obtain a green run.

### Current exposed activity scope

The current Learning Room exposes the following activities by parent-selected age band:

| Age band | Exposed activities |
|---|---|
| 2–3 | The Little Sound Hunt |
| 3–4 | Count the Fruit; A Kindness Moment |
| 4–5 | Imagine a Garden; From Seed to Plant; A Kindness Moment |
| 6–8 and 9–12 | No activities; unavailable notice |

The earlier activity-disposition table is a prior review snapshot and must not be treated as the current implementation or current educator verdict. All five activities remain unpublished drafts pending final documented review and release approval.

### Owner and educator feedback

The owner now reports that the early-years educator has approved the work and remains in contact. Record this as positive owner-reported feedback. The written, activity-by-activity review record tied to the reviewed content/Worker version, reviewer qualification and explicit decisions should still be filed for the audit trail. Do not misrepresent this documentation requirement as a reason to pause technical verification.

Owner's PC review remains pending by owner choice and is not a current blocker to continued isolated engineering work. Owner previously reported Indonesian and Arabic wording/RTL as OK; independent linguistic review remains an outstanding quality check if required for the intended launch claim.

### Remaining release controls

- Formal accessibility review with assistive technology and representative devices remains open; the 80 passing browser tests are supporting evidence, not WCAG certification.
- Formal safeguarding review remains open; automated tests and owner impressions do not replace a documented safeguarding assessment.
- Obtain and file the educator's written activity-by-activity record when available.
- Complete the owner's PC review when convenient and record any findings against this Preview 8 version.
- Recheck the exact Preview 8 Worker version before any final reviewer sign-off, because a later deployment changes the reviewed baseline.
- Keep PR #14 draft/unmerged and production untouched until the required evidence is reviewed and the owner explicitly authorises release.


## Assistant-operated desktop review update — 7 December 2026

The assistant completed an expanded desktop smoke review against Preview 8 Worker version `a9a00d3f-b0aa-412c-bdda-dd39ff56726b`, using Chrome 158.0.8127.107 on Ubuntu Linux at 1280 × 800. Inspected flows included Overview/Play/Parents/Admin navigation, parent grown-up continuation and disclosure, age bands 2–3 through 9–12, all five exposed activity experiences across their applicable age bands, Indonesian activity content, Arabic RTL activity content, and keyboard Tab/Enter interaction on kindness controls. Visual reflow was inspected at 100%, 110%, 175% and 200% browser zoom. No blocking desktop visual or pointer-interaction issue was observed in the inspected scope.

Detailed evidence and limitations are in `docs/foundation/12-stage8h-parent-controlled-age-selection.md`. The owner's own PC confirmation remains pending; the owner has said they will check as soon as possible.

The latest documentation-only validation run #47795100785 completed successfully. The production Worker build passed and the Chromium browser suite reported **80 passed, 0 failed**. This run did not change or redeploy application code. Preview 8 remains on Worker version `a9a00d3f-b0aa-412c-bdda-dd39ff56726b`.

Formal accessibility/assistive-technology and safeguarding reviews remain open. Educator approval is owner-reported; the written activity-by-activity evidence remains to be filed. PR #14 remains open, draft and unmerged; production remains untouched.


## Contrast correction and latest verification — 7 December 2026

Code review found that the shared muted-text colour (#687486) did not meet the 4.5:1 WCAG AA normal-text contrast target on some pale surfaces, including the principle-note and prototype-notice backgrounds. The shared token is now #5f6b7b. A regression test calculates its contrast ratio against the canvas, principle-note and prototype-notice surface colours and asserts a minimum 4.5:1.

Latest application/code commit: `d8e415fc2964dc5d1b9e6466649bf49621361436`.
- Stage 8 workflow #47805472615: successful; production Worker build passed; **81 passed, 0 failed**.
- Isolated runtime workflow #47805481927: successful; **81 passed, 0 failed**.
- Preview 8 redeployed successfully; Worker version `2ae65d28-b72b-4014-a93e-e7ed2b9e1ac3`.
- Preview URL: https://preview-8.novakidz55.workers.dev
- Production deployment: not performed.

The assistant completed a targeted desktop visual recheck of the Overview page after this CSS-only correction at 1280 × 800. The earlier expanded desktop review remains evidence for the prior Worker version; owner PC confirmation remains pending.

The automated contrast regression is supporting evidence only, not a complete WCAG 2.2 AA audit. Formal assistive-technology/accessibility and safeguarding reviews remain open. Educator approval remains owner-reported pending written activity-by-activity evidence. PR #14 remains open, draft and unmerged; production remains untouched.



## Latest verification addendum — 8 December 2026

This addendum supersedes earlier engineering-head, workflow, test-count and Preview 8 deployment values above where they differ. Earlier entries remain historical evidence.

### Current verified engineering state

- Repository/branch: `novakidz/novakidz-website` / `stage8/educational-content-foundation`.
- PR #14 head: `b71562018f3e2fbe3a7830d39d46016767e87f6b`; PR remains open, draft and unmerged.
- Stage 8 workflow #47865470130: successful.
  - Production Worker bundle build: passed.
  - Isolated Preview 8 Worker deployment: passed.
  - Chromium browser suite: **81 passed, 0 failed**.
- Isolated PR workflow #47865491114: successful.
- Cloudflare Pages check for the PR head: successful.
- Preview URL: https://preview-8.novakidz55.workers.dev/en/platform
- Preview 8 Worker version: `1ccbe502-7905-4836-9580-00c5d4de3ad3`.
- The current age-selection regression test verifies that the parent-selected age band works in the current page session, is not saved to a child profile, and returns to the default after a fresh page load.
- The existing fruit retry interaction remains covered by the browser suite. No application behaviour was weakened to obtain this result.
- Production deployment, merge and activity publication: not performed.

Evidence:
- Stage 8 workflow #47865470130: https://github.com/novakidz/novakidz-website/actions/runs/47865470130
- Isolated PR workflow #47865491114: https://github.com/novakidz/novakidz-website/actions/runs/47865491114
- PR #14: https://github.com/novakidz/novakidz-website/pull/14

### Human-review and release gates — unchanged

- Educator: owner reports positive approval and ongoing contact. Written activity-by-activity decisions, reviewer qualifications and exact-version evidence remain to be filed.
- Owner PC review: deferred by owner; owner will complete it when available.
- Accessibility: formal assistive-technology and representative-device review remains open. Automated checks are not WCAG certification.
- Safeguarding: independent, documented review remains open.
- English source, Indonesian and Arabic/RTL: independent language evidence remains open where required for release.
- Media/third-party rights: asset-by-asset provenance and permission evidence remains open.
- Owner merge/release approval: not requested.

All five activities remain unpublished drafts. Preview 8 remains isolated and review-only. Do not merge, publish, begin Stage 9 or deploy production until the applicable gates are evidenced and the owner explicitly authorises the release decision.


## Latest Stage 8H verification — 9 December 2026

This addendum supersedes earlier branch-head, workflow and preview-version snapshots above where they conflict. Historical entries are retained as audit history.

### Exact code and CI baseline

- Repository: `novakidz/novakidz-website`.
- Branch: `stage8/educational-content-foundation`.
- Application commit tested: `25f3de6cc8d374f066d822be0240600a85b83f04`.
- Current PR #14 head at the time of this addendum: `07914b9c4e7ace7c825d31743224498cb027e23f`. This head contains documentation-only follow-ups after the application commit tested above. PR #14 remains open, draft, based on `main`, and unmerged.
- Stage 8 educational-content workflow run #109 (run ID `48162791425`): completed successfully on the application commit before the documentation-only follow-ups. Dependency installation, production Worker build, Preview 8 deployment, Chromium installation and the complete browser-test step all succeeded.
- Isolated vinext PR validation (run ID `48162801713`): completed successfully on the same application commit. Dependency installation, production Worker build, Chromium installation and browser tests all succeeded.
- The PR validation workflow is build/test-only and contains no deployment step. The Stage 8 push workflow deploys only to the separately named `preview-8` Worker; it does not target production.
- Review threads: none returned at this checkpoint. Formal review submissions: none returned. This is not evidence that human review gates have passed.

### Cloudflare deployment boundary

- Cloudflare account project `novakidz` remains configured with `main` as its Pages production branch.
- Canonical Pages production deployment remains on `main`, separate from the Stage 8 branch.
- The Stage 8 branch generated Pages preview deployment `e8aff046` from the application commit tested above; its build and deploy stages report success. However, the Pages project build command is `exit 0` and destination is the repository root. Do not treat this Pages deployment as the running Next.js/vinext application or as the canonical product preview.
- The actual application review target is the dedicated Cloudflare Worker `preview-8`: https://preview-8.novakidz55.workers.dev
- Cloudflare control-plane state confirms the workers.dev subdomain is enabled and the latest deployment routes 100% to Worker version 40, version ID `2fecaaa6-fddf-4e66-882b-fc865cc59b55`.
- The supplied application routes are /en/platform and /en/play. Control-plane deployment evidence is verified; direct page rendering and owner-PC visual inspection were not independently verified in this check. Automated browser tests run against the locally built Worker, not against the live public URL.
- No production Worker deployment, Pages production deployment, DNS/domain change, merge or activity publication was performed.
- Preview access restriction/Cloudflare Access policy was not verified. Treat the workers.dev preview as potentially reachable by anyone with the URL; do not place real child/family information or credentials in it, and do not describe it as private until access controls are confirmed.

### Human gates remain open

- Owner's PC review: pending.
- Written educator evidence: positive verbal feedback was previously owner-reported; the activity-by-activity written verdicts, reviewer qualifications and exact-version evidence are not filed.
- Formal safeguarding review: pending.
- Formal accessibility/assistive-technology review: pending. Automated browser checks and contrast assertions are supporting evidence, not WCAG conformance certification.
- Independent English, Indonesian and Arabic/RTL contextual review evidence: pending.
- Asset-by-asset provenance and usage-rights evidence: pending.
- Privacy/legal review and production architecture/domain/routing/rollback confirmation: pending.

**Decision: AMBER — exact-head automated validation is green and the isolated Worker deployment is confirmed, but Stage 8H is not ready for merge, publication or public launch.** Keep PR #14 draft and unmerged. Keep all five activities unpublished drafts. Do not begin Stage 9 or deploy production without the applicable evidence and explicit owner approval.
