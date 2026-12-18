# Hosting Compatibility Proof of Concept

**Status:** Partial application-runtime proof of concept; hosting decision remains open.  
**Scope:** Isolated Next.js/vinext application in `poc/nextjs-vinext/`, deployed only to the dedicated Preview 8 Worker. No production application, database, authentication or child data is connected.

## 1. Objective

Evaluate whether the new NovaKidz application can run on Cloudflare Workers using vinext, while preserving the existing public website and its deployment. This is an incremental compatibility test, not a production architecture decision.

## 2. Candidates

| Candidate | Role in evaluation | Important caveat |
|---|---|---|
| Cloudflare Workers + vinext | Current isolated proof-of-concept candidate | Cloudflare documents vinext as beta; compatibility and operational suitability must be demonstrated |
| Vercel + standard Next.js | Baseline/reference deployment | Must be compared using the same representative feature set, cost assumptions and operational criteria |
| Cloudflare Workers + OpenNext | Fallback only if a concrete vinext compatibility gap requires it | Cloudflare positions OpenNext mainly for maintaining existing OpenNext apps and recommends vinext for new projects |

Official references:
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/nextjs/

## 3. Isolation and deployment boundaries

- The POC lives under `poc/nextjs-vinext/` on the Stage 8 feature branch.
- Preview deployment uses the dedicated Worker name `preview-8`.
- Stage 6 and Stage 7 use separate Worker names; do not reuse or repurpose them for production.
- The pull-request validation workflow builds and runs tests locally; it does not deploy.
- The Stage 8 branch workflow deploys only to the Preview 8 Worker after successful build and browser tests.
- Synthetic content only. No real child or family data.
- No changes to the existing public website's root `index.html`, custom domains, DNS, production database or production application settings as part of this POC.
- No production deployment or cutover is authorised by this proof of concept.

## 4. What has actually been tested

The current POC includes:
- Next.js App Router-style route structure and localised environment routes.
- React Server Component rendering and client hydration.
- A streaming SSR test route.
- A synthetic health endpoint.
- Platform, Play, Parents and Admin prototype routes.
- English, Arabic and Indonesian locale handling, including basic RTL direction.
- Interactive Learning Room and activity prototypes.
- Playwright browser tests against a locally built Worker.
- Build and preview deployment to the isolated Preview 8 Worker.

These results establish a useful first runtime slice. They do **not** establish full Next.js feature compatibility or production readiness.

## 5. Compatibility tests still required

| Area | Current evidence | Remaining work |
|---|---|---|
| App Router | Prototype routes render and route tests pass | Test loading/error boundaries, dynamic rendering and the exact features planned for production |
| React Server Components | SSR, hydration and streaming checks exist | Broader compatibility and regression coverage |
| Supabase SSR/Auth | Not connected | Test cookies, PKCE callback, session refresh, sign-in/out and revocation in a separate synthetic-data project |
| Database security | No database connected | Implement schema, grants and RLS; prove cross-family reads/writes are denied |
| Route Handlers | Synthetic health endpoint exists | Test authenticated, validated reads and writes and error handling |
| Middleware/proxy | Not established as a security boundary | Test protected-route enforcement and bypass attempts |
| Runtime compatibility | Worker build and local browser tests exist | Audit Node API compatibility, limits, timeouts and production observability |
| Media | Placeholder only | Test image delivery, caching, upload and private asset access |
| Preview workflow | Dedicated Preview 8 deployment exists | Test rollback, concurrent deployments, secret scope and branch protections |
| Operations | Not established | Test logs, error reporting, backups, restore, incident response and rollback |
| Performance | No comparative benchmark | Measure mobile load, server response and interaction in intended launch markets |
| Cost | No validated estimate | Model pilot and growth scenarios across candidates |

Security testing must include unauthenticated access, expired/revoked sessions, cross-family access attempts and child-scoped sessions attempting parent-only actions.

## 6. Decision method

Score each candidate from 1–5 against:
- Compatibility and reliability: 25%
- Security and Supabase integration: 20%
- Preview/deployment workflow: 15%
- Performance in target markets: 15%
- Operating simplicity: 10%
- Cost predictability: 10%
- Portability and exit options: 5%

A platform must pass every security-critical test before its weighted score is considered. A lower cost cannot compensate for a failed security test.

## 7. Exit criteria

The hosting proof of concept is complete only when:
- The same representative feature set has been tested on viable candidates.
- All security-critical tests pass.
- Known compatibility gaps and workarounds are documented.
- Preview, secret handling and rollback procedures are demonstrated.
- Performance and cost estimates are documented with assumptions.
- A recommendation is presented for owner approval before production architecture is locked.

## 8. Current decision

**No hosting provider is selected.** Workers + vinext has passed an initial application-runtime and preview-deployment slice, so it is a credible candidate for further testing—not an automatic final choice. The beta status and missing Supabase/security/operations tests remain material limitations. Compare it with standard Next.js hosting before committing the production architecture.

The existing public website remains on its current deployment throughout this evaluation.
