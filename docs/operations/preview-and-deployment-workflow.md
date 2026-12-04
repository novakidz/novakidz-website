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

