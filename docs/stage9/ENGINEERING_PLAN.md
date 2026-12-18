# Stage 9 — Engineering implementation plan

**Status:** Proposed sequence; implementation not authorised by this document  
**Target branch:** `stage8/educational-content-foundation` (existing agreed release-candidate branch)  
**Related:** [Product specification](./PRODUCT_SPECIFICATION.md) · [UX flows](./UX_FLOWS.md)

## 1. Repository baseline inspected

The current Stage 8 app is under `poc/nextjs-vinext`.

Relevant existing files:
- `components/learning-room.tsx` — Learning Room shell and age/language controls.
- `components/activity-explorer.tsx` — five activity interactions and locale copy.
- `lib/activity-library.ts` — typed activity records, version, age bands, materials, instructions, accessibility alternatives, media rights and review states.
- `lib/learning-catalogue.ts` — age bands, learning pillars, objectives and activity templates.
- `lib/i18n.ts` — route-level interface copy and locale strings.
- `tests/runtime.spec.ts` and `tests/stage8h-accessibility.spec.ts` — existing Playwright coverage.
- `package.json` — scripts include `build`, `check` and `test:e2e`.

The existing activity model already includes many fields Stage 9 needs. Extend it carefully; do not create a competing catalogue. The five current records remain draft and their Indonesian/Arabic translation and review states are not approved.

## 2. Recommended architecture

### Data model extension

Add an optional, typed `offlineExtension` object to `LearningActivity` rather than changing the semantics of existing Stage 8 fields.

Suggested shape:
- `estimatedMinutes` — offline estimate, separate from current digital estimate.
- `materials` — existing material list may be reused only if its meaning remains clear; otherwise add `offlineMaterials`.
- `preparation` — adult-facing preparation text.
- `steps` — ordered, short instructions.
- `safetyNotes` — adult-facing safety text.
- `inclusiveAlternatives` — non-speaking, seated, sensory/motor alternatives.
- `reflectionPrompts` — optional prompts.
- `noMaterialAlternative` — clear fallback.
- `status` — draft / in-review / approved / published, aligned with existing review vocabulary.

Do not silently treat the existing `materials`, `childInstructions` or `completionCriteria` as an approved offline guide. Preserve Stage 8 semantics and content.

### Rendering model

- Extend the existing activity detail/Explorer flow.
- Render the offline continuation as an anchored section associated with the selected activity.
- Provide a direct offline-first entry from the activity overview.
- Use static, local content only for the MVP.
- No API, database, authentication, account or persistence layer is required.

### Locale model

- Reuse the existing `en`, `id`, `ar` locale set.
- Keep translation status explicit per activity and per extension.
- Do not label content reviewed/approved until a qualified reviewer signs off the exact version.
- Ensure the Arabic page uses the existing locale direction infrastructure and receives manual RTL review.

## 3. Implementation phases

### Phase 0 — confirm decisions and content
Deliverables:
- Owner approval of MVP scope and five-activity starting set.
- Educator review brief for the proposed offline extensions.
- Confirm content fields and status transitions.
- No code change until content safety and scope are clear.

Exit criteria:
- Scope is frozen.
- No activity is presented as educator-approved without evidence.
- Each offline extension has an assigned review state.

### Phase 1 — schema and content scaffolding
Likely files:
- `lib/activity-library.ts`
- Optional focused schema/helper module if the type becomes unwieldy.
- Tests for content completeness and status handling.

Tasks:
- Add typed offline extension structure.
- Populate proposed English drafts for five activities only after educator/content owner review.
- Keep `ar` and `id` marked not started or draft until translations exist and are reviewed.
- Validate every published/approved state has required fields.
- Do not alter the existing five activity mechanics.

Exit criteria:
- TypeScript/build passes.
- Schema tests fail closed for missing safety/preparation fields.
- Draft content cannot be mistaken for published content.

### Phase 2 — user-facing experience
Likely files:
- `components/activity-explorer.tsx` or a new focused component.
- `lib/i18n.ts`
- Existing app route only if needed after route inspection.

Tasks:
- Activity overview with age range and learning intent.
- “Continue beyond the screen” preview.
- Caregiver guide with steps, materials, safety and alternatives.
- Optional reflection and neutral finish state.
- Offline-first entry.
- Preserve existing Stage 8 paths and state behaviour.

Exit criteria:
- Digital-to-offline and offline-first journeys work.
- Child can skip, pause or exit without penalty.
- No new persistence or child data capture.
- Desktop/mobile layout remains coherent.

### Phase 3 — localisation and accessibility
Tasks:
- Complete translation drafts for all exposed Stage 9 strings.
- Independent contextual review for English, Indonesian and Arabic/RTL.
- Test long strings, directionality, focus order and headings.
- Keyboard and screen-reader testing, 200% zoom/reflow, touch targets and contrast.
- Reduced-motion support; avoid non-essential animation.

Exit criteria:
- No locale silently falls back to English for required activity instructions.
- Translation status is accurately represented.
- Manual accessibility findings are recorded and remediated or explicitly accepted.

### Phase 4 — automated and manual QA
Automated:
- Build and TypeScript checks.
- Schema/content completeness tests.
- Playwright tests for each journey.
- Locale route and RTL assertions.
- Draft/unapproved content visibility guard.
- Regression tests for all Stage 8 activities and disclaimer copy.

Manual:
- Representative mobile and desktop devices.
- Keyboard-only and assistive technology.
- Caregiver usability walkthrough.
- Educator review and safeguarding review.
- Safety and materials audit.

Exit criteria:
- CI passes.
- No critical/high severity issue remains open.
- Required reviewers approve exact content versions.
- No production deployment or publishing occurs automatically.

### Phase 5 — release candidate review
Deliverables:
- Change summary and known limitations.
- Activity-by-activity approval matrix.
- Accessibility/language/safeguarding evidence.
- Asset-rights evidence for any new media.
- Privacy/legal review confirming no new data flows.
- Rollback and release notes.

Exit criteria:
- Separate explicit owner approval for any merge, publication or deployment.
- Stage 8 launch gates remain separately satisfied; Stage 9 work does not waive them.

## 4. Proposed test matrix

| Area | Required checks |
|---|---|
| Data schema | Required caregiver, step, safety and alternative fields; valid status transitions |
| Draft control | Draft and in-review extensions never appear as approved/published |
| Digital journey | Existing five interactions still behave as Stage 8 |
| Offline-first | Caregiver can reach guide without completing digital interaction |
| Exit/skip | No penalty, loss state, forced answer or forced reflection |
| Privacy | No localStorage, cookies, cookieStore or IndexedDB; no sessionStorage except the documented vinext framework exception (Stage 9B review matrix §5); no account API, child free-text submission or media capture |
| Locales | EN/ID/AR routes, translation status, Arabic RTL, long-string wrapping |
| Accessibility | Keyboard, focus, semantic structure, screen readers, zoom/reflow, contrast, touch |
| Responsive | Small mobile, tablet and desktop |
| Content safety | Materials, choking/small-parts risks, outdoor supervision, sensory alternatives, no forced disclosure |
| Regression | Existing Stage 8 route, age disclaimers and Parents/Admin prototype accuracy |

## 5. Risks and engineering controls

- **Scope creep:** no accounts, dashboards, printable PDF generator or analytics in MVP.
- **Content approval confusion:** status fields and visible UI must distinguish draft from approved.
- **Translation false confidence:** translated strings do not imply independent contextual review.
- **Duplicate source of truth:** extend the activity library rather than create a second catalogue.
- **Accessibility regressions:** run Stage 8 tests and manual checks alongside new journey tests.
- **Privacy expansion:** static content only; no child-level event tracking.
- **Production leakage:** deploy only to isolated preview after CI; production actions require explicit owner approval.

## 6. Proposed delivery slices

1. **S9-A — content schema + five draft extension records**
2. **S9-B — overview and Continue Beyond the Screen UI**
3. **S9-C — caregiver guide, safety and alternatives**
4. **S9-D — optional reflection and neutral finish**
5. **S9-E — EN/ID/AR localisation and RTL**
6. **S9-F — automated regression, accessibility and responsive QA**
7. **S9-G — external review pack and release candidate**

Each slice should be a small, reviewable commit with tests. Do not batch the whole stage into one large change.

## 7. Decisions still required

Before S9-A:
- Confirm owner approval for the MVP and the five-activity starting set.
- Confirm whether Stage 9 development can proceed while Stage 8 launch approvals remain parked, with no production release.
- Confirm whether educator review can occur in parallel with technical scaffolding.

## 8. Release boundary

This is an implementation plan, not an instruction to begin coding. No Stage 9 application code, production deployment, merge or activity publication is authorised by this document.
