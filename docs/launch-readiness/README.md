# NovaKidz — Launch Readiness Pack

**Status:** Working pack; not evidence of completed independent reviews  
**Product stage:** Stage 8 preview  
**Prepared:** 8 December 2026  
**Scope:** Five currently exposed draft activities; English, Indonesian and Arabic/RTL; no production release authorisation.

## 1. Current technical baseline

- Latest Stage 8 CI workflow: run #117 (ID `48178133176`) on commit `92d96e8` — passed.
- The earlier corrected age-copy test was also covered by run #116 (ID `48177492988`) — passed.
- Production Worker bundle build and local Worker/browser tests — passed.
- Isolated Preview 8 Worker deployment — completed.
- Cloudflare deployment confirms Preview 8 version 44 (`b244cf7a-df72-4562-9b5e-edb2401561d1`) is active at 100%; deployment `16977e39-e074-406d-a860-32792a3ca53e` completed.
- Preview 8 version 44 includes the cross-locale regression test for parent-facing prompt and age-selector disclaimers.
- Preview routes:
  - Platform: https://preview-8.novakidz55.workers.dev/en/platform
  - Learning Room: https://preview-8.novakidz55.workers.dev/en/play

This establishes a successful preview build and deployment, not production readiness, independent child-safety approval, WCAG conformance, legal compliance or educator endorsement.

## 2. Five-activity educator review

Review each activity separately. Reviewers should have relevant early-childhood education, child development, speech/language, special education or curriculum expertise appropriate to the activity. Record qualifications and conflicts of interest.

| Activity | Age | Main learning intent | Specific review focus |
|---|---:|---|---|
| The Little Sound Hunt | 2–3 | Attend to a familiar sound and connect it with a picture | Adult co-play, gentle predictable sound, no requirement to speak, distinction between listening and picture-naming alternative |
| Count the Fruit | 3–4 | One-to-one correspondence when counting three pictured apples | Age-appropriate number concept, clear item spacing, no precision dragging, non-punitive feedback |
| Imagine a Garden | 4–5 | Open-ended creative expression | Genuine openness, no single expected answer, child agency, optional offline drawing/materials |
| From Seed to Plant | 4–5 | Notice visible changes in a still-picture plant-growth sequence | Scientific accuracy, avoid overstating causal understanding, no handling of loose seeds or small parts |
| A Kindness Moment | 3–5 | Consider possible feelings and caring responses | Multiple valid interpretations, no forced disclosure, no responsibility placed on child to solve others' feelings, safe trusted-adult framing |

### Reviewer record — duplicate for each activity

- Activity title / ID / version:
- Reviewer name and role:
- Relevant qualifications and experience:
- Date and review environment/device:
- Learning objective: Is it clear, developmentally appropriate and observable?
- Age fit: Too easy, appropriate, too difficult, or mixed?
- Instructions: Understandable to a child with adult support?
- Adult role: Clear, realistic and appropriately bounded?
- Feedback: Encouraging, non-shaming and non-competitive?
- Inclusion: Can children participate through speech, gesture, gaze, pointing, assisted selection or observation where appropriate?
- Risks or unintended interpretations:
- Required changes (severity, exact wording/element, owner):
- Recommendation: Approve / approve after changes / reject for this release.
- Reviewer signature and date:

**Release rule:** no activity is approved based solely on this template. Keep all activities unpublished until an appropriately qualified reviewer has completed and signed the record and all critical findings are closed.

## 3. Child safeguarding review

A suitably qualified child-safeguarding reviewer must complete and sign this assessment. The checklist is a starting point, not a substitute for a jurisdiction-specific safeguarding policy.

### Product and interaction risks
- [ ] Adult involvement and supervision expectations are clear at entry and within each activity.
- [ ] No activity asks a child to disclose secrets, contact strangers, share personal information, or keep an interaction from a caregiver.
- [ ] No manipulative streaks, countdowns, rewards for prolonged use, public rankings or pressure to continue.
- [ ] Every activity can be paused or exited without penalty.
- [ ] Social-emotional prompts do not make children responsible for fixing another person's feelings or intervening in unsafe situations.
- [ ] Offline materials and actions are age-appropriate, checked by an adult and free from choking, sharp, toxic, hot or other foreseeable hazards.
- [ ] Audio, motion, flashing, animation and sensory effects are gentle, predictable, controllable and avoidable.
- [ ] No child-generated content is uploaded, publicly shared or stored unless separately assessed and explicitly approved.
- [ ] No direct messaging, stranger contact, user-generated public profiles or unmoderated community features are present in this release.
- [ ] Escalation route exists for a safeguarding concern, harmful content report or suspected incident.

### Governance and operations
- [ ] Named safeguarding lead and deputy are appointed.
- [ ] Written safeguarding policy, staff/contractor code of conduct and incident response procedure are approved.
- [ ] Staff/contractor access is least-privilege and appropriate background checks are considered where lawful and relevant.
- [ ] Clear process exists for receiving, recording, escalating and responding to concerns.
- [ ] Emergency contacts and referral pathways are verified for each launch jurisdiction.
- [ ] Reviewer records residual risks and signs a release recommendation.

**Reviewer / credentials / date / version assessed:**  
**Findings and remediation references:**  
**Residual risk decision:**  
**Signed recommendation:** Approve / approve with conditions / do not approve.

## 4. Accessibility verification plan

Automated browser checks are useful but do not establish WCAG conformance. Test the actual preview with representative assistive technologies and devices.

### Manual test matrix
- [ ] Keyboard-only: all controls reachable, logical order, visible focus, no keyboard trap.
- [ ] Screen reader: meaningful page titles, headings, control names, instructions, status and feedback announcements.
- [ ] Zoom and reflow: 200% and 400% where applicable; no loss of content or functionality at narrow widths.
- [ ] Contrast: text, controls, focus indicators and meaningful graphics meet the chosen WCAG 2.2 AA criteria.
- [ ] Touch: targets are comfortably operable; no interaction depends on fine motor precision.
- [ ] Motion and sensory: reduced-motion preferences respected; no unexpected sound, flashing or autoplay.
- [ ] Cognitive accessibility: plain language, consistent navigation, short instructions, predictable feedback and adequate response time.
- [ ] Arabic: right-to-left reading order, punctuation, mixed numerals and alignment verified in real content.
- [ ] Language changes: correct document language and pronunciation behavior for English, Indonesian and Arabic.
- [ ] Alternatives: images have appropriate text alternatives; decorative images are ignored by assistive tech; non-text cues have text equivalents.
- [ ] Error and completion states are understandable without relying on colour alone.

### Suggested test coverage
Record exact OS, browser, device, assistive technology and version. Include at minimum:
- Desktop: Windows + Chrome/Edge + NVDA; macOS + Safari + VoiceOver.
- Mobile: iOS Safari + VoiceOver; Android Chrome + TalkBack.
- Tablet/small viewport: touch, orientation and reflow.
- Languages: en, id, ar across platform and learning-room routes.

For each defect record: page/route, locale, device/AT, reproduction steps, expected result, actual result, severity, owner, fix commit and retest result.

**Accessibility reviewer / experience / date / scope / findings / sign-off:**  
Do not describe the product as WCAG-certified unless a competent assessment supports that claim.

## 5. Language and RTL review

English, Indonesian and Arabic are distinct review streams. Machine translation or a fluent general reviewer alone is not enough for child-facing educational language.

For every exposed activity and shared interface string:
- [ ] Meaning and learning objective preserved, not merely literal wording.
- [ ] Vocabulary natural for the target age and local context.
- [ ] Adult guidance is clear and culturally appropriate.
- [ ] Instructions remain short, warm and non-coercive.
- [ ] No unintended shame, stereotypes, religious/cultural assumptions or ambiguous safety directions.
- [ ] Numerals, punctuation, pluralisation and age labels are correct.
- [ ] Arabic text is reviewed by a native/qualified Arabic editor; RTL layout, mixed-direction text, punctuation and controls tested.
- [ ] Indonesian is reviewed by a native/qualified Indonesian editor; register is suitable for caregivers and young children.
- [ ] UI truncation, wrapping, buttons, cards and reading order checked on phone and desktop.

### Language sign-off record
Locale / reviewer / native or professional qualification / activities and strings covered / date / issues / corrections commit / retest / approval.

**Do not mark a locale approved until every exposed child-facing string and activity has been reviewed.** The Activity Explorer already contains draft English, Indonesian and Arabic strings for the five activities. However, the activity catalogue metadata still marks Indonesian and Arabic translations as “not-started”, and all review states remain draft. Reconcile the metadata with the implemented copy, then complete independent native/qualified review and sign-off. Existing strings are not evidence of linguistic approval.

## 6. Media provenance and rights register

The five Stage 8 exposed activities currently have no activity-level media entries in the catalogue. This is not proof that the entire website contains no third-party assets. Audit every image, icon, font, illustration, sound, video, template and other bundled asset in the full product.

### Preliminary source-level asset observations

A limited inspection of the current Stage 8 app files found:
- The Learning Room, Activity Explorer and environment shell use text, Unicode/emoji symbols and CSS-drawn interface elements; no explicit image/media source references were found in those inspected components.
- The app layout contains a static locale-synchronisation script. The inspected script does not interpolate user input.
- The stylesheet references system font stacks including Nunito/Avenir, but the inspected app stylesheet and package manifest did not show a bundled font file or an external font import. Confirm the actual rendered font, language coverage (especially Arabic), and commercial licence before release; do not assume the named font is actually loaded.
- The deployed Preview 8 CSS bundle was also inspected through the live runtime: it contains no `url(...)` asset references, no `@font-face` declarations and no Google Fonts imports. The CSS names Nunito/Avenir in its font stack, but those font files are not loaded by this bundle; browsers will use available fallback fonts. Treat the visual result and Arabic glyph coverage as device-dependent until checked on representative devices.
- A live browser-rendered check of the Indonesian Learning Room at a 390 × 844 viewport confirmed the page loads with `lang="id"`, `dir="ltr"`, the Learning Room, Activity Explorer and localized age-setting disclaimer. A separate live check of the Arabic Learning Room confirmed `lang="ar"`, `dir="rtl"`, and the localized age-setting disclaimer.
- These are targeted runtime inspections, not a full asset inventory or visual/accessibility certification.
- This was not a full repository/public-site/dependency/build-output inventory. It does not clear any asset rights and does not replace the asset register below.

Create one row per asset:

| Field | Required evidence |
|---|---|
| Asset ID / file path | Stable identifier and exact repository path |
| Product use | Route, activity, screen and purpose |
| Creator / rights holder | Name or organisation |
| Source | Original file, commissioned work or exact source URL |
| Licence / contract | Licence name and copy, or signed assignment/permission |
| Scope | Commercial use, modification, web/app, territories, duration |
| Attribution | Exact required wording and placement |
| Restrictions | Model releases, trademarks, editorial-only, AI terms, sublicensing |
| Verification | Reviewer, date, evidence location |
| Decision | Cleared / replace / pending |

- [ ] Inventory assets from source, public and admin routes, dependencies and build output.
- [ ] Confirm fonts, icons and illustration packs have appropriate commercial/product licences.
- [ ] Confirm commissioned work includes written rights and any required model/guardian releases.
- [ ] Remove or replace any asset whose provenance or rights cannot be verified.
- [ ] Preserve licence copies and source evidence in a controlled project location.

**Release rule:** no unresolved rights status for assets shipped in the release.

## 7. Privacy and child-data review

This is a technical and legal review gate, not a statement that the current prototype is legally compliant.

### Current implementation boundary to verify
The prior scoped source review found no app-level analytics, browser storage, cookies, external data requests or child audio capture in the reviewed components. That scan did not cover every dependency, hosting configuration, network log, DNS/CDN service, operational access path or legal obligation. Revalidate against the exact release commit.

### Review checklist
- [ ] Confirmed initial legal-review markets: Indonesia and Sri Lanka. Global expansion is a country-by-country rollout, not a blanket worldwide clearance.
- [ ] Map the exact age ranges, intended users, caregiver role, operator entities and service flows in each market before counsel review.
- [ ] Indonesia: assess PP No. 17/2025 and its implementing Permenkomdigi No. 9/2026, both in force. The framework includes child-facing product/feature risk classification and self-assessment, parental/guardian consent requirements, a child-focused personal-data impact assessment, high-privacy defaults, age-range suitability and user-verification/design obligations. Counsel must determine the precise classification, age bands, filing/reporting steps and consent flow applicable to NovaKidz.
- [ ] Sri Lanka: assess the PDPA No. 9 of 2022 together with the Personal Data Protection (Amendment) Act No. 22 of 2025 and current commencement Gazettes. The PDPA defines a child as a person below 16. Gazette No. 2498/16 appoints 1 January 2027 for section 2, section 3, Part I and Part III to commence; this is not commencement of the entire Act. Counsel must map the provisions actually in force on the intended launch date, including territorial scope, processing grounds, controller/processor duties, child-related consent and cross-border transfers.
- [ ] Global expansion: before each additional country launch, identify the local child-protection, privacy, consent/age-assurance, consumer, accessibility, education, advertising and hosting rules; document a local legal go/no-go. Do not treat Indonesia/Sri Lanka review as global approval.
- [ ] Map every data element, source, purpose, recipient, storage location, retention period and deletion path.
- [ ] Confirm whether hosting, CDN, security logs, error monitoring, fonts, embeds or third-party scripts receive IP addresses, device data or identifiers.
- [ ] Confirm whether any child or caregiver data is collected directly or indirectly.
- [ ] Minimise collection; do not add accounts, profiling, behavioural advertising or analytics without a new privacy and child-safety assessment.
- [ ] Review caregiver consent, age assurance (if applicable), transparency and parental rights requirements for each jurisdiction.
- [ ] Review cross-border transfers, processors, contracts, security controls, retention and incident/breach obligations.
- [ ] Provide clear privacy notices for caregivers in supported languages.
- [ ] Verify data subject request and deletion workflows where applicable.
- [ ] Complete a DPIA or equivalent child-focused privacy risk assessment if required or prudent.
- [ ] Obtain written legal review from counsel qualified in the actual launch jurisdictions.

**Required decision:** list each intended launch jurisdiction and obtain a written go/no-go from qualified counsel. Do not infer compliance from the absence of user accounts.

## 7A. Initial-market legal baseline — Indonesia and Sri Lanka

This section records a preliminary regulatory map for counsel. It is not a legal opinion, compliance determination or permission to launch. Re-check official texts and commencement notices immediately before release.

### Indonesia

- **PP No. 17 of 2025** on governance of electronic systems for child protection is in force.
- **Permenkomdigi No. 9 of 2026** is in force from 6 March 2026 and implements PP 17/2025. Its scope includes minimum-age limits and age ranges, self-assessment of product suitability, child-protection design, child-user verification, risk assessment, risk profiles and supervision.
- PP 17/2025 requires covered electronic-system providers to assess child-related risks and self-assess/report product, service and feature risk profiles. It also establishes obligations including parental/guardian consent, a Personal Data Protection Impact Assessment, high-privacy defaults and clear, non-misleading information.
- The PP includes a consent distinction for children aged at least 17, involving the child's consent and notification to a parent/guardian; the detailed timing and legal effect must be checked against the implementing regulation and current official interpretation.
- The risk framework expressly considers contact with strangers, harmful/inappropriate content, child consumer exploitation, personal-data security, addiction, psychological health and physiological health.
- **NovaKidz actions before any Indonesia release:** obtain Indonesian counsel's written classification of the platform and each child-facing feature; confirm applicable minimum age/range and verification rules; complete the required child-focused impact/risk assessments and any filings; design and test a legally valid caregiver consent and refusal/withdrawal process if required; evidence privacy-high defaults; review hosting, PSE registration, processor contracts and cross-border data transfers.

Official sources:
- PP No. 17/2025 — https://jdih.komdigi.go.id/produk_hukum/view/id/965/t/peraturan%2Bpemerintah%2Bnomor%2B17%2Btahun%2B2025
- Permenkomdigi No. 9/2026 — https://jdih.komdigi.go.id/index.php/produk_hukum/view/id/1007/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B9%2Btahun%2B2026

### Sri Lanka

- The **Personal Data Protection Act, No. 9 of 2022** defines a child as a natural person below 16 years.
- The **Personal Data Protection (Amendment) Act, No. 22 of 2025** changed the commencement mechanism. Read the principal Act together with the amendment and subsequent Gazette Orders.
- **Gazette Extraordinary No. 2498/16 dated 22 July 2026** appoints **1 January 2027** for section 2, section 3, Part I (Processing of Personal Data) and Part III (Controllers and Processors) to come into operation. This is not commencement of the entire PDPA; the Data Protection Authority's current status page identifies other Parts as not yet commenced as at its latest update.
- The principal Act's special-category-data schedule provides for parent/legal-guardian consent where the data subject is a child. Counsel must determine whether any NovaKidz processing falls within that category and assess all other applicable lawful bases, transparency and safeguards; do not assume that a single consent mechanism resolves every processing obligation.
- **NovaKidz actions before any Sri Lanka release:** obtain Sri Lankan counsel's written analysis of the provisions in force on the actual launch date; confirm territorial/extraterritorial scope, controller/processor roles, lawful bases, child-specific safeguards, impact-assessment requirements, cross-border transfers, retention/deletion, breach response and regulator-facing obligations.

Official sources:
- Data Protection Authority — current implementation and commencement status: https://www.dpa.gov.lk/Background
- Personal Data Protection Act No. 9/2022: https://documents.gov.lk/view/acts/2022/3/09-2022_E.pdf
- Personal Data Protection (Amendment) Act No. 22/2025: https://www.dpa.gov.lk/acts/22-2025_E_251104_201549%20%281%29.pdf
- Gazette Extraordinary No. 2498/16: https://documents.gov.lk/api/content-file-proxy?file=%2Fextra-gazette-content%2F2498-16_E_1785745588.pdf

### Global-market rule

- Establish one conservative global product baseline: no behavioural advertising to children, no manipulative engagement mechanics, no public child profiles or messaging, minimal/no child data by default, no precise child geolocation, clear caregiver information, accessible age-appropriate experiences and no collection that is unnecessary for the learning task.
- Maintain a country-entry register. For every new market, record the relevant age definition, child-consent/age-assurance rules, lawful basis, child-design code, data localisation/cross-border transfer rules, hosting/registration requirements, advertising/consumer rules, accessibility requirements, local contact/complaint route and counsel's written release recommendation.
- Do not launch in a new country until the register is complete, required technical controls are implemented and independently checked, and qualified local counsel provides a written go/no-go.
- The current Grown-up settings control is a disclosure and local age selector only. It is not age assurance, verified parental consent, authentication or a legal access gate.

**Current decision:** Indonesia and Sri Lanka are the two initial legal-review markets. The rest of the world remains a future country-by-country expansion programme. No jurisdiction is legally cleared for launch at this stage.

---

## 8. Production operations and release controls

- [ ] Confirm production account, domain, DNS, routing and environment separation.
- [ ] Confirm secrets and credentials are not exposed to client bundles or preview environments.
- [ ] Define monitoring, alert ownership, log access and retention.
- [ ] Document incident severity, response contacts and escalation.
- [ ] Test rollback procedure and identify last known-good release.
- [ ] Confirm backups/recovery for any production data introduced later.
- [ ] Confirm security/dependency scanning and patch ownership.
- [ ] Confirm support/contact channel for caregivers and educators.
- [ ] Verify legal pages, privacy notice, terms and contact details.
- [ ] Run final regression tests against the exact release candidate.
- [ ] Record release commit, Worker version, test evidence and signed approvals.

**Release remains blocked until the owner explicitly approves production deployment and activity publication.** PR #14 must remain unmerged until separately authorised.

## 9. Stage 9 — planning proposal only

Stage 9 should strengthen NovaKidz's core promise: learning that continues beyond the screen. The next stage should not default to adding more screen time or engagement mechanics.

### Proposed priorities
**P0 — Release foundation**
- Close Stage 8 review gates and establish a repeatable content approval process.
- Add a caregiver-facing explanation of learning intent, adult role and offline extension.
- Establish quality metrics that measure learning opportunities and safe use, not minutes watched or daily streaks.

**P1 — Parent and educator support**
- Curated offline activity cards linked to each learning objective.
- Simple caregiver guidance: what to notice, how to support, when to stop.
- Educator review workspace and versioned content approval records (internal-only until privacy and access design is approved).

**P2 — Learning pathways**
- Age-appropriate, flexible pathways across language, maths, creativity, science and social-emotional learning.
- Optional, non-punitive recommendations that do not create child profiles by default.
- Accessibility and multilingual parity built into acceptance criteria.

**P3 — Expansion candidates (research first)**
- Parent/educator resource library.
- Printable/offline mission packs.
- Carefully bounded real-world discovery activities.
- Any profiles, messaging, creator content, community features, recommendation engines or data-driven personalisation require separate privacy, safeguarding, moderation and security design before consideration.

### Stage 9 success measures
- Educator-rated developmental appropriateness and clarity.
- Caregiver understanding of the offline extension.
- Accessibility defects and language parity.
- Activity completion by choice without pressure mechanics.
- Content review lead time and percentage of assets with verified rights.
- Safety incidents and time to resolution.
- Avoid optimising for raw screen time, compulsive return frequency or child data collection.

### Stage 9 approval gate
Before implementation, approve: user problem, scope, measurable outcomes, research evidence, UX flows, acceptance criteria, safeguarding assessment, privacy/data map, accessibility plan, language plan, technical architecture, dependencies, effort estimate and explicit exclusions.

---

## 10. Decision log

| Decision | Status |
|---|---|
| Stage 8 CI and preview deployment | Verified passed |
| Preview 8 version 42 active at 100% | Verified |
| Owner visual review | Owner reports preview looks okay; detailed device review not yet documented |
| Independent educator approval | Pending |
| Safeguarding sign-off | Pending |
| Accessibility sign-off | Pending |
| Independent language approvals | Pending |
| Media rights register | Pending |
| Indonesia and Sri Lanka legal mapping | Preliminary sources reviewed; qualified local counsel review and implementation pending |
| Stage 9 plan | Draft proposal in this document |
| Production deployment / activity publication | Not authorised |
| PR #14 merge | Not authorised |


## 11. Additional source-level QA — 9 December 2026

### Copy accuracy correction
The Learning Room age-unavailable message previously described unavailable age bands as having no **reviewed** activities, which could imply that activities for the currently supported ages had already been reviewed. That wording was not supported: all five exposed activity records remain draft. The message has now been corrected in English, Indonesian and Arabic to state only that activities for those age bands are not available yet. A Playwright regression test has been added for all three locales.

- Component change commit: `d69e4d30335fafb21ab77408303b0b94872c38ad`
- Initial regression test commit: `ac0580920426e31f5a7495fc796cdc2c1759692f`
- The initial regression test failed because it changed the learning-language selector but expected the route-localised Learning Room shell to change language. The test was corrected to visit `/en/play`, `/id/play` and `/ar/play` independently.
- Corrected test commit: `9e7ad28e02bb69f11d882fa994bc451209aff889`.
- Stage 8 workflow run #116 (`48177492988`) completed successfully: production Worker build, browser tests and isolated Preview 8 deployment all passed. Preview 8 version 43 was active at 100% until the subsequent version 44 deployment.
- Added a further regression test to verify, in English, Indonesian and Arabic, that the age-selector note and parent-space prompt explicitly state they are not identity verification.
- Stage 8 workflow run #117 (`48178133176`) completed successfully: production Worker build, all browser tests and isolated Preview 8 deployment passed. Preview 8 version 44 is active at 100%.
- A live browser-rendered check of the Arabic Learning Room at a 390 × 844 mobile viewport confirmed `lang="ar"`, `dir="rtl"`, the Learning Room and Activity Explorer are present, and the age-setting disclaimer is rendered. This is a targeted runtime check, not a full manual device/accessibility review.

### What source inspection confirms — and does not confirm
- The Activity Explorer contains visible English, Indonesian and Arabic strings for the five guided activities, and Playwright tests cover selected Indonesian/Arabic labels, document language/direction and an Arabic RTL interaction.
- The activity-library records still mark `en: draft`, `id: not-started`, `ar: not-started` and all educational/language/safety/accessibility review states as `draft`. These records are not yet approved translations or reviewed curriculum.
- The separate learning-objective catalogue is also English-only at the content-record level; its Indonesian and Arabic objective translations remain not started.
- Existing tests cover selected keyboard-operated interactions, mobile target dimensions and locale behavior. They do not replace manual keyboard walkthroughs, screen-reader testing, contrast measurement, zoom/reflow review or qualified accessibility assessment.
- The “Grown-up settings” age selector and the parent-space `details` prompt are ordinary interface controls. Their own copy says they are not identity verification. They are not authentication, consent capture or a reliable parental-access barrier. Do not describe them as parental verification or a secure gate.
- The Learning Room age setting is client-side preview state; it is not a child profile, persistent age record or access-control mechanism.

### Verification status
- The corrected age-copy commit passed the Stage 8 build and browser-test workflow and deployed only to Preview 8 version 43.
- The subsequent parent-prompt disclaimer test passed in workflow #117 and deployed only to Preview 8 version 44.
- A targeted live browser-rendered mobile check confirmed the Arabic Learning Room's document language/direction and core learning content. Full manual visual review on representative devices and qualified assistive-technology review remain outstanding.
- Production remains out of scope.


## 12. Reviewer mobilisation plan — 9 December 2026

This section converts the outstanding independent reviews into assignable work. It does not record approvals or imply that reviewers have been appointed.

### Minimum reviewer roles

| Workstream | Required reviewer profile | Required output |
|---|---|---|
| Educational content | Early-childhood educator/curriculum specialist with experience in ages 2–5 | Five completed activity records, one per activity, with qualifications and signed release recommendation |
| Child safeguarding | Practitioner with child-protection/safeguarding assessment experience | Signed product-level safeguarding assessment, residual-risk register and escalation recommendations |
| Accessibility | Accessibility specialist experienced with WCAG 2.2 AA and assistive technology | Device/AT test matrix, reproducible defect log, retest evidence and scoped conformance recommendation |
| English | Professional editor experienced in early-childhood learning content | Approved English activity and interface copy register |
| Indonesian | Native or professionally qualified Indonesian editor with child-facing content experience | Approved Indonesian activity and interface copy register |
| Arabic | Native or professionally qualified Arabic editor with child-facing content and RTL experience | Approved Arabic activity and interface copy register, including RTL/device findings |
| Asset rights | Project owner or qualified rights/licensing reviewer | Complete asset inventory with documentary evidence and a cleared/replaced/pending decision for every shipped asset |
| Indonesia legal | Indonesian-qualified counsel with digital/child privacy expertise | Written product/feature classification, obligations map and launch go/no-go |
| Sri Lanka legal | Sri Lankan-qualified counsel with data protection/child protection expertise | Written commencement-date analysis, obligations map and launch go/no-go |

### Review packet contents

Provide every reviewer with:
- The exact preview URL and release candidate identifier being assessed.
- The five activity descriptions and the relevant route/locale.
- The scope and exclusions of the review; do not ask reviewers to certify areas outside their expertise.
- The matching blank record/checklist from Sections 2–7.
- A clear method to report critical, major and minor findings.
- A request to identify qualifications, conflicts of interest, date, devices/tools used and the exact version assessed.

### Evidence and closure rules

1. Create one evidence record per reviewer and per required activity/locale where applicable.
2. Link each finding to a route, activity, locale, version and reproducible step.
3. Assign an owner and severity to every finding; do not close a finding without retest evidence.
4. Keep critical safeguarding, privacy, legal, accessibility and rights findings as release blockers until resolved and independently verified.
5. Record conditional approvals with explicit conditions, owners and deadlines; a conditional approval is not a clean sign-off.
6. Re-run the relevant regression suite against the final release candidate after changes.
7. The owner makes the final release decision only after all required evidence is present. No reviewer template, CI result or preview deployment substitutes for that decision.

### Suggested review sequence

- **First:** owner checks Preview 8 v44 on desktop and mobile and records visible defects; this establishes the review baseline, not approval.
- **In parallel:** assign educator, safeguarding, language and legal reviewers using the role profiles above.
- **Next:** complete the full repository, public-site, dependency and production-build asset/font inventory; provide the register to the rights reviewer.
- **Then:** accessibility specialist tests the corrected candidate on representative desktop/mobile assistive technology and all three locales.
- **Finally:** resolve findings, retest, collect written legal go/no-go decisions for Indonesia and Sri Lanka, and present the complete evidence pack for the owner's explicit release decision.

No reviewer identities or approvals are entered here because none have been independently confirmed.


## 13. Initial repository asset and external-service inventory — 9 December 2026

### Scope and method

A targeted source inspection was completed against the Stage 8 branch. It covered the root `index.html`, root `README.md`, `functions/api/latest-video.js`, `content/home.json`, the Stage 8 app layout/stylesheet and the Learning Room/activity components. The root HTML is the active static homepage according to the repository README; the vinext app is a separate Stage 8 product preview.

This was a source-level pass over known files, not a complete Git tree enumeration, public-route crawl, binary-file metadata review, dependency licence audit or deployed build-output inventory. Files and assets not in the inspected paths remain unverified. The findings below are therefore a working register, not a rights clearance.

### Assets identified in the active static website

| Asset / source | Observed use | Provenance / rights status | Required action |
|---|---|---|---|
| `assets/nova-star-logo.svg` | Site identity/logo asset referenced by the root page | Repository file confirmed; creator, assignment and licence not evidenced in inspected files | Record creator/rights holder and written ownership or licence evidence |
| `assets/nova-mascot.png` | Mascot image used in the root page | Repository file confirmed (PNG); creator, source file, assignment and licence not evidenced | Record creator and commercial web/app rights; verify any third-party/AI source terms |
| `assets/og-card.svg` | Open Graph/social preview image referenced in page metadata | Repository file confirmed; vector contains embedded star artwork and text; creator/rights evidence not located | Confirm the artwork is internally authored or covered by written rights |
| Inline JPEG data URI in root `index.html` | Hero/banner image; embedded directly in HTML rather than stored as a separate file | Image is present (approximately 175 KB decoded from base64); source, creator, releases and licence are unknown from source inspection | Extract a controlled evidence copy, identify the original creator/source and document rights or replace |
| Google Fonts stylesheet | Root page requests Nunito and Noto Naskh Arabic from `fonts.googleapis.com` | External font delivery confirmed in HTML; exact loaded font files/versions and applicable licence/attribution obligations not captured in this pass | Confirm Google Fonts family licences and deployed font responses; assess third-party request/privacy implications |
| Four fixed YouTube thumbnails | Root page references `i.ytimg.com` thumbnail JPGs for curated videos | Platform-hosted thumbnails; no separate permission/licence evidence in repository | Confirm the videos/channel are authorised for embedding and document platform terms and content suitability |
| Dynamic latest-video thumbnail | `functions/api/latest-video.js` constructs a thumbnail URL from the latest public YouTube feed entry | External YouTube feed and thumbnail service confirmed; content is not a locally controlled static asset | Review the feed, thumbnail, title and video moderation/suitability process; record third-party dependency |
| YouTube video embeds | Root page constructs player embeds using `www.youtube-nocookie.com/embed/` | External video delivery confirmed in source; exact current video set and privacy behavior need live testing | Review embed privacy behavior, consent/transparency and child-directed content suitability |

### Stage 8 application observations

- The inspected Learning Room, Activity Explorer and environment shell components contain no explicit image, audio or video source references.
- The inspected Stage 8 stylesheet uses a system stack including `ui-rounded`, `Avenir Next`, `Avenir` and `Segoe UI`; it does not declare `@font-face` or import an external font. The actual font and Arabic glyph fallback remain dependent on the visitor's device.
- The live Preview 8 CSS inspection recorded in Section 6 found no `url(...)`, `@font-face` or Google Fonts import in that deployed app CSS bundle. This does not describe the separate root static website, which does request Google Fonts.
- The Stage 8 catalogue defines media metadata fields, but the five exposed activities have no activity-level media entries. This does not clear other product assets.

### External service and privacy implications to carry into review

- The root homepage requests Google Fonts directly from Google's font service.
- The latest-video function fetches the public YouTube Atom feed server-side; the page then requests YouTube-hosted thumbnails and opens YouTube embeds.
- These integrations are not evidence of behavioural analytics, but they are third-party network dependencies and must be included in the privacy/data-flow review. Confirm what request metadata is disclosed, whether any consent or notice is required, and whether a local/self-hosted alternative is appropriate for a child-facing service.
- The inline hero image and repository image files should be tracked as first-party shipped assets even though the original source files/rights are not documented in the inspected source.

### Current disposition

- **Identified:** at least three named repository image/vector assets, one inline JPEG, one Google Fonts stylesheet, four fixed YouTube thumbnail URLs, dynamic YouTube feed/thumbnail behavior and YouTube video embeds.
- **Rights cleared:** none of these items is marked cleared by this inspection. This means evidence has not yet been collected; it does not mean the assets are necessarily unlicensed.
- **Still required:** enumerate the complete repository tree and all static/build output assets; inspect every route and dependency asset; obtain source/licence/assignment evidence; confirm font family files and licences; check YouTube content rights and child suitability; record third-party data flows; replace anything whose rights or suitability cannot be verified.
- **Release rule:** keep the asset-rights gate open until every asset actually shipped in the selected release has an evidence-backed decision.

## 14. Initial dependency and licence metadata inventory — 9 December 2026

### Scope

The Stage 8 application has its own package manifest and lockfile at `poc/nextjs-vinext/package.json` and `poc/nextjs-vinext/package-lock.json`. The root README states that the separate static homepage has no package manifest or build step. This section records a lockfile metadata inspection only; it is not a software-composition analysis, legal licence opinion, vulnerability scan or confirmation of the final deployed dependency set.

### Lockfile observations

- Lockfile format: npm lockfile version 3.
- Package records inspected: 341 non-root package entries.
- Every inspected package record includes a `license` metadata field.
- Licence metadata counts by exact declared expression: MIT (206); Apache-2.0 (61); LGPL-3.0-or-later (30); MPL-2.0 (15); ISC (6); BSD-3-Clause (4); MIT OR Apache-2.0 (2); Apache-2.0 AND LGPL-3.0-or-later AND MIT (3); Apache-2.0 AND LGPL-3.0-or-later (9); CC0-1.0 (1); CC-BY-4.0 (1); BlueOak-1.0.0 (1); BSD-2-Clause (1); 0BSD (1).
- The LGPL and compound licence entries are concentrated in `@img/sharp-*` / `sharp-libvips` platform packages, including nested copies. Their presence in the lockfile does not establish that each platform package is installed in or shipped with the production Worker. The actual dependency graph, build output and distribution obligations must be reviewed.
- The lockfile records package versions, registry tarball URLs, integrity hashes and declared licence expressions. It does not include the full text of each licence or prove that upstream metadata is accurate.
- No `.github/dependabot.yml` or root `SECURITY.md` was found at those exact paths in this repository ref. This does not rule out other security workflows or hosting-provider controls.

### Required follow-up

- [ ] Generate a software bill of materials (SBOM) from the exact release commit and production build, including direct/transitive dependencies and platform-specific optional packages.
- [ ] Review the LGPL and compound licence packages with counsel or a qualified open-source compliance reviewer; determine whether they are build-only, optional, dynamically linked or distributed.
- [ ] Preserve full licence texts and required notices for all dependencies actually shipped.
- [ ] Run a current vulnerability scan against the exact lockfile and deployed dependency graph; triage severity, exploitability and available fixes.
- [ ] Confirm automated dependency update and security advisory ownership; decide whether to add Dependabot or an equivalent monitored process.
- [ ] Record tool, database/update date, exact commit, findings, exceptions, remediation and reviewer sign-off.

**Disposition:** preliminary lockfile metadata inventory completed; dependency licence compliance and vulnerability status remain unverified. Do not describe dependencies as fully audited or security-cleared.


## 15. Additional technical review records — 9 December 2026

The following source-level reviews were added to this pack. They are working evidence and do not constitute independent approvals or launch clearance.

- [Language and RTL source audit](LANGUAGE_RTL_SOURCE_AUDIT.md) — locale structure, translation coverage, Arabic copy correction, RTL and native-review requirements.
- [Asset rights and third-party source inventory](ASSET_RIGHTS_SOURCE_INVENTORY.md) — complete tracked-tree enumeration for the inspected commit, visual asset list, Google Fonts and YouTube dependencies; rights clearance remains pending.
- [Privacy and child-safety regulatory pre-review](PRIVACY_CHILD_SAFETY_REGULATORY_PRE_REVIEW.md) — Indonesia and Sri Lanka official-source map. Highlights the critical Indonesia minimum-age issue: current NovaKidz scope includes ages below three, while the current Indonesian implementing regulation specifies a minimum age of three. Qualified Indonesian counsel must decide the market-specific product response before launch.
- [Technical privacy and data-flow source map](TECHNICAL_PRIVACY_DATA_FLOW_MAP.md) — distinguishes the static homepage's language localStorage and Google/YouTube requests from the Stage 8 app's in-memory interactions.
- [Production operations and security pre-review](PRODUCTION_OPERATIONS_SECURITY_PRE_REVIEW.md) — environment separation, preview exposure, workflow safeguards, security scanning, SBOM, monitoring, incident response and rollback gaps.

**Current boundary:** Stage 8 owner preview review is approved. Educator approval is owner-reported but supporting signed evidence remains to be attached. Child-safeguarding sign-off is deferred to final review. Accessibility and native language reviews remain pending. Asset rights, market legal clearance and production operations/security gates remain open. No production deployment, PR merge or activity publication is authorised.
