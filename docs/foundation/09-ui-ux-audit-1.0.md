# UI/UX Audit 1.0 — Preview Experience

**Status:** Initial source-based audit  
**Scope:** Isolated Next.js/vinext proof of concept on `stage8/educational-content-foundation`  
**Evidence:** Review of the current route, shell, learning-room, activity-explorer and stylesheet source. This is not a live-device visual inspection; screenshots and hands-on browser testing remain part of the next validation pass.

## Executive assessment

**Overall: AMBER — sound foundations, but the preview still reads as a functional prototype rather than a finished learning product.**

The current experience has a coherent warm palette, responsive grids, language switching, basic RTL handling, focus-visible states and reduced-motion support. The main weakness is not missing decoration alone: the four environments have limited visual hierarchy and little distinction, while Play has useful learning controls but sparse feedback and placeholder media.

## Findings

### P1 — Improve the first impression and visual hierarchy
- The platform landing page uses three visually similar cards. The hierarchy is clear but generic; the page does not yet communicate a distinctive NovaKidz learning world.
- The hero is mostly a heading and paragraph on the page canvas. It needs a stronger visual anchor, clearer product promise and more intentional separation from the content below.
- Cards have consistent spacing and radius, but lack meaningful visual grouping, illustration or distinctive interaction feedback.

### P1 — Make Play feel like an engaging learning space
- Learning Room has five topic tabs, language selection, paged alphabet tiles and responsive tile grids. This is a solid interaction foundation.
- The topic tiles are mostly uniform buttons with emoji/shape representations. Add clearer visual rhythm, larger touch targets where practical, and a more visible selected state.
- The Activity Explorer is text-and-button driven. Its video item is explicitly a placeholder, not playable media. Do not present it as a finished video feature.
- Keep the experience low-pressure: no scores, no forced completion, and no autoplay/chaining.

### P1 — Clarify the boundaries of adult-facing areas
- Parents uses a native `details` disclosure and explicitly states that the prompt is not identity verification. Preserve that honesty; it is not a security gate.
- Admin currently renders informational workflow cards, not a working content-management interface. Avoid implying that publishing or permissions are implemented.
- Parent and admin capabilities must remain distinct from child-facing Play.

### P2 — Accessibility and responsive refinements
- Positive foundations: visible keyboard focus, reduced-motion handling, semantic headings, selected-state attributes, live status text and mobile single-column card layouts.
- Review tab keyboard behaviour, contrast for muted text and active states, Arabic typography/spacing, zoom/reflow and touch target sizes in real browsers.
- Verify the grown-up disclosure and all activity controls with keyboard and screen reader testing.

### P2 — Content and language quality
- English, Arabic and Indonesian interface copy exists in the prototype, but this does not establish professional translation or educational review.
- Confirm Arabic shaping/RTL and Indonesian terminology with reviewers before any family-facing release.
- Retain a clear distinction between the existing public video library and the separate, still-developing learning-video concepts. This audit does not recommend removing public videos or social links.

## Priority improvement backlog

1. Give the platform hero and environment cards a stronger, recognizable visual hierarchy without changing the information architecture.
2. Improve the Play surface: topic navigation, tile feedback, activity panel and small-screen spacing.
3. Add purposeful visual identity to each environment while preserving shared navigation and accessibility.
4. Conduct live preview checks at phone, tablet and desktop widths; capture screenshots for visual comparison.
5. Complete keyboard, screen-reader, contrast, RTL and reduced-motion checks before calling the experience release-ready.

## Guardrails

- Preview branch only. No production site, DNS, database, accounts, secrets or live user data changed.
- Preserve the current public website, including its public video and social features.
- Kids Profile & Achievement Page and NovaKidz Mail remain R&D proposals only; this audit does not approve either.
- Blueprint 1.0 remains **Proposed architecture for review**.
- This source-based audit is not a formal accessibility audit, usability study, security assessment or release approval.

## Audit decision

Proceed with a restrained visual improvement pass on the isolated preview, then repeat the audit using actual browser/device evidence. Do not defer all UI/UX review until the end: this is the first checkpoint, with a final usability and accessibility pass still required before release.

## Automated browser regression evidence — 6 December 2026

The isolated Playwright suite now adds narrow-screen layout checks at 320 CSS pixels for English, Indonesian and Arabic:

- Learning Room tabs and tile grid remain within the viewport without horizontal overflow.
- Activity picker and activity stage remain within the viewport.
- Activity choice buttons are checked for minimum 44px height and horizontal containment.
- The seed-to-plant concept visual has a localized accessible name in all three interface languages.
- Existing checks cover keyboard topic navigation, Arabic RTL arrow behaviour, localized content and language switching.

The expanded activity-choice test exposed a real Indonesian narrow-screen overflow caused by a long unbroken choice label. The preview CSS now applies safe word wrapping to activity choice buttons. The corrected suite passed in both GitHub Actions workflows, and the isolated Preview 8 deployment completed successfully.

This evidence is automated Chromium coverage at a defined viewport, not a manual inspection on physical phones or tablets. It does not establish screen-reader compatibility, colour-contrast compliance, translation quality or overall accessibility conformance; those reviews remain open.


## Additional accessibility regression evidence — 6 December 2026

The latest preview-only pass adds:
- Keyboard activation of the activity picker with Enter.
- Keyboard activation of activity choices with Space.
- Verification that focus is visibly indicated on the activity picker.
- Verification that response feedback is exposed through the existing status region and reset clears that feedback.
- A guard confirming the ten unreviewed Stage 8B library drafts do not appear in the child-facing activity picker.
- A focused contrast correction for small accent eyebrow text. The foreground changed from the palette accent `#398c83` to `#28786f`; calculated contrast against the `#fffdf9` surface is approximately 5.16:1, above the WCAG AA 4.5:1 threshold for normal text.

The exact branch head `9e412cbc91bfcc7de83b3f9a35af881639710d68` passed both the isolated POC browser/build workflow (run `47629311862`) and Stage 8 educational-content workflow (run `47629307780`). Stage 8 also deployed the isolated Preview 8 Worker successfully.

These are automated Chromium checks and a targeted colour calculation. They are not a complete WCAG audit, screen-reader test, manual device review, translation review or usability study. Remaining checks are still open.


## Numbered-label contrast regression and final browser verification — 6 December 2026

A follow-up regression initially failed because the test queried `.learning-number`, a selector not rendered on the platform overview. The actual numbered labels use `.workflow-step`. The test now targets the rendered element and verifies its computed foreground is `rgb(40, 120, 111)`.

The exact branch head `d25d086b420fcc761e0c730378c2a43f6696a4d2` passed the full isolated Playwright Chromium suite: 63 tests passed (Stage 8 run `47631466658`; isolated POC run `47631469609`). The Stage 8 workflow also completed the production Worker build and deployed isolated Preview 8 successfully. Cloudflare reports Preview 8 version 18 at 100% traffic in the isolated preview environment.

This confirms automated browser coverage and preview deployment only. It is not physical-device testing, a screen-reader assessment, a complete WCAG audit, or professional translation/educator review. Those gates remain open.
