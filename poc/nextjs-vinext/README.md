# NovaKidz Next.js Hosting Proof of Concept

Status: isolated setup plan; not production-ready.

## Purpose

Test whether a small Next.js App Router application can run reliably on Cloudflare Workers using vinext, without changing the existing static Cloudflare Pages website.

## Isolation rules

- This work stays on the `poc/nextjs-vinext` Git branch.
- The existing website and Pages project remain unchanged.
- Do not merge this branch into `main`.
- Do not connect a domain, alter DNS, create production resources, or deploy a Worker without explicit approval.
- Use synthetic test data only. Do not connect Supabase or store real family/child information during this first pass.
- Do not add secrets to Git.

## Why vinext

Cloudflare currently recommends vinext for new Next.js applications on Workers. It supports the App Router, React Server Components, route handlers, server actions, streaming SSR, and middleware, but remains in beta. Compatibility must be tested before any adoption.

Official guide: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/

## Bootstrap

Use Cloudflare's supported scaffold rather than hand-writing generated platform configuration:

```bash
pnpm create vinext-app@latest novakidz-poc
```

Keep the generated application inside this isolated POC directory/repository workspace. Do not run a deploy command.

If using Cloudflare C3 instead, the official alternative is:

```bash
npm create cloudflare@latest -- novakidz-poc --framework=next
```

Do not run both scaffolding commands in the same directory.

## Initial test page

The first page should be a simple, non-child-facing technical test page that confirms:

1. App Router page and shared layout render.
2. React Server Component renders on the server.
3. A route handler returns a predictable JSON response.
4. A client component hydrates and responds to a click.
5. Server-side runtime can execute on the Cloudflare Workers-compatible runtime.

No authentication, database, uploads, analytics, or child-facing learning content in this first pass.

## Validation gates

- Install completes from a clean checkout.
- Development server starts.
- Production build completes.
- App Router page and route handler pass local tests.
- Worker preview build runs in the local Cloudflare runtime.
- No secrets or real personal data are used.
- Record every compatibility issue and workaround.

Only after these checks pass should a separate, explicitly approved isolated Cloudflare Worker deployment be considered.

## Decision

Do not select hosting for the full NovaKidz platform based on a successful hello-world page alone. The later evaluation must include Supabase SSR/Auth cookies and session refresh, server-side authorization, family-isolation/RLS tests, storage permissions, and operational cost/rollback review.
