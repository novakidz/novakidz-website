# Stage 8H — Human Review Forms and Evidence Templates

**Status:** Prepared for independent review; no review has been performed or approved by this document.  
**Current release candidate (18 Dec 2026):** RC1, application commit `6163d64497669d166513af660ae79fec373278a6`. Baseline, access and status: [`docs/stage9/RC1_REVIEW_BASELINE.md`](../stage9/RC1_REVIEW_BASELINE.md).  
**Review preview:** https://educator-preview.novakidz.pages.dev (Cloudflare Access login with your own email).  
**Scope:** Five draft activities for ages 2–5, English / Indonesian / Arabic.  
*Historical:* these forms were first prepared for `stage8/educational-content-foundation` (PR #14) and the `preview-8` Worker, which was taken offline on 17 Dec 2026. Do not use that address.

## 1. Review control sheet

Complete this sheet separately for every review. Do not combine reviewers' opinions into a single anonymous approval.

| Field | Record |
|---|---|
| Review type | Educator / Safeguarding / Accessibility / Localization (Indonesian / Arabic) / Media rights |
| Reviewer name | |
| Role and organisation (if consented) | |
| Relevant qualifications / experience | |
| Independence and conflicts of interest | |
| Review date and time (with timezone) | |
| Preview URL | |
| Preview deployment ID (Cloudflare Pages) | |
| Application commit reviewed | |
| Browser, OS and device(s) | |
| Activities / routes reviewed | |
| Evidence references (notes, screenshots, test output) | |
| Overall decision | Approve within stated scope / Approve with conditions / Changes required / Unable to assess |
| Conditions and unresolved risks | |
| Reviewer confirmation | |

A review is valid only for the content and deployment actually inspected. If the content, interaction, assets or safeguarding controls change materially, identify which findings need retesting.

## 2. Educator activity-by-activity sign-off

Reviewer should be qualified and experienced in early-years education/development for ages 2–5. Verify and record qualifications; do not infer them from job title.

For each activity, mark **Suitable / Suitable with changes / Not suitable / Not assessed** and explain the decision.

| Activity | Age band | Review decision | Learning and developmental rationale | Required changes / conditions |
|---|---|---|---|---|
| The Little Sound Hunt | 2–3 | | Listening and sound-picture matching; instruction clarity; participation alternatives; audio appropriateness | |
| Count the Fruit | 3–4 | | One-to-one correspondence; quantity and counting progression; response flexibility | |
| Imagine a Garden | 4–5 | | Open-ended creativity; child agency; feedback; non-verbal participation | |
| From Seed to Plant | 4–5 | | Scientific accuracy; observation vs causal claims; age-appropriate sequencing; screen necessity | |
| A Kindness Moment | 3–4 and 4–5 | | Emotional safety; multiple valid responses; no forced disclosure or responsibility to fix others' emotions | |

Additional educator checks:
- Are instructions understandable when read independently or with ordinary caregiver support appropriate to the age?
- Can a child participate without being shamed, ranked, timed or labelled as failing?
- Are there meaningful alternatives for children who do not want to speak, listen to audio or select a particular answer?
- Is the intended learning objective observable and realistically supported by the activity?
- Are age-band differences and developmental variability acknowledged?
- Does any feedback accidentally imply a single correct emotional response or make unsupported developmental claims?

**Educator's summary:**  
Strengths:  
Concerns:  
Required revisions:  
Conditions for use:  
Explicit decision for each activity:  

## 3. Independent safeguarding review

This is a focused product-safeguarding review, not a legal compliance certification. Reviewer should have demonstrable child-safeguarding / child-online-safety expertise and independence from the product team.

Review the deployed experience and relevant implementation/configuration. Record evidence for each item.

| Area | Questions / expected control | Finding and evidence |
|---|---|---|
| Data minimisation | Does the experience avoid collecting child names, contact details, precise location, photos, voice recordings or other child data? Are any hidden requests or logs present? | |
| Accounts and identity | Are child accounts, profiles, tracking and age assurance absent as represented? Is the parent-selected age control clearly not identity verification or consent? | |
| Audio and media | Is sound activity caregiver-generated? Can children record/upload audio? Are external embeds, trackers or unexpected third-party requests present? | |
| Emotional safety | Does A Kindness Moment avoid coercive disclosure, diagnosis, blame or making the child responsible for another person's feelings? Is trusted-adult support available? | |
| Physical safety | Does From Seed to Plant avoid directing young children to handle loose seeds, small parts, chemicals or tools without adult supervision? Are material boundaries clear? | |
| Content and language | Are instructions, images, examples and feedback free from harmful stereotypes, frightening content, manipulative prompts or inappropriate advertising? | |
| Parent/caregiver role | Are adult guidance and boundaries understandable without implying that the interface can verify adult status? | |
| External exposure | Are preview access, sharing, public indexing and data exposure appropriate for a private review environment? | |
| Failure and escalation | Are unsafe content, unexpected data collection, security issues or harmful interaction paths documented with an owner and remediation path? | |

Safeguarding outcome:
- Critical/high risks found:
- Other risks and mitigations:
- Required changes before any child-facing release:
- Retest required:
- Reviewer decision and scope:
- Explicit statement of limitations / areas not assessed:

**Stop rule:** Any unexpected child-data collection, recording/upload capability, unsafe external sharing, or materially harmful interaction is a release blocker until investigated, corrected and retested. Do not conduct child testing as part of this review.

## 4. Accessibility review

Automated browser tests are supporting evidence only. They do not establish WCAG conformance. Use a qualified accessibility reviewer and record the standard/version and scope they actually assess (for example, WCAG 2.2 AA, if that is the agreed target).

| Area | Review method | Finding / evidence |
|---|---|---|
| Keyboard | Complete all flows using keyboard only; verify visible focus, logical order, no traps and usable controls | |
| Screen reader | Test representative flows with named screen reader and browser/OS combinations; headings, names, roles, states, instructions and feedback | |
| Zoom / reflow | Inspect at 200% zoom and narrow viewport; no loss of content or functionality, unintended horizontal scrolling | |
| Contrast | Measure text, controls, focus indicators and meaningful graphics; record ratios and applicable criteria | |
| Touch / motor | Check target size, spacing, gestures, timing and alternatives to fine motor interaction | |
| Cognitive / language | Plain instructions, consistent navigation, predictable feedback, no unnecessary memory burden | |
| Audio / sensory | Audio is not the only way to receive information; volume, repetition and non-audio alternatives are considered | |
| Arabic RTL | Directionality, reading order, alignment, mixed-direction content and focus sequence | |
| Indonesian / English | Text expansion, wrapping, labels, instructions and accessible names | |
| Error and status messages | Announced appropriately, understandable, recoverable and not dependent on colour alone | |

Record:
- Standard and version assessed:
- Assistive technology, browser, OS and version:
- Devices and viewport sizes:
- Pages, routes and activities tested:
- Success criteria tested and results:
- Defects with severity, reproduction steps and evidence:
- Criteria not tested / limitations:
- Reviewer decision:
- Retest results and date:

## 5. Finding and remediation register

| ID | Review type | Location / activity | Severity | Reproduction and evidence | Required correction | Owner | Status | Retest evidence |
|---|---|---|---|---|---|---|---|---|
| R-001 | | | | | | | Open | |
| R-002 | | | | | | | Open | |
| R-003 | | | | | | | Open | |

Severity guidance:
- **Critical:** credible risk of serious harm, sensitive child-data exposure, or release boundary failure. Stop release.
- **High:** substantial safety, privacy, access or core usability barrier. Resolve before release.
- **Medium:** material issue with a reasonable workaround. Resolve or document an explicitly accepted mitigation before release.
- **Low:** minor issue that does not materially block safe use. Track and schedule.

Do not downgrade severity solely to meet a schedule. Every fix must be retested against the original reproduction steps.

## 6. Release-gate closure record

A gate may be marked **Closed** only when the evidence is linked and reviewed, findings are resolved or explicitly accepted by the authorised owner with rationale, and required retesting is complete.

| Gate | Required evidence | Status | Evidence link / record | Owner decision and date |
|---|---|---|---|---|
| Educator | Verified reviewer qualifications; activity-specific decisions; version-bound findings; remediation and retest | Open | | |
| Safeguarding | Independent documented review; risks and mitigations; remediation and retest | Open | | |
| Accessibility | Defined standard/scope; AT and device results; defects and retest; limitations | Open | | |
| Localization | Independent language and RTL review where needed for launch claims | Open | | |
| Media rights | Asset-level source, licence/permission, permitted use and attribution record | Open | | |
| Owner review | Owner's desktop/PC review and final review of exact release candidate | Open | | |
| Release authorization | Explicit owner approval to merge, publish and/or deploy; scope and date recorded | Open | | |

## 7. Invitation message templates

### Educator
Subject: Independent review request — NovaKidz early-years activities (ages 2–5)

Hello,

I'm seeking an independent review of five draft digital learning activities designed for children aged 2–5. The review should assess age suitability, learning objectives, play-based design, clarity, inclusion and emotional safety.

The review is limited to an isolated preview environment. No child testing or child/family data collection is requested. I would appreciate written, activity-by-activity findings, your relevant qualifications/experience, any conflicts of interest, and a clear decision with recommended changes.

I can share the review pack and arrange a walkthrough. The activities remain unpublished drafts; this request is not an endorsement or request for public promotion.

Thank you.

### Safeguarding specialist
Subject: Independent child-safeguarding review request — NovaKidz prototype

Hello,

I'm seeking an independent product-safeguarding review of an isolated prototype containing five early-years learning activities for ages 2–5. The review should focus on child-data minimisation, privacy, audio/media behaviour, emotional safety, physical-material guidance, caregiver boundaries and preview exposure.

No child testing or collection of child/family information is requested. Please provide documented findings, severity, required mitigations, scope limitations and retest requirements, together with your relevant expertise and any conflicts of interest.

The prototype remains unpublished and is not authorised for production release.

Thank you.

### Accessibility specialist
Subject: Independent accessibility assessment request — NovaKidz learning prototype

Hello,

I'm seeking an independent accessibility assessment of an isolated web prototype for early-years learning. The scope includes keyboard access, screen-reader use, zoom/reflow, contrast, touch interaction, sensory alternatives, and English, Indonesian and Arabic RTL flows.

Please identify the standard/version and assistive technology/browser/device combinations used, criteria tested, defects with reproducible evidence, areas not assessed, and retest results. Automated browser tests are available as supporting evidence but are not being represented as certification.

The prototype remains unpublished and no production release is authorised.

Thank you.

### Language reviewer (Indonesian or Arabic)
Subject: Independent language review request — NovaKidz early-years activities (Indonesian / Arabic)

Hello,

I'm seeking an independent review of the Indonesian [or Arabic] text and spoken narration in five draft learning activities for children aged 2–5. Please check that the wording is natural, age-appropriate and accurate. Please also check that the narration (the device's built-in voice) is understandable and, for Arabic, that the right-to-left layout reads correctly. Please also confirm whether the word used for "frustrated" (Indonesian "Kesal", Arabic "منزعج") reads as *frustrated* rather than *angry*.

The review uses a protected preview. No child testing or child/family data collection is requested. Please provide written findings with suggested corrections, your relevant qualifications and any conflicts of interest.

The activities remain unpublished drafts.

Thank you.

## 8. Review integrity and privacy

- Do not include real child or family information in notes, screenshots, recordings or issue reports.
- Redact personal information before attaching evidence to the repository.
- Obtain reviewer consent before recording their name, employer or qualifications in project records.
- Do not record review sessions without explicit consent.
- Do not publish reviewer comments or identify reviewers publicly without permission.
- Do not invite children to test the prototype as part of these gates.
- Keep this document as a template until a real reviewer completes and signs the relevant sections.
