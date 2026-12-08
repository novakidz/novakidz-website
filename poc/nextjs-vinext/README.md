# NovaKidz Next.js / vinext Hosting Proof of Concept

Status: isolated technical POC. Build and local Worker-runtime browser tests passed on 5 December 2026. Not production-ready and not deployed.

## Purpose

Validate a real Next.js App Router application on Cloudflare Workers using Cloudflare's currently recommended vinext setup, without changing the existing static Cloudflare Pages website.

The application lives entirely in this directory. The repository root and current public website remain separate.

## Isolation and safety

- Work only on the isolated POC branch through pull requests.
- Do not change the root static website, its Pages project, production branch, DNS, domains, or Cloudflare infrastructure.
- No Worker deployment or production deployment is part of this POC.
- No secrets, live database, authentication, analytics, uploads, or real child/family data.
- All test data is synthetic.
- Do not merge until the scaffold, production build, and runtime tests have passed and the production deployment implications have been explicitly reviewed.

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

1. Next.js App Router pages and shared layouts.
2. React Server Component output (server-rendered timestamp).
3. Client component hydration and stateful button interaction.
4. API route handler at `/api/health`.
5. Suspense-based streamed server content at `/streaming`.
6. Production build and local Cloudflare Workers-compatible runtime.
7. Browser-level runtime checks using Playwright.
8. Stage 4 platform surfaces: Platform, Play, Parents and Admin.
9. Stage 5 locale routing for English, Arabic and Indonesian, Arabic application-frame RTL direction, language switching that preserves the current environment, and invalid-route handling.

## Stage 5 — design and multilingual foundation

The isolated application now includes locale-prefixed routes:

- `/en/platform`, `/ar/platform`, `/id/platform`
- Each locale also supports `/play`, `/parents` and `/admin`.

The shared shell includes a language switcher, responsive navigation, design tokens, visible keyboard focus states, reduced-motion support and RTL-aware layout styling. Arabic direction and language metadata are applied to the application frame.

The translations are illustrative prototype copy and require native-language review before release. Stage 7 synchronises the root HTML document's `lang` and `dir` from the locale route before first paint and again during client-side locale navigation; browser tests cover the document-level attributes. Typography still requires a deliberate font selection and language-coverage/licensing review.

The Admin route remains publicly reachable and non-functional in this prototype. It must not be exposed as a live service.

## Automated validation

The dedicated GitHub Actions workflow runs on pull requests targeting `main` that change this POC or its workflow. CI uses the committed lockfile and Node.js 22.

It then:
1. Installs the exact locked dependencies using `npm ci`.
2. Builds the Cloudflare Worker bundle.
3. Installs Chromium.
4. Starts the built app through the Cloudflare Vite plugin's local preview runtime.
5. Runs Playwright checks against that local runtime.

There is no deploy step. The workflow must never call `wrangler deploy`, `cf deploy`, or modify Cloudflare account resources.

## Verified results

Stage 4 runtime validation passed on 5 December 2026:
- Locked dependency installation, production Worker bundle build and Chromium installation.
- Four Playwright tests against the local Worker runtime.
- App Router page, server-rendered timestamp, client hydration and button interaction.
- Synthetic `/api/health` route.
- Suspense streaming route and multiple non-empty response chunks.

Stage 5 locale/design validation passed on 5 December 2026:
- Locked dependency installation and production Worker bundle build.
- Chromium installation and all browser tests.
- Locale route coverage, Arabic RTL frame, language switching that preserves the selected environment, and invalid-route handling.
- Existing Stage 4 runtime tests retained.

These results apply only to the routes and behaviors exercised by the tests. They are not a complete conformance test of every React Server Components protocol path, nor a deployed Cloudflare account/production test.

## Beta and compatibility limits

vinext is beta software. Passing POC tests establish only that the tested routes and runtime features work with the exact dependency versions recorded by the relevant branch at the time of the run.

This does not establish production readiness for the full NovaKidz platform. Later evaluation must separately test authentication/session handling, server-side authorization, family isolation and database row-level security, storage permissions, caching semantics, background jobs, observability, operational cost, and rollback.

## Deployment boundary

The existing static website remains the production website throughout this experiment. Cloudflare Pages currently deploys the root static-site build from `main`; merging an app change into `main` could trigger that production deployment. The PR preview for this POC uses the existing static-site build and is not a live preview of this application.

Do not merge or change Cloudflare configuration until a separate, safe app-preview and production deployment strategy is agreed and explicitly approved.


## Stage 6 — first playable learning activity

The localised Play environment now includes a first small interactive activity: match a target shape from three large, touch-friendly choices. It supports English, Arabic and Indonesian copy, keyboard-operable buttons, clear retry/continue feedback and a restart path. There is no timer, public score, streak, child account, progress persistence, tracking or external data request. Activity state exists only in the current browser session and resets when the page is reloaded.

This is a narrow interaction proof-of-concept, not a validated curriculum or a claim of developmental suitability. Educational review, child usability testing with appropriate consent, accessibility review and native-language review remain required before release. The activity is synthetic and must not be treated as a production learning record.


## Stage 7 — Learning Room migration

The first product-experience milestone migrates the existing static site's Learning Room into the isolated App Router application.

The Play route now includes:
- ABC exploration: 26 English letters, 28 Arabic letters, and 26 Indonesian Latin letters with familiar word and emoji associations.
- Numbers 1–10.
- Eight colour cards.
- Twelve animal cards.
- Eight shape cards.
- A learning-language selector independent of the interface language, preserving the original site's separate language controls.
- Touch-friendly topic tabs and selectable cards with visible and screen-reader selection feedback.
- RTL for Arabic learning content without changing the surrounding interface language direction.
- Responsive layouts for narrow mobile screens.

The standalone Stage 6 shape-matching activity was removed from the Shapes topic to avoid repeating the same shapes. Shapes now presents one set of eight selectable shape cards. The Learning Room is intentionally session-only: no child identity, account, tracking, remote requests, or saved progress is introduced.

The Stage 7 workflow runs dependency installation, a production Worker build, and Playwright tests against the local Worker runtime. Only after all checks pass does it deploy the isolated Preview 7 Worker. It does not deploy or replace the existing production site. The mobile topic bar uses a three-column grid so all five topics remain visible without horizontal scrolling on narrow screens.

Educational review, native-language review, child usability testing with appropriate consent, and accessibility review remain outstanding before any public release.


## Stage 8 — educational content foundation

The first structured curriculum catalogue lives in `lib/learning-catalogue.ts`. It defines five learning pillars, flexible age-band guidance for ages 2–3, 3–4 and 4–5, fifteen draft objectives (three per pillar), observable evidence, translation readiness and seven reusable activity-template types.

All initial objectives remain explicitly marked as draft. English wording, Arabic and Indonesian translations, age guidance and observable evidence require review by qualified early-years educators and local-language reviewers before publication. This catalogue is static synthetic content only: it does not connect to a database, child profiles, accounts, analytics or progress tracking.

The Stage 8 catalogue integrity test checks pillar coverage, objective IDs, age bands, evidence fields, draft status and template coverage.


## Stage 8B — representative activity drafts

The activity contract and five synthetic examples live in `lib/activity-library.ts`. The examples cover story/listening, interactive counting, open-ended creation, purposeful video with an active follow-up, and a parent-child offline conversation. Each includes versioning, objective links, age bands, instructions, demo, feedback, hints, completion criteria, accessibility alternatives, media rights and review/translation states.

All examples remain draft. Media entries are placeholders with rights pending; no video is embedded or published. This is a content-model milestone, not a complete activity UI or an educator-approved curriculum.

Preserve the current public website's curated video gallery, in-page player, latest YouTube integration and grown-up-gated external social links. The isolated POC does not replace or migrate these features.


Stage 8B mobile review follow-up: the Play environment notice now describes the guided activities rather than the earlier shape-only prototype. Garden feedback is shown only after a selection, keeping the activity panel compact on mobile.


## Stage 8C — broader activity draft set

The draft library now contains ten activity concepts, with two examples for each of the five learning pillars. The second set adds shared picture-story exploration, repeating patterns, imaginative storytelling, safe adult-led material observation and supported turn-taking. Each remains a synthetic draft with review and translation states unchanged; these additions do not create child profiles, saved progress or media publication. The library integrity test checks two activities per pillar and verifies links to the newly represented objectives.
