# NovaKidz — Language and RTL source audit

**Prepared:** 9 December 2026  
**Scope:** Stage 8 branch source review of the platform copy, Learning Room, Activity Explorer and learning catalogue.  
**Status:** Technical source audit only. Not native-language approval, child-facing editorial sign-off or a complete visual RTL assessment.

## Files inspected

- `poc/nextjs-vinext/lib/i18n.ts`
- `poc/nextjs-vinext/lib/learning-catalogue.ts`
- `poc/nextjs-vinext/lib/activity-library.ts`
- `poc/nextjs-vinext/components/activity-explorer.tsx`
- `poc/nextjs-vinext/components/learning-room.tsx`
- `poc/nextjs-vinext/components/environment-shell.tsx`
- Existing Playwright locale and interaction coverage in `poc/nextjs-vinext/tests/runtime.spec.ts`

## Technical findings

### Locale structure and document semantics

- The application declares three interface locales: English (`en`), Arabic (`ar`) and Indonesian (`id`).
- The shared locale shell sets `lang` and `dir` on its locale frame. Arabic is configured RTL; English and Indonesian are LTR.
- The document language/direction is synchronised by a dedicated component.
- The Activity Explorer also sets its own locale and direction, and the Learning Room sets the selected learning language and direction on the learning tiles. This supports a distinct learning language from the interface language.
- Existing tests cover locale routes, selected translated labels, Arabic RTL navigation, language switching, selected learning-language direction and some localized activity interactions.

### Content coverage

- Shared platform, play, parent and admin interface copy exists in all three locales.
- The five exposed activity experiences have parallel English, Indonesian and Arabic copy objects in the Activity Explorer.
- Learning Room topic labels, number words, colours, animals, shapes and alphabet labels have locale-specific data.
- Arabic number symbols use Arabic-Indic digits; Indonesian and English use Western digits.
- The learning-objective catalogue remains English-only. Its translation metadata is explicitly `en: draft`, `ar: not-started`, `id: not-started`.
- Activity and offline-extension records likewise remain `en: draft`, `ar: not-started`, `id: not-started`; review states remain draft. Visible interface translations do not change those catalogue approval states.
- Some decorative/eyebrow text in the Learning Room is hard-coded in English rather than sourced from the locale dictionaries. This should be included in the final string inventory and reviewed for language parity.

## Defect corrected during this audit

The Arabic parent privacy/consent card description contained duplicated workflow wording: `مراجعة (خطوة مقترحة) الموافقات المحددة`. The redundant parenthetical was removed, leaving the intended meaning “review purpose-specific consent and family privacy choices.”

- File: `poc/nextjs-vinext/lib/i18n.ts`
- Commit: `5a2f8f0321b66ab5afd85e2795884cb28d547cbf`
- This is a copy correction, not native Arabic approval. CI and preview deployment must pass before treating the change as validated in the running preview.

## Review risks and limitations

1. **No native review evidence:** source inspection cannot establish that Arabic or Indonesian wording is natural, age-appropriate, culturally suitable or unambiguous for local caregivers and children.
2. **Educational objectives:** objective statements and observable evidence have no Indonesian or Arabic translations in the catalogue.
3. **String parity:** current automated tests check selected strings and flows, not every user-visible string. A complete rendered-string inventory and parity test should be added.
4. **Arabic typography:** RTL attributes are present in key containers, but actual shaping, fallback font coverage, punctuation, mixed-direction numerals, line wrapping, control placement and screen-reader pronunciation require browser/device review.
5. **Learning-language combinations:** the UI allows interface and learning language to differ. Test all nine combinations (en/ar/id interface × en/ar/id learning content), including Arabic learning content inside LTR interfaces and LTR learning content inside Arabic interfaces.
6. **Content-state integrity:** do not mark activity translations approved based only on translated Activity Explorer strings. The catalogue approval metadata must be reconciled only after qualified review of all exposed strings and activity content.
7. **Locale completeness:** check page titles, navigation labels, notices, parent/admin prototype disclaimers, age-setting notes, unavailable-age copy, activity feedback, reset controls, status announcements and footer text in all three locales.

## Required final review evidence

For each locale, record reviewer identity, native/professional qualification, child-facing content experience, date, exact commit/version, route and strings covered, findings, corrections, retest and signed approval.

- English: professional editor with early-childhood content experience.
- Indonesian: native or professionally qualified Indonesian editor with child-facing content experience.
- Arabic: native or professionally qualified Arabic editor with child-facing content experience and RTL review capability.

Manual device review should include narrow and wide mobile, desktop, text enlargement, mixed-direction strings and assistive-technology pronunciation. Reviewers should assess meaning and context rather than translate literally.

## Disposition

- Technical locale structure: source-level review completed.
- One obvious Arabic copy defect: corrected in source; CI/preview validation pending.
- Native English, Indonesian and Arabic approval: pending.
- Catalogue objective translations and translation metadata: pending.
- Full string parity and all nine interface/learning-language combinations: pending verification.
- Final visual RTL and assistive-technology review: pending.

**Release rule:** do not mark any locale or activity translation approved, and do not publish activities, until the relevant qualified reviewers have signed off on the exact release candidate.
