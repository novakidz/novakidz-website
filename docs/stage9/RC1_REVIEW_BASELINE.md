# NovaKidz Release Candidate 1: review baseline

**Status:** Frozen for independent review on 18 Dec 2026 (owner decision 17:08 Colombo; ChatGPT review: PROCEED). **This is a code freeze for review, NOT release approval.** Nothing in this document authorises publication, merge to `main` or production deployment.

## 1. What is frozen

| Item | Value |
|---|---|
| Release candidate | **RC1** |
| Application commit | **`6163d64497669d166513af660ae79fec373278a6`** (Stage 9B after PR #28, squash-merged 18 Dec 2026) |
| Pointer branch | `rc/novakidz-rc1` (points at the commit above; the commit SHA is authoritative) |
| Automated evidence | Post-merge CI run [50255824251](https://github.com/novakidz/novakidz-website/actions/runs/50255824251): type-check, production build and 113/113 browser tests passed |
| Scope | Five activities, ages 2–5, English / Indonesian / Arabic, no child data |

The review documents in this folder were refreshed after the freeze, so they point at RC1. The application code reviewers assess is the commit above.

## 2. Where reviewers see it

- **Review preview:** https://educator-preview.novakidz.pages.dev (opens on `/en/play`).
- **How it is built:** a static export of the RC1 application code, published from the `educator-preview` branch (never merged). It contains only the Play, Parents and Platform pages in EN/ID/AR. The Admin concept page, engineering test pages and build metadata are not published. There is no server code.
- **Record in every review:** the preview deployment ID, shown in the Cloudflare Pages dashboard (for example `92edc5c3`), plus the application commit above.
- **Access:** Cloudflare Access email login. The owner adds each reviewer's **own** email, approved individually and scoped to the review preview where possible. Reviewers must not use or share someone else's login code.
- **No child testing:** reviewers must not test with children or enter real child or family information.

## 3. Reviews required against RC1

| Gate | Reviewer | Status (18 Dec 2026) | Evidence / notes |
|---|---|---|---|
| Educator | Fatima, the owner's first cousin (name consent given) | **Preliminary check done**: no changes before other reviewers; "Suitable with changes in future" | Owner-relayed written answers, iPhone 16 Pro Max / iOS 26.2.1. Not yet signed on form §2 |
| Safeguarding | Independent specialist | Open | Brief: `STAGE9B_SAFEGUARDING_REVIEW_BRIEF.md` |
| Accessibility (incl. Arabic RTL) | Independent specialist | Open | Form §4 in `docs/foundation/15-stage8h-human-review-forms.md` |
| Indonesian language | Independent reviewer | Open | Must confirm "Kesal" reads as *frustrated*, not angry |
| Arabic language | Independent reviewer | Open | Must confirm "منزعج" reads as *frustrated*, not angry |
| Privacy / legal | Qualified adviser for the launch market(s) | Open | Includes the conditional vinext sessionStorage exception (review matrix §5), YouTube embeds, and whether device speech voices run in the cloud |
| Media rights | Owner | Met for the five activities | They declare no media files; audio is synthesised |
| Release authorisation | Owner | Open | Separate explicit decision after every gate above closes |

## 4. Freeze rules

1. RC1 stays at the commit above. No merges to `main`, no production deployment.
2. Findings and suggestions are recorded against RC1. RC1 is reopened **only** for a material defect or a genuine release blocker.
3. Improvement suggestions are a post-review backlog and do not change RC1. Examples: the educator's requests to narrate on-screen letters and auto-advance the Kindness story.
4. If RC1 is reopened, the new commit becomes RC2, and each affected review states whether it must be repeated.
