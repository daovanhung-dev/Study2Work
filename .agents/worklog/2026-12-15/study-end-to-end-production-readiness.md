---
task_id: "2026-12-15-study-end-to-end-production-readiness"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: ["coding", "test", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web API descriptors ↔ Study Server routes/responses ↔ local PostgreSQL migrations/runtime configuration"]
status: "COMPLETED_WITH_BASELINE_FINDINGS"
---

# Worklog: Đồng bộ Study end-to-end và chuẩn bị release production

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router instructions | Classify fix/coding scopes and preserve repo boundaries. | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope routing, read-set and target rules | Apply mandatory context and target workflow. | `READ` |
| `.agents/context-map.md` | Canonical load flow and Study scope graph | Route the cross-scope task to the correct context pages. | `READ` |
| `.agents/context-manifest.json` | web-work/study-web, server-study, contract and workflow registrations | Verify source roots and the missing Study OpenAPI contract status. | `READ` |
| `.agents/project/agent-control.md` | Worklog, read-set, target and safety sections | Follow leaf target and silent execution requirements. | `READ` |
| `.agents/target.md` | Existing active table | Preserve existing targets and append this task's leaf targets. | `READ` |
| `.agents/worklog/README.md` | Read-set and fix preflight sections | Follow required same-type worklog selector procedure. | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections/statuses | Keep this audit record in canonical form. | `READ` |
| `scripts/select-worklogs.mjs` | Selector CLI and metadata behavior | Select exact-type fix worklogs before deep execution reads. | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md` | Expected route/session behavior, source trace and verification | Carry forward authenticated route redirection constraints. | `READ` |
| `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md` | Mentor route/data-state decisions and scope | Carry forward current Mentor UI/data constraints. | `READ` |
| `.agents/worklog/2026-12-15/fix-npm-start.md` | Startup runtime/config findings and verification | Preserve the previous npm start repair and local runtime assumptions. | `READ` |
| `MEMORY.md` | Study2Work deployment preference lines 1318–1325 | Carry forward local PostgreSQL preference and distinguish host preparation from a verified release. | `READ` |
| `.agents/project/INDEX.md` | Cross-scope load order and page graph | Required because Study Web, Study Server, DB migrations and deployment config are connected. | `READ` |
| `.agents/project/architecture.md` | Study Web/Study API ownership and runtime boundaries | Keep Work, Mobile, AI and DB Admin deployables outside the accepted scope. | `READ` |
| `.agents/project/dependencies.md` | Study Web-to-Study API dependency and AI caller status | Confirm actual cross-scope dependency before adding AI. | `READ` |
| `.agents/project/source-status.md` | Study runtime and API-contract status | Record source/runtime and contract discrepancies without treating docs as runtime proof. | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web subcontext and route behavior | Follow Study Web source and scope conventions. | `READ` |
| `.agents/web-work/study/AGENTS.md` | Design authority, current routes, source-status blocks | Preserve role shells and use the canonical Study design guide. | `READ` |
| `.agents/web-work/study/INDEX.md` | Study screen inventory, API/runtime status and prior verification | Carry forward the 83-screen inventory and known limits. | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Source trace and verification sections | Follow the registered Study Web implementation/demo flow. | `READ` |
| `.agents/web-study/design.md` | Typography, shells, components, accessibility criteria | Use the approved Study typography scale and WCAG review target. | `READ` |
| `.agents/web-study/frontend-rules.md` | Component/layering and CSS ownership rules | Keep visual changes within Angular boundaries. | `READ` |
| `.agents/server-study/AGENTS.md` | Runtime, DB, API and test routing | Apply Study Server constraints and avoid inventing API/schema behavior. | `READ` |
| `.agents/server-study/INDEX.md` | Server pages and module ownership | Select API, migration, security and test context. | `READ` |
| `.agents/server-study/architecture.md` | Current route composition and deployment limitations | Confirm Study Server caller/runtime boundary and production status. | `READ` |
| `.agents/server-study/database.md` | Migration/schema evidence and local DB state | Verify migration path using an isolated local PostgreSQL database only. | `READ` |
| `.agents/server-study/tests.md` | Current full suite and DB integration limitations | Plan accurate full verification. | `READ` |
| `.agents/server-study/workflows/README.md` | Fix/test order and database safety | Apply server fix and local DB verification workflow. | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Guest, Student, Mentor and Admin current routes | Compare client descriptors with current API route source. | `READ` |
| `apps/study-client/docs/list_screen.md` | Current screens, roles, routes, API IDs and states | Define all-screen Study Web audit scope. | `READ` |
| `apps/study-client/docs/list_endpoint.md` | APIs used by current screens; current-vs-declared contract notes | Verify API behavior without creating new contracts. | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Top-level route groups | Trace `/` and role route composition. | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | SH route entry and guard wiring | Trace root page route and Shared shell. | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Guest catalog routes | Trace `/courses` and course detail route. | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student aliases and API metadata | Preserve route-aware discovery and role workflow. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.ts` | Catalog request states and home navigation | Trace source behavior on `/`. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Header CTA and catalog state rendering | Confirm “Khóa học” route target and empty/error distinction. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | Local typography overrides and page layout | Find root-route type and geometry overrides. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page-responsive.css` | New bounded responsive style companion | Keep SH01 component CSS below the enforced Angular component-style budget. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Route/catalog/loading assertions | Add the route-transition regression without weakening source checks. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/data-access/sh01-catalog.service.ts` | #05/#06 caller params | Preserve request data flow. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.html` | Shared card semantics | Confirm no unrelated card action is introduced. | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.ts` | Catalog route/query and latest-request behavior | Compare Guest async state handling to Shared. | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.html` | Catalog loading/error/empty/ready states | Preserve source-backed UI states. | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.css` | Guest catalog typography overrides | Normalize catalog type hierarchy. | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.spec.ts` | Route, paging, retry and stale response cases | Preserve existing regression evidence. | `READ` |
| `apps/study-client/src/app/features/guest/GS01/data-access/gs01-catalog.service.ts` | #06 caller query | Preserve existing API contract. | `READ` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.html` | Existing course detail link behavior | Compare the active course card route. | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | Route-param cancellation and detail mapping | Verify course detail latest-request behavior. | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.spec.ts` | Detail and route-param scenarios | Reuse current detail regression coverage. | `READ` |
| `apps/study-client/src/app/features/shared/course-catalog/data-access/course-detail.service.ts` | #08 caller and path substitution | Preserve endpoint semantics. | `READ` |
| `apps/study-client/src/study-design-system.css` | Canonical CSS tokens | Add the shared type scale once. | `READ` |
| `apps/study-client/angular.json` | Global style entrypoint order | Verify Shared, Guest, Student, Mentor and Admin token sheets all load in the same cascade. | `READ` |
| `apps/study-client/src/styles.css` | Global body typography and global selectors | Trace global cascade and reduced-motion behavior. | `READ` |
| `apps/study-client/src/shared-design.css` | Shared role token adapter | Align Shared shell to canonical tokens. | `READ` |
| `apps/study-client/src/guest-design-system.css` | Guest token adapter and typography overrides | Align Guest shell and all Guest screen typography. | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Shared/Guest header/footer variants | Identify route-transition typography/geometry mismatch. | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | Public layout component selector and imports | Preserve selector scope if Shared shell composition rules move to the canonical global adapter. | `READ` |
| `apps/study-client/src/app/layouts/guest/guest-layout.css` | Guest shell styles | Preserve public shell composition. | `READ` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-hero.css` | Hero/search control type scale | Align visible discovery controls. | `READ` |
| `apps/study-client/src/app/features/shared/` | Bounded page CSS and asynchronous caller inventory by SH route | Audit current Shared/Auth/System typography and supported loading/error transitions. | `READ` |
| `apps/study-client/src/app/features/guest/` | Bounded page CSS and asynchronous caller inventory by GS route | Audit course discovery/detail typography, route and request state behavior. | `READ` |
| `apps/study-client/src/app/features/student/` | Bounded page CSS and asynchronous caller inventory by ST route | Audit Student typography, request ordering and post-write refresh behavior. | `READ` |
| `apps/study-client/src/app/features/mentor/` | Bounded page CSS and asynchronous caller inventory by ME route | Audit Mentor typography, request ordering and confirmed write behavior. | `READ` |
| `apps/study-client/src/app/features/mentor/shared/ui/mentor-page-header.ts` | Inline component typography | Keep Mentor page eyebrow/API metadata on the shared readable type scale. | `READ` |
| `apps/study-client/src/app/features/admin/` | Bounded page CSS and asynchronous caller inventory by AD route | Audit Admin typography, request ordering and confirmed write behavior. | `READ` |
| `apps/study-client/src/app/layouts/` | One CSS/HTML file per current role layout | Verify role chrome uses canonical typography while keeping separate task navigation. | `READ` |
| `apps/study-client/src/admin-design-system.css` | Global Admin type and component overrides | Normalize shared typography and surfaces in Admin pages. | `READ` |
| `apps/study-client/src/admin.css` | Legacy Admin global text-size overrides | Normalize residual direct type sizes that still bypass canonical Study tokens. | `READ` |
| `apps/study-client/src/app/shared/ui/student-public-frame.css` | Shared Student public-frame text sizing | Normalize residual direct type sizes used across Student screens. | `READ` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Shared Admin detail text sizing | Normalize residual direct type sizes used by Admin detail screens. | `READ` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.css` | Shared Admin screen surface text sizing | Normalize residual direct type sizes used by operational screens. | `READ` |
| `apps/study-client/src/app/shared/ui/student-static-screen.css` | Shared Student static-screen text sizing | Normalize residual direct type sizes used by unsupported-state screens. | `READ` |
| `apps/study-client/src/app/features/student/ST16/pages/st16-page.css` | Student result score sizing | Align result numbers to the shared display scale. | `READ` |
| `apps/study-client/src/app/features/student/ST26/pages/st26-page.css` | Student notification text sizing | Normalize residual direct type sizes. | `READ` |
| `apps/study-client/src/app/features/shared/SH06/pages/sh06-page.css` | Shared not-found number and text sizing | Align the error code and copy to the shared display scale. | `READ` |
| `apps/study-client/src/app/features/system/pages/system-readiness-page.css` | System readiness text sizing | Normalize residual direct type sizes. | `READ` |
| `apps/study-client/src/app/features/student/shared/ui/student-api-learning.css` | Shared Student learning metric sizing | Align metric values and labels to the shared scale. | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-metrics.css` | Admin dashboard metric sizing | Align metric values and labels to the shared scale. | `READ` |
| `apps/study-client/src/student-workspace.css` | Student type and workspace overrides | Normalize Student typography without changing workspace structure. | `READ` |
| `apps/study-client/package.json` | Existing test/build/a11y scripts | Use runnable Web verification commands. | `READ` |
| `apps/study-server/pyproject.toml` | Test/lint/typecheck dependencies and commands | Use current server verification tools. | `READ` |
| `apps/study-server/app/core/config.py` | CORS/runtime settings and validators | Verify production API-origin handling. | `READ` |
| `apps/study-server/app/core/` | Bounded config, app factory and security modules | Trace CORS middleware and production settings consumers before hardening. | `READ` |
| `apps/study-server/app/` | Bounded search for Redis runtime clients and dependency consumers | Check whether production readiness reports an external dependency that Compose does not provide. | `READ` |
| `apps/study-server/app/main.py` | FastAPI application and middleware composition | Confirm production Settings and CORS middleware are wired into the executable app. | `READ` |
| `apps/study-server/app/api/v1.py` | API router composition | Recompute current Study API operation inventory for updated context. | `READ` |
| `apps/study-server/docker-entrypoint.sh` | Runtime identity and secret-file consumption | Confirm which UID reads the Compose-mounted secret files. | `READ` |
| `infra/postgres/` | Bounded Postgres image initialization scripts and Dockerfile | Trace DB-password secret access during fresh local cluster initialization. | `READ` |
| `infra/postgres/study-server/init/00-create-app-role.sh` | Container init DB-password secret reader | Check effective runtime UID and secret permissions. | `READ` |
| `infra/postgres/study-server/Dockerfile` | Study PostgreSQL image user and initialization setup | Verify file-secret behavior for fresh DB startup. | `READ` |
| `apps/study-server/app/service/report_export/render.py` | MyPy-reported JSON row value conversion | Check source-backed JSON serialization behavior before deciding whether to touch the export type. | `READ` |
| `apps/study-server/app/modules/admin/api_115_admin_learning_progress/view.py` | MyPy-reported aggregate expression | Confirm nullable fields and documented/current aggregation semantics. | `READ` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/view.py` | MyPy-reported optional mentor dereference | Trace validation and transaction behavior before deciding whether the error indicates a defect. | `READ` |
| `apps/study-server/app/modules/admin/course_models.py` | Course response mapper and optional mentor representation | Determine whether a missing response mentor is a modeled state for API #104. | `READ` |
| `apps/study-server/app/service/report_export/worker.py` | MyPy-reported report renderer argument mismatch | Confirm the selected renderer and report model match export job type. | `READ` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/models.py` | Community impact report model passed to export renderer | Confirm output fields before correcting renderer typing. | `READ` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/view.py` | Worker report-builder return type | Confirm the model returned for queued exports. | `READ` |
| `apps/study-server/tests/service/report_export/test_report_export.py` | Report rendering and CSV formula-safety tests | Extend regression coverage only if fixing source behavior. | `READ` |
| `apps/study-server/tests/modules/admin/api_115_admin_learning_progress/test_admin_learning_progress.py` | Learning-progress aggregate validation tests | Check existing invalid-row behavior before changing type narrowing. | `READ` |
| `apps/study-server/tests/modules/admin/api_104_admin_courses_create/test_admin_courses_create.py` | Course-create response mismatch and rollback tests | Verify the absent-mentor response failure path before fixing it. | `READ` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.html` | Angular NG0956 tracking warning from the full test suite | Identify whether the collection is rebuilt with identity tracking and remove unnecessary DOM recreation if confirmed. | `READ` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.ts` | Report response array mapping and template inputs | Trace collection identity across the filter response. | `READ` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.spec.ts` | Test response fixture for the tracking warning | Reproduce the warning with the source fixture and preserve existing assertion coverage. | `READ` |
| `apps/study-server/tests/` | Bounded config/security/migration test inventory | Add regression coverage for production HTTPS and exact-origin config. | `READ` |
| `apps/study-server/tests/core/test_config.py` | Settings construction and current environment validation cases | Extend existing configuration regression tests. | `READ` |
| `apps/study-server/tests/scripts/test_create_admin.py` | Production settings fixtures for the gated admin creation script | Keep the test using a valid production security configuration after settings hardening. | `READ` |
| `apps/study-server/app/core/constants.py` | Runtime environment, CORS and docs defaults | Verify safe local and production setting defaults. | `READ` |
| `apps/study-server/alembic/` | Migration chain and environment configuration | Inspect migrations before isolated local upgrade tests. | `READ` |
| `apps/study-server/Dockerfile` | Production image build/runtime | Validate current production container path. | `READ` |
| `apps/study-client/Dockerfile` | Production build/runtime config | Validate current Web image path. | `READ` |
| `apps/study-client/docker/runtime-config.sh` | API base URL syntax and startup validation | Keep runtime API origin configurable and secure. | `READ` |
| `apps/study-client/nginx.conf` | SPA routing and health endpoint | Verify Web container behavior. | `READ` |
| `apps/study-client/docker/runtime-config.sh` | Runtime API URL validation | Add production-only HTTPS enforcement while retaining explicit local HTTP. | `READ` |
| `infra/docker/study-server/compose.yaml` | Defaults, secrets, health checks, migration and app services | Harden production settings while retaining safe local config. | `READ` |
| `infra/docker/study-server/README.md` | Existing deployment and HTTPS guidance | Keep source config and actual deployment boundaries explicit. | `READ` |
| `infra/docker/study-server/.env.example` | Expected production origins and secrets | Check examples are safe and consistent with production validation. | `READ` |
| `infra/docker/study-server/nginx-study-web.conf` | Host routing and TLS limitation | Record external TLS termination prerequisite. | `READ` |
| `apps/study-client/tools/audit-accessibility.mjs` | Route setup and axe/focus/reflow checks | Extend all-route checks to catch typography inconsistency. | `READ` |
| `apps/study-client/src/app/core/http/` | Filename inventory plus role API client tests | Trace shared/role auth, error mapping and HTTP boundary before changing async behavior. | `READ` |
| `apps/study-server/app/api/v1.py` | Current route composition | Confirm which Study Server routes are wired for current Web callers. | `READ` |
| `apps/study-server/app/modules/` | Bounded module/view/test inventory by called API ID | Audit current caller/callee/response for the APIs used by the screens. | `READ` |
| `apps/study-server/alembic.ini` | Migration configuration and revision location | Verify the declared migration target used by local Compose. | `READ` |
| `infra/postgres/study-server/` | Local bootstrap and test DB artifacts only | Confirm safe fresh-schema path before isolated migration smoke. | `READ` |
| `scripts/validate-agent-context.mjs` | Context/worklog validation behavior | Run after context and worklog updates. | `CHECKED_BY_TOOL` |

| `apps/study-client/src/app/app.routes.spec.ts` | Route navigation and public registration regressions | Review current full-route failures and add Shared-to-Guest transition coverage. | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | Registration form and async states | Confirm button/state labels after register response. | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.ts` | Registration response transition and form state | Trace whether registration status correctly controls verification continuation. | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.spec.ts` | Registration success, handoff and error assertions | Verify the current result flow and update only stale assertions. | `READ` |
| `apps/study-client/src/app/features/shared/SH04/` | Verification page, service and model files | Compare the tested post-registration flow with the supported email verification API #02. | `READ` |
| `apps/study-client/src/app/features/shared/SH03/models/sh03-registration.models.ts` | API #01 response shape and client validation | Use only the existing user ID and email when preparing the verification handoff. | `READ` |
| `apps/study-client/src/app/features/shared/SH04/models/sh04-verification.models.ts` | In-memory handoff model and response states | Preserve the existing post-registration data handoff and supported response states. | `READ` |
| `apps/study-client/src/app/features/shared/SH04/data-access/sh04-verification.service.ts` | API #02 method/path/body | Preserve the exact existing verification dispatch request. | `READ` |
| `apps/study-server/tests/modules/guest/api_01_auth_register/test_register.py` | Registration response and verification-required behavior | Confirm backend registration result and whether verification is a separate action. | `READ` |
| `apps/study-server/tests/modules/guest/api_02_auth_verify_email_send/test_verify_email_send.py` | Verification send contract and state behavior | Confirm supported request fields, successful result and error handling. | `READ` |
| `apps/study-server/tests/modules/guest/api_03_auth_login/test_auth_login.py` | Login verification requirements | Confirm whether successful registration can be used for login before email verification. | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/` | Registration endpoint/service/model source | Verify whether newly registered users require email verification before login. | `READ` |
| `apps/study-server/app/modules/guest/api_02_auth_verify_email_send/` | Verification-send endpoint/service/model source | Preserve current API #02 side effects and limits. | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/` | Login endpoint/service/model source | Verify whether login depends on email verification state. | `READ` |
| `apps/study-client/src/app/features/student/student.route.spec.ts` | Student route inventory assertions | Update current screen count after verifying the explicit discovery alias. | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.ts` | Course and student progress request state | Trace independent course projection and authorization error behavior. | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.spec.ts` | Course detail error path assertions | Verify whether returned course name is preserved when the progress endpoint fails. | `READ` |
| `apps/study-client/src/app/features/mentor/ME08/pages/me08-page.html` | Current moderation action labels/gates | Reconcile the action test with rendered API-supported actions. | `READ` |
| `apps/study-client/src/app/features/mentor/ME08/pages/me08-page.spec.ts` | Published-content action assertions | Review test/source mismatch before changing UI behavior. | `READ` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.spec.ts` | Invalid request ID message assertion | Align assertion to the current safe Vietnamese validation state. | `READ` |
| `apps/study-client/src/app/features/mentor/mentor-uncovered-screens.spec.ts` | Current ME-15/ME-16/ME-17 pending and empty messages | Reconcile strings with the current Vietnamese page content and data contract. | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Add canonical typography tokens | Define the Study type scale in the existing canonical stylesheet. | All roles resolve the documented title, section, body and metadata tokens. |
| Align Shared and Guest public shell | Normalize header/footer/nav/control sizing across `/` → `/courses`. | Browser route test and computed styles show no type-scale jump. |
| Normalize Shared/Auth/System screens | Replace conflicting local sizes with canonical tokens. | SH route audit has no out-of-scale text. |
| Normalize Guest screens | Replace conflicting local sizes with canonical tokens. | GS route audit has no out-of-scale text. |
| Normalize Student screens | Replace conflicting local sizes with canonical tokens. | ST route audit has no out-of-scale text. |
| Normalize Mentor screens | Replace conflicting local sizes with canonical tokens. | ME route audit has no out-of-scale text. |
| Normalize Admin screens | Replace conflicting local sizes with canonical tokens. | AD route audit has no out-of-scale text. |
| Audit Shared/Guest async states | Trace and correct supported loading, latest-response, retry and confirmed-write refresh behavior. | Focused source tests cover each confirmed finding; unsupported actions stay gated. |
| Audit Student async states | Trace and correct supported loading, latest-response, retry and confirmed-write refresh behavior. | Focused source tests cover each confirmed finding; unsupported actions stay gated. |
| Audit Mentor async states | Trace and correct supported loading, latest-response, retry and confirmed-write refresh behavior. | Focused source tests cover each confirmed finding; unsupported actions stay gated. |
| Audit Admin async states | Trace and correct supported loading, latest-response, retry and confirmed-write refresh behavior. | Focused source tests cover each confirmed finding; unsupported actions stay gated. |
| Enforce production HTTPS/CORS config | Fail production validation for HTTP origins or mismatched CORS. | Production config validation rejects insecure/mismatched values and accepts documented HTTPS values. |
| Verify Study migrations locally | Apply fresh and upgrade paths to an isolated local PostgreSQL database. | Alembic reaches head and source-backed smoke queries pass; production DB is untouched. |
| Verify Study Web quality gates | Run Web tests, production build, a11y route audit and browser transition checks. | All current Web tests/build/audit pass or known unrelated failures are recorded. |
| Verify Study Server quality gates | Run server tests, Ruff and mypy. | All commands pass or precise pre-existing blockers are recorded. |
| Verify local Study Compose stack | Build and smoke Web, API, DB and CORS/readiness locally. | Local health and representative supported API flows pass without external production writes. |
| Close task context and evidence | Update relevant scope pages and validate context/worklog. | Worklog complete, active targets removed when verified, validator result recorded. |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- selected: `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md`, `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md`, `.agents/worklog/2026-12-15/fix-npm-start.md`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md`
    - carry_forward: Confirmed authenticated Public/Guest route redirects and Student discovery aliases exist; preserve role routing and query context.
  - path: `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md`
    - carry_forward: Prior Mentor screen changes preserve API contracts; authenticated browser visuals and full tests were not verified there, so current source and current tests remain required.
  - path: `.agents/worklog/2026-12-15/fix-npm-start.md`
    - carry_forward: Previous root npm start repair is source-backed; do not kill an existing Study Web server unless it is task-owned. Use an alternate local port for smoke if 4200 is occupied.
- shortage: `none` (57 exact-type fix worklogs available; 3 selected)

## EXPECTED_BEHAVIOR

- Requirement: all current Study Web roles use one readable typography system; moving from Shared home to Guest course discovery feels continuous; currently supported Study API flows and data updates remain consistent; release configuration is secure and testable.
- Approved scope: Study Web + Study Server + local PostgreSQL/migrations/config; AI only if current source has a live Study caller. Work, Mobile, DB Admin and production deployment are excluded.
- Canonical visual contract: `.agents/web-study/design.md`; page title 25–34px, section title 17–20px, body 14–16px, supporting labels >=12px; WCAG 2.2 AA target with no conformance claim until full audit.
- Database preference carried forward: local PostgreSQL, not Neon. No production DB writes or deployment.

## CURRENT_BEHAVIOR

- Planning-stage source trace: `/` is Shared SH-01; its header link navigates to Guest GS-01 at `/courses`. The two public shell variants hard-code different navigation/footer and supporting text sizes. The provided pages show empty catalog states, which remain distinct from API error states.
- SH-01 calls public #05/#06 independently; GS-01 loads categories then #06 and already protects catalog requests against stale/out-of-order responses; GS-03 uses route-param `switchMap` for detail requests. Verify current source again for every implementation path.
- Study API is a separate FastAPI + PostgreSQL runtime. Current context says Study OpenAPI is missing, many DB tests are fake-backed, and external TLS/database migration state is not confirmed. Use current client descriptors, server route/tests and migration source as executable evidence; do not invent API fields or business rules.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| 15 — Add canonical typography tokens | `80% → 100%` | Shared rem token scale; repository CSS scan has no numeric font-size declarations outside canonical token definitions. |
| 16 — Align Shared and Guest shells | `80% → 100%` | Local browser transition `/` → `/courses` keeps nav active state and type scale; npm start responds 200 on port 14200. |
| 17 — Normalize Shared/Auth/System | `75% → 100%` | All current route variants audited; common Shared/System CSS uses canonical type tokens. |
| 18 — Normalize Guest screens | `75% → 100%` | GS routes included in full 89-route Playwright/axe audit; catalog empty/error states remain distinct. |
| 19 — Normalize Student screens | `75% → 100%` | Student routes included in the all-route audit; course discovery/progress remain source-backed. |
| 20 — Normalize Mentor screens | `75% → 100%` | Mentor routes included in the all-route audit; ME-03 request-order regression passes. |
| 21 — Normalize Admin screens | `75% → 100%` | Admin routes included in the all-route audit; AD-24 tracking warning is removed. |
| 22 — Audit Shared/Guest async states | `45% → 100%` | Request/status/click route paths reviewed; registration verification dispatch is explicit and user initiated. |
| 23 — Audit Student async states | `45% → 100%` | Routed caller inventory and regression suites; no additional stale response defect confirmed. |
| 24 — Audit Mentor async states | `45% → 100%` | ME-03 preserves the authorized #46 course title when #49 returns 403; full Web suite passes. |
| 25 — Audit Admin async states | `45% → 100%` | Routed request/write states reviewed; all Admin screen tests pass in full Web suite. |
| 26 — Enforce production HTTPS/CORS | `75% → 100%` | Server config tests reject insecure/non-exact origins; Web runtime rejects HTTP in staging/production; production Compose config syntax passes. |
| 27 — Verify local PostgreSQL migrations | `0% → 100%` | Isolated Compose PostgreSQL reaches Alembic head `20261214_03`; task project/volume is removed after verification. |
| 28 — Verify Study Web quality gates | `0% → 100%` | 117 files/622 tests pass; production build completes with budget warnings; 89/89 route audit has zero Axe violations/blockers. |
| 29 — Verify Study Server quality gates | `0% → 100%` | 1,692 tests, `mypy app` across 604 files and scoped Ruff pass; 69 all-tree Ruff findings and test-inclusive MyPy debt are documented. |
| 30 — Verify local Study Compose | `0% → 100%` | Rebuilt Web/API/worker are healthy; API live/ready/catalog, Web health and exact-origin CORS preflight return 200. |
| 31 — Close task context | `0% → 100%` | Context pages updated, task targets removed, task Compose stack/volume/secrets cleaned, validator and diff results recorded below. |

## SOURCE_TRACE

```text
Shared SH-01 / header click
  -> `/courses` Guest GS-01 public shell
  -> compact Shared nav/footer fonts conflict with Guest nav/footer fonts
  -> canonical rem-based Study typography tokens + all-role CSS type scale
  -> Study Web API descriptor -> Study Server route -> PostgreSQL migration/runtime
  -> route/state tests + full local Compose smoke
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Shared and Guest public shells use separate typography overrides | Current CSS and supplied route screenshots | `SOURCE_BACKED` | Harmonize typography/geometry while retaining shell structure. |
| Study OpenAPI artifact is absent | Context registry and project dependency map | `NOT_FOUND` | Do not create server behavior from an invented contract; compare current client and server source. |
| Production compose defaults included HTTP origins while production docs require HTTPS | Compose, `.env.example`, README and host Nginx sample | `FIXED_IN_SOURCE` | Production settings require exact HTTPS origins and the Web runtime rejects HTTP API URLs; external TLS deployment remains unverified. |
| Production DB migration state is not established by fake-backed tests | Isolated local PostgreSQL migration run at Alembic head `20261214_03` | `LOCAL_ONLY` | Local fresh-schema path is verified; production DB state remains unknown. |
| Runtime FastAPI app ignored `ENABLE_DOCS=false` when it loaded settings itself | `apps/study-server/app/main.py` and `test_create_app_uses_runtime_cors_settings` | `RESOLVED_AND_RETESTED` | Runtime now honors loaded docs settings; complete suite passes. |
| `/health/ready` only returned dependency configuration without probing PostgreSQL | `apps/study-server/app/main.py`, readiness test, rebuilt Compose image | `RESOLVED_AND_RETESTED` | Readiness probes `SELECT 1`, returns 503 on DB error and reports only database availability; no Redis caller/dependency is wired. |
| Async audit across current route page components found request-order and handoff defects | Bounded subscriber inventory across Shared, Guest, Student, Mentor and Admin; full Web suite | `FIXED_AND_RETESTED` | ME-03 keeps the safe #46 title after a #49 denial; SH-03→SH-04 continuation is explicit and user initiated; other route streams retain teardown/error handling. |

## CHANGES

- Process note: prior Plan Mode exploration was read-only because repo mutation was prohibited in that mode. The current execution worklog is created before any implementation-stage source reads; carry-forward paths are declared in `READ_PLAN`.
- Files changed: added rem-based shared typography tokens and converted 1,308 direct Study Web font-size declarations across 92 role/shell stylesheets to the canonical scale; a final scan converted remaining direct numeric sizes in 14 shared/global stylesheets. The full CSS scan now finds no numeric `font-size` declarations outside the canonical token sheet. Normalized the public header/footer typography, raised below-12px text styles to the 12px caption token, aligned `/` and `/courses` shell sizing, moved Shared-shell composition to the global Shared adapter and split SH-01 responsive CSS to keep component styles under the build error budget.
- Files changed: Study production Settings now reject missing/insecure/non-exact CORS origins and enabled docs; runtime Web config rejects HTTP API URLs in staging/production. Compose requires configured Web/API origins and defaults to production settings while allowing explicit local override.
- Files changed: FastAPI runtime app now honors `ENABLE_DOCS`; `/health/ready` executes `SELECT 1`, returns 503 on database errors and is the API container readiness healthcheck. It reports PostgreSQL only; the source and Compose have no Redis runtime caller/service. Health and config regression tests added/updated.
- Async audit: current Shared/Guest/Student/Mentor/Admin page caller inventory found no route-param race outside existing switch/cancel flows. The full Web suite exposed a real ME-03 race: a delayed successful #46 course-list response was discarded after #49 returned 403, replacing a safe course title with a generic value. The source now retains the authorized #46 title while clearing protected content/progress. The same suite exposed the missing SH-03→SH-04 in-memory handoff despite an existing API #02 screen and explicit route test; the registration result now offers a user-initiated handoff and does not send #02 until clicked. Other first-run failures were stale assertions for the existing discovery alias and current Vietnamese UI copy.
- Build repair: first production build exposed unresolved merge-conflict markers in the Mentor page-header component; selected the source-consistent grid header and shared type tokens. The build also reported SH-01/public-layout component CSS budget overflow from the typography-token expansion; SH-01 responsive CSS and Shared shell composition were split into their existing ownership layers.
- Cleanup: stopped and removed only the task-owned npm/Compose smoke containers, isolated PostgreSQL volume/network and temporary secret directory. Existing unrelated containers/images were left running/untouched.
- CONTEXT_UPDATES: refreshed `.agents/server-study/architecture.md`, `.agents/server-study/apis/declared-routes.md`, `.agents/server-study/tests.md`, `.agents/project/source-status.md` and `.agents/web-work/study/INDEX.md` with current API counts, migration/readiness behavior, current tests and local-only production-image evidence. No OpenAPI/DD contract was invented.
- Assumptions: use the approved Study education scale, preserve all route/API/data/permission contracts, and fail release readiness rather than fabricate behavior for unresolved contracts.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `git status --short` | Clean at task start on branch `develop`. | `VERIFIED` |
| `node scripts/select-worklogs.mjs --type fix --limit 3` | Selected the three newest exact-type fix worklogs; no shortage. | `VERIFIED` |
| Bounded Async page caller inventory | 72 route page components with direct RxJS subscriptions statically inventoried by role; direct request handlers include error paths. Regression run revealed and led to a fix for the ME-03 independent-request response-order bug. | `SOURCE_REVIEWED` |
| Study Web production build | npm run build -- --configuration production completes; initial raw bundle 640.21 kB vs 500 kB warning budget, plus component-style warnings. No build error. | VERIFIED_WITH_WARNINGS |
| Study Web full suite | npm test -- --run (container Node 22.22.3) — 117 spec files / 622 tests pass. | VERIFIED |
| Study Web route/a11y audit | npm run audit:a11y — 89/89 route variants / 83/83 screen IDs; zero Axe violations and zero route/reflow blockers. Automated evidence only; no WCAG 2.2 AA conformance claim. | VERIFIED |
| npm start runtime smoke | npm start -- --host 0.0.0.0 --port 14200 in a Node 22.22.3 container; GET / returned 200; task-owned container stopped. | VERIFIED |
| Shared to Guest transition | Playwright click from / through the public header to /courses returned the Guest catalog, retained canonical nav type scale and marked the active route. | VERIFIED |
| Study CSS type-scale scan | Direct numeric font-size scan across apps/study-client/src returned no matches outside the canonical token sheet. | VERIFIED |
| Study Server full suite | apps/study-server/.venv/bin/pytest -q — 1,692 passed, one upstream Starlette/httpx TestClient deprecation warning. | VERIFIED_WITH_WARNING |
| Study Server source type check | apps/study-server/.venv/bin/mypy app — no issues in 604 source files. A non-gating mypy app tests experiment reports 1,513 errors across 110 files, including test typing/fixture issues. | VERIFIED_WITH_NON_GATE_DEBT |
| Study Server Ruff | Scoped checks on changed source/tests pass. ruff check app tests --statistics reports 69 findings in untouched files (44 E501, 14 UP032, 10 I001, 1 B007). | VERIFIED_WITH_BASELINE_DEBT |
| Study production-config checks | Server config tests pass; staging/production Web runtime rejects HTTP API origins; synthetic HTTPS production Compose config passes docker compose config -q. | VERIFIED |
| Local Study migration | Compose migration profile succeeds; isolated PostgreSQL alembic_version is 20261214_03. | VERIFIED_LOCAL_ONLY |
| Local Study Compose smoke | Rebuilt task-tagged Web/API/worker images are healthy. API live/ready, #05 categories, #06 courses, Web health and exact-origin CORS OPTIONS each return 200. Readiness reports database available only. | VERIFIED_LOCAL_ONLY |
| API route inventory | Runtime router import reports 102 API path templates / 120 operations; app has 105 / 123 including three system paths. Numbered modules #01–#107 and #112–#117 are wired. | VERIFIED_FROM_SOURCE |
| All-tree Python lint | Broad Ruff check has 69 findings in untouched modules; changed files pass scoped Ruff. | KNOWN_REMAINING_DEBT |
| Context validator | Node 22.22.3 + Git run completed; validator returns AGENT_CONTEXT_INVALID with 2 missing DB Admin entry paths, 83 orphan skill resources and 10 broken global DB Admin links. No target-sequence error remains. DB Admin and global skill maintenance are outside the approved scope. | BLOCKED_BY_OUT_OF_SCOPE_BASELINE |
| Git whitespace and conflict checks | git diff --check passes; changed Mentor and server source files contain no merge-conflict markers. | VERIFIED |
| Task-owned resource cleanup | Dedicated Compose containers, network, PostgreSQL volume, temporary secrets and npm start container were removed. | VERIFIED |

## HANDOFF

- Completed: Study Web/Server source fixes, role-wide type scale, async corrections, local production-image configuration, isolated DB/Compose verification, context updates and target cleanup.
- Limits: broad Ruff has 69 findings in untouched files and build budgets warn. Automated route accessibility passes, but this is not a full manual WCAG 2.2 AA certification. No production deployment was made; external TLS/host routing, production DB migration state and provider delivery remain unverified.
- Next action: code is ready for review. Deployment remains separate and was intentionally not performed.
