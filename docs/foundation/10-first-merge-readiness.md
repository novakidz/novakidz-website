# First Merge Readiness — Stage 8 / PR #14

**Status:** Review in progress — not approved to merge  
**Target:** `main`  
**Working branch:** `stage8/educational-content-foundation`  
**Pull request:** #14  
**Purpose:** Define a controlled first integration of the new NovaKidz foundation without replacing or deploying the existing public website.

## 1. What this first merge would mean

The first merge is an **integration milestone**, not the public-site launch or migration.

PR #14 adds:
- The isolated Next.js/vinext application under `poc/nextjs-vinext/`.
- Stage 8 learning catalogue and activity-library work.
- Foundation and UI/UX review documents.
- CI and isolated preview workflows.

The current public website remains the root static site, including its existing `index.html`, public videos and social links. PR #14 does not modify that root page or replace the current public site.

A successful merge would place the reviewed foundation and its isolated application code in the main repository. It would not, by itself, make the new application the public homepage, connect real families, enable accounts, or migrate production data.

## 2. Current evidence

- PR #14 is open, draft and unmerged.
- The current branch head at this review is `c80b5ab1257d8469af87abed5e87d39e30eee20f`. The latest application-code change is `80ac68c32221ea8bc71e2650b7d0b8f379bf9020`.
- The preceding application-code commit `4879bf9364534916c47d6df4c1b6b506308f91ba` passed build and browser tests. The latest activity-feedback change is still under CI review; the final branch-head PR check is queued. Do not treat earlier green checks as validation of the newest code.
- The dedicated Preview 8 Worker is the intended visual-review environment. A separate Pages deployment URL was previously confused with this Worker preview; use the canonical Preview 8 address for review. Neither preview is evidence of production cutover.
- The PR currently changes 30 files. Its changed-file list is confined to `.github/workflows/`, `docs/foundation/` and `poc/nextjs-vinext/`.
- The existing root `index.html` is not changed by this PR.
- The Stage 8 Worker workflow names the deployment `preview-8`. Stage 7 and Stage 6 workflows target separate preview Worker names. The PR validation workflow runs build and browser tests; it has no deploy step.
- The Stage 8, Stage 7 and Stage 6 preview workflows contain manual dispatch triggers. They must remain scoped to their respective preview Worker names and must never be repurposed to deploy production.

## 3. Merge gates

### Gate A — Scope and production boundary
- [x] PR file list reviewed; root public homepage is not modified.
- [x] Preview Worker names reviewed: `preview-6`, `preview-7`, `preview-8`.
- [x] PR test workflow reviewed; no production deploy step.
- [ ] Confirm Cloudflare Pages production branch/build settings and production deployment behaviour from the account dashboard/API before merge.
- [ ] Confirm no production domain, DNS, environment variable, secret, database or production setting is changed by the merge.

### Gate B — Technical validation
- [ ] Exact current PR head has successful GitHub checks; the latest code and final branch-head runs are pending.
- [x] Production Worker bundle build and Playwright browser tests passed on the preceding application commit.\n- [ ] Reconfirm these checks on the latest activity-feedback change.
- [ ] Repeat the full test run after any further code changes; checks must match the final PR head SHA.
- [ ] Review dependency and lockfile changes, runtime compatibility and build reproducibility.
- [ ] Verify the canonical preview URL and all key routes on real mobile and desktop browsers.

### Gate C — Product and content
- [ ] Confirm the public / Play / Parents / Admin information architecture and routing.
- [ ] Confirm public videos and social links remain in the public experience.
- [ ] Complete educator review of age guidance, objectives and activity content.
- [ ] Complete English, Arabic and Indonesian language review; Arabic RTL needs hands-on verification.
- [ ] Keep all ten activities in draft until their individual review, media-rights and safety gates are complete.

### Gate D — Security, privacy and operations
- [ ] No real child or family data in the POC.
- [ ] No live authentication, Supabase database, storage or RLS is connected.
- [ ] Complete the design and implementation plan for parent-owned identity, consent, child-session isolation and data rights before a real-family pilot.
- [ ] Obtain jurisdiction-specific legal review for launch markets.
- [ ] Define staff permissions, MFA, audit trail, incident response, backups and rollback before production use.

### Gate E — Formal approval
- [ ] Owner reviews and formally approves or amends Foundation Blueprint 1.0. It is currently labelled “Proposed architecture for review”.
- [ ] Owner approves the exact PR diff and merge commit.
- [ ] Confirm merge strategy and rollback commit.
- [ ] Keep production deployment disabled or independently controlled until a separately approved cutover plan exists.

## 4. Explicit non-goals of the first merge

The first merge does not:
- Replace the existing public NovaKidz homepage.
- Switch the public domain to the new app.
- Launch a family-facing or child-facing production service.
- Connect Supabase, authentication, payments, analytics or real child data.
- Approve or publish any draft activity.
- Approve Kids Profile & Achievement Page or NovaKidz Mail; both remain R&D proposals only.

## 5. Decision

**Current status: AMBER — merge preparation only.**

The preceding application commit passed automated checks, and the current diff remains confined to the isolated application, workflows and foundation documentation. The latest activity-feedback change has not yet completed CI. However, Blueprint 1.0 remains proposed, production hosting behaviour still needs explicit confirmation, and the content, accessibility, legal, privacy and operational release gates remain open.

**Recommendation:** keep PR #14 draft and unmerged while completing Gate A and the formal Blueprint decision. Once the owner approves the baseline and the production boundary is confirmed, the first merge can be treated as a controlled repository integration—not a production launch.

No merge or production change is authorised by this document.


## Verified status update — 6 December 2026

This update supersedes any earlier branch-head and CI statements above where they conflict.

- Current PR #14 head: `f4e0b64388710ec7c10b7d90f74ad5022fb38761`.
- PR #14 remains open and unmerged; base branch is `main`.
- The isolated vinext POC workflow for the exact current head completed successfully (run `47620372330`).
- The Stage 8 educational-content workflow and isolated POC workflow both passed for the latest application-code commit `ee3e59f2f361b484cb406c98ef896a8a148e2f95`.
- The latest code change fixed Indonesian long-label wrapping in narrow layouts. The 320px regression suite passed for English, Indonesian and Arabic, including touch-target and horizontal-containment assertions.
- Preview 8 Worker version 13 was deployed 100% to the isolated preview environment. This confirms deployment, not a manual visual inspection on physical devices.
- No merge or production cutover has been performed.

### Remaining decision gates

The first merge is still not the product launch. Before merging, the owner must review and approve the exact PR diff and decide whether to approve or amend the proposed Foundation Blueprint 1.0. Production hosting/Pages behaviour and the production boundary still require confirmation. Educator, language, accessibility, legal, privacy and operational reviews remain outstanding.

**Current decision: AMBER — technically validated isolated foundation; owner approval and release-readiness gates remain open.** Keep PR #14 unmerged. No production change is authorised by this update.


## Verified status update — exact branch head `9e412cbc` — 6 December 2026

This section supersedes older branch-head and CI statements above.

- PR #14 head: `9e412cbc91bfcc7de83b3f9a35af881639710d68`.
- PR #14 remains open, draft, unmerged and based on `main`.
- Isolated vinext POC workflow run `47629311862`: successful. Production Worker build and full Playwright Chromium suite passed.
- Stage 8 educational-content workflow run `47629307780`: successful. Production Worker bundle build, full Playwright Chromium suite and isolated Preview 8 deployment passed.
- Latest automated checks include keyboard-only activity selection/answer/reset, visible focus, response status, draft-library exclusion and the accent-label contrast regression.
- The accent-label foreground was adjusted to `#28786f`; calculated contrast against `#fffdf9` is approximately 5.16:1.
- The ten Stage 8B activities remain unreviewed drafts. No content approval or publication is implied.
- Preview 8 is the isolated review environment. No production homepage, production domain, live database or production deployment was changed.

**Decision remains AMBER — technical preview checks are green, but merge and release gates remain open.** Still outstanding: owner approval of the exact PR diff and proposed Blueprint 1.0, confirmation of production hosting boundaries, real-device review, screen-reader and full accessibility assessment, educator and native-language review, legal/privacy/security/operations review. Keep PR #14 draft and unmerged. No production cutover is authorised.


## Verified status update — exact application head `d25d086` — 6 December 2026

- PR #14 remains open, draft, unmerged and based on `main`; the exact application head validated here is `d25d086b420fcc761e0c730378c2a43f6696a4d2`.
- Stage 8 educational-content workflow run `47631466658`: successful. Production Worker build, full Playwright Chromium suite (63 passed) and isolated Preview 8 deployment all completed successfully.
- Isolated vinext POC workflow run `47631469609`: successful. Production Worker build and full Playwright Chromium suite passed.
- The numbered-label contrast regression now targets the actual rendered `.workflow-step` element; the corrected assertion passed.
- Cloudflare Preview 8 version 18 is deployed at 100% within the isolated preview environment. This is not a production deployment.
- The ten Stage 8B activities remain unreviewed drafts; no educator, language or content approval or publication is implied.

**Decision remains AMBER — isolated technical validation is green, but merge and release gates remain open.** The owner must still review and approve the exact PR diff and proposed Blueprint 1.0. Production hosting boundaries, physical-device review, screen-reader/full accessibility assessment, educator and native-language review, and legal/privacy/security/operations reviews remain outstanding. Keep PR #14 draft and unmerged. No production cutover is authorised.


## Verified status update — Stage 8G — 6 December 2026

This update supersedes older branch-head and validation statements above where they conflict.

- Current PR #14 head: `bffd5da1bd404b390fb461ec3b9b3f6eccdb6d89`.
- PR #14 remains open, draft, unmerged and based on `main`.
- Latest application-code commit validated: `c1304db1da7e6aa516a26f2264473a4ceed95029`.
- Stage 8 educational-content workflow run `47638282197`: successful. Production Worker build passed; all **65 Playwright Chromium tests passed**; isolated Preview 8 deployment succeeded.
- Isolated vinext POC workflow run `47638286866`: successful. Production Worker build and browser suite passed.
- Preview 8 Worker: https://preview-8.novakidz55.workers.dev
- Preview 8 version ID: `ac569c4b-1c59-4a80-8cbf-7ce278381325`.
- Documentation-only commits after the validated application commit added the Stage 8G implementation note and indexed it. They do not change the deployed application code.
- Stage 8G child-facing feedback is technically validated only. English, Indonesian and Arabic copy still require educator and native-speaker review; Arabic RTL requires hands-on verification.
- No real child/family data, live authentication, Supabase, production domain, production database or production deployment was introduced or changed.

**Decision remains AMBER — isolated technical validation is green, but PR #14 is not approved to merge and NovaKidz is not launch-ready.** Outstanding gates include owner approval of the exact PR diff and proposed Blueprint 1.0, confirmation of production hosting boundaries, physical-device and assistive-technology review, educator and native-language review, and legal/privacy/security/operations review. Keep PR #14 draft and unmerged. No production cutover is authorised.


## Verified status update — Stage 8H age selection — 6 December 2026

This update supersedes older branch-head and validation statements above where they conflict.

- PR #14 remains open, draft, unmerged and based on `main`.
- The Stage 8H age-selection implementation and test suite were validated at commit `5c17905427d12a48913838b725bf23dc6fa2dd24`.
- Stage 8 workflow run `47639599379`: successful.
- Production Worker bundle build: successful.
- Playwright Chromium suite: **68 passed**, including the new age-band selection, age-aware activity, localisation, Arabic RTL and session-only behaviour checks.
- Preview 8 Worker version 21: `53047f54-e083-4fe7-8113-bdcc91d28a35`, deployed at 100% traffic.
- Preview URL: https://preview-8.novakidz55.workers.dev
- Subsequent commits update documentation only; they do not change the tested application code or deployed Worker.
- Age bands 2–3, 3–4 and 4–5 have a prototype experience. Ages 6–8 and 9–12 are selectable placeholders and correctly show that reviewed activities are not yet available.
- The age setting is local component state only. It is not parent authentication, identity verification, consent, age assurance or a saved child profile.
- No real child/family data, live authentication, Supabase, production domain, production database or production deployment was introduced or changed.

**Decision remains AMBER — technically validated in isolated Preview 8, not approved for production or merge.** Educator review of age suitability, native Indonesian and Arabic review, hands-on accessibility and device review, safeguarding review, owner approval of the exact PR diff and the proposed Foundation Blueprint 1.0 remain outstanding. Keep PR #14 draft and unmerged. No production cutover is authorised by this update.


## Verified status update — Stage 8H age-band review correction

This update supersedes earlier Stage 8H validation details above where they conflict.

- PR #14 remains open, draft, unmerged and based on `main`.
- Application-code commit validated: `f654c067d3b007dbaaf394799a17a147dfb61501`.
- Stage 8 workflow run #71 (`47689213789`): successful.
- Production Worker bundle build: successful.
- Playwright Chromium suite: **68 passed**.
- Preview 8 Worker version 23 (`31f31d44-6ad3-4de6-abdc-0b9f843e6586`) deployed at 100% traffic.
- The supported age-band prototype now visibly progresses from three introductory activities (2–3), to four activities (3–4), to all five activities (4–5). Learning tile set sizes and counting choices also vary.
- These are prototype distinctions only; educator review must establish whether they are developmentally appropriate.
- Owner iPhone retest of the latest Preview 8 build remains pending. Native Indonesian and Arabic review, accessibility/assistive-technology testing, safeguarding review, production-boundary confirmation and explicit owner approval remain open.

**Decision: AMBER — latest isolated application code is technically validated and deployed, but merge and production release are not approved.** Keep PR #14 draft and unmerged. No production website, domain, DNS, database or production deployment was changed.


## Verified Stage 8H update — 9 December 2026

This addendum supersedes earlier engineering-head and workflow snapshots above.

- Application commit tested: `25f3de6cc8d374f066d822be0240600a85b83f04`.
- Current PR #14 head at the time of this addendum: `7342c74a3c0cb914771ddbddfdf01c2e91f8cde6`; this head contains documentation-only follow-ups after the application commit tested above; PR remains open, draft, unmerged and based on `main`.
- Stage 8 workflow run #109 (run ID `48162791425`) succeeded on the application commit, including production Worker build, isolated Preview 8 deployment and full browser-test step.
- Isolated vinext PR validation (run ID `48162801713`) succeeded on the same application commit, including production Worker build and browser tests. The subsequent three commits changed documentation only; application code was not modified.
- Cloudflare Pages project settings were read directly: production branch `main`; preview deployments enabled for all branches; build command `exit 0`; destination `.`. The canonical Pages production deployment is separate from the Stage 8 branch.
- Pages preview deployment `e8aff046` completed successfully from the Stage 8 head, but it is not the application runtime preview because the Pages project build command is `exit 0`. The actual vinext product review environment is the isolated `preview-8` Worker.
- Cloudflare control plane confirms `preview-8` version 40 (`2fecaaa6-fddf-4e66-882b-fc865cc59b55`) is deployed at 100% traffic.
- The Workers.dev subdomain is enabled. Private-preview/Cloudflare Access restrictions were not verified; treat the URL as potentially public and use no real child/family data or secrets.
- Direct live-route rendering and the owner's PC review remain unverified/pending. Automated Playwright tests passed against the locally built Worker; they do not replace live visual inspection.
- No merge, production deployment, domain/DNS change or activity publication was performed.

**Decision remains AMBER.** The exact-head technical checks are green, but the educator evidence, safeguarding, formal accessibility, independent locale reviews, asset rights, privacy/legal review, production routing/architecture/rollback confirmation and owner release approval remain open. Keep PR #14 draft and unmerged.
