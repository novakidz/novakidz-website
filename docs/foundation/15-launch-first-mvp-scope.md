# NovaKidz — Launch-first MVP scope and release plan

**Status:** Proposed execution scope — owner confirmation required before production cutover  
**Date:** 7 December 2026  
**Branch:** `stage8/educational-content-foundation`  
**PR:** #14 (draft, open, unmerged)

## 1. Objective

Prepare the smallest coherent NovaKidz learning experience that can be responsibly introduced soon, without waiting for the entire long-term Foundation Blueprint. Deliver a useful, polished learning beta first; extend the platform after launch through controlled releases.

This document narrows implementation priorities. It does not waive child-safety, privacy, accessibility, content-quality or legal obligations, and it does not authorise production deployment.

## 2. Proposed first-release scope

### Include
- Preserve the existing public website, public video gallery, latest-video integration and social links.
- Introduce a clearly labelled NovaKidz learning beta only after the app has passed release checks and a deployment/integration plan is approved.
- Learning room and currently implemented core learning interactions.
- Guided activities for ages 2–5, with grown-up-controlled age selection.
- English, Indonesian and Arabic interface/activity copy, including Arabic RTL.
- Responsive mobile and desktop layouts.
- Essential keyboard, touch, screen-reader and reduced-motion support.
- Clear parent/grown-up context, privacy notice and honest product limitations.
- No child accounts, profiles, saved progress or personalisation in this first beta.

### Explicitly defer
- Parent authentication and family/child accounts.
- Persistent learning progress, achievements and adaptive progression.
- Payments, subscriptions and child-directed purchase flows.
- Full admin/CMS publishing dashboard.
- Behavioural analytics, child profiling and advertising.
- Additional activities beyond the reviewed launch set.
- Institutional, classroom and multi-child management.

Deferred features must not be simulated in the UI or represented as available.

## 3. Non-negotiable launch conditions

1. Latest code commit passes the full production build and browser regression workflows.
2. The exact isolated preview version is confirmed and manually inspected on representative mobile and desktop browsers.
3. All launch activities have written educator decisions tied to the exact content commit and preview version. The reviewer’s relevant qualification and ages 2–5 experience are recorded.
4. Safeguarding and physical-safety review is completed for the launch activities.
5. Accessibility review covers keyboard, screen reader, touch, zoom/reflow, contrast, reduced motion, audio alternatives and Arabic RTL; blockers are resolved and retested.
6. English, Indonesian and Arabic are independently checked in context.
7. All included media and third-party assets have documented rights; no unreviewed asset is shipped.
8. Privacy/legal review confirms the beta’s no-child-account/no-child-data design and the proposed launch jurisdictions. Do not collect child personal data until the required architecture, consent, security and legal work is complete.
9. The owner approves the exact release candidate, production architecture, domain/routing plan, rollback plan and release communication.

Automated tests do not replace professional or owner review. A positive verbal comment is not written approval.

## 4. Work sequence

### Track A — Stabilise engineering
- Finish the current CI/browser-test run.
- Fix failures without weakening product safeguards or tests.
- Confirm the isolated preview deployment and exact Worker version.
- Run full regression across supported age bands and all three languages.
- Check no child data, recording, upload, profile, persistence or analytics was introduced.

### Track B — Finish product quality
- Review all routes and navigation for coherent first-use experience.
- Complete visual hierarchy, spacing, responsive behaviour and empty/unavailable states.
- Manually inspect mobile, tablet and desktop.
- Verify all activity instructions, feedback, reset/exit behaviour and age filtering.

### Track C — Close human review
- Present the completed candidate to the educator and collect written activity-by-activity review.
- Obtain independent safeguarding and accessibility review.
- Complete native/proficient review of English, Indonesian and Arabic, including RTL.
- Fix and retest all blockers and major findings.

### Track D — Release preparation
- Confirm legal/privacy scope for the intended beta market(s).
- Decide how the isolated app is integrated with or linked from the existing public site; do not replace the current homepage by default.
- Prepare monitoring, support contact, incident response and rollback arrangements appropriate to a no-account beta.
- Owner approves the exact release candidate and deployment window.

## 5. Launch status language

Use these descriptions accurately:
- **Prototype:** isolated engineering preview; not for general users.
- **Controlled beta:** limited, explicitly invited use after required review and owner approval.
- **Public launch:** broadly available after production architecture, privacy/legal, security, accessibility, safeguarding and operational requirements are satisfied.

Do not call the current prototype production-ready or educator-approved.

## 6. Release boundary

The first beta is not the full Foundation Blueprint. It does not include authentication, persistent child data, family accounts, payments or an admin CMS. Those are later milestones requiring their own architecture and release gates. Keep PR #14 unmerged and production untouched until the owner explicitly approves the release candidate and cutover plan.
