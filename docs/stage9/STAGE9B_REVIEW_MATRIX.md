# Stage 9B — Content, language and accessibility review matrix

**Release state:** Draft / not approved / not published  
**Content baseline:** Stage 9B caregiver-guide content on `stage9b/continue-beyond-screen`; translation-review note recorded in commit `771bf2e6736993db48f084be59dc006bb436fbdb`.  
**Engineering checkpoint:** Owner-reported successful build and full Chromium Playwright suite on 10 Dec 2026, commit `1208229e8c9a75ce3d835138494571765fbc7371`, workflow [#48388836479](https://github.com/novakidz/novakidz-website/actions/runs/48388836479).  
**Rule:** Engineering CI, owner confirmation and human release approvals are separate evidence. Nothing in this matrix authorises publication, merge or production deployment.

## 1. Confirmed reviews — current content baseline

The project owner confirmed on 10 Dec 2026:

- **Educator review:** completed by the owner's sister, who is an educator, for the five activities listed below.
- **Language and meaning review:** completed by the project owner, who is fluent in English, Indonesian and Arabic, for all five activities in all three languages.
- These are owner-reported reviews for the content baseline above. The reviewers' names, review dates at activity level, findings and exact content-version/hash sign-off have not been recorded. This matrix preserves the confirmation without inventing those details.
- Any material content or translation change requires the affected review to be repeated.

| Activity | Age band | Educator review | EN / ID / AR language review | Independent safeguarding |
|---|---:|---|---|---|
| The Little Sound Hunt | 2–3 | Owner-confirmed complete | Owner-confirmed complete | Pending |
| Count the Fruit | 3–4 | Owner-confirmed complete | Owner-confirmed complete | Pending |
| Imagine a Garden | 4–5 | Owner-confirmed complete | Owner-confirmed complete | Pending |
| From Seed to Plant | 4–5 | Owner-confirmed complete | Owner-confirmed complete | Pending |
| A Kindness Moment | 3–5 | Owner-confirmed complete | Owner-confirmed complete | Pending |

## 2. Review evidence still to record

For auditability, add one row per activity for the educator review and one row per activity/locale for the language review. Do not backdate or infer missing information.

| Activity | Review type | Reviewer identity / role | Date | Content version or commit | Findings / corrections | Final decision |
|---|---|---|---|---|---|---|
| The Little Sound Hunt | Educator | Owner's sister — educator; name not recorded | Owner-confirmed 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-confirmed complete |
| Count the Fruit | Educator | Owner's sister — educator; name not recorded | Owner-confirmed 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-confirmed complete |
| Imagine a Garden | Educator | Owner's sister — educator; name not recorded | Owner-confirmed 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-confirmed complete |
| From Seed to Plant | Educator | Owner's sister — educator; name not recorded | Owner-confirmed 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-confirmed complete |
| A Kindness Moment | Educator | Owner's sister — educator; name not recorded | Owner-confirmed 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-confirmed complete |

Language review: project owner; fluent in EN, ID and AR; owner-confirmed complete on 10 Dec 2026 for the current baseline. The per-activity/per-locale review log (date, exact version, findings) remains to be completed if formal audit evidence is required.

## 3. Independent safeguarding review — pending

**Reviewer instructions and sign-off template:** [STAGE9B_SAFEGUARDING_REVIEW_BRIEF.md](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/docs/stage9/STAGE9B_SAFEGUARDING_REVIEW_BRIEF.md)

A suitably qualified child-safeguarding reviewer must assess every activity and its caregiver instructions. This review is not completed by the educator review, translation review or automated tests.

| Activity | Specific risk areas to assess | Reviewer | Date | Findings / mitigations | Decision |
|---|---|---|---|---|---|
| The Little Sound Hunt | Sudden/loud sounds; sensory sensitivity; supervision; recording/upload expectations | Pending | — | — | Pending |
| Count the Fruit | Choking risk from small food pieces or loose objects; safe alternatives; supervision | Pending | — | — | Pending |
| Imagine a Garden | Seeds, soil, fertiliser, unknown plants, tools and small craft parts; drawing-material supervision | Pending | — | — | Pending |
| From Seed to Plant | Loose seeds, soil additives, fertiliser, unknown/toxic plants, tools and tasting risk | Pending | — | — | Pending |
| A Kindness Moment | Emotional pressure, forced personal disclosure, responsibility for others' feelings, unsafe situations | Pending | — | — | Pending |

The reviewer should also confirm that each activity allows the child to decline, pause or stop; offers inclusive alternatives; and does not imply that a child must disclose personal information or solve an unsafe situation.

## 4. Accessibility review — manual checks pending

Automated evidence is limited to the checks below. It does not establish WCAG conformance or replace assistive-technology testing.

**Automated checks reported successful in workflow #48388836479 (10 Dec 2026):**
- Production Worker build and full Chromium Playwright regression suite.
- The earlier recorded assertions include keyboard operation of guide disclosures and 320px no-horizontal-overflow checks on EN, ID and AR routes; the later branch-head run supersedes the earlier CI checkpoint.

**Manual verification record — all pending:**

- [ ] Keyboard-only completion of all journeys; logical focus order and visible focus.
- [ ] Screen-reader labels, headings, disclosure state and guide-region names.
- [ ] Arabic RTL reading order and mixed-direction text with a screen reader.
- [ ] NVDA plus VoiceOver or TalkBack.
- [ ] 200% zoom and reflow at narrow mobile widths.
- [ ] Text, background and control contrast against WCAG 2.2 AA criteria.
- [ ] Touch-target size and spacing on representative mobile devices.
- [ ] Reduced-motion preference behaviour.
- [ ] No forced response, child-data capture or saved progress in the caregiver flow.

| Tester | Assistive technology / device | Browser / OS | Date | Findings | Retest / outcome |
|---|---|---|---|---|---|
| Pending | Pending | Pending | — | — | Pending |

## 5. Privacy, legal and operational gates — pending

- [ ] Confirm the intended launch jurisdictions and obtain qualified local privacy/legal review for each.
- [ ] Review child-data flows, cookies, analytics, hosting logs, retention, access and deletion across the full deployed system—not only the activity component state.
- [ ] Confirm data-controller/operator roles, notices, parental consent/age-assurance requirements where applicable, vendor terms and incident handling.
- [ ] Complete asset-by-asset provenance and usage-rights records.
- [ ] Complete production architecture, authentication, security, dependency/licence, backup, monitoring, incident-response and rollback review.
- [ ] Confirm that preview and production environments are separated and that no real child/family data is entered into public previews.

## 6. Release decision

All five activities remain **draft and unpublished**. PR #18 remains **open, draft and unmerged**. No production deployment, activity publication or merge is authorised.

Release requires documented safeguarding sign-off, manual accessibility results, privacy/legal and operational clearance, resolution of findings, and a separate explicit owner decision. A successful CI run or owner-confirmed content review does not waive these gates.
