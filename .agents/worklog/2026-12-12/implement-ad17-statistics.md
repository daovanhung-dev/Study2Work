---
task_id: "2026-12-12-implement-ad17-statistics"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["coding", "test", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD-17 Study Web -> API #91 Study Server", "Browser Admin session -> API #03 and local PostgreSQL fixture"]
status: "IN_PROGRESS"
---

# Worklog: Implement and verify AD-17 statistics screen

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Router, scope selection, read-set, source/contract and worklog rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Context routing and maintenance | Identify registered pages and context maintenance rules | `READ` |
| `.agents/context-map.md` | Study Web and Study Server routes | Resolve scope boundary, workflows and dependencies | `READ` |
| `.agents/context-manifest.json` | Study Web/Server scopes, workflows, API #91 registry | Verify context/workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Full task tracking/read-set rules | Create leaf targets and preserve existing progress | `READ` |
| `.agents/target.md` | Active table and existing dirty additions | Append AD-17 leaf targets without replacing other tasks | `READ_FROM_CONTEXT` |
| `.agents/worklog/README.md` | Worklog and preflight contract | Initialize this task's evidence log | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Initialize this task's evidence log | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Run exact `fix` preflight and record selected paths | `READ` |
| `scripts/validate-agent-context.mjs` | Full registered context validator | Capture baseline and verify context updates after implementation | `PLANNED` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Selected fix carry-forward | Reuse demonstrated local demo/test workflow and evidence boundaries | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Selected fix carry-forward | Reuse screen visual/runtime test workflow and fixture cleanup | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Selected fix carry-forward | Reuse API-backed Admin screen test and target tracking workflow | `READ` |
| `.agents/project/INDEX.md` | Study scope ownership/dependencies | Confirm cross-scope contract boundary | `PLANNED` |
| `.agents/project/contracts.md` | Study API contract status | Verify canonical/derived status for API #91 | `PLANNED` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules | Follow screen coding/runtime constraints | `PLANNED` |
| `.agents/web-work/study/INDEX.md` | AD-17 source and workflow map | Load the relevant page graph | `PLANNED` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen implementation/test/demo/cleanup | Follow registered Study screen workflow | `PLANNED` |
| `.agents/web-study/design.md` | Visual system and responsive/accessibility rules | Compare AD-17 UI/UX to shared visual constraints | `PLANNED` |
| `.agents/web-study/frontend-rules.md` | Angular layers and source conventions | Keep changes inside existing FE patterns | `PLANNED` |
| `.agents/server-study/AGENTS.md` | Study Server rules | Follow API module and DB safety constraints | `PLANNED` |
| `.agents/server-study/INDEX.md` | API #91 module map | Load API-specific context | `PLANNED` |
| `.agents/server-study/core/runtime.md` | Runtime/health behavior | Start/check API and distinguish config health from DB access | `PLANNED` |
| `.agents/server-study/core/database-security.md` | DB safety/API #91 behavior | Preserve auth/DB boundaries and temporary fixture cleanup | `PLANNED` |
| `.agents/server-study/database.md` | Local/test database boundary | Choose a disposable DB target for browser fixtures | `PLANNED` |
| `.agents/server-study/tests.md` | API #91 test coverage/status | Select focused verification | `PLANNED` |
| `.agents/server-study/workflows/README.md` | Backend fix/test workflow | Apply the registered API verification flow | `PLANNED` |
| `.agents/server-study/apis/declared-routes.md` | API #91 route registration | Verify route and response contract wiring | `PLANNED` |
| `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md` | Selected fix carry-forward | Recheck current local runtime/config notes | `PLANNED` |
| `.agents/worklog/2026-12-07/study-screen-audit.md` | Selected fix carry-forward | Recheck prior Admin screen audit boundaries | `PLANNED` |
| `.agents/worklog/2026-12-06/push-study-fixes.md` | Selected fix carry-forward | Recheck older relevant source/contract notes | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/00-overview.md` | AD-17 scope/status | Establish expected screen behavior and blockers | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/` | Filename inventory only | Confirm canonical package page/image filenames | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/01-ui-elements.md` | UI element inventory | Compare rendered UI to screen DD | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/02-events.md` | Event/data flow | Compare screen interactions to current behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/03-data-flow.md` | Screen data projection | Verify displayed metric fields | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/04-api-integration.md` | API #91 integration | Confirm FE request and response boundary | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/05-business-rules.md` | Metric/display rules | Confirm null, empty and calculation behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/06-navigation.md` | Route/back behavior | Verify path and return navigation | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/07-test-cases.md` | Screen acceptance cases | Build focused tests and browser checks | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/code.html` | DD example structure | Identify original static prototype claims | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/images/README.md` | Screenshot assets | Locate the source and annotated visual evidence | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/images/screen-clean.png` | Clean design capture | Compare visual structure without marker overlay | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-17-ThongKeBaiKiemTra/images/screen-numbered.png` | Numbered design capture | Map visual elements to DD markers | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-17_thong-ke-bai-kiem-tra/AD-17.md` | Stitch source and markers | Compare visual prototype with DD Screen | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-17_thong-ke-bai-kiem-tra/AD-17_PLAN.md` | Stitch layout plan | Interpret intended prototype structure | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-17_thong-ke-bai-kiem-tra/AD-17_markers.json` | Marker coordinates | Map prototype elements to screenshot | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-17_thong-ke-bai-kiem-tra/AD-17_markers.svg` | Marker overlay | Inspect marked prototype elements | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-17_thong-ke-bai-kiem-tra/code.html` | Prototype structure/interactions | Identify unsupported controls and copy | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-17_thong-ke-bai-kiem-tra/screen.png` | Original prototype | Visual baseline | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-17_thong-ke-bai-kiem-tra/screen_annotated.png` | Annotated prototype | Visual baseline and element mapping | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/02_Overview.md` | API #91 intent/status | Resolve statistics endpoint purpose | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/00_Cover.md` | DD status/ownership | Record API package status | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/01_Lich_su.md` | Decision history | Preserve prior approvals and derivations | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/03_Request.md` | Auth/path contract | Verify request and authorization behavior | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/04_Response.md` | Success schema | Verify direct vs derived response discrepancy | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/05_Data_Mapping.md` | Source/formula mapping | Verify schema and aggregate derivation | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/06_Error.md` | Error envelope/status | Verify UI/backend error mapping | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/OPEN_QUESTIONS.md` | Open items and status | Record decisions needed for practical inferred contract | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/07_table.md` | Candidate DB mapping | Confirm source columns and formula caveats | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/PLAN_RESULT.md` | Previous implementation decision | Reconcile the current derived DTO and unresolved questions | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/VERIFICATION_REPORT.md` | Prior verification limits | Preserve what prior tests do and do not prove | `PLANNED` |
| `apps/study-server/docs/dd/91_admin_quizzes_statistics/` | Filename inventory only | Identify remaining API #91 DD files before final source reconciliation | `PLANNED` |
| `apps/study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio` | Quiz stats nodes and edges | Use business design intent and Admin role for #91 | `PLANNED` |
| `docs/lists/list_api.md` | API #91 catalog row and reusable schema | Update public API response contract consistently | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.ts` | Route ID validation/state | Trace current screen logic | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.html` | Rendered states/copy | Compare current UI to DD/Stitch | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.css` | Responsive styles | Verify responsive/visual behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.spec.ts` | Existing AD-17 tests | Identify fixture/response mismatches | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/data-access/ad17-api.service.ts` | API #91 caller | Trace request path and payload type | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/data-access/ad17-api-boundary.ts` | API boundary status | Update source-of-truth screen metadata | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/models/ad17-screen.model.ts` | Screen definition | Verify UI model wiring | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/ui/ad17-screen.ui.ts` | Screen title/description/metrics | Compare copy to accepted design behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Quiz statistics renderer | Verify null/int64 display behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Route state/error handling | Verify loading/error state transitions | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-17 route | Verify router path | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.spec.ts` | Route test | Verify route registration | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #91 descriptor | Verify registry path/method | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Admin QuizStatistics type | Verify API numeric/nullable field types | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | API base URL, envelope and HTTP behavior | Route an isolated browser demo through a task-owned local proxy | `PLANNED` |
| `apps/study-client/src/app/core/` | Filename inventory for runtime URL configuration | Find the configured API base URL source without scanning other app scopes | `PLANNED` |
| `apps/study-client/src/styles.css` | Shared visual tokens/global shell only | Reuse canonical tokens while preserving concurrent edits | `PLANNED` |
| `apps/study-client/package.json` | Test/start commands | Use scoped Angular test and dev server commands | `PLANNED` |
| `apps/study-client/angular.json` | Serve/test options | Verify proxy and focused test support | `PLANNED` |
| `apps/study-client/proxy.conf.json` | Local API proxy | Verify Web-to-API wiring | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API #91 route/response model | Trace route and status mappings | `PLANNED` |
| `apps/study-server/app/modules/admin/api_91_admin_quizzes_statistics/models.py` | DTO/envelope | Verify response fields and public schema | `PLANNED` |
| `apps/study-server/app/modules/admin/api_91_admin_quizzes_statistics/view.py` | DTO mapping and validation | Rename the public statistics schema without changing query behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/api_91_admin_quizzes_statistics/validate.py` | Admin/path validation | Verify auth-before-query and int64 rules | `PLANNED` |
| `apps/study-server/app/modules/admin/api_91_admin_quizzes_statistics/query.py` | Aggregate SQL | Trace DB behavior/formulas | `PLANNED` |
| `apps/study-server/app/modules/admin/api_91_admin_quizzes_statistics/view.py` | API orchestration/error response | Trace DB effects, business codes and response | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_91_admin_quizzes_statistics/test_admin_quizzes_statistics.py` | Focused API #91 tests | Verify errors, empty, null and aggregate cases | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | Login/refresh SQL | Use a temporary Admin session for browser test | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login side effects | Trace refresh token creation and cleanup | `PLANNED` |
| `apps/study-server/app/core/config.py` | Settings precedence and schema config | Route server to the local demo DB safely | `PLANNED` |
| `apps/study-server/app/core/constants.py` | Local DB defaults | Verify runtime fallback config | `PLANNED` |
| `apps/study-server/app/core/database.py` | Engine/search path | Verify DB schema selection and cleanup boundary | `PLANNED` |
| `apps/study-server/app/main.py` | Health endpoints | Verify health limits and runtime start | `PLANNED` |
| `apps/study-server/README.md` | Local run/admin setup | Follow supported startup and auth setup | `PLANNED` |
| `infra/postgres/study-server/study.sql` | Quiz/user table DDL only | Verify fixture columns/constraints without applying bootstrap | `PLANNED` |
| `infra/docker/study-server/README.md` | Disposable local PostgreSQL runtime instructions | Prefer the project's isolated container setup for live demo data | `PLANNED` |
| `infra/docker/study-server/compose.yaml` | PostgreSQL service/image/init/volume config only | Decide whether to reuse its PostgreSQL image without starting packaged API/Web | `PLANNED` |
| `infra/docker/study-server/` | Filename inventory only | Locate the compose/build files referenced by the package README | `CHECKED_BY_TOOL` |
| `apps/study-server/scripts/create_admin.py` | Temporary Admin bootstrap behavior | Create a test-only Admin on the disposable database through the supported helper | `PLANNED` |
| `apps/study-server/app/core/security/password.py` | Password hash helper signatures | Prepare a temporary login fixture without inventing auth behavior | `PLANNED` |
| `apps/study-client/src/app/` | Filename inventory only for route/login entry points | Find the current Admin login route/form needed for browser verification | `PLANNED` |
| `apps/study-client/src/app/app.routes.ts` | Root route/auth composition | Verify browser login entry and Admin routing | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Login page state/actions | Verify a real local Admin login path | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html` | Login form fields/copy | Drive the authenticated browser demo | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | API #03 caller | Verify request body and login response handling | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin session lifecycle | Verify Bearer token behavior and cleanup | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/` | Filename inventory only | Find Admin shell auth guard/component files | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin gate/session navigation | Verify protected route behavior for browser login | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin shell output | Verify the screen appears within the correct shell | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Login/Admin shell layout | Verify browser sign-in visual and shell sizing | `PLANNED` |
| `.agents/web-work/study/INDEX.md` | AD-17 context row | Update screen/API source map if behavior changes | `PLANNED` |
| `.agents/server-study/apis/declared-routes.md` | API #91 route row | Update route contract context if schema changes | `PLANNED` |
| `.agents/server-study/tests.md` | API #91 test status | Update test evidence after verification | `PLANNED` |
| `.agents/server-study/core/database-security.md` | API #91 DB/auth summary | Update verified schema/permission behavior if needed | `PLANNED` |
| `.agents/web-study/design.md` | Design system rules | Already loaded in prior context; recheck relevant section | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | Frontend architecture rules | Already loaded in prior context; recheck relevant section | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Registered screen workflow | Already loaded in prior context; recheck relevant section | `READ_FROM_CONTEXT` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Khởi chạy PostgreSQL tạm cho demo AD17 | Start a no-volume PostgreSQL container bound to loopback | Fresh database accepts local connections and has no pre-existing data |
| Tạo và ghi nhận fixture Admin/Quiz/attempt cho AD17 | Insert unique Admin, Quiz and attempt rows in the disposable DB | Record returned IDs; API #91 returns the known aggregate |
| Khởi động Study API và xác minh API #91 thật | Start API only if port 3003 is not already listening | Health endpoints respond and live DB-backed #91 matches the selected contract |
| Khởi động Study Web và mở route AD17 | Start Web only if port 4200 is not already listening and open the route | Browser renders AD-17 through configured `/api/v1` proxy |
| Đồng bộ contract API #91 về QuizStatistics | Align catalog, API DD, AC diagram, backend OpenAPI and FE type | All sources use `ApiEnvelope<QuizStatistics>` and one formula definition |
| Căn chỉnh UI/UX và trạng thái AD17 theo DD | Align copy, metrics, empty/loading/error states and responsive layout | Browser view/interaction matches DD Screen and supported Stitch visual intent |
| Đồng bộ test rỗng AD-17 với response API #91 | Correct the no-graded-attempt fixture expectation | FE expectation matches backend `passed=0`, `rate=null` when threshold exists |
| Chạy Angular test tập trung AD-17 | Run page and route specs | All focused tests pass |
| Chạy pytest tập trung API #91 | Run API #91 HTTP suite | All focused tests pass |
| Kiểm thử AD17 trên trình duyệt desktop/mobile | Verify authenticated success, empty/error states and responsive layout | Browser evidence recorded at desktop/mobile widths |
| Dọn fixture và container PostgreSQL AD17 | Delete only recorded rows and remove the no-volume container | Fixture IDs are absent; original local DB remains unchanged |
| Cập nhật context và xác minh registry Study | Update registered Web/Server context pages and run validator | Context changes pass validation or baseline findings are listed |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3` — available 34, selected 3, `READY`.
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Earlier local DB inspection found no Admin account and kept account creation blocked; current user delegates practical choices, so use only an isolated disposable container.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: A temporary synthetic PostgreSQL schema was used for AD-06; that task's approval does not transfer, but its isolation/cleanup pattern is reusable.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Do not bypass Admin auth or create content in a shared DB; use explicitly isolated fixtures and verify cleanup.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Run Web/Study Server if absent, compare AD-17 UI/UX/logic to DD Screen and Stitch, fix mismatches, test the screen, and consult API #91 DD before any justified backend fix.
- Canonical business intent: AC-35 provides an Admin-only aggregate statistics action. Practical contract decision from user: standardize on the existing `QuizStatistics` proposal because the `Quiz` catalog response cannot represent the requested metrics; retain the catalog/diagram `ADMIN` role and document the missing fine-grained permission source rather than inventing one.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Khởi chạy PostgreSQL tạm cho demo AD17 | `created → 0%` | Added as an isolated, task-owned runtime target |
| Tạo và ghi nhận fixture Admin/Quiz/attempt cho AD17 | `created → 0%` | Added for synthetic data with exact ID evidence |
| Khởi động Study API và xác minh API #91 thật | `created → 0%` | Added to distinguish health/config checks from a live DB-backed API call |
| Khởi động Study Web và mở route AD17 | `created → 0%` | Added for the task-owned browser route |
| Đồng bộ contract API #91 về QuizStatistics | `created → 0%` | Added from the user's practical inference decision and aggregate intent |
| Căn chỉnh UI/UX và trạng thái AD17 theo DD | `created → 0%` | Added for source-backed screen corrections |
| Đồng bộ test empty-state với API #91 | `created → 0%` | Added for the backend/frontend zero-vs-null discrepancy |
| Chạy test Angular tập trung AD17 | `created → 0%` | Added for focused FE verification |
| Chạy pytest tập trung API #91 | `created → 0%` | Added for focused BE verification |
| Kiểm thử AD17 trên trình duyệt desktop/mobile | `created → 0%` | Added for authenticated runtime and viewport verification |
| Dọn fixture và container PostgreSQL AD17 | `created → 0%` | Added for verified cleanup of task-owned demo resources |
| Cập nhật context và xác minh registry Study | `created → 0%` | Added because the API contract/context status changes |

## CURRENT_BEHAVIOR

- Source/config: Filled after current scope source recheck and runtime inspection.
- Runnable tests: Prior planning baseline reported AD-17 component 4/4 and API #91 19/19 using HTTP/DB test doubles; rerun required in this execution.
- Runtime wiring: Current recheck finds no application containers running, a project PostgreSQL image available, and unrelated data in the existing local DB; use a fresh no-volume container rather than that DB.

## SOURCE_TRACE

```text
AD15 link -> /admin/quizzes/:quizId/statistics -> AD17Page validates raw int64 path -> AD17ApiService -> AdminApiService/API_091 -> FastAPI route -> ADMIN guard + ID parser -> aggregate SQL on quizzes/quiz_attempts -> ApiEnvelope<QuizStatistics> -> renderQuizStatistics -> AD17 loading/error/metrics UI
Browser Admin login -> API #03 -> users lookup + refresh_tokens insert -> in-memory AdminSessionService -> #91 Bearer request
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #91 response | Catalog/diagram say `ApiEnvelope<Quiz>`; local source/FE use `ApiEnvelope<AdminQuizStatistics>` | `DISCREPANCY` | Align contract docs and public OpenAPI to selected practical statistics proposal |
| Fine-grained permission | AC-35 mentions quiz-management, catalog/diagram and local guard specify Admin role | `DISCREPANCY` | Keep role `ADMIN`; record absent policy/claim source |
| No graded attempts | Backend SQL/test returns passed count 0 with non-null threshold; client fixture currently supplies null | `DISCREPANCY` | Correct client test fixture and ensure UI distinguishes 0 from null |
| Live runtime | Planning check found API/Web down, local DB tables have no quizzes/attempts/Admin | `UNVERIFIED` | Prepare uniquely scoped demo rows and clean them up |

## CHANGES

- Files changed: `PENDING`.
- CONTEXT_UPDATES: `PENDING`.
- Context pages changed: `PENDING`.
- Assumptions: Use local `QuizStatistics` proposal, `ADMIN` role and the current DB-backed formulas; temporary fixture rows are unique and removed after browser verification.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PENDING` | `PENDING` | `PENDING` |

## HANDOFF

- Remaining blockers: `PENDING`.
- Next owner/action: `PENDING`.
