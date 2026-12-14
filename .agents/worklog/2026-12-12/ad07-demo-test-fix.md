---
task_id: "2026-12-12-ad07-demo-test-fix"
date: "2026-12-12"
primary_task_type: "test"
secondary_task_types:
  - fix
  - coding
project_scopes:
  - web-work
  - server-study
cross_scope_dependencies:
  - "AD07 -> Study Server API #74 GET /api/v1/admin/courses/{course_id}"
status: "IN_PROGRESS"
---

# Worklog: AD07 demo, test, and DD-aligned fixes

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Root router is provided; do not reopen | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope/router, read-set, task-type, validator rules | Required bootstrap | `READ` |
| `.agents/context-map.md` | Scope trees and Study Web/API workflow entries | Required bootstrap and route dependencies | `READ` |
| `.agents/context-manifest.json` | Study Web/server scopes, screen workflow and relevant registered resources | Required registry check | `READ` |
| `.agents/project/agent-control.md` | Read-set, worklog, target and evidence rules | Required bootstrap | `READ` |
| `.agents/project/INDEX.md` | Cross-scope project pages and dependency route | Task crosses Study Web and Study Server | `READ` |
| `.agents/project/dependencies.md` | Study Web/API #74 producer-consumer boundary | Trace contract connection across scopes | `READ` |
| `.agents/target.md` | Existing active target rows | Required bootstrap; preserve existing tasks | `READ` |
| `.agents/worklog/README.md` | Worklog workflow and preflight contract | Required bootstrap | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog structure | Required bootstrap | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior for primary task type `test` | Required worklog preflight | `READ` |
| `.agents/web-work/AGENTS.md` | Scope-specific rules | Study Web implementation routing | `READ` |
| `.agents/web-work/INDEX.md` | Study Web page graph | Select relevant context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web source/layer rules | AD07 implementation constraints | `READ` |
| `.agents/web-work/study/INDEX.md` | AD07 screen status and architecture/test references | Select screen-specific pages | `READ` |
| `.agents/web-study/design.md` | Design tokens and visual conventions | Compare/fix AD07 UI | `READ` |
| `.agents/web-study/frontend-rules.md` | Component, state and test conventions | Compare/fix AD07 behavior | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD, implementation, demo and cleanup sequence | Required screen test/demo workflow | `READ` |
| `apps/study-client/docs/list_screen.md` | AD-07 row and screen scope | Required screen workflow catalog preflight | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API #74 row and contract linkage | Required screen workflow API preflight | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-07 row/path | Locate package and package status | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/00-overview.md` | Full section | Screen status, scope and unresolved gates | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/01-ui-elements.md` | Full section | UI elements and unsupported prototype fields | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/02-events.md` | Full section | User interaction outcomes | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/03-data-flow.md` | Full section | Load, mapping and state flow | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/04-api-integration.md` | Full section | API #74 request/response boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/05-business-rules.md` | Full section | Supported and open screen rules | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/06-navigation.md` | Full section | Route/back-navigation expectations | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/07-test-cases.md` | Full section | Planned cases and their blockers | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/README.md` | Full file | Image provenance and marker guidance | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-clean.png` | Full image | Visually inspect DD screenshot | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-numbered.png` | Full image | Map annotated marker references | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/code.html` | Markers, status and linked source only | Inspect screen HTML reference | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07.md` | Current-source/status sections | Verify prototype provenance/status | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_PLAN.md` | Full plan | Marker-to-control map and known discrepancies | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_markers.json` | Full marker catalog | Map visible design markers | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_markers.svg` | Full graphic | Inspect numbered marker image if needed | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/code.html` | Full source text | Compare prototype elements with DD/current UI | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/screen.png` | Full image | Visual reference | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/screen_annotated.png` | Full image | Visual marker reference | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/list_screen.md` | AD-07 row and screen scope | Required screen workflow catalog preflight | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API #74 row and contract linkage | Required screen workflow API preflight | `PLANNED` |
| `.agents/server-study/AGENTS.md` | Scope-specific rules | Backend tracing/fix boundary | `READ` |
| `.agents/server-study/INDEX.md` | API #74 route and relevant context page links | Route API #74 to context | `READ` |
| `.agents/server-study/core/runtime.md` | Server startup and health semantics | Safe local launch and runtime checks | `READ` |
| `.agents/server-study/core/database-security.md` | DB engine/session and credential handling | Verify safe DB target without exposing secrets | `READ` |
| `.agents/server-study/database.md` | Current DB/schema context | Verify the local fixture target | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #74 route registration/composition | Trace runtime wiring | `READ` |
| `.agents/server-study/modules/README.md` | API #74 module location | Find server source context | `READ` |
| `.agents/server-study/tests.md` | Relevant test conventions | Backend verification | `READ` |
| `.agents/server-study/workflows/README.md` | Server verification workflow | Use scope-supported commands | `READ` |
| `.agents/worklog/2026-12-12/ad07-demo-test-fix.md` | Current worklog preflight updates only | Track additional read paths and evidence | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/` | Sections 00–07 and images README | Already reviewed this turn; compare current documented behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/` | HTML and clean/annotated screenshots | Already reviewed this turn; compare prototype evidence | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/` | Inventory only to locate API #74 package | Find exact API DD path before reading | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/` | Current AD07 source inventory and implementation files | Verify current route, caller, rendering and event logic | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-detail-pages.spec.ts` | AD07 behavior tests | Trace expected assertions and add regression evidence if needed | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD07 route registration | Confirm reachable route | `PLANNED` |
| `apps/study-client/src/app/core/` | Admin API/auth caller path inventory only | Trace API token and transport behavior | `PLANNED` |
| `apps/study-client/package.json` | scripts and runtime requirements | Determine current web start/test/build commands | `PLANNED` |
| `apps/study-client/angular.json` | serve/test/build target configuration | Confirm supported Angular commands | `PLANNED` |
| `apps/study-client/proxy.conf.json` | `/api/v1` proxy target | Confirm client/server loopback wiring | `PLANNED` |
| `apps/study-server/app/` | API #74 source inventory only | Locate module, dependencies and side effects | `PLANNED` |
| `apps/study-server/tests/` | API #74 test inventory only | Locate focused backend tests | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/00_Cover.md` | Full file | Contract status and authority | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/01_Lich_su.md` | Full file | Contract history and decisions | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/02_Overview.md` | Full file | API scope and behavior | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/03_Request.md` | Full file | Method, path, auth and path input | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/04_Response.md` | Full file | Wire response fields/envelope | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/05_Data_Mapping.md` | Full file | Source-to-response projection | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/06_Error.md` | Full file | Error cases and status mapping | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/07_table.md` | Full file | Candidate DB mapping | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/OPEN_QUESTIONS.md` | Full file | Preserve unresolved contract decisions | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/PLAN_RESULT.md` | Full file | Derivation/approval status | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/VERIFICATION_REPORT.md` | Full file | Contract review status | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API #74 route and DESIGN contract registration | Verify runtime route composition | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/__init__.py` | Full file | Module/package wiring | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/models.py` | Full file | API response type | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/query.py` | SQL constant only | Trace DB source | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/validate.py` | Full file | Route and auth input validation | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/view.py` | Full file | Endpoint flow, query, error/response behavior | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_74_admin_course_detail/test_admin_course_detail.py` | Full focused suite | Verify API branches and side effects | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.ts` | Full page state/orchestration | Verify screen events and API lifecycle | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html` | Full template | Compare current UI against DD/Stitch | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.css` | Full stylesheet | Compare layout and responsive behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | Full screen unit spec | Check page state/navigation coverage | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/data-access/ad07-api.service.ts` | Full service | Trace API #74 caller | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/data-access/ad07-api-boundary.ts` | Full boundary | Verify response singleton/pagination validation | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/models/ad07-screen.model.ts` | Full model/mapping | Verify supported states/fields | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/ui/ad07-screen.ui.ts` | Full UI registry | Compare visible copy/actions to DD | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Route request and error mapping used by AD07 | Verify loading/unauthorized/not-found/service-error behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | API response validation for Course detail | Trace response boundary before mapping | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Course field mapping used by AD07 | Verify displayed labels and safe values | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Course/Page types | Verify source-backed fields and nullability | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Shared detail layout grid/panels | Compare responsive page layout | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen.model.ts` | Field and screen definition types | Verify AD07 registry usage | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-detail-pages.spec.ts` | AD07 test cases | Verify rendered output and API transport | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD07 route | Verify route wiring | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Authenticated API transport | Trace token, URL and error mapping | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Local Admin session and login methods | Determine available browser demo setup | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #74 descriptor | Verify client registry wiring | `PLANNED` |
| `apps/study-client/src/app/app.routes.ts` | Root/admin route composition | Verify browser route reachability | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/` | Filename-only inventory | Locate the current Admin session gate/shell | `PLANNED` |
| `apps/study-client/src/app/features/shared/` | Filename-only inventory | Locate shared login route for browser demo | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Full file | Verify actual Admin login gate and route entry | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Full file | Verify login/error shell behavior | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Full file | Verify Admin shell layout | `PLANNED` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Login route declaration | Resolve local login route | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Login page behavior | Determine demo login interaction | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html` | Login form fields and actions | Confirm browser interaction | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | API #3 request path | Trace session creation to server | `PLANNED` |
| `apps/study-client/src/styles.css` | Admin shared detail styles | Verify page layout/tokens reused by AD07 | `PLANNED` |
| `apps/study-server/pyproject.toml` | startup/test commands and runtime dependencies | Launch/test the Study Server using current config | `PLANNED` |
| `apps/study-server/app/main.py` | app startup and router composition | Confirm local server entry point | `PLANNED` |
| `apps/study-server/app/core/config.py` | DB setting names and precedence, no values | Verify effective local configuration source | `PLANNED` |
| `apps/study-server/app/core/database.py` | engine and session lifecycle | Trace API #74 database connection | `PLANNED` |
| `apps/study-server/app/core/constants.py` | non-secret local defaults | Verify fallback DB target | `PLANNED` |
| `apps/study-server/.env.example` | variable names and non-secret defaults | Verify supported local environment keys | `PLANNED` |
| `apps/study-server/.env` | sanitized effective host/port/database/user and password presence only | Confirm local/test target; never print credentials | `PLANNED` |
| `/proc/25601/environ` | Whitelisted non-secret DB target fields and redacted DATABASE_URL host only | Check config actually used by running server without printing secrets | `PLANNED` |
| `apps/study-server/scripts/` | Filename-only inventory | Find supported local Admin setup utility if present | `CHECKED_BY_TOOL` |
| `apps/study-server/app/utils/` | Filename-only auth/password helper inventory | Locate current user-password hashing flow if a disposable Admin fixture is required | `CHECKED_BY_TOOL` |
| `apps/study-server/scripts/create_admin.py` | Full script | Determine supported local Admin seed behavior and cleanup implications | `READ` |
| `apps/study-server/scripts/generate_admin_seed_sql.py` | Full script | Determine whether a safer local seed artifact exists | `READ` |
| `apps/study-server/app/utils/auth.py` | Auth helper name search | Confirm password helper is located elsewhere | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/security/password.py` | `hash_password` implementation and parameters | Create a valid disposable Mentor credential hash | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_login/` | Filename-only inventory | Confirm obsolete guessed path is absent | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/guest/api_03_login/` | Filename-only inventory | Confirm obsolete guessed path is absent | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/guest/api_03_auth_login/__init__.py` | Full file | Verify real API #3 package | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/models.py` | Full file | Verify login response model | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/validate.py` | Full file | Verify login request validation | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | SQL constants only | Trace login credential lookup | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Full file | Trace real login flow and token side effects | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_03_auth_login/test_auth_login.py` | Relevant test cases | Confirm current local login contract | `PLANNED` |
| `apps/study-server/docs/dd/03_auth_login/02_Overview.md` | Full file | Confirm API #3 authentication purpose/status | `PLANNED` |
| `apps/study-server/docs/dd/03_auth_login/03_Request.md` | Full file | Confirm UI login request fields | `PLANNED` |
| `apps/study-server/docs/dd/03_auth_login/04_Response.md` | Full file | Confirm Admin token response needed for demo | `PLANNED` |
| `apps/study-server/docs/dd/03_auth_login/06_Error.md` | Full file | Preserve error contract if login fails | `PLANNED` |
| `apps/study-server/docs/dd/03_auth_login/OPEN_QUESTIONS.md` | Full file | Preserve unresolved login policy | `PLANNED` |
| `/tmp/study-ad07-browser-credentials.json` | Temporary Admin ID/email/password for this local demo only; read only into the browser automation process and delete during cleanup | Required to authenticate a disposable local Admin without exposing credentials in command history or worklog | `PLANNED` |
| `.agents/worklog/2026-12-12/test-ad01-dashboard.md` | Carry-forward facts relevant to browser/runtime testing | Required selected worklog review | `READ` |
| `.agents/worklog/2026-12-09/verify-study-server-db-api-connection.md` | Carry-forward facts about local DB/API readiness and safe test data | Required selected worklog review | `READ` |
| `.agents/worklog/2026-11-23/2026-11-23-load-study-web-utc-screen.md` | Carry-forward facts about Study Web test conventions | Required selected worklog review | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study Server sẵn sàng cho API #74 | Xác nhận listener/health hiện có hoặc khởi động server khi chưa chạy | PID/listener và health response cục bộ |
| Mở được route AD07 trên Study Web local | Xác nhận listener hiện có hoặc khởi động Web và mở route | Trang AD07 mở trong browser |
| Xác minh DB fixture chỉ dùng dữ liệu local/test | Xác định DB đích và schema demo trước khi tạo fixture | Bằng chứng target local/test, không lộ credentials |
| Tạo fixture khóa học và mentor tạm cho AD07 | Tạo một cặp dữ liệu tổng hợp có thể thu hồi | Fixture IDs và quan hệ hợp lệ |
| Xác minh API #74 trả fixture đúng contract | Gọi detail endpoint bằng phiên Admin local | Response fields khớp DD #74 và fixture |
| Đối chiếu UI/UX/logic AD07 trong browser | Kiểm tra trạng thái, dữ liệu, điều hướng và bố cục | Browser evidence và discrepancy ghi trong worklog |
| Chạy test Angular tập trung cho AD07 | Chạy spec liên quan AD07/detail page | Kết quả test được ghi bằng lệnh thực tế |
| Chạy pytest tập trung cho API #74 | Chạy test module #74 | Kết quả test được ghi bằng lệnh thực tế |
| Xác minh fixture demo đã được xóa | Xóa fixture tổng hợp sau demo | Query kiểm tra không còn fixture IDs |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type test --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/test-ad01-dashboard.md`
    - carry_forward: Prior AD01 local smoke also saw DB password authentication failure for role `study2work`; health-ready reports configuration only, not DB connectivity. It had no browser runtime acceptance.
  - path: `.agents/worklog/2026-12-09/verify-study-server-db-api-connection.md`
    - carry_forward: A direct DB probe returned 500 due local PostgreSQL password authentication failure; PostgreSQL listener was reachable. The worklog explicitly left credential changes for owner approval; no credentials or DB state were changed.
  - path: `.agents/worklog/2026-11-23/2026-11-23-load-study-web-utc-screen.md`
    - carry_forward: UTC workflow requires actual screen DD/Stitch evidence and no execution/pass claims without a browser run; its unrelated GS-01 source findings do not establish AD07 behavior.
- shortage: `none` (3 selected from 9 matching test worklogs)

## EXPECTED_BEHAVIOR

- Requirement: AD07 must match its screen DD for UI, UX and logic, use current API #74 data, run as a local browser demo, and receive focused screen tests. If the backend returns an API error, read API #74 DD before deciding on a source-backed backend fix.
- Canonical contract/approved DD: AD07 screen package and matching `screen_stitch` package; API #74 DD. Default acceptance stays within fields supported by #74. Unsupported curriculum, counters, and quality claims remain unavailable; unresolved contract questions are not invented.
- Study FE scope: `screens=AD-07 ChiTietKhoaHocQuanTri; APIs=74`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Khởi động Study Server nếu cần và xác nhận API health | `0% → 0%` | Created after reading current target table; runtime still needs recheck. |
| Khởi động Study Web nếu cần và mở được route AD07 | `0% → 0%` | Created after reading current target table; runtime still needs recheck. |
| Xác minh DB demo là local/test trước khi tạo fixture | `0% → 0%` | Created before any fixture; prior logs report rejected local DB authentication. |
| Tạo fixture khóa học và mentor giả cho AD07 | `0% → 0%` | Created; only if the verified DB target is local/test and usable. |
| Xác minh API #74 trả đúng fixture theo contract | `0% → 0%` | Created; requires an Admin session and a working local DB. |
| Đối chiếu UI/UX/logic AD07 trên browser với DD và Stitch | `0% → 0%` | Created; no current browser evidence yet. |
| Chạy test Angular tập trung cho AD07 | `0% → 0%` | Created; test output to be rerun and recorded. |
| Chạy pytest tập trung cho API #74 | `0% → 0%` | Created; test output to be rerun and recorded. |
| Xác minh fixture AD07 đã được xóa sau demo | `0% → 0%` | Created; no fixture has been inserted. |
| Build Study Web sau các thay đổi AD07 | `0% → 0%` | Created; no source changes yet. |

## CURRENT_BEHAVIOR

- Source/config: current AD07 and API #74 source must be rechecked before any edits. Prior worklogs show the local PostgreSQL endpoint accepts connections, but Study Server's configured `study2work` password was rejected by PostgreSQL; revalidate and do not alter credentials without an authorized source-backed path.
- Runnable tests: this turn's preceding read-only plan pass recorded 2 Angular focused tests, 15 API #74 pytest tests, and production build passing; rerun after runtime/source review.
- Runtime wiring: previous check found no listeners on local ports 3003 and 4200. Recheck before launch. Prior plan pass did not run the browser demo.

## SOURCE_TRACE

```text
AD07 page -> AD07 API service/boundary -> AdminApiService -> GET #74
  -> Study Server route/module -> DB course + mentor projection
  -> ApiEnvelope<Page<Course>> -> AD07 view model/template -> browser
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Stitch contains fields/claims unsupported by API #74 | Previous read-only pass compared DD, Stitch and current source; revalidate before implementation | `DISCREPANCY` | Keep unavailable or omit unless a source-backed contract exists |
| Local DB auth | Selected 2026-12-09 and 2026-12-12 worklogs report password authentication failure for local role `study2work` | `HISTORICAL_FAILURE_NEEDS_RECHECK` | Database-backed API #74 and fixture setup may be blocked; do not modify credentials |
| Local browser/server runtime | Prior port scan found no listeners while another same-day worklog retained a server session; live state conflicts and must be rechecked | `DISCREPANCY` | Reuse if live, otherwise start local services |

## CHANGES

- Files changed: pending
- CONTEXT_UPDATES: none planned unless source/contract ownership documentation becomes inaccurate
- Context pages changed: none
- Assumptions: use DD/API-backed default; demo fixture only in confirmed local/test DB; no new API/schema contract.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type test --limit 3` | 9 matching logs, 3 selected, shortage 0 | `VERIFIED_PREFLIGHT` |

## HANDOFF

- Remaining blockers: none known; local DB and admin session must be checked before fixture/demo.
- Next owner/action: continue with preflight, inspect current sources, run demo and focused verification.
