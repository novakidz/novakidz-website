# NovaKidz — production operations and security pre-review

**Prepared:** 9 December 2026  
**Scope:** Repository configuration, checked-in workflow, deployment notes and prior verified Cloudflare preview controls.  
**Status:** Technical pre-review only. Not a penetration test, full infrastructure audit or production release approval.

## 1. Current architecture and environment separation

- The root repository README identifies `index.html` as the active static homepage, with `content/home.json` for translated homepage copy and `functions/api/latest-video.js` for the latest-video endpoint.
- The Stage 8 vinext app is a separate application under `poc/nextjs-vinext`.
- The checked-in Stage 8 workflow builds and tests the vinext Worker, then targets the isolated Worker name `preview-8`.
- The workflow runs the Chromium browser suite before the isolated preview deployment. Deployment steps are guarded by successful completion.
- The checked-in workflow does not deploy the static homepage to production.
- Prior live Cloudflare verification recorded Pages production branch `main`, Pages preview builds enabled for all branches, and a separate `preview-8` Worker. No production setting, domain, DNS record or production route was changed during that verification.

## 2. Preview exposure

Prior live Cloudflare verification recorded that Cloudflare Access was not enabled for the account's preview application. Treat the `workers.dev` preview URL as publicly reachable.

Controls:
- Do not enter real child/family data, personal information, credentials or secrets in Preview 8.
- Keep all sample data synthetic.
- Reconfirm Access status and public reachability immediately before sharing any internal or pre-release environment.
- If private reviewer access is needed, design and test an access policy separately; do not unexpectedly block the owner's final testing.

## 3. Repository security configuration

A complete recursive tree of the Stage 8 commit was enumerated (70 tracked file blobs, tree not truncated). At the inspected paths:
- No `.github/dependabot.yml` was present.
- No root `SECURITY.md` was present.
- No dedicated security scanning workflow was found among the four checked-in GitHub Actions workflow files by filename/purpose inspection.
- The Stage 8 workflow installs locked dependencies using `npm ci --no-audit --no-fund`; this deliberately does not perform an npm audit during install.
- No vulnerability scan or penetration test result is evidenced by the repository review.

This does not prove that no GitHub account-level alerts, Cloudflare protections or external security controls exist. Those require live account-level verification.

## 4. Dependency and build controls

- The vinext app uses npm lockfile version 3 and the earlier inventory found 341 non-root package records with licence metadata.
- A successful production Worker bundle build and browser suite are recorded for previous runs, including S9-A workflow #124.
- The latest Arabic copy correction commit `5a2f8f0321b66ab5afd85e2795884cb28d547cbf` has workflow #125 in progress; the build passed, Chromium installation passed, and the browser suite was still running at the time of this report. Preview deployment had not yet started.
- Build/test success does not establish vulnerability-free dependencies or production hardening.
- A generated SBOM, shipped dependency graph, licence compliance review and vulnerability scan against the exact production artifact remain outstanding.

## 5. Production-readiness checklist

### Hosting, domain and routing
- [ ] Reconfirm live Cloudflare Pages project, production branch, build settings and production domains.
- [ ] Reconfirm the separate Worker and Pages project boundary.
- [ ] Verify production and preview routes, headers, caching and origin behavior.
- [ ] Confirm TLS, redirects, canonical URLs, robots/sitemap behavior and error pages.
- [ ] Confirm no preview Worker can receive production traffic or mutate production data.

### Security controls
- [ ] Define security owner and incident contact.
- [ ] Add a monitored dependency update/advisory process (Dependabot or equivalent).
- [ ] Add an appropriate security policy/contact path.
- [ ] Run SAST/dependency vulnerability scanning and review findings.
- [ ] Generate SBOM for the exact release build and inspect shipped dependencies.
- [ ] Review secrets, tokens, CI permissions and deployment credentials; rotate if exposed.
- [ ] Review security headers, CSP, iframe/embed policy, referrer policy and third-party allowlists.
- [ ] Conduct external security review/penetration test scoped to the actual release.
- [ ] Verify operational access is least privilege and protected with strong authentication.

### Monitoring and response
- [ ] Identify platform logs, request/error monitoring and retention periods.
- [ ] Define alert thresholds, escalation owner and incident severity levels.
- [ ] Document child-safety/privacy incident handling and regulator/guardian notification duties with counsel.
- [ ] Verify backup/recovery needs for any future content or configuration data.
- [ ] Document rollback procedure and rehearse rollback to a known-good deployment.
- [ ] Record service dependencies and provider outage/failure behavior.

### Release controls
- [ ] Exact release commit and version recorded.
- [ ] CI build and all browser tests green for that exact commit.
- [ ] Isolated preview deployed and smoke-tested.
- [ ] Owner desktop/mobile test completed.
- [ ] Educator, safeguarding, accessibility, language, rights and legal evidence attached.
- [ ] Final owner approval recorded.
- [ ] Explicit authorisation for PR merge and production deployment obtained.

## 6. Disposition

- Architecture separation: documented and previously verified at the account/deployment level; recheck at release.
- Preview deployment guard: present in the checked-in Stage 8 workflow.
- Preview privacy: treat preview as public; Access was previously reported disabled.
- Dependency/security scanning: not evidenced; outstanding.
- SBOM and shipped dependency audit: outstanding.
- Production monitoring, incident response and rollback rehearsal: not evidenced; outstanding.
- Production release: not authorised.

**No production deployment, domain/DNS change, production setting change, PR merge or activity publication is authorised by this review.**
