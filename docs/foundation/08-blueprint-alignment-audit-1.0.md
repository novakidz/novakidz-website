# NovaKidz — Blueprint Alignment Audit 1.0

**Audit date:** 6 December 2026  
**Status:** Working audit; owner and specialist sign-off pending  
**Repository:** `novakidz/novakidz-website`  
**Branch reviewed:** `stage8/educational-content-foundation`  
**Production boundary:** No production changes authorised or made by this audit

## 1. Executive finding

**Overall: AMBER — directionally aligned, not launch-ready.**

The Stage 8 work is consistent with the Foundation Blueprint's educational model and its separation of public discovery, child learning, parent services and administration. The repository now contains a structured five-pillar learning catalogue, 15 draft objectives, seven activity templates and ten draft activity records. The five newer records remain library-only drafts.

This is not a claim that the full platform is implemented. The current Next.js/vinext application is an isolated proof-of-concept. It has no Supabase database, real authentication, child accounts, parent records, progress collection, staff permissions or production publishing workflow. Those are intentionally unimplemented and remain mandatory design and validation work before a real-family pilot.

**Important baseline qualification:** Foundation Blueprint 1.0 is labelled **Proposed architecture for review** in its own README. It has not been recorded in this repository as formally approved. This audit uses it as the current planning baseline; it does not silently promote it to an approved or legally validated specification. The owner should formally approve or amend the baseline after reviewing the open decisions in this document.

## 2. Evidence reviewed

- Foundation Blueprint README and documents 01–05.
- Stage 8 educational content foundation (document 06).
- Stage 8D content review package (document 07).
- Learning catalogue and activity library source.
- Play, Parents and Admin route implementation.
- Existing public-site video and social-link implementation.
- Stage 8 pull request #14, branch head and available CI/preview check results.

This is a repository and design audit, not a penetration test, legal opinion, educator accreditation, accessibility certification or production-readiness assessment.

## 3. Alignment matrix

| Blueprint area | Finding | Evidence / remaining work |
|---|---|---|
| Public, Play, Parents and Admin surfaces | **Aligned in structure; partial implementation** | Separate route groups exist in the POC. They are not independent security boundaries. Parent and Admin remain informational/demo surfaces. |
| Existing public website retained | **Aligned** | Existing static public site remains separate. No migration or production-site change was made. |
| Public videos and social media | **Aligned; preserve** | Existing public video gallery, latest YouTube feed and social links remain in the public site. Social links use a grown-up confirmation gate. Do not remove these from the product. |
| Child learning philosophy | **Aligned in direction** | Five learning pillars and purposeful/non-game activity types are represented. Specialist review remains outstanding. |
| Age bands 2–3, 3–4, 4–5 | **Partially aligned** | Flexible guidance is documented. Activity/objective age-band links now receive automated validation; real-world developmental review remains required. |
| Activity content contract | **Partially aligned** | Most required fields are represented. Some records still need complete story/audio/media content and specialist review. |
| English, Arabic, Indonesian | **Copy exists; independent review pending** | EN/ID/AR copy exists for the five launch activities; the owner reviewed it on 10 Dec (not independent); no locale is approved. |
| Accessibility | **Not ready for release** | Alternatives are recorded, but no full assistive-technology, keyboard, contrast, caption or RTL activity review is evidenced. WCAG 2.2 AA remains a target, not a certification. |
| Media rights | **Not ready** | Placeholder media rights remain pending on several activities. No uncleared asset may be published. |
| Parent-owned identity and child profiles | **Not implemented** | No Supabase Auth or family/child records exist in the POC. This is an intentional boundary, not a completed feature. |
| Privacy, consent and age assurance | **Not implemented / legal review required** | No real child data is collected. Jurisdiction-specific review and approved consent/age-assurance flows are release blockers. |
| Database and RLS | **Not implemented** | The logical data model is documentation only; there are no production migrations or RLS policies. |
| Hosting and runtime | **Open decision** | A Cloudflare preview deployment succeeded, but the full compatibility POC is incomplete. Supabase SSR, RLS, secure mutations, operations and comparison with standard Next.js hosting remain untested. |
| Deployment and production isolation | **Aligned so far** | Work is on the Stage 8 feature branch and Preview 8. Production settings, DNS, database and production deployment were not changed. |
| Payments and subscriptions | **Not implemented / deferred** | Provider selection and legal/commercial review remain open. No child-facing purchase prompts. |

## 4. Learning-system findings

### 4.1 Catalogue

- Five pillars are present: language and literacy; mathematics and logic; creativity and expression; science and discovery; social and emotional development.
- Fifteen draft learning objectives are present, three per pillar.
- Seven reusable activity-template types are defined.
- Ten activity records exist: five original representative drafts and five Stage 8C additions.
- All objectives and all ten activity records remain draft.
- The activity-library validator now checks that every linked objective supports every age band listed for that activity. This closed a genuine mismatch in the Pattern Parade record.

These counts establish structural coverage, not educational completeness or curriculum approval.

### 4.2 Stage 8D five-activity review

| Activity | Current assessment | Required before publication |
|---|---|---|
| The Picture Detective | **Draft; improved for review** | A three-page sample story and three conversation prompts are now recorded. Review vocabulary, story length, illustrations, cultural suitability, and image rights. |
| The Pattern Parade | **Draft; objective mapping corrected** | Removed the unsupported quantity objective. Instructions now refer to shapes as well as colours; the example uses shape cues. Educators must validate progression separately for ages 3–4 and 4–5. |
| A Little Imagination Theatre | **Draft; direction sound** | Preserve open-ended expression and multiple valid ways to participate. Review prompts and media rights; do not introduce a single expected answer. |
| Everyday Materials Detective | **Draft; safety guidance strengthened** | Adult must select and check objects and remain with the child. Explicit exclusions now cover small detachable parts, sharp edges, choking hazards, glass, toxic substances and hot surfaces. No tasting, close smelling or mouthing; touching remains optional. Specialist safety review is still required. |
| Let's Take Turns | **Draft; voluntary participation clarified** | Copy now explicitly supports joining, watching or stopping. Never force waiting, sharing or handing over a valued object. Review the activity with an early-years specialist. |

The source changes above improve the records and validation only. They do **not** change any review state to approved, clear any media rights, or expose these five activities in the child-facing guided experience.

### 4.3 Translation and media gates

- EN/ID/AR copy exists for the five launch activities; the owner reviewed it on 10 Dec (not independent).
- No locale is approved; independent language review remains outstanding.
- Media rights: pending for all placeholder assets that declare media.
- Activities with no media still require a recorded confirmation that no unreviewed external asset has been introduced.

Therefore, none of the five Stage 8D activities is eligible for publication today.

## 5. Public content and product scope

The public website's video gallery, latest-video integration and social links remain part of the product. Social links are adult-gated; the public video area includes grown-up co-viewing guidance. Stage 8's purposeful learning video is a separate learning format: it must include an active follow-up, must not autoplay or chain, and must not be treated as a substitute for the public video library.

The following remain **R&D proposals only**, not approved Foundation Blueprint 1.0 scope and not authorised for implementation:
- Kids Profile & Achievement Page.
- NovaKidz Mail (closed-loop, guided correspondence).

Do not interpret their presence in discussion or proposal notes as approval.

## 6. Architecture and safety gaps that remain open

### P0 — before any real-family pilot

1. Complete a jurisdiction-specific legal and product-risk assessment for each launch market, including applicable child privacy, age assurance, parental consent and provider obligations.
2. Design and implement authenticated parent identity, family membership and scoped child sessions.
3. Implement Supabase schema, grants, RLS, storage policies and cross-family isolation tests.
4. Implement purpose-specific consent, withdrawal, access/export/deletion and retention workflows.
5. Define staff roles, MFA, content review/publish permissions and auditable privileged access.
6. Complete incident response, backup/restore and operational ownership.
7. Complete security testing, including IDOR, session expiry/revocation, CSRF/XSS, rate limits and secret scanning.

### P1 — before content launch

1. Obtain qualified early-years review of all learning objectives, age guidance, activity quality and progression.
2. Complete competent English, Arabic and Indonesian review; test Arabic RTL in context.
3. Complete accessibility review with keyboard, screen reader, contrast, captions, motor and non-verbal alternatives.
4. Clear every media asset's source, licence/permission, suitability and accessibility.
5. Build a private draft/review/publish workflow that prevents incomplete or unapproved content from reaching Play.
6. Add mobile and browser tests for each activity and locale.

### P2 — before selecting the long-term platform

1. Complete the hosting comparison: Cloudflare Workers + vinext versus standard Next.js hosting; retain OpenNext only as a justified maintenance/fallback candidate.
2. Test Supabase SSR cookies, PKCE, session refresh, authenticated writes and RLS in an isolated synthetic-data project.
3. Test media, observability, regional performance, cost, rollback and backup/restore.
4. Record an architecture decision with evidence and obtain owner approval before production architecture is locked.

## 7. Change log from this audit

The following changes were made on the existing Stage 8 feature branch only:

- Added a short draft story and conversation prompts to The Picture Detective.
- Corrected Pattern Parade's objective mapping and made its example less dependent on colour recognition.
- Strengthened Everyday Materials Detective's explicit object-safety guidance.
- Clarified voluntary participation and non-pressuring feedback for Let's Take Turns.
- Replaced the activity validator's duplicated objective allowlist with the learning catalogue and added age-band compatibility validation.
- Added automated assertions for these Stage 8D review safeguards.

No original five activity records were changed. No production code, database, accounts, secrets, DNS or production settings were changed. No activity was approved or published.

## 8. Release decision

**Stage 8D status: review in progress. No publication approval.**

Keep the five new activities library-only drafts. Keep PR #14 in draft and unmerged until review evidence and automated checks are inspected. Preview deployments are for controlled review only. Do not promote to production.

The next best action is to inspect the CI result for the latest audit changes, then continue specialist content review and complete the remaining blueprint decisions. This audit should be updated as evidence is produced; it is not a substitute for the formal owner approval of Foundation Blueprint 1.0.


## Version 2 MVP checkpoint — 7 December 2026

The Stage 8H branch now contains a version 2 implementation of the five guided activities and age-band filtering, learning-language switching for English/Indonesian/Arabic, Arabic RTL handling, and additional browser regression coverage. The exact implementation baseline is `d68e38e6c40f3dccdc24b13340476b6f503222e9`.

This remains an isolated proof-of-concept, not a complete production platform. The public static site and the new app are still separate. No production integration, parent authentication, family/child profiles, persistent progress, database/RLS, payments or secure administration has been implemented. Those capabilities are excluded from the launch-first MVP unless a later, explicit release scope requires them.

At the time of this checkpoint, the two latest GitHub workflows had built the Worker bundle successfully but their browser-test step was still running. No current preview deployment or final test result is asserted here. The five activities remain drafts, and the educator, accessibility, safeguarding, independent localization, rights and owner release gates remain open.

**MVP direction:** prioritise a controlled, no-child-account/no-child-data learning beta using the existing public website as the public-facing surface, only after the isolated app is verified and the essential review gates are satisfied. This does not authorise a production cutover or public exposure of the preview.
