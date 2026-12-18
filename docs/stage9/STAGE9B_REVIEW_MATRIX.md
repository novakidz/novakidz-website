# Stage 9B — Content, language and accessibility review matrix

**Release state:** Draft / not approved / not published  
**Content baseline:** Stage 9B caregiver-guide content on `stage9b/continue-beyond-screen`; translation-review note recorded in commit `771bf2e6736993db48f084be59dc006bb436fbdb`.  
**Engineering checkpoint:** Owner-reported successful build and full Chromium Playwright suite on 10 Dec 2026, commit `1208229e8c9a75ce3d835138494571765fbc7371`, workflow [#48388836479](https://github.com/novakidz/novakidz-website/actions/runs/48388836479).  
**Current review baseline (18 Dec 2026):** [RC1](RC1_REVIEW_BASELINE.md), application commit `6163d64497669d166513af660ae79fec373278a6`; post-merge CI run [50255824251](https://github.com/novakidz/novakidz-website/actions/runs/50255824251) passed 113/113. The baseline and checkpoint lines above are historical.  
**Rule:** Engineering CI, owner confirmation and human release approvals are separate evidence. Nothing in this matrix authorises publication, merge or production deployment.

## 1. Owner-reported reviews — current content baseline

The following checks were reported by the project owner on 10 Dec 2026:

- **Educator review:** the owner reported on 10 Dec that the five activities had been reviewed by the owner's first cousin (reported by the owner as an educator; corrected 18 Dec 2026, previously recorded as "sister"); written, version-tied evidence is pending.
- **Language and meaning check:** the owner reported on 10 Dec that they checked all five activities in EN/ID/AR; this was not an independent language review. Written, version-tied evidence is pending.
- These are owner-reported checks, not independently evidenced approvals. Reviewer identity and qualifications, exact content versions, findings and dated sign-off records remain to be documented.
- Any material content or translation change requires the affected review to be repeated.

| Activity | Age band | Educator review | EN / ID / AR language review | Independent safeguarding |
|---|---:|---|---|---|
| The Little Sound Hunt | 2–3 | Owner-reported 10 Dec; written, version-tied evidence pending | Owner-reported 10 Dec; written, version-tied evidence pending | Pending |
| Count the Fruit | 3–4 | Owner-reported 10 Dec; written, version-tied evidence pending | Owner-reported 10 Dec; written, version-tied evidence pending | Pending |
| Imagine a Garden | 4–5 | Owner-reported 10 Dec; written, version-tied evidence pending | Owner-reported 10 Dec; written, version-tied evidence pending | Pending |
| From Seed to Plant | 4–5 | Owner-reported 10 Dec; written, version-tied evidence pending | Owner-reported 10 Dec; written, version-tied evidence pending | Pending |
| A Kindness Moment | 3–5 | Owner-reported 10 Dec; written, version-tied evidence pending | Owner-reported 10 Dec; written, version-tied evidence pending | Pending |

## 2. Review evidence still to record

For auditability, add one row per activity for the educator review and one row per activity/locale for the language review. Do not backdate or infer missing information. The authoritative register for gate evidence is `docs/foundation/14-stage8h-gate-evidence-ledger.md`.

| Activity | Review type | Reviewer identity / role | Date | Content version or commit | Findings / corrections | Final decision |
|---|---|---|---|---|---|---|
| The Little Sound Hunt | Educator | Owner's first cousin (reported educator); name not recorded | Owner-reported 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-reported 10 Dec; written, version-tied evidence pending |
| Count the Fruit | Educator | Owner's first cousin (reported educator); name not recorded | Owner-reported 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-reported 10 Dec; written, version-tied evidence pending |
| Imagine a Garden | Educator | Owner's first cousin (reported educator); name not recorded | Owner-reported 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-reported 10 Dec; written, version-tied evidence pending |
| From Seed to Plant | Educator | Owner's first cousin (reported educator); name not recorded | Owner-reported 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-reported 10 Dec; written, version-tied evidence pending |
| A Kindness Moment | Educator | Owner's first cousin (reported educator); name not recorded | Owner-reported 10 Dec 2026; exact session date not recorded | Record exact reviewed version | Not recorded | Owner-reported 10 Dec; written, version-tied evidence pending |

Language and meaning check: owner-reported on 10 Dec 2026 for EN, ID and AR; it was not an independent language review. The per-activity/per-locale review log (reviewer, qualifications, date, exact version and findings) remains pending.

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
- [ ] Clear or reject the framework storage exception below.

**Framework storage exception. Owner-approved 18 Dec 2026, conditional; NOT cleared for release.** NovaKidz code uses no browser storage. The vinext 1.4.7 framework (verified at source tag `vinext@1.4.7`) uses tab-scoped `sessionStorage` for two reload-loop guards:

- `__vinext_rsc_initial_reload__`: removed on every successful page load. It is set only when the first page-data request fails. The value is the page path plus query string (for example `/en/play`). It is cleared on the next successful load or after the single retry.
- `__vinext_hard_navigation_target__`: removed on every successful page load. It is set only when the framework falls back to a full-page navigation. The value is the full target URL, including query string and fragment.

NovaKidz builds no URLs with query strings, and no child input reaches the URL. However, a visitor's arrival link could carry query parameters (for example campaign tags), and on those error paths they would be held in that tab's `sessionStorage`. The mechanism does not send them anywhere, and they are normally cleared when the tab closes. vinext's Pages Router shim (`next/router`) also contains `sessionStorage` scroll-restoration code (`__next`, `__next_scroll_*`). NovaKidz does not import `next/router`, and the runtime probes observed no such calls. There is no localStorage, cookie, cookieStore or IndexedDB use. CI enforces these limits (`child-first-activities` and `framework-storage` tests) and pins vinext 1.4.7, so an upgrade forces re-review. Privacy/legal clearance is required. Do not describe the app as using zero browser storage.

- [ ] Confirm data-controller/operator roles, notices, parental consent/age-assurance requirements where applicable, vendor terms and incident handling.
- [ ] Complete asset-by-asset provenance and usage-rights records.
- [ ] Complete production architecture, authentication, security, dependency/licence, backup, monitoring, incident-response and rollback review.
- [ ] Confirm that preview and production environments are separated and that no real child/family data is entered into public previews.

## 6. Release decision

All five activities remain **draft and unpublished**. PR #18 (Stage 9B into Stage 8) remains **open, draft and unmerged**. PR #28 (child-first remediation into Stage 9B) is **draft and unmerged**. No production deployment, activity publication or merge is authorised.

Release requires documented safeguarding sign-off, manual accessibility results, privacy/legal and operational clearance, resolution of findings, and a separate explicit owner decision. A successful CI run or owner-confirmed content review does not waive these gates.
