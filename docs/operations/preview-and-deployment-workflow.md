# Preview and Deployment Workflow

**Status:** Proposed operating procedure — not yet configured in Cloudflare.

## 1. Current verified baseline

- The public site repository is `novakidz/novakidz-website`.
- The known public Pages address is `novakidz.pages.dev`.
- GitHub `main` is the production source branch in the current project plan; the live Cloudflare Pages settings have not been verified through the connected Cloudflare account.
- The repository currently has documentation branches from completed work. Those branches should not be deleted as a cleanup shortcut.
- No custom domain or `novakidz.com` ownership is assumed.

## 2. How Pages preview addresses work

Cloudflare Pages creates a unique hash-based URL for each preview deployment and a readable branch alias that follows the latest deployment on that branch. For a branch named `preview`, the expected alias is:

`https://preview.novakidz.pages.dev`

The branch alias is the stable address to bookmark; the hash-based URL identifies an individual deployment. Old deployments are subject to Cloudflare retention and cleanup rules, so a hash URL should not be treated as a permanent project address.

Official references:
- https://developers.cloudflare.com/pages/configuration/preview-deployments/
- https://developers.cloudflare.com/pages/configuration/branch-build-controls/

## 3. Recommended workflow for the existing public site

After Cloudflare access is restored and settings are verified:

1. Confirm the Pages project's production branch is `main`.
2. Confirm production branch auto-deploys are enabled only as intended.
3. Set preview branch control to **Custom branches**.
4. Include only `preview` and any explicitly approved short-lived PR branch patterns. Exclude unrelated branches from automatic preview builds if they are not needed.
5. Create or use one long-lived `preview` branch for a single review address: `preview.novakidz.pages.dev`.
6. Keep feature/documentation branches short-lived and merge them through PRs. Do not rely on their hash URLs as permanent links.
7. Verify that preview deployments cannot alter the production hostname or custom domains.
8. Consider Cloudflare Access for private previews if unpublished content or internal work should not be public. This must be evaluated before enabling it because it can affect reviewer access.

**Important:** Do not apply these settings until the actual Pages project and current production branch are read and confirmed. The Cloudflare connector previously returned a 403 for Pages project access. No Cloudflare setting has been changed.

## 4. Separate the future learning app from the public site

The future NovaKidz application should be built and tested as a separate project, not inserted into the current static-site Pages deployment.

- Keep the existing public site unchanged.
- Use a separate GitHub branch and isolated Cloudflare Workers project for the application proof of concept.
- Use the provider-generated `workers.dev` preview address initially; do not require a purchased domain or DNS change.
- Do not attach a custom domain or connect the new app to the existing production Pages project during the proof of concept.
- Only consider a permanent app subdomain after the app architecture and domain ownership are settled.

## 5. Cleanup policy

- Do not manually delete previews as routine housekeeping.
- Prefer Cloudflare's automatic retention policy.
- Keep the stable branch alias as the review link and use individual deployment URLs only when a particular build must be referenced.
- Delete a preview only after confirming it is not the latest deployment for a branch and is not needed for review, rollback, or audit.

## 6. Verification checklist before changing Cloudflare

- [ ] Correct Cloudflare account and Pages project identified.
- [ ] Current production branch recorded.
- [ ] Current production URL and any custom domains recorded.
- [ ] Preview branch control settings recorded.
- [ ] Existing preview aliases and deployments inventoried.
- [ ] Production and preview separation confirmed.
- [ ] Access policy implications reviewed.
- [ ] User approves the exact settings change.
- [ ] Settings changed and both production and preview URLs tested.



## Verified Stage 8H environment update — 9 December 2026

The following live Cloudflare control-plane state was checked for the connected NovaKidz account. This supersedes the earlier statement above that Pages settings had not yet been verified.

### Existing public Pages project

- Project: `novakidz`; Pages subdomain: `novakidz.pages.dev`.
- GitHub source: `novakidz/novakidz-website`.
- Production branch: `main`.
- Preview deployments: enabled for all branches.
- Production deployments: enabled for the production branch.
- Pages build command: `exit 0`; destination directory: repository root (`.`).
- Canonical production deployment is a separate `main` deployment. The Pages preview generated from the Stage 8 branch is not the intended running vinext application preview; do not use it as a substitute for Preview 8.

> **Superseded, 17–18 Dec 2026.** The `preview-8` Worker was taken offline on 17 Dec 2026, and Worker deploy steps were removed from the stage workflows. Cloudflare Access now protects every `*.novakidz.pages.dev` preview, so the Access statements below are out of date. The current review preview for release candidate RC1 is https://educator-preview.novakidz.pages.dev (a static export; see `docs/stage9/RC1_REVIEW_BASELINE.md`). The section below is kept as a historical record.

### Isolated application Worker

- Dedicated Worker name: `preview-8`.
- Review base URL: https://preview-8.novakidz55.workers.dev
- Application routes: `/en/platform` and `/en/play`.
- Latest checked deployment routes 100% to Worker version 40 (`2fecaaa6-fddf-4e66-882b-fc865cc59b55`).
- workers.dev subdomain and preview deployments are enabled.
- The Stage 8 GitHub Actions workflow names only `preview-8` before deploying. The PR validation workflow builds and tests but does not deploy.
- The Stage 8 workflow now runs the complete Chromium browser suite before deploying to the isolated Worker. Preview deployment steps are guarded by `success()`, so a failed build, Chromium installation or browser test prevents a new Preview 8 deployment. This is a preview promotion safeguard, not a production release process.

### Controls and limitations

- No Pages settings, DNS records, custom domains, production routes or production deployments were changed during this verification.
- The Worker control-plane deployment and version are verified. A direct live-route visual check and owner-PC review remain outstanding.
- The Cloudflare Access API explicitly reports `access.api.error.not_enabled` for this account. Cloudflare Access is not enabled, so there is no account-level Access application protecting this preview. Treat the workers.dev URL as publicly reachable; do not enter real child/family data, credentials or secrets.
- Do not narrow Pages preview branch settings or change production deployment controls as part of Stage 8H without a separately approved change. No such change is needed for the current isolated preview.

