# NovaKidz website

NovaKidz is currently a responsive, static, single-page website. The active homepage is `index.html`; translated homepage copy is stored in `content/home.json`.

## Current website features

- **Languages:** English, Arabic and Indonesian, with separate language controls for the site and learning-room content.
- **Learning room:** interactive early-learning activities covering letters, numbers, colours, animals and shapes. Most interactions are tap-to-explore/listen activities; this is not yet a structured curriculum or progress-tracking system.
- **Videos:** a curated video gallery with an in-page vertical video player.
- **Latest video:** `functions/api/latest-video.js` reads the public YouTube channel feed and supplies the newest upload to the homepage.
- **Grown-ups corner:** a simple arithmetic challenge reveals grown-up links and is also used before opening external social links.
- **Responsive and accessibility foundations:** mobile-friendly layout, keyboard focus styles, dialog focus handling and reduced-motion support.

## Content and editing

- The homepage reads translated copy from `content/home.json` at runtime.
- Built-in translations in `index.html` provide a fallback if that file cannot be loaded.
- To change homepage wording today, edit `content/home.json` directly and keep all three locale entries complete.
- **There is no CMS/admin interface in this repository at present.** The repository contains no `admin/` directory or Decap CMS configuration. Do not rely on a `/admin/` editor or assume that CMS authentication is configured.
- The latest-video feature is feed-driven; it is not managed through `content/home.json`.

## Important boundaries

The current site does **not** yet include:
- Parent or child accounts and profiles
- Secure parental authentication or verified parental consent
- Persistent learning progress, learner analytics or adaptive difficulty
- Subscription, payment or billing functionality
- A private content-management/admin dashboard
- A complete structured curriculum or full learning platform

The arithmetic challenge is only a lightweight grown-up confirmation. It is **not secure authentication** and must not be treated as a security boundary for future parent accounts, parental controls, private data or administration.

## Preserve during future work

- Keep the existing English, Arabic and Indonesian experience working.
- Preserve the learning-room activities and their language controls.
- Preserve the curated video gallery and in-page video player.
- Preserve `functions/api/latest-video.js` and the homepage latest-video integration.
- Preserve the grown-up confirmation flow for its current limited purpose, unless a replacement is designed and tested.
- Keep the built-in translation fallback when changing the content-loading approach.
- Test mobile layouts, keyboard navigation and reduced-motion behaviour after changes.

## Cloudflare Pages deployment notes

The existing project setup is documented as:
- Production branch: `main`
- Framework preset: **None**
- Build command: leave blank
- Build output directory: `/`

These are repository maintenance notes, not a live verification of Cloudflare settings or deployment status. No Cloudflare configuration or secrets are stored in this repository.

## Technical notes

- The homepage is a large, self-contained `index.html` file with embedded CSS and JavaScript.
- `content/home.json` contains the editable homepage translations.
- `functions/api/latest-video.js` implements the latest-video API endpoint.
- There is no package manifest or build step in the current repository.
