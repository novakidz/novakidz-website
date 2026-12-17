# Public-site containment

**Status:** Proposed in PR; not yet applied to Cloudflare Pages.

## Objective

Publish only the files required by the current public website. Repository documentation, prototypes, CI configuration, scripts, and source files must not be included in the Pages static asset output.

## Explicit public allowlist

- `index.html`
- `404.html` (English, Arabic, and Indonesian)
- `robots.txt`
- `sitemap.xml`
- `content/home.json`
- The five currently approved files under `assets/`

The build script creates `public-site/` from this allowlist. New public files must be added deliberately to `scripts/build-public-site.mjs` and its matching test.

## Pages Function

Keep `functions/api/latest-video.js` at the repository project root. Cloudflare Pages Functions are discovered from the root-level `functions/` directory, not from inside the static output directory.

Proposed Cloudflare Pages settings, to be applied only after this PR passes review:

- Build command: `node scripts/build-public-site.mjs`
- Build output directory: `public-site`
- Root directory: repository root
- Production branch: `main` (unchanged)

The automated check verifies the public output allowlist and confirms the latest-video Function source remains in its required root location. A real Cloudflare preview deployment must separately prove that the Function is deployed and responds correctly.

## PR-wide CI

`.github/workflows/novakidz-vinext-poc.yml` contains the `public-site-containment` job, which runs for every pull request, independent of changed paths. It builds and checks the allowlisted output without installing browser-test dependencies.

Do not mark this check as required until GitHub has reported its exact check name on a representative PR and it has passed.

## Preview acceptance checklist

On a dedicated preview deployment after applying the proposed Pages build settings:

- [ ] `/` returns 200 and the homepage looks unchanged.
- [ ] A nonexistent path returns the custom multilingual 404 page with HTTP 404.
- [ ] `/robots.txt` returns 200.
- [ ] `/sitemap.xml` returns 200.
- [ ] `/api/latest-video` returns 200 JSON when the public YouTube feed is available.
- [ ] `/docs/...`, `/poc/...`, `/README.md`, and `/.github/...` return 404.
- [ ] Recheck old preview deployment URLs; limiting future previews does not prove old deployments are inaccessible.
- [ ] Repeat the same checks on production only after explicit approval for the production configuration change.

No Cloudflare settings, production deployments, repository visibility, or branch protections are changed by this PR.
