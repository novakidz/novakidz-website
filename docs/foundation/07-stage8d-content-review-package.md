# Stage 8D — Content Review Package

**Status:** Working review package — not approved for publication  
**Scope:** Five additional activity records introduced in Stage 8C  
**Branch:** `stage8/educational-content-foundation`

## Purpose

Prepare the five draft activities for a controlled move into the NovaKidz child-facing experience. This package defines the review work and release gates. It does not approve content, clear media rights, or publish any activity.

The current child-facing guided experience continues to expose only the original five activities. The five activities below remain library-only drafts until their individual gates are satisfied.

## Activities in scope

| Activity | Intended age bands | Learning pillar | Main review focus |
|---|---|---|---|
| The Picture Detective | 3–4, 4–5 | Language and literacy | Story length, vocabulary, image rights, non-verbal response options |
| The Pattern Parade | 3–4, 4–5 | Mathematics and logic | Pattern progression, clear feedback, colour-independent cues |
| A Little Imagination Theatre | 3–4, 4–5 | Creativity and expression | Open-ended prompts; no single correct answer |
| Everyday Materials Detective | 3–4, 4–5 | Science and discovery | Adult-selected safe objects; no tasting, small parts, sharp edges or breakables |
| Let's Take Turns | 2–3, 3–4, 4–5 | Social and emotional | Voluntary participation; no forced sharing, waiting or disclosure |

## Review gates — required for each activity

An activity must pass every applicable gate before it is enabled in the child-facing experience.

### 1. Educational review

- Confirm the objective genuinely matches the activity and age band.
- Keep instructions short, concrete and suitable for the youngest listed age.
- Ensure the success criteria accept developmentally appropriate participation, including pointing, gesture, sound, speech or supported participation where relevant.
- Avoid speed, scores, pressure, punitive feedback or unnecessary repetition.
- For creative and social activities, do not impose one correct response.

### 2. Safety and safeguarding review

- Confirm materials and interactions are appropriate for the listed age bands.
- Make adult supervision explicit for offline activities and any physical materials.
- Do not ask children to share personal or sensitive experiences.
- Avoid instructions that could encourage unsafe handling, tasting or unsupervised exploration.
- Provide a clear option to pause, stop or move on.

### 3. Accessibility review

- Provide meaningful alternatives to speech, fine-motor interaction and colour-only recognition.
- Keep text readable and controls usable on mobile screens.
- Ensure the activity remains understandable with audio muted and with captions or caregiver-read text where relevant.
- Check Arabic right-to-left layout as well as English and Indonesian layouts.

### 4. Language and localization review

- Complete and review all three locales: English (`en`), Arabic (`ar`) and Indonesian (`id`).
- Use simple, natural language suitable for young children and caregivers.
- Preserve the learning intent and safety meaning; do not translate literally where that creates awkward or unclear child-facing wording.
- Verify punctuation, text direction, line wrapping, audio guidance and feedback in context.
- Translation completion alone is not approval: a competent language reviewer must mark the locale reviewed.

### 5. Media and rights review

- No image, illustration, audio or video may be used in production without a recorded source and documented permission/licence appropriate for NovaKidz use.
- Keep placeholders out of the child-facing experience.
- Confirm media is age-appropriate, accessible and consistent with the activity.
- Prefer original or properly licensed assets; retain evidence of the rights decision.
- Activities with no media still require confirmation that no unreviewed external asset is introduced.

## Activity-specific review notes

### The Picture Detective

- Keep the story short, calm and familiar.
- Ensure pictures are clear, culturally respectful and do not rely on stereotypes.
- Accept pointing, shared attention, gesture or caregiver-supported responses.
- Do not enable until story text and every illustration have completed rights and suitability review.

### The Pattern Parade

- Begin with a simple, unambiguous repeating sequence.
- Use shape, position or texture cues as well as colour so the activity is not colour-dependent.
- Ensure distractors and feedback are clear without shaming the child.
- Validate the progression for both listed age bands before release.

### A Little Imagination Theatre

- Preserve open-ended play: there must be no single expected story or answer.
- Treat sounds, gestures, drawing, pretend play and caregiver-supported choices as valid expression.
- Feedback must encourage rather than judge the child's idea.
- Optional prompts must not narrow the activity into a fixed narrative.

### Everyday Materials Detective

- The grown-up selects and checks every object before the child participates.
- Use only large, clean, non-breakable objects with no sharp edges, detachable small parts, choking hazards, toxic substances or hot surfaces.
- Do not ask the child to taste, smell closely or put objects in their mouth.
- Provide a visual-only alternative for children who do not wish to touch materials.
- Safety review must explicitly approve the final materials guidance.

### Let's Take Turns

- Keep turns brief, predictable and playful.
- Never require the child to wait, hand over a valued object, share against their wishes or continue when uncomfortable.
- Watching, indicating readiness or choosing not to join must remain acceptable.
- Avoid presenting compliance as a measure of kindness or success.

## Release checklist

For each activity, record the following before enabling it:

- [ ] Educational review approved
- [ ] Safety review approved
- [ ] Accessibility review approved
- [ ] English copy reviewed
- [ ] Arabic copy reviewed and RTL checked
- [ ] Indonesian copy reviewed
- [ ] Media rights documented, or confirmed no media is used
- [ ] Age-band suitability confirmed
- [ ] Mobile and browser tests passed
- [ ] Activity explicitly approved for child-facing publication

**Default decision:** if any required item is incomplete, the activity remains a draft and is not exposed to children.

## Implementation approach

1. Review and revise the activity records without changing the existing five live guided activities.
2. Complete English, Arabic and Indonesian copy and record review status honestly.
3. Resolve safety, accessibility and media-rights questions.
4. Implement only activities whose individual release checklist is complete.
5. Add automated tests that prevent draft, untranslated or uncleared activities from appearing in the child-facing catalogue.
6. Test English, Arabic RTL and Indonesian on mobile and desktop.
7. Deploy to the isolated Preview 8 environment for review.

## Scope boundaries

- This package does not change Foundation Blueprint 1.0 approval status.
- It does not authorize production deployment or merging.
- It does not introduce child accounts, tracking, scores, advertising, open chat or external links.
- It does not authorize use of unlicensed media.
- The current five child-facing activities remain unchanged during this review phase.

## Decision record

All five activities are **not yet approved for child-facing publication**. Reviewers must record evidence and explicit approval per activity; no overall or implied approval is assumed.
