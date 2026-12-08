# NovaKidz — technical privacy and data-flow source map

**Prepared:** 9 December 2026  
**Source ref:** `stage8/educational-content-foundation`, commit `5a2f8f0321b66ab5afd85e2795884cb28d547cbf`  
**Status:** Source-level technical map only. Not a packet capture, hosting-log audit, DPIA or legal conclusion.

## 1. Surfaces distinguished

The repository contains two separate web surfaces:
1. The active static homepage in root `index.html`, deployed through the Pages project.
2. The Stage 8 vinext application under `poc/nextjs-vinext`, deployed separately to the isolated Preview 8 Worker.

Do not assume the data-flow behavior of one surface describes the other.

## 2. Static homepage — source-observed flows

| Flow | Source behavior | Data / metadata to assess |
|---|---|---|
| Homepage translations | Browser fetches `/content/home.json` | Request metadata visible to the hosting/CDN layer; response is public static copy |
| Language preferences | Browser writes `nk-learn` and `nk-explain` to `localStorage` | Device-local language preferences; no child profile is created by this code |
| Google Fonts | Browser requests stylesheet from `fonts.googleapis.com` and font files as directed by the returned CSS | IP address, request headers and other connection metadata may be disclosed to Google; verify current browser/network behavior and applicable notice/consent |
| Curated YouTube thumbnails | Browser requests images from `i.ytimg.com` | IP address and request metadata may be disclosed to YouTube/Google |
| Latest video metadata | Browser requests same-origin `/api/latest-video`; the Pages Function fetches YouTube's public Atom feed server-side | Hosting provider handles request metadata; server function contacts YouTube; the returned video ID/title are public channel content |
| Latest video thumbnail | Browser loads a thumbnail URL from `i.ytimg.com` after receiving the API response | IP address and request metadata may be disclosed to YouTube/Google |
| Video playback | Browser creates an iframe at `www.youtube-nocookie.com/embed/{videoId}` after the visitor selects a video | Third-party embed/network behavior; verify current cookies/storage, IP/device disclosures, autoplay and consent implications |
| Social links | Homepage exposes outbound social links | A user who follows a link leaves NovaKidz for the external platform; verify labels, destination integrity and child-facing suitability |

The static homepage's source also contains a localStorage write for language preferences. Any earlier statement that the entire website uses no browser storage is too broad and should be corrected. The inspected key values are language choices, not child identity or learning-progress records.

## 3. Stage 8 vinext app — source-observed flows

- Learning Room topic, selected tile, age-band selector, and Activity Explorer answers use React component state in the inspected components.
- The age-band selector is reset to its default when the page reloads; the code explicitly says it is not saved to a child profile.
- The garden selections and activity responses are held in component state and are not uploaded by the inspected components.
- The app exposes a synthetic `/api/health` response for runtime validation.
- The inspected app components do not show analytics SDKs, browser localStorage writes, cookies, child audio capture, child content upload or account/profile API calls.
- This does not establish what Cloudflare operational logs, network infrastructure, dependencies, browser extensions or other provider systems process.

## 4. Important limitations

This source map is not a live network capture. It does not establish:
- exact cookies or local storage created by third-party scripts/iframes at runtime;
- all request headers, IP retention, CDN/WAF logs, telemetry, error logs or hosting provider access;
- the current Cloudflare account-level retention and subprocessors;
- whether external resources behave differently across browsers, regions or consent states;
- the complete dependency runtime behavior;
- territorial/legal obligations or whether consent is required.

## 5. Actions before launch

1. Capture a clean-browser network trace for both surfaces, all three locales and representative desktop/mobile browsers.
2. Inspect cookies, localStorage, sessionStorage, IndexedDB, service workers and third-party iframe behavior before and after consent choices.
3. Obtain Cloudflare Pages/Workers, Google Fonts and YouTube data-processing/retention details relevant to the account and regions.
4. Decide whether to self-host fonts and thumbnails or defer third-party media until a caregiver choice, based on counsel's advice.
5. Document all server logs, edge logs, retention periods, access controls and incident response.
6. Update caregiver privacy notices and consent/age-assurance UX based on qualified counsel's assessment.
7. Repeat the capture against the exact production candidate; do not rely on this source inspection alone.

## 6. Release disposition

- Static homepage localStorage use: identified (language preferences only in inspected code).
- Static homepage third-party requests: identified (Google Fonts, YouTube feed, thumbnails and embeds).
- Stage 8 app child data flows: no child profile/progress/upload flow observed in inspected components.
- Provider/edge logs and third-party runtime storage: unverified.
- Full privacy assessment, DPIA and legal approval: pending.
