# 03 — Roles, Permissions, Privacy and Security

**Status:** Proposed security baseline. Legal implementation requires qualified jurisdiction-specific review.

## 1. Security principles

1. Parent-owned identity: children use profiles within a parent's family account.
2. Least privilege: each role receives only the access needed for its task.
3. Defence in depth: server authorisation plus database RLS plus restricted storage policies.
4. Minimise data: do not collect data without a documented purpose and retention period.
5. Safe defaults: private by default; no public child profiles, open messaging or behavioural advertising.
6. Auditability: privileged actions are attributable and reviewable.
7. Child safety is a product requirement, not a checkbox or marketing claim.

## 2. Roles

### Product roles
- **Child session:** scoped access to the selected child's permitted learning experience.
- **Family owner:** manages the family account, consent, billing and child profiles.
- **Guardian:** family access explicitly granted by the owner, with defined permissions.
- **Caregiver:** optional restricted access; cannot manage billing, consent or account ownership by default.

### Staff roles
- **Content author:** create and edit drafts.
- **Educational reviewer:** review learning quality and age suitability.
- **Language reviewer:** review translations and cultural suitability.
- **Safety/accessibility reviewer:** review media, interactions and accessibility.
- **Publisher:** publish only content that has completed required reviews.
- **Support operator:** limited account support tools; no default access to child learning history.
- **Super administrator:** exceptional platform-level access protected by MFA and audit controls.

Separate role assignments from user profile data. Staff permissions must never be inferred from an email address or a client-side flag.

## 3. Permission matrix

| Capability | Child session | Family owner | Guardian | Author | Reviewer | Publisher | Support | Super admin |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Play published content | Yes | Optional preview | Optional preview | Preview | Preview | Preview | No | Yes |
| View family profiles | Own selected profile only | Yes | Scoped | No | No | No | No by default | Exceptional |
| Edit child settings | No | Yes | Explicit scope | No | No | No | Limited support workflow | Exceptional |
| View child progress | Own limited experience | Yes | Explicit scope | No | No | No | No by default | Exceptional |
| Create content draft | No | No | No | Yes | Yes | Yes | No | Yes |
| Review content | No | No | No | No | Assigned scope | Yes | No | Yes |
| Publish content | No | No | No | No | No | Yes | No | Yes |
| Manage billing | No | Owner | No by default | No | No | No | Restricted support | Exceptional |
| Manage staff roles | No | No | No | No | No | No | No | Yes |

Exceptional access must be time-limited, reason-coded, approved where practical and recorded in the audit log. A super-admin role is not a reason to browse children's records casually.

## 4. Authentication and authorisation

- Use Supabase Auth with the supported SSR integration.
- Verify sessions on the server for protected routes and mutations.
- Do not rely on middleware/proxy or hidden UI as the sole access control.
- Every Route Handler and Server Action validates the user, role, resource ownership and input.
- Use user-scoped database clients for normal operations.
- Keep service-role/secret keys server-side and isolate their use to tightly controlled jobs.
- Require MFA for staff with publishing, support-sensitive or administrative privileges.
- Rate-limit authentication, account recovery, invitations, exports and sensitive mutations.
- Use short-lived, scoped child play sessions. A child session must not be able to switch family, edit profiles, access billing or call parent APIs.

## 5. Database and storage controls

- Enable RLS on every table exposed through the Supabase Data API.
- Revoke broad default grants and grant only required operations.
- Write separate, explicit policies for SELECT, INSERT, UPDATE and DELETE.
- Policies must verify family membership and the specific role/action.
- Index columns used by RLS predicates.
- Test access as anonymous, family owner, guardian, caregiver, unrelated user and staff role.
- Avoid recursive RLS policy dependencies.
- Treat views, RPC functions and storage policies as security-sensitive surfaces.
- Use private storage buckets for family assets. Public buckets must contain only assets intentionally approved for public distribution.
- Signed URLs must be short-lived and scoped. Never treat an unguessable URL as the only access control.

Supabase documentation explicitly warns that RLS policies do not remove existing table grants, and that service-role/secret keys bypass RLS. Both grants and policies must therefore be reviewed together.

## 6. Child privacy defaults

Do not collect by default:
- Child email address or phone number.
- Exact home location or continuous geolocation.
- School, class or precise daily routine.
- Child photograph, voiceprint or biometric information.
- Public profile, friend list or direct messaging identity.
- Free-form chat or unmoderated user-generated content.

Prefer:
- Private avatar from an approved set.
- Optional nickname.
- Broad age band rather than exact date of birth.
- Parent-selected learning and audio language.
- Coarse, purpose-limited learning events.
- Aggregated product analytics that do not identify a child.

No behavioural advertising, cross-site tracking or sale of child data.

## 7. Consent, age assurance and jurisdiction

Consent must be a designed workflow with versioned notices, purpose-specific records, withdrawal and a verifiable audit trail. The product must not assume that creating a parent account automatically satisfies the legal standard for parental consent.

Before launch, obtain legal review for each target market. The initial compliance assessment must include:
- Indonesia: PP 17/2025 and Permenkomdigi 9/2026, including applicable age categories, product/feature risk assessment, age assurance, child account/profile rules and provider obligations.
- United States: COPPA and the 2025 amendments to the FTC Children's Online Privacy Protection Rule.
- UK: UK GDPR, Data Protection Act and Children's Code where applicable.
- EU/EEA: GDPR, national digital-age/consent rules and relevant consumer requirements.
- Other markets before active targeting or collecting data from their residents.

Do not assume one global consent screen meets all jurisdictions. Maintain a jurisdiction and launch-readiness matrix. Legal review must decide whether a specific feature is available to a child, requires a parent gate, needs age assurance or must be disabled in a market.

## 8. Parent gate design

A lightweight grown-up confirmation may be used before leaving the child environment or entering a non-sensitive grown-up information area. It is not authentication.

Sensitive actions require a real authenticated parent session and, where appropriate, step-up verification:
- Viewing or exporting child records.
- Changing consent.
- Deleting a profile or family account.
- Managing subscriptions and payment methods.
- Changing security settings.
- Inviting or revoking guardians.

Do not use a simple arithmetic question as a security control.

## 9. Data lifecycle

Define a retention schedule before launch for:
- Account and family records.
- Child profile data.
- Learning events and progress.
- Consent evidence.
- Support requests.
- Audit records.
- Billing records.
- Backups and disaster-recovery copies.

Deletion workflows must cover primary records, derived progress, object storage, analytics destinations and scheduled backups according to a documented and legally reviewed schedule. Some financial or consent evidence may have legally required retention; isolate it and restrict access rather than retaining all child data.

Provide parent workflows for access, correction, export and deletion. Explain any delay or legal exception clearly.

## 10. Security testing gates

Before pilot:
- RLS tests for every family-owned table.
- Cross-family IDOR tests on every route and mutation.
- Storage access tests for public/private objects and signed URLs.
- Authentication, recovery, session expiry and revocation tests.
- Staff privilege-escalation tests.
- Input validation, XSS, CSRF and rate-limit tests.
- Dependency and secret scanning.
- Backup restoration test.
- Incident response and breach escalation plan.
- Privacy review of logs, analytics and third-party scripts.

Release blocker: any test that permits one family to read or modify another family's child records.

## 11. Incident handling

Maintain an incident runbook covering detection, containment, evidence preservation, internal escalation, legal notification assessment, affected-family communication and recovery. Access to child data should be suspended or narrowed when a material incident requires it.

## 12. Launch gate

No real child profiles or learning history until:
1. Applicable legal assessment is complete.
2. Consent and age-assurance flows are approved.
3. Data retention and deletion are implemented and tested.
4. RLS and storage tests pass.
5. Parent account recovery and support processes are ready.
6. Incident response ownership is assigned.
