# NovaKidz website

Responsive, static NovaKidz website. The active homepage is currently implemented in `index.html`; its interactive features and language content are embedded in that file.

## Cloudflare Pages environments

- Production branch: `main` → https://novakidz.pages.dev/
- Preview branch: `ui-redesign` → https://ui-redesign.novakidz.pages.dev/
- Framework preset: **None**
- Build command: leave blank
- Build output directory: `/`

Changes to `ui-redesign` should be reviewed on the Preview URL before anything is merged into `main`. Do not change the production branch setting.

## CMS status

The Decap CMS editor is located at `/admin/`. Its GitHub backend is configured to write to `ui-redesign`, not `main`, so Preview edits cannot directly change the production branch.

**The current CMS content model is not yet connected to the active homepage.** The editor writes `content/home.json`, while the active page currently renders its content from `index.html`. Do not use the CMS to make live homepage copy changes until this integration is redesigned and tested.

The OAuth Worker URL is configured in `admin/config.yml`. Keep GitHub OAuth secrets in Cloudflare Worker secrets only; never commit them to this repository.

## Cleanup notes

The active homepage uses embedded styles and scripts. The old standalone `script.js` and `styles.css` files were removed because the active page does not load them. The latest-video API endpoint in `functions/api/latest-video.js` is active and must be preserved.

