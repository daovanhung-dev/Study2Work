---
task_id: "2026-12-12-ad12-test-demo-optimize"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test", "coding"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AC-34 in Admin management BD", "Study Web AD-12 -> Study Server API #82 GET /api/v1/admin/lessons"]
status: "IN_PROGRESS"
---

# Worklog: Kiểm thử demo và tối ưu AD-12

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context, full router | Source scope and hard project constraints; do not reopen | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope routing and bootstrap rules | Confirm routing before deeper inspection | `READ` |
| `.agents/context-map.md` | Study Web screen workflow and Study Server linkage | Find registered workflow and cross-scope references | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | `study-web-screen-coding`, `web-work`, `server-study`, AD-12/API #82 sources | Verify registered context and source wiring | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Worklog, target, read-set and update rules | Apply repo task-control requirements | `READ` |
| `.agents/target.md` | Active three-column target table | Preserve existing work and append this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog and preflight rules | Create this task log and follow required sequence | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Match current worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior and invocation | Run exact-type fix preflight | `READ` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | AD04 demo/UI fix evidence | Review latest same-type Admin screen worklog | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | AD06 demo/UI/UX fix evidence | Review same-type screen runtime and test practices | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | AD10 demo/UI/UX fix evidence | Review same-type API/UI test and fixture boundaries | `READ` |
| `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md` | Not selected by the current fix preflight | Keep unselected worklog bodies unopened | `SKIPPED` |
| `.agents/project/INDEX.md` | AC-34/business-design and cross-scope ownership | Locate canonical BD evidence | `READ` |
| `docs/lists/list_api.md` | API #73/#82 catalog definitions | Check available existing API interfaces before choosing practical data-backed UI behavior | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web auth, route and coding rules | Confirm Admin shell and screen rules | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/AGENTS.md` | AD screen requirements and workflow wiring | Confirm screen scope and mandatory preflight | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | AD-12/API #82 source map | Locate exact screen and API paths | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD/images, implementation, demo and cleanup steps | Execute the registered screen workflow | `READ_FROM_CONTEXT` |
| `.agents/web-study/design.md` | Tokens, layout, interaction and accessibility | Apply canonical Study Web visual target | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | Feature boundaries and API/test rules | Keep changes in registered Angular layers | `READ_FROM_CONTEXT` |
| `.agents/server-study/AGENTS.md` | API #82 constraints and backend conventions | Apply Study Server-specific implementation rules | `READ_FROM_CONTEXT` |
| `.agents/server-study/INDEX.md` | API #82 runtime, test and DB context links | Locate exact backend evidence | `READ_FROM_CONTEXT` |
| `.agents/server-study/core/runtime.md` | Local startup and response conventions | Start API only if absent and interpret runtime behavior | `READ_FROM_CONTEXT` |
| `.agents/server-study/tests.md` | API #82 focused test commands and boundaries | Verify backend repair if needed | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md` | Local startup/DB notes and verified limits | Carry forward relevant local runtime context | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-07/study-screen-audit.md` | Prior browser/auth/demo evidence | Avoid treating fixture-only audit as current runtime proof | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-06/push-study-fixes.md` | Relevant Study Web/backend state only | Carry forward screen and worktree limits | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_screen.md` | AD-12 row and AC-34 reference | Confirm screen intent and navigation | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #82 registry row | Confirm client API descriptor and documented contract | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-12 locator row | Confirm exact DD package and source status | `READ` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/00-overview.md` | Full overview and discrepancy table | Establish expected/current scope | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/01-ui-elements.md` | Markers and element mapping | Compare runtime UI against numbered design | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/02-events.md` | EV-01 through EV-09 | Map interactions and blocked states | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/03-data-flow.md` | API, state and navigation flow | Verify response mapping and UI states | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/04-api-integration.md` | API #82 usage and current-source notes | Confirm API boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/05-business-rules.md` | Current rules and unresolved gates | Avoid unsupported business behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/06-navigation.md` | AD-13 handoff | Verify safe ID link | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/07-test-cases.md` | Acceptance and test planning | Map runnable checks to documented cases | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/images/README.md` | Image provenance | Identify static design evidence | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/images/screen-clean.png` | Full clean image | Visual comparison reference | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/images/screen-numbered.png` | Full numbered image | Marker-by-marker comparison reference | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-12-DanhSachBaiHocQuanTri/code.html` | Screen markup | Compare content hierarchy with Stitch reference | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-12_danh-sach-bai-hoc-quan-tri/AD-12.md` | Expected behavior, discrepancy and source status | Preserve screen design intent and gates | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-12_danh-sach-bai-hoc-quan-tri/AD-12_PLAN.md` | Existing screen plan | Reconcile handoff and implementation evidence | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-12_danh-sach-bai-hoc-quan-tri/AD-12_markers.json` | Marker map | Crosswalk numbered PNG to UI elements | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-12_danh-sach-bai-hoc-quan-tri/code.html` | Full mockup structure and labels | Visual/content parity check; not runtime source | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-12_danh-sach-bai-hoc-quan-tri/screen.png` | Clean source image | Visual comparison reference | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-12_danh-sach-bai-hoc-quan-tri/screen_annotated.png` | Numbered source image | Marker comparison reference | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio` | AC-34 list/detail/update/status/delete sequence and actor | Read canonical BD before deriving missing interactions | `READ` |
| `apps/study-server/docs/dd/82_admin_lessons_list/00_Cover.md` | API #82 status | Confirm contract maturity | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/02_Overview.md` | Intent and decision boundary | Compare API design with AC-34 | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/03_Request.md` | Query and auth contract | Confirm supported request fields | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/04_Response.md` | Envelope and data shape | Confirm runtime response expectations | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/05_Data_Mapping.md` | Query and row mapping | Verify schema assumptions | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/06_Error.md` | Error behavior | Map observed API failures to DD | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/OPEN_QUESTIONS.md` | Unresolved API decisions | Record only actionable blockers | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/PLAN_RESULT.md` | Existing implementation decisions | Preserve API #82 boundary | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/82_admin_lessons_list/VERIFICATION_REPORT.md` | Test/source verification limits | Distinguish fake DB from live runtime | `READ_FROM_CONTEXT` |
| `apps/study-client/src/styles.css` | Current uncommitted diff only | Preserve user changes while checking global token impacts | `READ` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.ts` | Current page state/actions | Recheck before editing | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.html` | Current rendering and controls | Recheck against design | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.css` | Full screen styling | Recheck layout and responsive rules | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.spec.ts` | Existing focused behavior tests | Extend only for accepted behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD12/data-access/ad12-api.service.ts` | API #82 caller/query mapping | Confirm current transport | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD12/models/ad12-api-boundary.ts` | API #82 DTO boundary | Check available fields and filters | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD12/models/ad12-screen.model.ts` | Screen labels/columns | Compare current UI content | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-12 route registration | Confirm route before demo | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin session and route shell | Determine browser authentication flow | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin login/render gate | Determine local demo prerequisites | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin login/token lifetime | Use a real local Admin session | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Bearer attachment and 401 handling | Trace API caller to transport | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Runtime response validation | Check list payload handling | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Loading/error state transitions | Check UX and retry states | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Precision-safe ID rendering | Verify row display/handoff | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Lesson model fields | Confirm typed API data | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #73/#82 descriptors | Reuse only registered API contracts for course options if supported | `PLANNED` |
| `apps/study-client/proxy.conf.json` | `/api/v1` proxy target | Route browser requests to local Study Server | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | start/build/test scripts | Use actual Angular commands | `READ_FROM_CONTEXT` |
| `apps/study-client/angular.json` | serve/test target configuration | Select focused test and proxy config | `READ_FROM_CONTEXT` |
| `apps/study-server/app/api/v1.py` | API #73 and #82 route declarations | Verify API paths and response models | `PLANNED` |
| `apps/study-server/app/modules/admin/api_82_admin_lessons_list/models.py` | #82 request/response models | Verify server interface | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_82_admin_lessons_list/validate.py` | #82 auth and input validation | Verify errors before DB | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_82_admin_lessons_list/query.py` | #82 query source | Verify exact filters, ordering, visibility | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_82_admin_lessons_list/view.py` | #82 query/projection/response flow | Trace runtime API behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/admin/api_82_admin_lessons_list/test_admin_lessons_list.py` | focused tests | Recheck regression baseline before edits | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/models.py` | Course list/page response model | Evaluate data-backed course filter options | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/query.py` | Course list query | Evaluate completeness and pagination for options | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/view.py` | Course list runtime mapping | Evaluate safe API reuse | `READ` |
| `infra/postgres/study-server/DB.sql` | `lessons` and relevant course columns | Compare API #82 projection to legacy candidate schema | `PLANNED` |
| `apps/study-server/pyproject.toml` | test/import config | Run focused Study Server tests | `READ_FROM_CONTEXT` |

| `.agents/server-study/core/database-security.md` | Secret handling, DB schema selection and cleanup boundaries | Configure a temporary isolated demo schema safely | `READ` |
| `.agents/server-study/database.md` | Current local DB status and isolation support | Verify local target/schema boundary before creating fixtures | `READ` |
| `apps/study-server/docs/dd/73_admin_courses_list/02_Overview.md` | API #73 purpose and response model | Evaluate whether real course options can be sourced safely | `READ` |
| `apps/study-server/docs/dd/73_admin_courses_list/03_Request.md` | #73 query, auth and pagination inputs | Evaluate complete course-option loading | `READ` |
| `apps/study-server/docs/dd/73_admin_courses_list/04_Response.md` | #73 Course/Page response fields | Map labels and int64 IDs to course selection | `READ` |
| `apps/study-server/docs/dd/73_admin_courses_list/05_Data_Mapping.md` | #73 DB projection and limits | Verify source fields and pagination semantics | `READ` |
| `apps/study-server/docs/dd/73_admin_courses_list/OPEN_QUESTIONS.md` | Open contract questions | Avoid assuming unsupported course data | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/validate.py` | Course list query validation | Verify runtime paging/filter bounds | `READ` |
| `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` | #73 focused HTTP coverage | Not needed because #73 will not be added to AD-12 | `SKIPPED` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | Existing Admin #73 client wrapper | Pattern reference only; AD-12 keeps its supported numeric filter | `READ` |
| `apps/study-client/src/app/features/admin/AD06/models/ad06-api-boundary.ts` | Expected Course page validation module | Confirm whether a reusable frontend boundary exists | `NOT_FOUND` |
| `apps/study-server/app/core/security/password.py` | Password hashing helper | Create only a synthetic test Admin in an isolated schema if required | `READ` |
| `apps/study-server/scripts/create_admin.py` | Safe bootstrap behavior | Check if an isolated-schema Admin setup path exists | `READ` |
| `infra/postgres/study-server/study.sql` | Local schema bootstrap DDL | Build fixture schema without altering the existing public schema | `READ` |
| `apps/study-server/app/core/config.py` | Secretless DB settings/schema properties only | Read effective target without exposing credentials | `READ` |
| `apps/study-server/app/core/database.py` | Engine and session setup | Confirm local app DB connection and schema behavior | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/models.py` | Login request and response projection | Prepare a real local Admin login in the isolated schema | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | Login/user SQL | Create only the minimum auth fixture needed for browser verification | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login/token and refresh-token effects | Trace session behavior and fixture cleanup dependencies | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/validate.py` | Login input validation | Use expected email/password shape in synthetic fixture | `READ` |
| `apps/study-server/app/utils/auth.py` | Shared auth and token verification | Confirm a normal #03-issued Admin JWT reaches #82 | `PLANNED` |
| `apps/study-server/app/core/security/` | Filename-only security helper inventory | Locate current token signing helpers without guessing filenames | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác minh DB local và quyền tạo schema riêng | Đọc cấu hình hiệu lực và kiểm tra privilege không lộ secret | Chỉ rõ DB loopback, tên DB/user/schema và quyền CREATE; không ghi URL/password |
| Tạo schema cô lập cho demo AD-12 | Tạo schema riêng và nạp DDL đã xác minh | Schema AD12 riêng tồn tại; schema public giữ nguyên |
| Tạo Admin tổng hợp cho demo AD-12 | Tạo một Admin dùng cục bộ trong schema riêng | Đăng nhập API #03 thành công, không ghi mật khẩu/token vào log |
| Tạo dữ liệu bài học tổng hợp cho demo AD-12 | Tạo course và lessons bao phủ trạng thái/nội dung/Video | Ghi chính xác fixture IDs; chỉ nằm trong schema riêng |
| Khởi động API Study dành riêng cho demo AD-12 | Chạy Study Server tại cổng loopback riêng | Health và API #82 hoạt động qua DB cô lập |
| Khởi động Web Study dành riêng cho demo AD-12 | Chạy Angular qua proxy riêng | Route `/admin/lessons` tải được ở browser |
| Căn chỉnh tương tác AD-12 theo tài liệu và dữ liệu #82 | Sửa search, status, định dạng, phân trang phía client cùng UI copy | UI hoạt động theo dữ liệu nạp, không phát sinh API #82 query không được hỗ trợ |
| Đồng bộ test và DD AD-12 với hành vi triển khai | Cập nhật test tập trung và ghi rõ hành vi suy diễn | Test bao phủ filter/page/reset/error; tài liệu phân biệt server và client |
| Xác minh các luồng AD-12 trên browser | Thao tác filter, refresh, reset, empty/error và link chi tiết | Browser/API evidence tại viewport desktop và mobile |
| Kiểm tra AD-12 bằng keyboard và viewport nhỏ | Điều hướng focus và sử dụng control ở mobile viewport | Focus nhìn thấy; không tràn ngang ngoài bảng có chủ đích |
| Chạy kiểm tra Angular tập trung AD-12 | Chạy test file và production build | Ghi lệnh và kết quả thành công/thất bại |
| Sửa API #82 nếu lỗi backend được tái hiện | Sửa đúng defect có căn cứ và thêm regression | Chỉ áp dụng khi failure thuộc server; pytest API #82 chứng minh fix |
| Dọn tài nguyên demo AD-12 | Xóa schema/fixture và dừng đúng tiến trình do task này tạo | Schema không còn, cổng riêng giải phóng, service sẵn có giữ nguyên |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3` -> 38 available, 3 selected, shortage none
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Prior read-only local DB probe found one STUDENT and no ADMIN; task then did not authorize account creation. Latest user instruction now authorizes task-local setup, but use a temporary isolated schema only.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: Prior AD-06 was still IN_PROGRESS and planned an isolated schema; it does not prove setup succeeded. Reverify current local capabilities.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Prior AD-10 avoided DB writes while auth was absent; its blocker is superseded for this task by latest user authorization, while the isolated-DB safety rule remains.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Run/demo AD-12, compare actual UI/UX/data/logic with the screen documents, repair verified mismatches, and repair Study Server API errors after reading API #82 DD. Latest user instruction authorizes practical inference and BD reading where needed.
- Canonical contract/approved DD: AD-12 screen package, screen_stitch assets, Study Web design guide, AC-34 BD, and API #82 DD; preserve unresolved discrepancies unless the user-authorized inference is supported by the source and documented as derived.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Targets above | `0% → 0%` | Leaf targets initialized from approved task scope; active rows are appended to `.agents/target.md` before execution evidence is recorded. |

## CURRENT_BEHAVIOR

- Source/config: AD-12 currently calls API #82 and supports Course ID raw-text filtering, manual refresh/reset, empty/error/list rendering and safe integer detail links. Search/type/status/Add/pagination are gated by the existing DD. API #82 locally returns `Lesson[]` while catalog says singular; API DD remains Draft.
- Runnable tests: Previous focused test results are dated; rerun against current source.
- Runtime wiring: Last read-only check found no Angular/API process or browser tab; PostgreSQL accepted local connections. Recheck before startup and before any DB mutation.

## SOURCE_TRACE

```text
AdminLayout login -> API #03 -> AdminSessionService token -> AD12Page -> AD12ApiService -> AdminApiService -> API #82 route -> ADMIN guard -> validator -> read query -> Lesson[] projection/envelope -> AD12 state and template -> safe link to AD-13/#83
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #82 response cardinality | Catalog singleton versus local list response | `DISCREPANCY` | Keep list intent only if BD/screen source supports; document derivation |
| Mockup filters/actions | Search/type/status/Add/pagination exceed current #82 contract | `OPEN` | Read AC-34 and registered API capabilities before enabling any behavior |
| Admin access | AC-34 asks lesson-management permission; #82 checks ADMIN role | `OPEN` | Do not claim permission enforcement without source evidence |
| Live DB schema/nullability | Legacy candidate may not match active DB | `NOT VERIFIED` | Do not write fixtures or alter API mapping until target/schema verified |
| UI/runtime | Current screenshots are static design evidence | `NOT VERIFIED` | Browser demo required |

## CHANGES

- Files changed: Worklog and task target rows initialized; existing user modifications are preserved.
- CONTEXT_UPDATES: Pending evidence of changed API/UI contract.
- Context pages changed: None yet.
- Assumptions: Existing local Admin credentials may be available; if absent, authenticated browser evidence is blocked until a safe session can be provided.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `git status --short --branch` | `develop...origin/develop [ahead 1]`; pre-existing modified `.agents/target.md`, modified `apps/study-client/src/styles.css`, and untracked worklog folder observed | `CHECKED_BY_TOOL` |

## HANDOFF

- Remaining blockers: BD AC-34 review, current DB/schema/auth verification, and unresolved API #82 DD decisions.
- Next owner/action: Continue source-backed demo and implementation; retain open decision labels for anything not resolved by BD/user-authorized derivation.
