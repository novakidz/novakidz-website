# NovaKidz Next.js / vinext Hosting Proof of Concept

Status: isolated technical POC. Not production-ready and not deployed.

## Purpose

Validate a real Next.js App Router application on Cloudflare Workers using Cloudflare's currently recommended vinext setup, without changing the existing static Cloudflare Pages website.

The application lives entirely in this directory. The repository root and current public website remain separate.

## Isolation and safety

- Work only on branch `poc/nextjs-vinext` through PR #10.
- Do not change the root static website, its Pages project, production branch, DNS, domains, or Cloudflare infrastructure.
- No Worker deployment or production deployment is part of this POC.
- No secrets, live database, authentication, analytics, uploads, or real child/family data.
- All test data is synthetic.
- Do not merge until the scaffold, production build, and runtime tests have passed.

## Official setup

Cloudflare's current Next.js guide recommends vinext for new Next.js applications on Workers. It documents both a Cloudflare-ready C3 scaffold and a non-destructive `vinext init` path for an existing Next.js application.

Official guide: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/

This POC uses the documented existing-app initialization path so the isolated App Router test source can remain in place:

```bash
npm install
npx vinext init --platform=cloudflare --name novakidz-poc --cdn-cache=none --data-cache=none --image-optimization=none
npm install
```

The explicit cache and image choices make initialization non-interactive and avoid creating or connecting external services. Generated Cloudflare configuration must remain scoped to this POC directory.

Cloudflare documents these scripts after initialization:

- `npm run dev:vinext`
- `npm run build:vinext`
- `npm run start:vinext`

No deploy script is to be run.

## What this POC tests

1. Next.js App Router page and shared layout.
2. React Server Component output (server-rendered timestamp).
3. Client component hydration and stateful button interaction.
4. API route handler at `/api/health`.
5. Suspense-based streamed server content at `/streaming`.
6. A production build and local Cloudflare Workers-compatible runtime.
7. Browser-level runtime checks using Playwright.

## Automated validation

The GitHub Actions workflow `.github/workflows/novakidz-vinext-poc.yml` runs only for pull requests targeting `main` that change this POC or its workflow. The generated scaffold and lockfile are committed to this branch, so CI uses `npm ci` and does not mutate the branch.

It then:
1. Installs the exact locked dependencies using Node.js 22.
2. Builds the Cloudflare Worker bundle.
3. Installs Chromium.
4. Starts the built app through the Cloudflare Vite plugin's local preview runtime.
5. Runs Playwright checks against that local runtime.

There is no push-triggered duplicate workflow, no CI branch-write permission, and no deploy step. The workflow must never call `wrangler deploy`, `cf deploy`, or modify Cloudflare account resources.

## Beta and compatibility limits

vinext is beta software. A passing POC establishes only that the tested routes and runtime features work with the exact dependency versions recorded by this branch at the time of the run.

It does not establish production readiness for the full NovaKidz platform. A later evaluation must separately test authentication/session handling, server-side authorization, family isolation and database row-level security, storage permissions, caching semantics, background jobs, observability, operational cost, and rollback.

## Decision gate

Keep PR #10 open and in draft until the scaffold is committed, the production build succeeds, and the local Worker runtime/browser tests pass. Record actual CI results and limitations before requesting merge.

The existing static website remains the production website throughout this experiment.
