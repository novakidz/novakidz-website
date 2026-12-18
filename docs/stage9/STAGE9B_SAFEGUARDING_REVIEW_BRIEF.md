# NovaKidz Stage 9B — Independent Child-Safeguarding Review Brief

**Purpose:** Commission and record an independent safeguarding assessment of the five caregiver-led “Continue Beyond the Screen” activities before any publication or production release.

**Status:** Review requested; no safeguarding approval has been recorded. This brief is not a certificate of compliance or a substitute for qualified local advice.

## 1. Review baseline and scope

- Repository: `novakidz/novakidz-website`
- Release candidate: **RC1**, application commit `6163d64497669d166513af660ae79fec373278a6` ([RC1 baseline](RC1_REVIEW_BASELINE.md))
- Review preview: https://educator-preview.novakidz.pages.dev (Access login; your own email is added by the owner)
- Review branch: `stage9b/continue-beyond-screen` (pointer branch `rc/novakidz-rc1`); Stage 9B pull request: [#18](https://github.com/novakidz/novakidz-website/pull/18)
- Record the commit SHA you reviewed (expected: `6163d64…`) and the preview deployment ID: ____________________
- Review all five activities in English, Indonesian and Arabic, including the full idea, preparation, materials, steps, alternatives, safety notes and reflection prompts.
- Review the actual caregiver-facing experience, not only this brief or the activity summaries.

**Authoritative content:**
- [English guide implementation](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/poc/nextjs-vinext/components/continue-beyond-screen.tsx)
- [Indonesian and Arabic guide translations](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/poc/nextjs-vinext/lib/offline-guide-locales.ts)
- [Reviewer pack](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/docs/stage9/STAGE9B_REVIEWER_PACK.md)
- [Review matrix](https://github.com/novakidz/novakidz-website/blob/stage9b/continue-beyond-screen/docs/stage9/STAGE9B_REVIEW_MATRIX.md)

The project owner has already confirmed educator review and EN/ID/AR language review. Those checks do not replace this independent safeguarding assessment.

## 2. Reviewer suitability and independence

The reviewer should have demonstrable professional experience in child safeguarding / child protection, ideally including early childhood settings and digital or family-facing services. The reviewer should be independent of the activity authors and disclose any conflicts of interest.

Before review, record:
- Reviewer name and professional role: ____________________
- Relevant safeguarding qualifications / experience: ____________________
- Organisation (if applicable): ____________________
- Independence / conflicts declaration: ____________________
- Review date(s): ____________________
- Exact commit SHA reviewed: ____________________

If the reviewer does not have suitable expertise for a particular risk area or launch jurisdiction, record that limitation and obtain additional qualified advice rather than treating the gap as passed.

## 3. Required assessment for every activity

For each activity, assess and record:

1. **Developmental suitability:** Is the activity appropriate for the stated age band, understandable to caregivers, brief, optional and free from inappropriate expectations?
2. **Physical safety:** Are foreseeable choking, ingestion, allergy, poisoning, injury, environmental and sensory risks identified and adequately controlled?
3. **Supervision:** Is the required adult involvement clear and realistic? Could a caregiver reasonably misunderstand an instruction as allowing unsupervised handling?
4. **Emotional safety:** Could wording cause shame, fear, pressure, distress, forced disclosure or make a child feel responsible for another person's wellbeing?
5. **Inclusion and accessibility:** Can children participate or decline through looking, listening, pointing, gesture, speech, observation or caregiver support without being treated as failing?
6. **Privacy and digital safety:** Does the activity avoid requesting names, images, recordings, location, contact details or disclosure of private experiences? Are any apparent recording/upload implications unambiguous?
7. **Language and cultural interpretation:** Do EN, ID and AR convey equivalent safety boundaries and caregiver responsibilities? Could a translation introduce a risk or weaken a warning?
8. **Safeguarding response:** If a child expresses distress or describes an unsafe situation, does the content avoid asking the child to investigate, confront someone or resolve it alone, and direct them to a trusted adult where appropriate?

Record specific evidence from the reviewed content. Do not approve based only on the presence of a safety heading.

## 4. Activity-specific questions

### A. The Little Sound Hunt — ages 2–3
- Could any suggested sound be sudden, loud, startling or distressing?
- Is the quiet/picture alternative equally acceptable, with no pressure to listen?
- Is the caregiver expected to remain beside the child?
- Is the instruction not to record or upload sounds clear across all three languages?
- Are children with hearing differences or sensory sensitivities offered meaningful participation alternatives?

### B. Count the Fruit — ages 3–4
- Are pictured apples clearly the default, safest materials?
- Could the wording encourage small food pieces, loose objects or unsupervised eating/handling?
- Is the warning against small food pieces and loose objects sufficiently prominent and consistent in EN, ID and AR?
- Are non-speaking and motor-access alternatives practical?
- If a caregiver chooses nearby objects, is adult selection and supervision clear?

### C. Imagine a Garden — ages 4–5
- Are seeds, soil, fertiliser, tools, unknown plants and small loose craft parts clearly unnecessary?
- Could the activity be interpreted as inviting unsupervised outdoor exploration or handling of plants/materials?
- Are optional drawing materials age-appropriate and selected/supervised by an adult?
- Are imagination, description and pointing accepted without requiring a drawing or finished result?

### D. From Seed to Plant — ages 4–5
- Is picture-based observation the safe default?
- Are loose seeds, small parts, soil additives, fertiliser, tools, unknown plants and tasting clearly excluded?
- Could a child reasonably infer that they should touch, pick, smell or taste a plant?
- Is adult supervision explicit?
- Are no-touch, visual and caregiver-narrated alternatives sufficient?

### E. A Kindness Moment — ages 3–5
- Could any prompt pressure a child to disclose a personal experience, name someone or describe a distressing event?
- Does the activity avoid making a child responsible for fixing another person's feelings or behaviour?
- Are different answers, silence, listening and skipping genuinely accepted?
- Is “trusted grown-up” guidance appropriate without implying that every adult is safe?
- Does the activity avoid directing a child to intervene in an unsafe situation?

## 5. Cross-language review

For each activity, compare EN, ID and AR line by line for:
- Safety prohibitions and supervision instructions.
- Permission to decline, pause or stop.
- No-recording / no-upload expectations where relevant.
- Emotional-safety and trusted-adult guidance.
- Materials and alternative participation modes.
- Age, time and caregiver expectations.

Record the locale and exact text for any ambiguity. Check Arabic RTL and mixed-direction rendering as part of the user-facing review, but route technical screen-reader and keyboard checks to the separate accessibility review.

## 6. Findings and severity

Use the following practical triage. The reviewer may apply a stricter standard.

- **Critical:** A credible risk of serious harm, unsafe disclosure handling, or a major safeguarding failure. Do not release. Escalate immediately to the project owner and recommend specialist advice as appropriate.
- **High:** A foreseeable material risk or unclear instruction that could lead to harm. Do not release the affected activity until corrected and re-reviewed.
- **Medium:** A weakness that could create avoidable confusion, exclusion or inconsistent supervision. Record mitigation and verify before release.
- **Low:** Editorial or clarity improvement with no material safety impact. Record and resolve or explicitly accept before release.

For each finding, record: ID, activity, locale, exact text / location, risk scenario, who may be affected, severity, required mitigation, owner, resolution evidence and reviewer retest decision. Do not include identifiable child or family information in the report.

## 7. Per-activity decision record

| Activity | EN reviewed | ID reviewed | AR reviewed | Findings / IDs | Decision |
|---|---|---|---|---|---|
| The Little Sound Hunt | [ ] | [ ] | [ ] | __________ | Pending |
| Count the Fruit | [ ] | [ ] | [ ] | __________ | Pending |
| Imagine a Garden | [ ] | [ ] | [ ] | __________ | Pending |
| From Seed to Plant | [ ] | [ ] | [ ] | __________ | Pending |
| A Kindness Moment | [ ] | [ ] | [ ] | __________ | Pending |

For each activity, choose one:
- [ ] Approved for this exact reviewed version
- [ ] Approved only after listed mitigations are completed and verified
- [ ] Changes required — repeat review
- [ ] Not approved

## 8. Overall recommendation and sign-off

**Overall recommendation:**
- [ ] Suitable to proceed to the remaining release-assurance gates
- [ ] Suitable only after specified mitigations and successful retest
- [ ] Not suitable to proceed; substantial changes / further specialist review required

**Conditions, unresolved risks and limitations:**

____________________________________________________________________

____________________________________________________________________

**Reviewer name / role:** ____________________  
**Signature or written confirmation reference:** ____________________  
**Date:** ____________________  
**Exact commit SHA reviewed:** ____________________

## 9. Release boundary

Until the independent review is complete, findings are resolved and the project owner gives separate explicit approval:
- All five activities remain draft and unpublished.
- PR #18 remains open, draft and unmerged.
- No production deployment or public launch is authorised.

Any change to activity wording, materials, safety instructions or translations after review must be assessed for impact and the affected review repeated. Safeguarding sign-off does not replace manual accessibility, privacy/legal, asset-rights, security or operational checks.
