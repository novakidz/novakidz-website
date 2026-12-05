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
- The branch head at this review is `4879bf9364534916c47d6df4c1b6b506308f91ba`.
- GitHub checks for that exact commit report success, including `build-and-runtime-test` and the Cloudflare Pages preview check.
- The preview check is a unique Pages deployment; it is not evidence of production cutover.
- The PR changes 28 files. Its changed-file list is confined to `.github/workflows/`, `docs/foundation/` and `poc/nextjs-vinext/`.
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
- [x] Exact latest PR commit has successful GitHub checks.
- [x] Production Worker bundle build and Playwright browser tests pass in CI.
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

The exact PR head has passing automated checks and the diff appears intentionally isolated from the root public website. However, Blueprint 1.0 remains proposed, production hosting behaviour still needs explicit confirmation, and the content, accessibility, legal, privacy and operational release gates remain open.

**Recommendation:** keep PR #14 draft and unmerged while completing Gate A and the formal Blueprint decision. Once the owner approves the baseline and the production boundary is confirmed, the first merge can be treated as a controlled repository integration—not a production launch.

No merge or production change is authorised by this document.
