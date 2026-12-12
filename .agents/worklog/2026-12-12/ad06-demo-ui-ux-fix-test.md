---
task_id: "2026-12-12-ad06-demo-ui-ux-fix-test"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD06 Study Web -> Study Server APIs #73 list, #68 mentor options, #104 create"]
status: "IN_PROGRESS"
---

# Worklog: AD06 demo, UI/UX and logic fix

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Root router supplied in task context | Classify task, declare scopes and follow repository guardrails | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope routing and global task rules | Confirm Study Web/Server routing and task artifacts | `READ` |
| `.agents/context-map.md` | Page graph, contracts, workflow and skill wiring | Select only the contexts needed for AD06 and its API dependency | `READ` |
| `.agents/context-manifest.json` | Registered scope, workflow and skill entries | Verify canonical resources before opening them | `READ` |
| `.agents/project/agent-control.md` | Target/worklog and quiet-work rules | Apply task tracking and worklog requirements | `READ` |
| `.agents/target.md` | Existing three-column target table | Preserve current active targets and add independently verifiable leaves | `READ` |
| `.agents/worklog/README.md` | Worklog contract and preflight rules | Follow mandatory worklog workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections and table structures | Keep this worklog in the canonical format | `READ` |
| `scripts/select-worklogs.mjs` | Exact-type selector behavior | Run fix-worklog preflight and review selected carry-forward facts | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Current task framing and user-approved constraints | Carry forward the approved test-data and contract decisions | `READ` |
| `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md` | Relevant Study Web/Server local runtime findings | Reuse nearby runtime/test setup facts without assuming they're current | `READ` |
| `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md` | Local Study Server setup and DB safety findings | Carry forward current local startup and database constraints | `READ` |
| `.agents/project/INDEX.md` | Cross-scope load order and page graph | Confirm the Study Web-to-Study Server dependency | `READ` |
| `.agents/project/dependencies.md` | Study Web proxy/server relationship | Trace AD06 API boundary and local runtime route | `READ` |
| `.agents/project/workflows.md` | Fix and test order | Apply reproduce-trace-fix-regression workflow | `READ` |
| `.agents/skills/INDEX.md` | Registered Study Web screen workflows and skill triggers | Confirm whether a screen test-generation skill applies | `PLANNED` |
| `.agents/web-work/AGENTS.md` | Web scope ownership and rules | Route into the Study Web subcontext | `READ` |
| `.agents/web-work/INDEX.md` | Web page graph | Select only the Study Web context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web task workflow | Apply AD06 screen implementation rules | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web page graph and current carried context | Select exact design, layer and workflow pages | `READ` |
| `.agents/web-study/design.md` | Visual and interaction rules | Set AD06 visual and responsive acceptance criteria | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen layers, routes and folder boundaries | Keep changes within the AD06 feature | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Named-screen DD/image, source-trace, browser and cleanup workflow | Follow the canonical AD06 implementation/testing sequence | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server fix/test and DB rules | Route the conditional API fix and isolated local DB work | `READ` |
| `.agents/server-study/INDEX.md` | Study Server context graph | Select the exact API/core/test context | `READ` |
| `.agents/server-study/core/runtime.md` | Startup and health semantics | Start and interpret Study Server correctly | `READ` |
| `.agents/server-study/core/database-security.md` | DB settings and transaction behavior | Use a temporary schema without exposing credentials | `READ` |
| `.agents/server-study/database.md` | Local DB target and schema status | Recheck effective local DB target and isolation feasibility | `READ` |
| `.agents/server-study/tests.md` | Test commands and baseline limits | Choose focused API regression checks | `READ` |
| `.agents/server-study/workflows/README.md` | Server fix/test and verification order | Bound backend work to a reproduced contract error | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/00-overview.md`–`07-test-cases.md` | Complete AD06 screen package | Establish expected UI, events, data, states, navigation and test cases | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD06 screen entry | Confirm the canonical package path and linked screen ID | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/README.md` | Clean/annotated image mapping | Select the canonical screen captures for visual comparison | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06.md` | AD06 source DD sections A–F | Compare screen intent, interactions, states and acceptance with source | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06_PLAN.md` | Evidence, gates and known discrepancies | Respect unresolved screen/API behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/code.html`, `screen.png`, `screen_annotated.png`, marker files | Prototype structure, visual reference and marker map | Inspect the actual Stitch source and image | `PLANNED` |
| `apps/study-server/docs/dd/68_admin_users_list/` | API #68 request/response/auth/error contract | Verify Mentor options before backend changes | `PLANNED` |
| `apps/study-server/docs/dd/73_admin_courses_list/` | API #73 request/response/pagination/auth/error contract | Verify course list before backend changes | `PLANNED` |
| `apps/study-server/docs/dd/68_admin_users_list/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `OPEN_QUESTIONS.md` | #68 endpoint, query, response, mapping and error contract | Check the Mentor option flow before any server repair | `PLANNED` |
| `apps/study-server/docs/dd/73_admin_courses_list/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `OPEN_QUESTIONS.md` | #73 endpoint, query, response, pagination and error contract | Check the list flow before any server repair | `PLANNED` |
| `apps/study-server/docs/dd/` | Filename-only API #03 DD inventory | Locate the login contract after local Admin login returned 422 | `PLANNED` |
| `apps/study-server/docs/dd/03_auth_login/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `OPEN_QUESTIONS.md` | API #03 login contract and known limits | Determine whether the observed 422 is a client payload issue or an API defect | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/{view,validate,query,models}.py` and matching test module | API #03 login request validation, credential lookup, token and refresh-session writes | Trace the observed 422 to the current caller/callee before any repair | `PLANNED` |
| `apps/study-server/tests/modules/guest/` | Filename-only API #03 login test inventory | Locate the focused regression suite before reading test contents | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_03_auth_login/test_auth_login.py` | API #03 login and validation tests | Confirm whether the observed 422 matches the DD and current source | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API #68/#73/#104 catalog entries | Confirm exact route/method and approved #104 extension reference | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/` | AD06 page, styles, model, UI, data-access and tests | Recheck current screen implementation and trace each caller | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts`, `ad06-page.html`, `ad06-page.css`, `ad06-page.spec.ts` | AD06 orchestration, template, local layout and focused tests | Verify screen states/events and locate minimal UI fixes | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts`, `ad06-api-boundary.ts`, `models/ad06-screen.model.ts`, `ui/ad06-screen.ui.ts` | API caller, contract guard, screen model and UI definition | Trace AD06 request/response mapping and reusable screen configuration | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route table | Confirm the route mounts the current AD06 page | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` and `apps/study-client/src/app/core/http/admin-api.service.ts` | AD06 route and authenticated API transport | Verify route, bearer handling and proxy caller path | `PLANNED` |
| `apps/study-client/package.json`, `apps/study-client/proxy.conf.json` | Startup/test scripts and API proxy | Run the local web app against Study Server | `PLANNED` |
| `apps/study-client/angular.json` | Global style registration for host-scoped AD06 CSS | Trace why the browser's effective `.page-width` differs from AD06 component CSS | `PLANNED` |
| `apps/study-client/src/styles.css` | Admin `.page-width` rules and global cascade | Verify the source of the rendered 1505px AD06 width before a scoped fix | `PLANNED` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/` and matching test module | API #68 view/validation/query/model and regression evidence | Trace Mentor option requests and reproduce any backend defect | `PLANNED` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/{view,validate,query,models}.py` and `apps/study-server/tests/modules/admin/api_68_admin_users_list/test_admin_users_list.py` | #68 handler, validation, SQL and current tests | Trace #68 API errors to their source and regression test | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/` and matching test module | API #73 view/validation/query/model and regression evidence | Trace list and pagination responses | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/{view,validate,query,models}.py` and `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` | #73 handler, validation, SQL and current tests | Trace #73 API errors to their source and regression test | `PLANNED` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/` and matching test module | Approved #104 extension implementation and regression evidence | Trace create contract and side effects | `PLANNED` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/{view,validate,query,models}.py` and `apps/study-server/tests/modules/admin/api_104_admin_courses_create/test_admin_courses_create.py` | #104 handler, validation, SQL and current tests | Trace create behavior and only repair a reproduced contract defect | `PLANNED` |
| `apps/study-server/app/api/v1.py` | #68/#73/#104 route composition | Verify the screen's exact server route and dependencies | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login validation, user lookup, token issuance and refresh-token write | Create a synthetic Admin fixture and verify browser login without using existing accounts | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin login request and session lifetime | Trace browser sign-in to API #03 | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts`, `admin-layout.html` | Admin login gate and local form flow | Complete the authenticated AD06 browser demo | `READ` |
| `apps/study-server/app/core/config.py`, `apps/study-server/app/core/database.py` | DB_SCHEMA override and transaction search path | Configure the server for an isolated temporary schema | `PLANNED` |
| `apps/study-server/app/core/security/password.py` | Password hashing for a synthetic-only Admin fixture | Seed a login credential without exposing or changing an existing account | `PLANNED` |
| `infra/postgres/study-server/study.sql` | Local Study schema bootstrap DDL | Build the synthetic schema without touching public data | `PLANNED` |
| `apps/study-server/scripts/create_admin.py` | Explicit target bootstrap safeguards | Decide whether the supported Admin creation script fits the isolated fixture flow | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | Login and refresh-token SQL side effects | Verify the temporary DDL supports the authenticated browser flow | `PLANNED` |
| `apps/study-server/pyproject.toml` | Test runner and dependencies | Choose the focused pytest invocation | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tạo fixture AD06 trong schema tạm | Create an isolated schema and synthetic Admin/Mentor/Course rows | Schema is separate from public; synthetic records support login, pagination and create |
| Khởi động Study Server cho AD06 | Start API only if port 3003 has no Study listener | API responds on the expected port and uses the temporary schema |
| Khởi động Study Web cho AD06 | Start Angular only if port 4200 has no Study listener | `/admin/courses` loads through the configured API proxy |
| So sánh giao diện desktop AD06 | Capture and compare the 1600×1514 browser view with the screen DD/Stitch | Differences and evidence are recorded in the worklog |
| Sửa sai lệch giao diện AD06 | Apply scoped UI/UX corrections supported by the screen docs and design guide | Desktop layout, states and responsive rules match approved behavior |
| Sửa sai lệch luồng danh sách AD06 | Verify/fix API #73 list, empty/out-of-range, paging and error behavior | Browser and AD06 focused tests distinguish all required states |
| Sửa sai lệch luồng tạo AD06 | Verify/fix #68 mentor paging and #104 create/validation/navigation | Browser and focused tests prove one valid create and safe failure handling |
| Xác minh AD06 trên các viewport | Check desktop, tablet and mobile interactions after fixes | Captures at 1600, 768 and 375px show no clipped primary workflow |
| Chạy test tập trung AD06 | Run the page spec and API #68/#73/#104 focused suites | All focused checks pass; any known limits are stated |
| Dọn môi trường demo AD06 | Stop task-owned processes and drop the temporary schema | Temporary schema is absent and the original schema remains unchanged |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: The current task's user-approved constraints are source-backed AD06 behavior, isolated synthetic test fixtures, and using the existing approved #104 extension if needed.
  - path: `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md`
    - carry_forward: AD02 runtime work used an isolated schema and synthetic fixture; recheck all services and DB state because that task was still in progress and is a different screen.
  - path: `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md`
    - carry_forward: Historical local config was `study2work`/`study2work_user`, with port 3003 available only after a stale Uvicorn process was replaced; this is historical and must be rechecked now.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Run/reuse the local demo, compare AD06 UI/UX/logic with its complete screen package, fix evidenced mismatches, test the screen and repair an API handler only when a runtime API error is reproduced and the DD/source supports the fix.
- Canonical contract/approved DD: AD06 screen DD and Stitch package; API #68/#73 DD; approved #104 extension in AD06 DD/catalog/source. User decisions: source-backed behavior takes precedence, unsupported controls stay locked, only synthetic fixture data is used in a temporary schema and then removed.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Tạo schema thử nghiệm AD06 biệt lập | `0% → 100%` | Temporary schema contains only synthetic Admin, Mentor and 21 DRAFT courses; used for the authenticated browser session. |
| Khởi động hoặc xác nhận Study Server AD06 phản hồi | `0% → 100%` | Task-owned Study Server on `127.0.0.1:3004` is healthy and isolated from the existing listener on 3003. |
| Khởi động Study Web và mở route AD06 | `0% → 100%` | Task-owned Angular on `127.0.0.1:4201` opened `/admin/courses` with an authenticated Admin session. |
| Đối chiếu giao diện desktop AD06 với DD và Stitch | `0% → 100%` | Live 1600px capture showed 1505px content width against the source-backed 1120px cap before the correction. |
| Sửa sai lệch giao diện AD06 đã xác minh | `0% → 50%` | Scoped CSS correction is applied; post-fix captures remain to be checked. |
| Xác minh luồng danh sách và phân trang AD06 | `0% → 25%` | Authenticated page 1 returned real API #73 fixture data; next-page behavior remains to be exercised. |
| Xác minh luồng tạo khóa học AD06 | `0% → 20%` | API contract and synthetic Mentor fixture are ready; dialog submission remains to be exercised. |
| Xác minh giao diện AD06 ở tablet và mobile | `0% → 25%` | Baseline captures at 768px and 375px show awkward title/action wrapping and a note overlapping the primary action. |
| Chạy test Angular tập trung AD06 | `0% → 50%` | Baseline focused spec passes 10 tests; rerun after the CSS correction is pending. |
| Chạy test Study Server cho API #68/#73/#104 | `0% → 50%` | Baseline focused suites pass 45 tests; rerun after runtime flow validation is pending. |
| Xóa fixture AD06 và dừng dịch vụ do task khởi chạy | `0% → 0%` | Temporary schema, services and browser are still running for the remaining checks. |

## CURRENT_BEHAVIOR

- Source/config: AD06 route/page, list caller, create dialog and #68/#104 callers exist. Search, filters, export, sync and policy actions remain gated. The screen has explicit loading/error/empty/out-of-range and COUNT/LIST mismatch states. Current API integration is via the relative `/api/v1` proxy.
- Runnable tests: Baseline AD06 Angular spec passes 10 tests. Focused APIs #68/#73/#104 pass 45 tests with one upstream Starlette/httpx deprecation warning. Tests use fake HTTP/DB behavior.
- Runtime: Existing Study Server and Study Web processes remain on 3003 and 4200. Local DB probe selects `study2work` as `study2work_user`, schema `public`, app env `local`; the role may create schemas. Task-owned demo services run on 3004 and 4201 against `ad06_demo_20261212`.
- Runtime comparison: An authenticated synthetic Admin loads page 1 from API #73. The pre-fix desktop main rendered at 1505px rather than the source-backed 1120px cap. Tablet and mobile captures show title/actions wrapping awkwardly and the availability note overlapping the primary action.
- Reproduced API #03 422: the first login fixture used reserved `.test` domain and failed current email validation; the API #03 DD and focused test confirm invalid email maps to 422. The synthetic account now uses `example.com`; no backend change is justified.

## SOURCE_TRACE

- AD06 styles are registered globally, so the file's `:host` selectors do not match. The winning global admin `.page-width` rules leave AD06 at a 1520px desktop cap. The new host/page selector applies AD06's 1120px desktop cap and the documented responsive widths.
- API #73 authenticated request to `/api/v1/admin/courses?page=1` returned 200 with fixture data. The initial login 422 was caused by the invalid fixture email, not a server contract defect.

## STATUS

- Current status: AD06 screen/API source review and baseline comparison are complete; a minimal AD06-only CSS correction has been applied. Post-fix browser acceptance, list/create flow, focused test reruns and cleanup remain.
- User-approved test approach: isolated temporary PostgreSQL schema with synthetic Admin/Mentor/Course fixtures; drop it after verification.
- Contract decisions: preserve source-backed APIs #73/#68/#104; keep unsupported AD06 interactions locked; for #104 use the approved AD06 extension, endpoint catalog, source and tests.
