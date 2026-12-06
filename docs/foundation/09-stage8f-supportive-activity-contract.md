# Stage 8F — Supportive Activity Feedback Contract and Pilot Draft Revisions

**Status:** Implemented in the isolated development branch; content remains unapproved  
**Date:** 6 December 2026  
**Branch:** `stage8/educational-content-foundation`

## Purpose

Replace the universal correct/incorrect/partial feedback model in the draft activity contract. The previous shape encouraged answer-validation language even in creative and social-emotional activities, where a child's expression or interpretation may have several valid forms.

This change applies to the static Stage 8 activity library. It does not change the current child-facing guided experience, publish activities, approve curriculum or authorise production changes.

## 1. New feedback contract

Every draft activity now uses three supportive fields:

- `encouragement` — a neutral, affirming response to participation or exploration.
- `invitation` — an optional open prompt that lets the child choose whether to continue.
- `scaffold` — a gentle suggestion for exploring together, without labelling the child's response wrong.

The previous `correct`, `incorrect` and `partial` keys have been removed from the activity-library type and all ten draft records.

The library validator now rejects feedback records unless they contain exactly the three new fields and each message is non-empty.

This is a content contract, not a guarantee that every response is suitable in every context. Educators and language reviewers must still review the wording and its use in the actual activity interface.

## 2. First three pilot draft revisions

### Count the Fruit

- Digital fruit illustrations are the default; real food is no longer presented as a required material.
- A caregiver may use large, clean counters as an optional supervised extension; small loose objects and food are not required.
- The interaction accepts touching, highlighting or caregiver pointing; dragging is not required.
- Feedback invites counting together rather than marking a response incorrect.

### Imagine a Garden

- The summary and success criterion no longer require the child to describe or share a creation.
- The activity supports exploration through drawing, arranging, pointing, gesture, speech or caregiver-supported participation.
- The digital version is described around large selectable elements and simple marks; paper is optional.
- Feedback is open-ended, with no incorrect-answer state.
- The prototype completion rule explicitly says artwork is not uploaded, stored as a child profile or shared.

### A Kindness Moment

- Prompts now allow multiple feelings and possible responses, including uncertainty or choosing not to answer.
- The demonstration includes asking a trusted grown-up for help and does not insist on one interpretation.
- The completion rule makes clear that the child is not responsible for fixing another person's feelings and is not asked for personal disclosure.
- Feedback is supportive and does not classify a response as incorrect.

## 3. Validation added

The Playwright/runtime test suite now checks:
- Every activity draft has exactly `encouragement`, `invitation` and `scaffold` feedback fields.
- All three feedback messages are non-empty.
- The first three pilot drafts retain their intended non-coercive participation and privacy boundaries.
- Existing activity-library integrity and publication-gate tests continue to run.

## 4. Boundaries and outstanding work

- The ten activity records remain drafts.
- English remains draft; Arabic and Indonesian remain not started.
- Existing media placeholders and rights states remain pending.
- No educator, safeguarding, accessibility or native-language review is claimed.
- The current child-facing activity explorer was not changed by this contract update; its separate legacy presentation logic still needs a dedicated UX/content revision before any future release.
- No child accounts, progress collection, analytics, voice/image capture, admin publishing, database or production deployment were added.
- Changes remain isolated to this branch and must pass CI before being considered validated.

## 5. Next gates

1. Run and pass the full POC build and Playwright suite on the exact branch head.
2. Review the revised first three drafts with a qualified early-years educator.
3. Review physical-material safety and accessibility alternatives.
4. Finalise English source copy before Arabic and Indonesian localisation.
5. Keep the activities hidden from child-facing release until every individual gate is evidenced and explicitly approved.
