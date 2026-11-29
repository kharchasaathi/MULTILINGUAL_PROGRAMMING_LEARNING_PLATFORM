# CodeSaathi Platform Architecture Audit and Backend Foundation Proposal — v1

**Status:** Architecture proposal; no infrastructure or application implementation authorized by this document  
**Audit date:** 2026-11-29  
**Repository:** kharchasaathi/MULTILINGUAL_PROGRAMMING_LEARNING_PLATFORM  
**Audited branch:** release/v1-frontend  
**Audited commit:** 30d75665a7b9e098c2bd42720cff09c33ad7fb03

## 1. Purpose and executive summary

CodeSaathi currently has a substantial static web frontend and a large public, file-based curriculum. The inspected release branch does not contain a first-party application backend, API server, database integration layer, or admin application source tree.

The current platform is best described as:
- Static HTML/CSS/JavaScript frontend served from Firebase Hosting.
- Public JSON curriculum and lesson files loaded by browser JavaScript.
- Device-local learner language preference and lesson completion progress.
- Browser-based execution for some languages and external execution services for others.
- GitHub Actions for validation and Hosting deployment.

The next architecture phase should add identity, cloud-saved learner data, controlled administrative publishing, and server-side capabilities incrementally. It must preserve the existing curriculum index, lesson schema, language folders, lesson IDs, course navigation, and working playgrounds.

**No Firebase product should be created, no billing plan upgraded, no production configuration changed, and no deployment performed as part of this proposal.** Those actions require separate evidence review and explicit approval.

## 2. Audit scope and evidence

The audit inspected the GitHub tree and selected source/configuration files on release/v1-frontend at commit 30d75665a7b9e098c2bd42720cff09c33ad7fb03.

Repository observations:
- 14,020 tree entries, including directories and files.
- 13,844 tracked files.
- 13,781 files under public/.
- 13,755 files under public/content/.
- 23 language folders, plus the curriculum index and lesson schema at the content root.
- 1,562 topic records in the curriculum index (verify again before any migration).
- 12 GitHub Actions workflow files.
- 13 validation/browser-review scripts.
- 34 files under docs/.

These are repository counts, not claims that every lesson is editorially approved, translated, validated, or released.

Primary evidence files:
- firebase.json and .firebaserc
- public/index.html, public/styles.css and public/app.js
- public/js/i18n.js
- public/js/lessons/curriculum-loader.js
- public/js/lessons/lesson-template.js
- public/content/curriculum-index.json
- public/content/lesson.schema.json
- .github/workflows/firebase-hosting.yml
- .github/workflows/oidc-auth-check.yml
- docs/CODESAATHI_FRONTEND_FOUNDATION_ARCHITECTURE.md
- docs/FIREBASE_EXTERNAL_RUNTIME_INVENTORY.md

The Firebase external-runtime inventory contains owner-console observations dated 2026-11-12. Those observations are historical evidence and must be refreshed in Firebase Console before infrastructure decisions.

## 3. Current-state architecture

```text
Learner browser
  +-- public/index.html
  +-- public/styles.css
  +-- public/app.js
  +-- public/js/
  |     +-- i18n.js
  |     +-- lessons/curriculum-loader.js
  |     +-- lessons/lesson-template.js
  |     +-- Java / Python / SQL playground modules
  |     +-- browser Workers
  +-- public/content/
  |     +-- curriculum-index.json
  |     +-- lesson.schema.json
  |     +-- en/<course>/<topic>.json
  |     +-- <other-language>/<course>/<topic>.json
  +-- browser-local storage
  +-- external/browser execution runtimes
  |
  v
Firebase Hosting (configured to serve public/)
```

### 3.1 Frontend responsibilities

| Existing path | Verified responsibility |
|---|---|
| public/index.html | Main learner landing page, course entry points, language selector, HTML playground shell |
| public/styles.css | Shared responsive styling |
| public/app.js | Landing shell interactions and isolated HTML preview |
| public/js/i18n.js | Language selection and persisted language preference |
| public/js/lessons/curriculum-loader.js | Loads curriculum index and lesson JSON, course navigation, local completion state |
| public/js/lessons/lesson-template.js | Renders the three-stage lesson experience and assessment interactions |
| public/master-curriculum.html + CSS + JS | Curriculum browsing, filtering and expansion |
| public/*-playground.html and matching JS/worker files | Dedicated language playground pages and runtime integration |
| public/sw.js | Service-worker caching and offline shell behaviour |
| public/content/ | Public curriculum index, lesson schema and language-specific lesson data |

Do not force a framework migration or a large folder reorganization merely to create a conventional-looking project tree. Extract modules only when a feature needs them and preserve current script load order and browser behaviour.

### 3.2 Content system

The content source of truth currently lives in public/content/.
- curriculum-index.json registers courses, topics, language paths and topic metadata.
- lesson.schema.json defines the shared three-stage lesson contract.
- Language folders hold course-specific JSON lessons.
- Stable course/module/topic IDs connect content, navigation, validation and progress tracking.

The existing lesson schema and curriculum index must remain backward compatible during backend development. Public course content should remain statically deliverable unless a separately approved content-management design justifies a change.

### 3.3 Current progress persistence

The inspected lesson loader uses browser localStorage for the selected language and lesson-completion state. This is device/browser-local state, not a user account or cross-device cloud record.

Do not describe the current implementation as cloud-synced learner progress.

### 3.4 Playground execution boundaries

The current runtime model is mixed:
- HTML/CSS/JavaScript preview: browser iframe.
- Python: Pyodide in a browser Worker.
- SQL: sql.js / SQLite WebAssembly in a browser Worker.
- Java: external Wandbox API integration.
- C/C++: external embedded compiler integrations.

These are not one CodeSaathi-owned server-side compiler backend. Any future execution API must define isolation, CPU/memory/time quotas, request limits, data retention, and abuse controls. Do not proxy arbitrary code execution through a new general-purpose API without a separate threat model.

## 4. Backend and cloud-service findings

### 4.1 First-party backend source

No backend/, server/, api/, functions/, application src/, or root package.json was found in the inspected release tree. No first-party server runtime or application API implementation was evidenced by the inspected source files.

This is a scoped repository finding, not proof that no external service exists outside this repository.

### 4.2 Firebase configuration

- .firebaserc selects project multilingual-learning-52e24.
- firebase.json configures Hosting to serve public/.
- The Hosting workflow authenticates with Google Workload Identity Federation and deploys only Hosting.
- The workflow runs on pushes to release/v1-frontend and can also be manually dispatched.

A push to the release branch is therefore a production-deployment trigger in the current workflow. All architecture work must remain on a separate branch until explicitly reviewed. Do not push architecture-only commits to the release branch.

### 4.3 Historical Firebase Console evidence

The repository's docs/FIREBASE_EXTERNAL_RUNTIME_INVENTORY.md records screenshots reviewed on 2026-11-12. At that time it reported:
- Firebase Authentication console had Email/Password and Google providers enabled; zero users were observed in the supplied screenshot.
- Authentication SDK integration and real application sign-in flow were not verified.
- Firestore and Realtime Database were not evidenced as created.
- Firebase Storage was not evidenced as provisioned on the shown Spark plan.
- Cloud Functions showed a billing upgrade prompt; no deployed Functions were evidenced.
- App Check was not evidenced as configured/enforced.
- The project environment classification was shown as Unspecified.

These statements are historical, screenshot-scoped findings. They are not a current live-console check as of 2026-11-29. Refresh each relevant console screen and runtime integration before selecting or provisioning services.

### 4.4 GitHub deployment and governance observations

- The Hosting workflow uses OIDC and a Google service account rather than a long-lived service-account JSON key.
- The workflow references third-party actions by major-version tags (for example @v4 and @v2); pinning to reviewed full commit SHAs should be assessed in a separate CI hardening task.
- The inspected branch listing reported protected: false for release/v1-frontend and the listed branches.
- The repository rulesets endpoint returned an empty list in the audit session.
- A branch-protection endpoint requiring elevated GitHub administration permission could not be independently verified through the available read connection. Therefore do not claim all protection settings are absent; confirm them in repository Settings with an owner/admin account.

Before adding backend deployment workflows, require release-branch protection, required validation checks, reviewed OIDC trust conditions, least-privilege service-account roles, and environment approval gates.

## 5. Target logical architecture (proposal, not implemented)

```text
Learner / Admin browser
       |
       v
Firebase Hosting (existing static frontend)
       |
       +---- Public curriculum JSON (existing)
       |
       +---- Firebase Authentication (after SDK integration)
       |          |
       |          v
       |      Verified user identity / UID
       |
       +---- HTTPS API boundary (future)
                  |
                  +---- authorization and role checks
                  +---- input/schema validation
                  +---- rate limiting and abuse controls
                  +---- audit logging
                  |
                  +---- learner data store (future)
                  +---- admin publishing service (future)
                  +---- assessment service (future)
```

This is a logical target only. The specific compute platform, database product, region, billing tier and deployment model remain undecided until the cost/security review is complete.

### 5.1 Frontend boundary

The browser may:
- Read public course and lesson content.
- Render lessons using the existing schema.
- Keep non-sensitive preferences and temporary progress locally.
- Authenticate through an approved identity SDK after integration.
- Call approved APIs using authenticated identity tokens.

The browser must not contain service-account credentials, admin secrets, database administrative credentials, signing keys, or privileged API secrets.

### 5.2 Identity and roles

Proposed roles:
- learner: read public courses; read/write only their own allowed progress and profile data.
- content_editor: prepare and submit content changes through a controlled publishing workflow.
- reviewer: review content and assessment changes.
- admin: manage approved users, roles and platform configuration through server-authorized operations.

Roles must be assigned and checked server-side. A role string stored in browser storage or a client-editable profile document must never grant administrative access.

Firebase Authentication is a candidate because the project console inventory previously recorded Email/Password and Google providers. SDK integration, account lifecycle, recovery, provider configuration, MFA policy and production sign-in must be verified before enabling user-facing account features.

### 5.3 Learner data model (conceptual)

If Firestore or another document database is approved, begin with the smallest useful data model:
- users/{uid}: minimal profile fields; no passwords or secrets.
- users/{uid}/courseProgress/{topicId}: completion state, timestamps and schema version.
- users/{uid}/bookmarks/{bookmarkId}: learner-owned saved references.
- users/{uid}/assessmentAttempts/{attemptId}: only the attempt/result data required by the product.
- adminAuditLogs/{eventId}: server-written administrative audit events.

This is a conceptual model, not a database schema ready for deployment. Define retention, deletion/export, privacy notice, indexes, region, quotas and data minimization before creating collections.

Keep public lesson JSON separate from private learner records. Do not duplicate all 13,755 public content files into a database without a clear product requirement.

### 5.4 API responsibilities

Potential API modules, to be introduced only when needed:
- identity: verify tokens and resolve server-side roles.
- profile: learner profile read/update with field allowlists.
- progress: validate and synchronize per-topic progress.
- assessment: server-side grading for any assessment whose answers must not be exposed to the browser.
- admin-content: review, approve and publish content metadata through an auditable process.
- audit: append-only administrative event records.

Every API must validate request shape and size, authenticate callers, authorize each resource, apply rate limits, return non-sensitive errors, and log security-relevant actions. Use idempotency where retries could duplicate writes.

### 5.5 Content and assessment security

All files in public/content/ are publicly downloadable. Any answer key included in those JSON files must be treated as public. Client-side MCQs are suitable for formative self-checks, but not for secure high-stakes grading.

For formal exams or certificates, keep answer keys and grading logic server-side, randomize where appropriate, rate-limit attempts, and record an auditable result. Do not silently change the current learning experience; introduce this only as a separate assessment capability.

Continue rendering lesson-provided text as text rather than injecting it as HTML. Preserve iframe sandbox boundaries and worker isolation. Review every new HTML/iframe postMessage channel and validate message origin, source and payload.

## 6. Proposed repository organization

Retain the current repository paths while extracting new code incrementally:

```text
public/
  index.html
  styles.css
  app.js
  js/
    core/             # future shared app state, language, navigation
    curriculum/       # future index/navigation adapters
    lessons/          # existing lesson loader and renderer
    playground/       # future shared playground UI adapters
    progress/         # future local/cloud progress adapter
  content/            # existing public JSON curriculum; preserve paths

backend/              # future API source, only after runtime choice
  api/
  services/
  middleware/
  schemas/

admin/                # future protected admin UI, if separate shell is justified

tests/                # future backend/API/security tests
scripts/              # existing validation scripts; retain
docs/                 # architecture, threat model, data dictionary, runbooks
.github/workflows/    # CI and deployment workflows; retain separate gates
```

This is a proposed logical layout. Do not create empty directories or move existing files merely to match the diagram. Keep the current public file paths stable until a tested migration plan exists.

## 7. Phased implementation roadmap and gates

### Phase 0 — Governance and current-state verification
- Confirm branch protection and required checks for release/v1-frontend.
- Review the Hosting OIDC provider's repository, branch, workflow and event conditions.
- Verify service-account least privilege and deployment environment approvals.
- Refresh Firebase Console evidence: project environment, Authentication, Firestore, Storage, Functions, App Check, Hosting sites and billing.
- Record expected monthly spend and billing alerts before enabling paid services.

**Exit gate:** current evidence, cost owner approval and security controls recorded. No product creation is required for this audit phase.

### Phase 1 — Authentication foundation
- Choose and document the supported authentication providers.
- Integrate the client SDK without exposing secrets.
- Add sign-in, sign-out, session restoration, account deletion/recovery and error states.
- Define role assignment and server-side authorization.
- Test unauthenticated, learner, revoked-user and administrator paths.

**Exit gate:** tested authentication flows and authorization design; no client-only admin privilege.

### Phase 2 — Cloud learner progress
- Approve a data store and region.
- Define minimal user/progress schemas and security rules.
- Add a progress repository adapter so existing local progress continues to work during migration.
- Support authenticated sync, offline changes and conflict resolution.
- Test cross-device sync, owner isolation, deletion and backup/restore.

**Exit gate:** security rules tests, data lifecycle policy and migration/rollback plan pass.

### Phase 3 — Admin and content operations
- Build role-protected admin access.
- Add content draft/review/approve/publish states and audit events.
- Preserve the existing curriculum index and lesson schema as publication contracts.
- Validate all content before it can be published.
- Keep production publishing behind explicit approval.

**Exit gate:** authorization, auditability, validation and rollback are proven.

### Phase 4 — Assessments and platform services
- Separate formative client-side checks from secure server-graded assessments.
- Add API quotas, abuse prevention, observability and retention controls.
- Evaluate whether any compiler runtime needs a first-party service; keep existing browser/external runtimes until a separate security/cost decision is approved.

**Exit gate:** threat model, load limits, operational runbook and cost forecast reviewed.

## 8. Non-goals and explicit safety constraints

This proposal does not authorize:
- Merging or deploying any open curriculum PR.
- Changing release/v1-frontend or main.
- Rewriting the current frontend in React, Vue, Angular or another framework.
- Moving, renaming or regenerating existing lesson JSON files.
- Creating Firestore, Realtime Database, Storage buckets or Cloud Functions.
- Upgrading Firebase billing from Spark to Blaze.
- Creating users or changing Authentication providers.
- Changing IAM, OIDC trust, service-account roles or production secrets.
- Launching a code-execution backend.
- Publishing C# content from its separate draft PR.

All such actions require a separate task, current evidence and explicit approval.

## 9. Acceptance checklist for this architecture proposal

- [x] Current release branch and commit recorded.
- [x] Existing frontend and lesson-loading files identified.
- [x] Public curriculum/content system and stable contracts identified.
- [x] No first-party backend source found in the inspected release tree.
- [x] Hosting deployment trigger and OIDC workflow inspected.
- [x] Historical Firebase inventory clearly labelled as historical, not current live evidence.
- [x] Target backend, identity, data, admin and assessment boundaries proposed.
- [x] Incremental phases and explicit non-goals documented.
- [ ] Owner/admin confirms current branch protection and OIDC trust restrictions.
- [ ] Owner refreshes Firebase Console and billing evidence.
- [ ] Cost/security review approves a specific backend and database product.
- [ ] Separate implementation plan approved before any infrastructure or application changes.

---

**End of CodeSaathi Platform Architecture Audit and Backend Foundation Proposal.**

## 10. Phase 0 governance re-check — 2026-11-29

This addendum records a second read-only check after PR #289 was opened. It does not change the audited release-branch baseline or authorize any configuration changes.

### 10.1 Pull request and CI evidence

- PR #289 remains open and in Draft state, targeting `release/v1-frontend`.
- Current head commit at the time of re-check: `7deb04148c089be13b7c2b313498de3e4b4e35e1`.
- GitHub reports the PR as mergeable with no merge conflict; Draft status still prevents merging.
- The head commit's Check Runs endpoint returned `total_count: 0`.
- The Actions workflow-runs query for the architecture branch returned `total_count: 0`.
- Therefore no CI result exists for this documentation-only commit. Do not report it as CI-passed.
- The PR screenshot supplied by the owner also showed no deployment.

### 10.2 Branch governance evidence and limits

- The repository Rulesets API returned an empty array during this re-check.
- The branch-protection endpoint for `release/v1-frontend` returned HTTP 403 `Resource not accessible by integration`. The connected GitHub integration does not have the required administration permission for this endpoint.
- Consequently, branch protection, required status checks, review requirements and force-push restrictions remain **unverified**. The empty rulesets response is not sufficient to prove that all branch protections are absent.
- An owner/admin must inspect Repository Settings → Branches / Rulesets and record the effective rules for `release/v1-frontend` before any production backend work.

### 10.3 OIDC workflow review

The current `.github/workflows/firebase-hosting.yml` and `.github/workflows/oidc-auth-check.yml` both:
- request `contents: read` and `id-token: write`;
- authenticate through the Google Workload Identity Federation provider named in the workflow;
- reference the `github-firebase-deployer` service account;
- use `google-github-actions/auth@v2` by major-version tag rather than a reviewed immutable commit SHA.

The Hosting workflow deploys only Firebase Hosting and is triggered by pushes to `release/v1-frontend` or manual `workflow_dispatch`. The OIDC check workflow is also manually dispatchable and has a path-filtered push trigger on the release branch. Neither inspected workflow declares a GitHub Actions `environment:` gate.

Repository workflow source alone does **not** reveal the Google Workload Identity Provider's attribute condition, allowed repository/ref/workflow claims, service-account IAM bindings, or the service account's effective Google Cloud roles. Those must be checked in Google Cloud IAM / Workload Identity Federation by an authorized owner. Do not infer that OIDC trust is safely restricted merely because the workflow uses WIF, and do not change provider conditions or IAM bindings without a reviewed plan and explicit approval.

### 10.4 Updated Phase 0 status

- [x] Read-only PR state, head SHA, check runs and workflow-runs status re-checked.
- [x] Repository rulesets endpoint queried.
- [x] Branch-protection API limitation recorded explicitly.
- [x] Hosting and OIDC workflow triggers, token permissions, service-account reference and absence of workflow environment gates inspected.
- [ ] Owner/admin verifies effective branch protection and required checks in GitHub Settings.
- [ ] Owner/admin verifies Google WIF attribute conditions and service-account IAM roles.
- [ ] Owner/admin supplies refreshed Firebase Console and billing evidence.

**Phase 0 remains incomplete.** No Firebase resources, IAM bindings, OIDC trust conditions, branch settings, secrets, release code, merge state or deployment were changed by this re-check.
