---
task_id: "2026-12-12-ad23-screen-test-implementation"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["coding", "docs", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD-23 -> Study Server APIs #97/#98/#99/#100"]
status: "IN_PROGRESS"
---

# Worklog: AD-23 screen implementation and local verification

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router instructions | Root task classification, read-set and scope rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, read-set and worklog rules | Required global context bootstrap | `READ` |
| `.agents/context-map.md` | Canonical load flow, Study Web/server-study, workflow/skill routing | Required page graph and dependency routing | `READ` |
| `.agents/context-manifest.json` | Scope, workflow and skill entries for Study Web/server-study | Verify registered context before loading it | `READ` |
| `.agents/project/agent-control.md` | Target, silent communication, source and verification rules | Required project workflow | `READ` |
| `.agents/target.md` | Existing table and task rows | Preserve existing work and append leaf targets | `READ` |
| `.agents/worklog/README.md` | Read-set discipline and mandatory preflight | Required worklog workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Front matter and required sections | Match canonical worklog format | `READ` |
| `scripts/select-worklogs.mjs` | CLI and exact primary-task matching | Required same-type worklog selector | `READ` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Runtime, auth and fixture notes | Prior `fix` worklog review | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Isolated-schema fixture and demo process | Prior `fix` worklog review | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Local auth and runtime limitations | Prior `fix` worklog review | `READ` |
| `.agents/project/INDEX.md` | Cross-scope boundary and page graph | Study Web ↔ Study Server dependency | `READ` |
| `.agents/project/dependencies.md` | Study Web proxy and server relation | Trace API and local runtime boundary | `READ` |
| `.agents/project/contracts.md` | Study API contract status | Record API/DD boundary without inventing response fields | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Route into Study Web | `READ` |
| `.agents/web-work/INDEX.md` | Study Web subcontext routing | Locate named-screen context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Screen coding/test rules | Follow Study Web requirements | `READ` |
| `.agents/web-work/study/INDEX.md` | Screen/API/page context map | Locate exact screen workflow | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Full workflow | DD-backed implementation, browser demo and cleanup | `READ` |
| `.agents/web-study/design.md` | Admin visual/interaction/accessibility rules | Compare AD-23 UI/UX | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen layers, components and tests | Keep changes minimal and scoped | `READ` |
| `.agents/server-study/AGENTS.md` | Server scope rules | Conditional API fix and DB safety | `READ` |
| `.agents/server-study/INDEX.md` | API/core page graph | Select #97–#100 source/test pages | `READ` |
| `.agents/server-study/apis/declared-routes.md` | #97–#100 route states | Establish API registration and discrepancy evidence | `READ` |
| `.agents/server-study/core/runtime.md` | Local run and health behavior | Start API and interpret health | `READ` |
| `.agents/server-study/core/database-security.md` | DB override and isolation behavior | Use isolated local fixture schema | `READ` |
| `.agents/server-study/database.md` | Local DB setup/status | Confirm isolated test approach | `READ` |
| `.agents/server-study/tests.md` | Focused API test commands and limits | Select regression test suites | `READ` |
| `.agents/server-study/workflows/README.md` | Server fix/test workflow | Apply conditional backend fix process | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-23 row | Verify route and screen package link | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/` | All 8 DD sections and image README/assets | Expected screen behavior, AC, mappings and gaps | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/` | DD, plan, markers, HTML and screenshots | Visual reference and prototype behavior | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/` | Relevant cover, overview, request/response, mappings, tests | AD-22 queue and report-data boundary | `PLANNED` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/` | Relevant cover, overview, request/response, mappings, errors, tests | Detail read contract and report omission | `PLANNED` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/` | Relevant cover, overview, request/response, mappings, validation, errors, tests | Mutation contract and audit semantics | `PLANNED` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/` | Relevant cover, overview, request/response, mappings, errors, tests | Soft-delete contract and result | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/` | Named screen files | Trace route caller, UI, API service, models and tests | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/` | Queue detail link and API caller | Trace AD-22 to AD-23 handoff | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-22/AD-23 route definitions | Verify route and navigation | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Discussion, page and delete response types | Reuse current shared types | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Discussion row route mapping | Trace click target to AD-23 | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #97–#100 descriptors | Reuse existing API paths | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Auth, HTTP and error mapping | Trace request/error behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/` | Query/view/validation/models | Trace queue read and response | `PLANNED` |
| `apps/study-server/app/modules/admin/api_98_admin_discussions_detail/` | Query/view/validation/models | Trace detail read and response | `PLANNED` |
| `apps/study-server/app/modules/admin/api_99_admin_discussions_moderate/` | Query/view/validation/models | Trace moderation side effects and errors | `PLANNED` |
| `apps/study-server/app/modules/admin/api_100_admin_discussions_delete/` | Query/view/validation/models | Trace soft-delete side effects and errors | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_97_admin_discussions_reported/` | Focused tests | Verify queue contract behavior | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_98_admin_discussions_detail/` | Focused tests | Verify detail contract behavior | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_99_admin_discussions_moderate/` | Focused tests | Verify actions, reason, audit and transaction | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_100_admin_discussions_delete/` | Focused tests | Verify soft-delete, audit and retained detail | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/ui/ad23-screen.ui.ts` | Actions and labels | Compare action controls to API DD | `READ` |
| `apps/study-client/src/app/features/admin/AD23/models/ad23-discussion.models.ts` | Response validation | Trace #98 response validation and ID constraints | `READ` |
| `apps/study-client/src/app/features/admin/AD23/models/ad23-screen.model.ts` | Screen copy/state constants | Reuse and correct screen UI constants | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.ts` | Component state and handlers | Trace read/action interactions before editing | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.html` | Rendered states/actions | Compare implementation with Stitch and DD | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.spec.ts` | Focused screen tests | Extend regressions for supported actions | `READ` |
| `apps/study-client/src/app/features/admin/AD23/data-access/ad23-api-boundary.ts` | #98 response boundary | Preserve strict existing payload validation | `READ` |
| `apps/study-client/src/app/features/admin/AD23/data-access/ad23-api.service.ts` | #98 caller | Reuse current detail transport | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.css` | Screen layout and responsive rules | Compare visual implementation and fix mismatch | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.spec.ts` | Focused screen tests | Extend regressions for supported actions | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/data-access/ad23-api-boundary.ts` | #98 response boundary | Preserve strict existing payload validation | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/data-access/ad23-api.service.ts` | #98 caller | Reuse current detail transport | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.ts` | Query and refresh behavior | Trace return-to-queue refresh | `READ` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.html` | Row detail link and pagination | Verify AD-22 handoff and row state | `READ` |
| `apps/study-client/src/app/features/admin/AD22/data-access/ad22-api.service.ts` | #97 caller | Verify queue refresh data source | `READ` |
| `apps/study-client/src/app/features/admin/AD22/models/ad22-reported-discussions.models.ts` | #97 response validation | Verify row and route ID fields | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-22/AD-23 route definitions | Verify route and auth integration | `READ` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Shared Discussion/Page/DeleteResult types | Reuse exact response types | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Discussion row routing | Trace handoff from queue to detail | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | Existing descriptors #97–#100 | Verify client route constants | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Auth and HTTP errors | Trace server/client error mapping | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Generic transport method validation | Confirm PATCH/DELETE routing and request options | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin login/session | Authenticate through normal local flow | `READ` |
| `apps/study-server/app/api/v1.py` | Routes #97–#100 only | Trace registration to modules | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/query.py` | Queue SELECTs | Trace report-to-discussion projection | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/view.py` | Endpoint/response | Trace validation, DB access and errors | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/validate.py` | Query parsing | Verify filters/page behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/models.py` | Response models | Verify response contract | `PLANNED` |
| `apps/study-server/app/modules/admin/api_98_admin_discussions_detail/query.py` | Discussion/comments SELECTs | Trace detail source and comment grain | `PLANNED` |
| `apps/study-server/app/modules/admin/api_98_admin_discussions_detail/view.py` | Endpoint/response | Trace validation, read-only behavior and errors | `PLANNED` |
| `apps/study-server/app/modules/admin/api_98_admin_discussions_detail/validate.py` | Path ID parsing | Verify ID behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/api_98_admin_discussions_detail/models.py` | Response models | Verify #98 response type | `PLANNED` |
| `apps/study-server/app/modules/admin/api_99_admin_discussions_moderate/query.py` | Moderation/audit SQL | Trace state and audit writes | `PLANNED` |
| `apps/study-server/app/modules/admin/api_99_admin_discussions_moderate/view.py` | Endpoint/transaction | Trace atomicity, response and errors | `PLANNED` |
| `apps/study-server/app/modules/admin/api_99_admin_discussions_moderate/validate.py` | Action/reason validation | Verify exact accepted body | `PLANNED` |
| `apps/study-server/app/modules/admin/api_99_admin_discussions_moderate/models.py` | Request/response models | Verify exact types | `PLANNED` |
| `apps/study-server/app/modules/admin/api_100_admin_discussions_delete/query.py` | Soft-delete/audit SQL | Trace side effects and visibility | `PLANNED` |
| `apps/study-server/app/modules/admin/api_100_admin_discussions_delete/view.py` | Endpoint/transaction | Trace DeleteResult and errors | `PLANNED` |
| `apps/study-server/app/modules/admin/api_100_admin_discussions_delete/validate.py` | Path parsing | Verify target ID behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/api_100_admin_discussions_delete/models.py` | DeleteResult model | Verify exact response type | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_97_admin_discussions_reported/test_admin_discussions_reported.py` | Focused API tests | Verify queue cases | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_98_admin_discussions_detail/test_admin_discussion_detail.py` | Focused API tests | Verify detail cases | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_99_admin_discussions_moderate/test_admin_discussion_moderate.py` | Focused API tests | Verify moderation/audit cases | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_100_admin_discussions_delete/test_admin_discussion_delete.py` | Focused API tests | Verify soft-delete cases | `PLANNED` |
| `apps/study-server/app/core/config.py` | DB schema setting | Verify local schema override | `PLANNED` |
| `apps/study-server/app/core/database.py` | Search path/session setup | Configure an isolated local schema | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login/password verification | Create temporary test identity and use normal login flow | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | User/token SQL | Trace user/auth persistence for fixture | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/models.py` | Login request/response | Verify normal Admin login payload | `PLANNED` |
| `apps/study-server/app/core/` | Filename-only inventory | Locate password hashing/token implementation without broad source search | `PLANNED` |
| `apps/study-server/app/core/security/password.py` | Password hash/verify functions | Generate temporary test password via existing security helper | `PLANNED` |
| `apps/study-server/.env` | Non-secret DB host/port/name/schema only; suppress credentials | Confirm local DB target without exposing secrets | `PLANNED` |
| `apps/study-server/.env.example` | Local configuration shape | Verify required env names and defaults | `PLANNED` |
| `apps/study-server/pyproject.toml` | Test and server run commands/dependencies | Choose exact commands | `PLANNED` |
| `apps/study-client/package.json` | Run/test/build scripts | Choose exact commands | `PLANNED` |
| `apps/study-client/proxy.conf.json` | API target | Verify browser calls hit local API | `PLANNED` |
| `apps/study-client/.nvmrc` | Node version | Select available compatible Node | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.spec.ts` | Shared Admin transport coverage | Test new guarded PATCH/DELETE methods | `PLANNED` |
| `apps/study-client/src/app/shared/` | Filename-only shared UI inventory | Locate shared admin state patterns and identify an applicable detail component | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Existing error/loading state contract | Reuse established screen state behavior | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen.model.ts` | Shared screen definition and action types | Keep AD-23 screen metadata type-safe | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Discussion field/comment presentation | Preserve existing field mapping | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-23 row | Verify route and package link | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/00-overview.md` | Status, AC-37, source discrepancies | Establish expected/current screen behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/01-ui-elements.md` | Element and state inventory | Compare implemented controls to design | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/02-events.md` | UI events and action gating | Define event-to-API behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/03-data-flow.md` | Screen data flow | Trace list/detail/mutation flow | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/04-api-integration.md` | API calls and response boundaries | Verify screen/API mapping | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/05-business-rules.md` | AC/business rules | Preserve supported rules and blocked branches | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/06-navigation.md` | Route transitions | Define queue handoff | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/07-test-cases.md` | Acceptance scenarios | Set regression and browser test coverage | `READ` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/images/README.md` | Screenshot provenance and dimensions | Match visual comparison to source image | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/images/screen-clean.png` | Full reference screenshot | Compare baseline design geometry and content | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/images/screen-numbered.png` | Numbered screenshot | Map UI annotations to elements | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/AD-23.md` | Screen design and contract notes | Confirm Stitch intent and stale claims | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/AD-23_PLAN.md` | Plan history | Follow accepted design evidence | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/AD-23_markers.json` | Marker coordinates/content | Preserve annotated screenshot map | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/code.html` | Prototype content and interactions | Compare labels/layout with implementation | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/screen.png` | Full Stitch screenshot | Visual baseline | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/screen_annotated.png` | Annotated Stitch screenshot | Visual baseline and marker placement | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/00_Cover.md` | Status and scope | Verify current #97 boundary | `READ` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/02_Overview.md` | AC-37 and queue behavior | Confirm report queue policy | `READ` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/03_Request.md` | Query contract | Verify available filters | `READ` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/04_Response.md` | Response shape | Verify absence of report fields | `READ` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/05_Data_Mapping.md` | DB-to-response mapping | Verify queue grain and report data boundary | `READ` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/06_Error.md` | Error mapping | Verify runtime errors against contract | `READ` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/OPEN_QUESTIONS.md` | Remaining assumptions | Identify unsupported report behavior | `READ` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/00_Cover.md` | Status and endpoint | Verify current #98 contract | `READ` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/02_Overview.md` | Purpose and read behavior | Confirm detail scope | `READ` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/03_Request.md` | Path contract | Verify ID rules | `READ` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/04_Response.md` | Response shape | Verify thread model | `READ` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/05_Data_Mapping.md` | Projection mapping | Verify comments and report omission | `READ` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/06_Error.md` | Error mapping | Verify runtime errors against contract | `READ` |
| `apps/study-server/docs/dd/98_admin_discussions_detail/OPEN_QUESTIONS.md` | Contract gaps | Record unresolved report metadata | `READ` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/00_Cover.md` | Status and endpoint | Verify #99 behavior | `READ` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/02_Overview.md` | Action semantics | Verify HIDE/LOCK/WARN | `READ` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/03_Request.md` | Body validation | Verify exact tokens and reason | `READ` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/04_Response.md` | Response shape | Verify one-item page | `READ` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/05_Data_Mapping.md` | State and audit mapping | Verify persisted behavior | `READ` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/06_Error.md` | Error mapping | Verify runtime errors against contract | `READ` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/OPEN_QUESTIONS.md` | Resolved decisions and limits | Confirm current local action contract | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/00_Cover.md` | Status and endpoint | Verify #100 behavior | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/02_Overview.md` | Delete semantics | Confirm soft-delete and retained history | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/03_Request.md` | Method/path/body | Verify no-body request | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/04_Response.md` | DeleteResult | Verify success result | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/05_Data_Mapping.md` | Persistence mapping | Verify timestamp/tombstone behavior | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/06_Error.md` | Error mapping | Verify runtime errors against contract | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/OPEN_QUESTIONS.md` | Resolved decisions and limits | Confirm current local delete contract | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Record AD-23 discrepancies against DD, Stitch and API source | Compare named screen artifacts and current source | Evidence-backed expected/current discrepancy table in this worklog |
| Add AD-23 moderation controls and reason validation | Implement missing action controls and required reason behavior | Component test covers action selection, trimmed reason and disabled/loading states |
| Connect HIDE/LOCK/WARN to API #99 | Implement the existing moderation request flow | Service/component tests assert exact request, response state and errors |
| Add confirmed soft-delete flow through API #100 | Implement delete confirmation and queue return/refresh | Test asserts no request before confirmation and correct success navigation |
| Align AD-23 DD and Stitch copy with supported API behavior | Update stale screen/design statements | DD and Stitch no longer promise report fields, dismiss, email or permanent delete |
| Run focused AD-23 Angular tests | Execute AD-23 unit/component tests | Focused test command passes and output is recorded |
| Run focused Study Server API tests #97–#100 | Execute server tests covering affected contracts | Focused pytest command passes and output is recorded |
| Start Study Server locally and verify health | Launch server only if absent | Health request succeeds and server log has no startup error |
| Start Study Web locally and open AD-23 | Launch Web only if absent | Route loads in local browser with authenticated Admin session |
| Create temporary AD-23 demo fixtures | Seed exact local fixture rows after environment verification | Fixture IDs are recorded privately in this worklog and visible in AD-22 queue |
| Verify AD-23 browser interactions | Exercise read, moderation, delete, error and responsive states | Browser/API evidence matches DD at desktop and mobile viewports |
| Remove temporary AD-23 fixtures | Delete only IDs created by this task | Targeted fixture and audit counts return to pre-seed values |
| Build Study Web after changes | Run the scope build command | Build passes and output is recorded |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Previous local demo found missing Admin auth/data; runtime and DB evidence is task-specific and must be rechecked.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: Prior demo used an isolated temporary PostgreSQL schema with synthetic fixtures, then dropped it; prefer this isolation pattern.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Auth gates must not be bypassed; recheck process/config/runtime and do not infer success from 401 or fake DB tests.
- shortage: `none`

Selected worklogs confirm that the Study Web workflow uses isolated temporary PostgreSQL schemas and drops them after demo. Earlier tasks found Admin auth/data may be absent; this task has explicit user authorization for temporary fixtures, so use the normal Admin authentication flow and do not bypass the guard. Old process/DB checks are historical; recheck them before runtime work.

## EXPECTED_BEHAVIOR

- Requirement: Run the AD-23 demo, compare UI/UX/logic to the screen DD and Stitch, fix verified mismatches, and trace any API failure through the API DD before a minimal backend fix.
- User decisions: use temporary fixtures in the empty local DB and clean them; preserve the current #97/#98 boundary by disclosing missing report context; infer practical behavior from current contracts.
- Canonical contract: API #99 supports `HIDE|LOCK|WARN` with required trimmed reason; `WARN` is audit-only. API #100 is a bodyless soft-delete and preserves report/history. No report-dismissal API is available.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| AD-23 targets #43–#55 | `new → 0%` | Added independent implementation, docs, test, runtime, fixture and cleanup targets after worklog/context preflight. |

## CURRENT_BEHAVIOR

- Source/config: pending current-source preflight.
- Runnable tests: prior context reports 3 passing AD-23 tests; rerun required.
- Runtime wiring: prior context found no listeners on Study Web or Study Server ports; recheck before launch.

## SOURCE_TRACE

Pending exact current-source trace after scope context review.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| AD-23 screen DD vs current APIs | Prior read context: screen DD says #99/#100 unwired, current API DD/source says wired locally | `DISCREPANCY` | Reconcile screen DD before enabling actions |
| Report detail | #97/#98 current contracts do not return report metadata | `VERIFIED` | UI must disclose missing context |
| Live runtime | Prior read context found no Web/Server listeners | `NOT_VERIFIED` | Start local services and exercise APIs |

## CHANGES

- Files changed: pending.
- CONTEXT_UPDATES: pending.
- Context pages changed: pending.
- Assumptions: use existing API contracts only; do not add report dismissal or expand #98.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3` | Selected three same-type worklogs | `VERIFIED` |
| `node scripts/select-worklogs.mjs --type fix --limit 3` | Node runtime unavailable | `BLOCKED`; Deno compatibility invocation passed |

## HANDOFF

- Remaining blockers: none known.
- Next owner/action: continue source preflight and implement AD-23.
