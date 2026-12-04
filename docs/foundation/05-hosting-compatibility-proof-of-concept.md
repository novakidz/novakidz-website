# Hosting Compatibility Proof of Concept

**Status:** Test plan only — no application scaffold, dependencies, database, or deployment created.

## 1. Objective

Choose a hosting path for the future NovaKidz learning application using evidence from a small, disposable compatibility test. The existing public website and its Cloudflare Pages deployment must remain untouched.

## 2. Candidates

| Candidate | Role in evaluation | Important caveat |
|---|---|---|
| Cloudflare Workers + vinext | Primary Cloudflare candidate for a new full-stack Next.js app | Cloudflare currently recommends vinext for new Next.js apps on Workers, but documents it as beta; compatibility must be demonstrated |
| Vercel + standard Next.js | Baseline/reference deployment | Compare operational simplicity, preview workflow, cost, and required services |
| Cloudflare Workers + OpenNext | Fallback only if a concrete vinext compatibility gap requires it | Cloudflare positions OpenNext mainly for maintaining existing OpenNext apps and recommends vinext for new projects |

Official references:
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/nextjs/

## 3. Keep the test isolated

- Create a separate proof-of-concept repository or isolated application directory only after implementation approval.
- Use synthetic test data only. Never use real child or family data.
- Use a separate Supabase test project if Supabase is included.
- Store credentials only in the platform's secret manager; never commit secrets.
- Deploy only to provider-generated preview addresses.
- Do not modify the current Pages project, its production branch, DNS, or custom domains.
- Do not build production features or migrate the public site during this test.

## 4. Minimum test application

Build only the smallest representative vertical slice:

1. A public landing route.
2. A protected parent route with sign-in and sign-out.
3. A server-rendered page that reads a synthetic family record.
4. A server route/handler that performs one authenticated, validated write.
5. A child-facing route with a scoped, non-sensitive demo profile.
6. One simple activity screen that records a synthetic learning event.
7. A small media asset and responsive image handling.

No payment processing, real child profiles, analytics tracking, messaging, AI features, or production content management in this proof of concept.

## 5. Compatibility tests

| Area | What must pass |
|---|---|
| Next.js App Router | Layouts, nested routes, loading/error states |
| React Server Components | Server rendering and client interaction behave correctly |
| Supabase SSR/Auth | Cookie handling, PKCE callback, session refresh, sign-in/out |
| Database security | Row Level Security blocks cross-family reads and writes |
| Route Handlers | Authenticated read/write, validation, error handling |
| Middleware/proxy | Protected routes cannot be bypassed |
| Runtime compatibility | No unsupported Node APIs or hidden platform assumptions |
| Media | Image delivery, caching, and upload strategy are viable |
| Preview workflow | PR/branch preview builds reliably without touching production |
| Operations | Logs, error visibility, rollback, backups, and secrets management |
| Performance | Mobile load, server response, and interaction responsiveness |
| Cost | Expected cost at pilot scale and realistic growth scenarios |

Security tests must include unauthenticated access, expired sessions, a user attempting to access another family's records, and a child-scoped session attempting a parent-only action.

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

The proof of concept is complete only when:

- The same minimal feature set has been tested on the viable candidates.
- All security-critical tests pass.
- Known compatibility gaps and workarounds are documented.
- Preview and rollback procedures are demonstrated.
- A cost estimate is documented with assumptions.
- A recommendation is presented for approval before production architecture is locked.

## 8. Current decision

No hosting provider is selected yet. The current evidence makes Workers + vinext the Cloudflare candidate worth testing first, not an automatic final decision. The test must account for vinext's beta status and compare it with standard Next.js hosting. The existing static site remains on its current deployment throughout.
