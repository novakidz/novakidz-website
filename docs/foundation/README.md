# NovaKidz Foundation Blueprint 1.0

**Status:** Proposed architecture for review  
**Scope:** Planning documentation only. No application code, database, secrets, infrastructure, DNS, or production settings are changed by this blueprint.

## Purpose

Define a safe, maintainable foundation for a global, family-centred early-learning platform. Initial product scope is ages 2–5, with an architecture that can later support ages 6–12 and institutional use without premature complexity.

## Documents

1. [Application architecture and deployment decision](01-application-architecture.md)
2. [Database model and data dictionary](02-database-model.md)
3. [Roles, permissions, privacy and security](03-security-and-permissions.md)
4. [Learning content model and adaptive learning](04-learning-system.md)
5. [Hosting compatibility proof of concept](05-hosting-compatibility-proof-of-concept.md)
6. [Stage 8 educational content foundation](06-stage8-educational-content-foundation.md)
7. [Stage 8D content review package](07-stage8d-content-review-package.md)
8. [Blueprint alignment audit 1.0](08-blueprint-alignment-audit-1.0.md)
9. [UI/UX audit 1.0](09-ui-ux-audit-1.0.md)
10. [First merge readiness](10-first-merge-readiness.md)
11. [Stage 8G child-facing supportive feedback](11-stage8g-child-facing-supportive-feedback.md)
12. [Stage 8H parent-controlled age selection](12-stage8h-parent-controlled-age-selection.md)
13. [External educator review pack](13-stage8h-external-educator-review-pack.md)
14. [Human review gate evidence ledger](14-stage8h-gate-evidence-ledger.md)
15. [Launch-first MVP scope and release plan](15-launch-first-mvp-scope.md)

## Proposed product environments

- **Public:** brand, discovery, information, public videos and marketing.
- **Play:** child-facing learning experience.
- **Parents:** family accounts, child profiles, progress and controls.
- **Admin:** content creation, review, translation, publishing and platform operations.

These are separate route groups and permission boundaries in one product, not four independently deployed applications.

## Baseline decisions

- Next.js App Router, TypeScript and Tailwind CSS.
- Supabase PostgreSQL and Supabase Auth, subject to a proof-of-concept.
- PostgreSQL Row Level Security (RLS) as a mandatory data boundary.
- Parent-owned family accounts; children use a profile/session rather than independent email accounts.
- Structured, versioned and localisable learning content.
- Rule-based adaptive progression first; no black-box child profiling.
- No advertising, open chat, public child profiles or child-directed purchase prompts.
- Accessibility target: WCAG 2.2 AA.
- Preserve the current static public website while the new app is developed separately.

## Decisions still requiring validation

1. Hosting adapter and runtime: validate Next.js feature compatibility, operational burden, regional latency, observability and cost. Cloudflare currently recommends vinext for new Next.js deployments on Workers; OpenNext is a maintenance/migration path. Do not assume the existing Pages deployment can host the full app unchanged.
2. Supabase region and data-transfer implications: select after jurisdiction, latency, backup and contractual review.
3. Legal compliance: obtain qualified review for Indonesia, the US, UK/EU and each intended launch market before collecting children's personal data.
4. Consent and age-assurance flows: specify against applicable law and product risk assessment.
5. Subscription/payment provider: choose after merchant-country support, child-safety requirements, refunds, taxes and recurring-payment review.

## Scope boundaries

This is an implementation blueprint, not a legal opinion, final migration, SQL migration, production configuration or security certification. No secrets or real child data belong in this repository's planning documents.

## Source references

- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js authentication guidance](https://nextjs.org/docs/app/guides/authentication)
- [Supabase SSR authentication](https://supabase.com/docs/guides/auth/server-side)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Cloudflare Next.js on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
- [Cloudflare OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/)
- [WCAG 2.2](https://www.w3.org/TR/wcag/)
- [Indonesia PP 17/2025](https://peraturan.bpk.go.id/Details/316698/pp-no-17-tahun-2025)
- [Indonesia Permenkomdigi 9/2026](https://peraturan.bpk.go.id/Details/346040/permenkomdigi-no-9-tahun-2026)
- [FTC COPPA Rule amendments (2025)](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm)


## Launch-first execution direction — 7 December 2026

A narrow first-release scope is proposed in document 15. It prioritises the existing public site plus a controlled learning beta, while deferring accounts, persistent child data, payments and a full admin CMS. This is a delivery prioritisation proposal, not approval to deploy. The human review and production release gates remain mandatory.
