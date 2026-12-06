# Stage 8H — Parent-controlled age selection

**Status:** Implemented in the isolated Stage 8 branch for Preview 8 review only.  
**Approval status:** Product, educator, native-language, accessibility and safeguarding reviews remain outstanding. This implementation does not approve content for publication.

## Purpose

Make the learning experience responsive to the age range selected by a parent or guardian, while keeping the setting simple, reversible and free of child-profile data.

## Age bands

The selector preserves the current curriculum's three early-years bands and adds two future-facing bands:

| Age band | Current experience |
|---|---|
| 2–3 | Available. Smaller learning sets, simpler counting choices and three introductory activities. |
| 3–4 | Available. Intermediate learning sets, a wider counting range and four activities, including the visual growth sequence. |
| 4–5 | Available. Full current early-years learning sets, the broadest counting range and all five activities, including the kindness activity. |
| 6–8 | Not yet available. Clear message shown; no 2–5 activities are presented as suitable. |
| 9–12 | Not yet available. Clear message shown; no 2–5 activities are presented as suitable. |

The existing curriculum catalogue remains defined for ages 2–5. The two older bands are navigation placeholders only; they do not imply that objectives or reviewed activities exist for those ages.

## Interaction

- A collapsible **Grown-up settings** panel appears in the Learning Room.
- A parent or guardian can select an age band at any time.
- The choice immediately changes the visible learning set and activity options for supported ages.
- Changing the age band resets the current tile selection and letter-set position.
- The setting is held only in client-side component state. It is not written to local storage, cookies, analytics, a database or a child profile.
- Navigating away from the Learning Room resets the setting to the preview default of ages 4–5.

## Safeguards and limitations

- This is a prototype interaction, not parent authentication, identity verification, age assurance or consent.
- The collapsible panel is a usability cue, not a security boundary; a child could open it.
- No real child or family information is requested or stored.
- The age bands 6–8 and 9–12 remain unavailable until age-appropriate objectives, activities, instructions, feedback and translations are authored and reviewed.
- The activity catalogue and all existing content approval gates remain unchanged.
- No production site, database, authentication, DNS, domain or production deployment is changed.

## Automated validation results

For branch validation commit `5c17905427d12a48913838b725bf23dc6fa2dd24`:

- Stage 8 workflow run `47639599379`: successful.
- Production Worker bundle build: successful.
- Playwright Chromium suite: **68 passed**.
- Isolated Preview 8 deployment: successful.
- Preview 8 Worker version 21: `53047f54-e083-4fe7-8113-bdcc91d28a35` (100% traffic).
- Preview URL: https://preview-8.novakidz55.workers.dev

The automated suite includes the following coverage:



1. The age selector is available in English, Indonesian and Arabic.
2. Arabic layout remains right-to-left.
3. Ages 2–3 receive smaller learning sets and a reduced activity selection.
4. Ages 3–4 receive intermediate learning sets.
5. Ages 6–8 and 9–12 receive an unavailable-state message rather than early-years activities.
6. Navigating away and returning resets the selection, demonstrating that no persistent child profile is created.

Automated tests do not replace educator review, native-speaker review, physical-device checks or assistive-technology testing.

## Review required

- Early-years educator: confirm the age-band distinctions and the suitability of each currently exposed activity.
- Indonesian and Arabic native speakers: review all new parent-facing labels and notices, including Arabic RTL.
- Accessibility reviewer: inspect keyboard operation, screen-reader labels, focus visibility, contrast and touch targets.
- Safeguarding reviewer: confirm that the age setting and unavailable states are clear and do not imply secure parent verification.
- Owner: review the Preview 8 implementation before any merge decision.

**Decision:** Keep PR #14 draft and unmerged. This Stage 8H addition is for isolated preview review only; no publication or production launch is authorised.


## Owner review follow-up — clearer activity progression

A further code review found that ages 3–4 and 4–5 still exposed the same activity list. The progression now increases in visible steps: ages 2–3 see three introductory activities; ages 3–4 see four, adding the visual growth sequence; ages 4–5 see all five, including the kindness activity. Automated regression coverage checks the activity count and age-specific availability. These are prototype distinctions only and still require educator validation before any suitability claim or publication.


## Verified follow-up — distinct activity progression

This update supersedes earlier activity-progression details above where they conflict.

- Ages 2–3: three introductory activities (sound, counting and garden).
- Ages 3–4: four activities, adding the visual growth sequence.
- Ages 4–5: all five activities, including the kindness activity.
- Learning tile sets and counting choices also increase across the supported age bands.
- Stage 8 workflow run 47689213789 (run #71): successful.
- Production Worker bundle build: successful.
- Playwright Chromium suite: **68 passed**.
- Preview 8 Worker version 23: `31f31d44-6ad3-4de6-abdc-0b9f843e6586`, deployed at 100% traffic.
- Application-code validation commit: `f654c067d3b007dbaaf394799a17a147dfb61501`.
- A subsequent documentation-only commit records this result; it does not change application code.

These distinctions are prototype-level curriculum presentation choices, not validated developmental prescriptions. Qualified educator review remains required. Owner device review, native-language review, assistive-technology review and safeguarding review remain open. PR #14 remains draft and unmerged; no production change is authorised.


## Additional interaction and counting-quality corrections

A code review found two prototype issues and addressed them:

- The counting prompt previously asked how many apples could be counted while always treating three as the correct answer. It now asks the child to find a group containing the age-band target: two apples for ages 2–3, three for ages 3–4 and four for ages 4–5. The prompt is localised in English, Indonesian and Arabic, and the correct response follows the selected target.
- Changing the age band now resets the current activity, answer and garden selections. A previously selected activity that is not available in the newly selected age band cannot silently reappear when switching back.

Regression tests cover age-specific counting prompts/answers and state reset. These are interaction-quality corrections only; they do not constitute educator approval of developmental suitability.
