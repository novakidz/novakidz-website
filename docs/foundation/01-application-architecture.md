# 01 — Application Architecture

**Status:** Proposed  
**Decision type:** Architecture baseline; hosting adapter remains an explicit proof-of-concept decision.

## 1. Product topology

The new platform should be developed alongside the existing public site. The existing site remains the public marketing and discovery surface until a separately approved migration is planned.

| Surface | Suggested route | Audience | Primary responsibility |
|---|---|---|---|
| Public site | Existing domain | Families and visitors | Brand, discovery, public content |
| Play | `app.novakidz.com/play` | Children | Age-appropriate learning activities |
| Parents | `app.novakidz.com/parents` | Parents/guardians | Family, profiles, progress, consent, controls |
| Admin | `app.novakidz.com/admin` | Staff | Content operations and platform administration |

Route names are not security boundaries. Every request and data operation must independently enforce authentication and authorisation.

## 2. Recommended stack

- **Framework:** Next.js App Router.
- **Language:** TypeScript with strict type checking.
- **UI:** Tailwind CSS and a small, accessible design-system component library.
- **Data:** Supabase PostgreSQL.
- **Authentication:** Supabase Auth using the supported SSR integration and secure cookie/session patterns.
- **Files:** Supabase Storage or an equivalent object store, with private buckets for non-public family assets.
- **Validation:** Shared server-side schemas for every external input.
- **Testing:** Unit, component, integration, database RLS and browser end-to-end tests.
- **Observability:** Error reporting and operational metrics configured to avoid child personal data in logs.

Do not introduce microservices, a separate search cluster, event streaming platform or AI recommendation service at launch. A modular monolith is the right starting point.

## 3. Application modules

Suggested code boundaries:

```text
src/
  app/
    (public)/
    (play)/
    (parents)/
    (admin)/
    api/
  components/
    design-system/
    child/
    parent/
    admin/
  modules/
    identity/
    families/
    children/
    consent/
    catalog/
    learning/
    progress/
    rewards/
    subscriptions/
    administration/
  lib/
    auth/
    database/
    validation/
    security/
    observability/
  i18n/
  styles/
supabase/
  migrations/
  seed/
  tests/
docs/
```

The exact route groups and folder names may change during implementation, but domain boundaries should remain stable. UI components must not contain the only copy of business rules.

## 4. Request and data flow

1. Browser requests a route.
2. Server resolves the authenticated parent session where required.
3. Server checks the user's membership, role and permitted action.
4. Data access is performed using a user-scoped Supabase client.
5. PostgreSQL RLS independently checks row access.
6. Server returns only the fields needed by that screen.

For child play sessions, the server issues a short-lived, scoped play-session credential tied to one child profile and one family. It must not grant broad family-account privileges. The exact token design is to be validated in the implementation security review.

Privileged service credentials must remain server-only, be restricted to narrowly defined administrative jobs, and never be included in browser bundles or user-controlled requests.

## 5. Authentication and sessions

- Parent/guardian accounts authenticate through Supabase Auth.
- Use the supported SSR cookie integration and PKCE where required by the current Supabase guidance.
- Do not implement custom password storage.
- Require MFA for privileged staff and administrators.
- Apply rate limits to sign-in, recovery, invitation and sensitive mutation endpoints.
- Session revocation and account recovery must be tested.
- Parent authentication is distinct from legally sufficient parental consent.

## 6. Content delivery

Published learning content is versioned and read-only to normal clients. Draft content and review assets are private. Public media is served through an optimised delivery layer; private media uses authenticated access or short-lived signed URLs.

Never place a child's personal information in a public media path, URL, filename, analytics event or image metadata.

## 7. Hosting decision

**Do not lock hosting solely from familiarity with the current static website.**

Current Cloudflare documentation recommends vinext for new Next.js applications on Workers. Cloudflare documents OpenNext as a supported path for maintaining existing OpenNext applications, while recommending vinext rather than OpenNext for new applications. This is a meaningful change from the earlier generic suggestion to use Next.js plus OpenNext.

Run a deployment proof-of-concept before selecting the production route. Test:

- App Router and React Server Components.
- Supabase SSR cookies, PKCE and session refresh.
- Route Handlers and Server Actions actually needed.
- Secure environment variables and secret handling.
- Image optimisation and media delivery.
- Scheduled/background tasks if required.
- Database connectivity, connection limits and timeouts.
- Logs, tracing, error reporting and rollback.
- Build reproducibility and preview deployments.
- Regional latency from intended launch markets.
- Total monthly cost at realistic traffic levels.

Compare Cloudflare Workers with vinext against a conventional Next.js deployment platform. Choose the option with the least operational risk and best verified compatibility, not the most fashionable architecture.

The existing public site and its Cloudflare Pages deployment must not be modified as part of this proof-of-concept.

## 8. Environments and release controls

Maintain separate development, preview/staging and production environments. Each environment must have separate credentials and database projects or isolated environments. Production data must never be copied into development.

- Changes land through feature branches and pull requests.
- CI checks type safety, lint, tests, migrations and build.
- Database migrations are reviewed and version-controlled.
- Production migrations require backup/rollback planning.
- Preview deployments use synthetic data only.
- No deployment or DNS change without explicit approval.

## 9. Non-functional requirements

- Mobile-first, responsive and usable on low-to-mid-range devices.
- WCAG 2.2 AA target for parent/admin interfaces and age-appropriate accessibility for child interfaces.
- Good Core Web Vitals under realistic mobile network conditions.
- Graceful loading, empty, offline and error states.
- Media payloads optimised for bandwidth.
- Automated backups and tested restore procedures.
- No child personal data in routine analytics or error logs.

## 10. Architecture decision record

| ID | Decision | Status |
|---|---|---|
| ADR-001 | Modular monolith, not microservices | Proposed baseline |
| ADR-002 | Next.js App Router + TypeScript | Proposed baseline |
| ADR-003 | Supabase PostgreSQL + Auth | Proposed, proof-of-concept required |
| ADR-004 | Existing public site remains separate initially | Proposed baseline |
| ADR-005 | Hosting adapter selected only after compatibility test | Open |
| ADR-006 | Child accounts are parent-owned profiles, not independent logins | Proposed baseline |
