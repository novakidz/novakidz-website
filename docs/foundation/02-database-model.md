# 02 — Database Model and Data Dictionary

**Status:** Proposed logical model; not executable SQL.  
**Principle:** Store the minimum data needed to deliver learning and family controls.

## 1. Modelling conventions

- UUID primary keys for application entities.
- UTC timestamps: `created_at`, `updated_at`; preserve local display preferences separately.
- Foreign keys with deliberate delete behaviour.
- Explicit status enums or constrained text values.
- Unique constraints for stable slugs and membership relationships.
- Index every foreign key and common filter used by RLS policies.
- Keep audit records append-only.
- Never use a child's real name as a public identifier.
- Store only coarse age band or month/year where necessary; avoid exact birth date unless a documented requirement exists.
- Use versioned content so progress always refers to the exact activity version experienced.

## 2. Identity and family tables

### `families`
- `id`
- `display_name` (optional, parent-visible)
- `created_at`, `updated_at`
- `status` (active, restricted, closed)

### `family_members`
- `id`
- `family_id`
- `user_id` (references Supabase Auth user)
- `role` (owner, guardian, caregiver)
- `status` (invited, active, revoked)
- `created_at`
- Unique: family + user.

A family owner controls billing and core account actions. Guardians receive only explicitly granted family permissions. Caregiver access should be limited and revocable.

### `child_profiles`
- `id`
- `family_id`
- `nickname` (optional)
- `avatar_key` (from approved avatar catalogue)
- `age_band` (2–3, 3–4, 4–5, later 6–8, 9–12)
- `birth_month` (optional; only if necessary)
- `learning_language`
- `audio_language`
- `accessibility_preferences` (structured, minimised)
- `profile_status`
- `created_at`, `updated_at`

Do not collect child's email, phone number, precise location, school, public biography or photo by default.

## 3. Consent and privacy tables

### `consent_records`
- `id`
- `family_id`
- `child_profile_id` (nullable when consent is family-level)
- `purpose`
- `notice_version`
- `jurisdiction`
- `method`
- `status` (granted, denied, withdrawn, expired)
- `recorded_at`, `withdrawn_at`
- `evidence_reference` (restricted; do not store unnecessary identity documents)

Consent must be purpose-specific and versioned. Do not treat one blanket checkbox as consent for every processing purpose.

### `privacy_requests`
- `id`
- `family_id`
- `request_type` (access, correction, export, deletion, restriction)
- `status`
- `received_at`, `completed_at`
- `resolution_note` (avoid sensitive content)

### `retention_jobs`
Operational records for scheduled deletion/anonymisation. Do not store a copy of deleted personal data in this table.

## 4. Learning taxonomy tables

### `learning_pillars`
- `id`, `slug`, `sort_order`, `active`

Five initial pillars: language-literacy; mathematics-logic; creativity-expression; science-discovery; social-emotional.

### `skills`
- `id`
- `pillar_id`
- `slug`
- `parent_skill_id` (nullable, for skill hierarchy)
- `age_band_min`, `age_band_max`
- `description_key`
- `active`

### `learning_objectives`
- `id`
- `skill_id`
- `code` (stable identifier)
- `age_band`
- `objective_key`
- `mastery_criteria` (versioned structured definition)
- `sequence_order`
- `active`

Keep objective definitions stable and versioned. Do not encode a whole curriculum in hard-coded UI logic.

## 5. Content tables

### `activities`
- `id`
- `slug`
- `activity_type` (game, story, video, reading, creative)
- `pillar_id`
- `age_band_min`, `age_band_max`
- `difficulty_level`
- `estimated_minutes`
- `status` (draft, in_review, approved, published, archived)
- `current_published_version_id` (nullable)
- `created_by`, `created_at`, `updated_at`

### `activity_versions`
- `id`
- `activity_id`
- `version_number`
- `learning_objective_id`
- `interaction_schema` (validated JSON for the activity renderer)
- `instructions_key`
- `feedback_schema`
- `accessibility_metadata`
- `review_state`
- `approved_by`, `approved_at`
- Unique: activity + version number.

A published version is immutable. Corrections create a new version. Never silently change the activity definition that an existing progress record references.

### `content_translations`
- `id`
- `activity_version_id`
- `locale` (en, ar, id initially)
- `title`, `description`, `instructions`
- `audio_asset_id` (nullable)
- `translation_state` (missing, draft, reviewed, approved)
- `reviewed_by`, `reviewed_at`
- Unique: activity version + locale.

RTL direction is a presentation concern driven by locale metadata, not a manually duplicated lesson.

### `media_assets`
- `id`
- `storage_key`
- `media_type`
- `visibility` (public, private)
- `alt_text_key`
- `duration_seconds` (nullable)
- `rights_status`
- `created_at`

Keep storage keys opaque. Do not expose private bucket paths. Track licensing/permission for every published asset.

### `activity_objectives`
- `activity_version_id`
- `learning_objective_id`
- Composite primary key.

Allows one activity to support multiple objectives without duplicating content.

## 6. Learning and progress tables

### `learning_sessions`
- `id`
- `family_id`
- `child_profile_id`
- `started_at`, `ended_at`
- `session_mode` (independent, co_play)
- `session_status`

### `learning_events`
- `id`
- `session_id`
- `child_profile_id`
- `activity_version_id`
- `learning_objective_id`
- `event_type` (started, response, hint_used, completed, abandoned)
- `outcome` (correct, incorrect, partial, not_applicable)
- `attempt_number`
- `duration_ms` (bounded and validated)
- `occurred_at`

Do not store free-form child text, voice recordings or behavioural telemetry by default. Define a strict event allowlist.

### `skill_mastery`
- `id`
- `child_profile_id`
- `learning_objective_id`
- `mastery_state` (not_started, emerging, practising, demonstrated, needs_review)
- `evidence_count`
- `last_evidence_at`
- `model_version`
- `updated_at`
- Unique: child + objective.

Mastery is an estimate based on evidence, not a permanent label or a psychological assessment.

## 7. Rewards and family engagement

### `reward_definitions`
- `id`, `slug`, `reward_type`, `criteria_version`, `active`

### `reward_awards`
- `id`
- `child_profile_id`
- `reward_definition_id`
- `awarded_at`
- `evidence_reference` (non-sensitive)
- Unique constraints prevent duplicate awards for the same achievement cycle.

### `family_challenges` and `family_challenge_progress`
Optional parent-child activities. No public rankings or child-to-child competition in the initial release.

## 8. Commercial tables

### `plans`
Plan catalogue and entitlement definitions. Do not hard-code plan names into UI logic.

### `subscriptions`
- `id`, `family_id`, `plan_id`
- `provider`, `provider_reference`
- `status`, `current_period_start`, `current_period_end`
- `created_at`, `updated_at`

Payment provider webhooks must be verified server-side and idempotently. Do not store card details.

### `entitlements`
Maps a family/plan to enabled product capabilities. The child interface must not expose purchase flows.

## 9. Administration tables

### `staff_roles`
- `user_id`, `role`, `status`, `granted_by`, `granted_at`

### `content_reviews`
- `id`, `activity_version_id`, `review_type`
- `reviewer_id`, `decision`, `notes`, `reviewed_at`

### `audit_logs`
- `id`, `actor_user_id`, `action`, `resource_type`, `resource_id`
- `occurred_at`, `request_id`, `metadata_redacted`

Audit logs are append-only for ordinary staff. Never log passwords, tokens, full child records or raw sensitive payloads.

## 10. Relationship summary

- Family 1 → many family members.
- Family 1 → many child profiles.
- Child profile 1 → many learning sessions and events.
- Activity 1 → many immutable versions.
- Activity version 1 → many translations.
- Activity versions ↔ learning objectives through a join table.
- Child profile + objective → one current mastery summary.
- Family 1 → many consent records and subscriptions.

## 11. Migration and integrity requirements

- Use version-controlled Supabase migrations.
- Add foreign keys, check constraints, unique constraints and indexes deliberately.
- Use soft status transitions only where retention/legal requirements allow; do not retain data indefinitely merely for convenience.
- Define deletion cascades and anonymisation behaviour before collecting real data.
- RLS test every family-owned table for owner, guardian, unrelated authenticated user and anonymous user.
- Test both allowed and denied reads and writes.
- Never expose service-role or secret keys to clients.

This document is the logical schema. Executable SQL is a later deliverable after the consent, membership and deletion model has passed review.
