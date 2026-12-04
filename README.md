# NovaKidz website

Responsive, static NovaKidz website. The active homepage is implemented in `index.html`; the editable homepage copy is loaded from `content/home.json`.

## Cloudflare Pages

- Production branch: `main` → https://novakidz.pages.dev/
- Legacy Preview branch: `ui-redesign` → https://ui-redesign.novakidz.pages.dev/
- Framework preset: **None**
- Build command: leave blank
- Build output directory: `/`

The production workflow now targets `main`. Changes to production content are made through the CMS after authentication has been verified.

## CMS

The Decap CMS editor is located at `/admin/`. Its GitHub backend targets `main`, and the active homepage fetches `content/home.json` at runtime.

The CMS currently manages translated copy for:
- Hero heading and introduction
- Watch card title, description and link text
- Learning card title, description and link text

English, Arabic and Indonesian content are kept separate. The homepage retains built-in translations if the content file cannot be loaded.

**Before using the CMS:** verify that the Cloudflare OAuth Worker and GitHub OAuth application are configured, and complete a test login and content save. OAuth secrets must remain in Cloudflare Worker secrets and must never be committed to this repository.

The CMS does not manage learning activities, video IDs, video playback, visual assets or the latest-video API.

## Maintenance

- Preserve `functions/api/latest-video.js`; it powers the latest-video feature.
- The active homepage embeds its styles and scripts. The obsolete standalone `script.js` and `styles.css` files were removed.
