# NovaKidz — repository asset and third-party source inventory

**Prepared:** 9 December 2026  
**Source ref inspected:** `stage8/educational-content-foundation` at `5a2f8f0321b66ab5afd85e2795884cb28d547cbf`  
**Scope:** Complete recursive Git tree enumeration for this ref plus source inspection of the active homepage and latest-video function. This is an inventory, not a rights clearance or full deployed-runtime audit.

## Repository enumeration

- Recursive Git tree returned `truncated: false`.
- 70 tracked file blobs were enumerated.
- Five tracked image/vector files matched common image/font/audio/video extensions.
- No tracked font, audio or video binary files were found by extension in this repository tree.
- This does not include external network assets, untracked deployment configuration, provider-managed files or assets returned dynamically by third parties.

## Tracked visual assets

| Path | Format / size | Observed use | Rights evidence |
|---|---:|---|---|
| `assets/banner-ar.jpg` | JPEG / 113,531 bytes | Arabic homepage banner selected by the language switch | Creator/source/assignment/licence not evidenced |
| `assets/banner-id.png` | PNG / 1,758,682 bytes | Indonesian homepage banner selected by the language switch | Creator/source/assignment/licence not evidenced |
| `assets/nova-mascot.png` | PNG / 904,302 bytes | Homepage star/mascot artwork | Creator/source/assignment/licence not evidenced |
| `assets/nova-star-logo.svg` | SVG / 899 bytes | Favicon and site identity | Creator/source/assignment/licence not evidenced |
| `assets/og-card.svg` | SVG / 2,478 bytes | Open Graph and social preview image | Creator/source/assignment/licence not evidenced |
| Inline JPEG data URI in `index.html` | Embedded in HTML; source image approximately 175 KB decoded in prior targeted inspection | English/default homepage banner | Original creator/source/assignment/licence not evidenced |

**Disposition:** all six identified first-party visual assets remain pending documentary rights evidence. Repository presence or apparent first-party branding is not proof of ownership.

## External media and font dependencies

### Google Fonts
The active `index.html` loads Nunito and Noto Naskh Arabic from Google Fonts using a stylesheet request to `fonts.googleapis.com`. The source requests families and weights; the exact deployed font files/responses and their applicable licence notices were not captured in this inspection.

Actions:
- Confirm exact family/version/weight files served to users and preserve licence evidence.
- Assess the third-party request and metadata disclosure in the privacy/data-flow review.
- Consider self-hosting after verifying licence and technical suitability, if appropriate.

### YouTube
The active homepage uses:
- Four fixed YouTube thumbnail image URLs from `i.ytimg.com`.
- A dynamic latest-video feed fetched server-side from the YouTube Atom feed in `functions/api/latest-video.js`.
- A dynamic thumbnail URL constructed from the feed's video ID.
- YouTube embeds from `www.youtube-nocookie.com` for video playback.

Actions:
- Inventory the exact four curated video IDs and their channel/rights status.
- Verify the channel's rights to the video and thumbnail content and suitability for the intended child audience.
- Review embed behavior, privacy notices/consent requirements and third-party network requests.
- Establish a content moderation and removal process for the feed-driven latest upload; a public channel feed is not automatically child-suitable.

## Stage 8 app distinction

The separate Stage 8 vinext application source inspected in this pass uses text, Unicode/emoji symbols and CSS-drawn elements for the Learning Room and Activity Explorer. The five exposed activities have empty activity-level media arrays in the catalogue. This does not clear the separate static homepage assets or YouTube/Google dependencies.

## Rights evidence register — required per item

For each visual asset and any external media, record:
- Creator and rights holder.
- Original source file/URL and creation date.
- Written assignment, contract or licence copy.
- Commercial web/app use, modification, territory and duration.
- Attribution wording and placement.
- Any model/guardian release, trademark or third-party restrictions.
- Reviewer, date, evidence location and final decision: cleared / replace / pending.

## Immediate release implications

- Do not mark the asset-rights gate complete based on this inventory.
- Keep the six visual assets pending until source/ownership evidence is attached or replace assets with verified alternatives.
- Treat Google Fonts and YouTube as external service dependencies for privacy and child-suitability review.
- Do not assume that YouTube's no-cookie embed hostname removes all privacy or consent obligations.
- Re-run this inventory against the exact release commit and deployed build output before launch.

## Status

- Repository tree enumeration: completed for the specified commit.
- Tracked visual asset identification: completed for the specified commit.
- Font and YouTube integration identification: completed at source level.
- Rights/permissions clearance: pending.
- Full deployed asset/network audit and external-service legal/privacy review: pending.
