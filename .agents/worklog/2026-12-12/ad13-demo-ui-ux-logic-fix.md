---
task_id: "2026-12-12-ad13-demo-ui-ux-logic-fix"
date: "2026-12-12"
primary_task_type: "test"
secondary_task_types: ["fix", "coding"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD13 Study Web -> Study API #83 GET /api/v1/admin/lessons/{lesson_id}"]
status: "IN_PROGRESS"
---

# Worklog: AD13 demo, UI/UX, and logic verification

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router context | Record the task routing without reopening the supplied file | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Target, read-set, and worklog rules | Follow mandatory repository workflow | `READ` |
| `.agents/context-map.md` | Study Web/Server routes and skill/workflow wiring | Select only AD13 dependencies | `READ` |
| `.agents/context-manifest.json` | Scope, screen workflow, skill, and API registry entries | Verify canonical workflow and contract wiring | `READ` |
| `.agents/project/agent-control.md` | Target, silent execution, source safety, and verification rules | Track independent targets and preserve existing work | `READ` |
| `.agents/target.md` | Active table and current diff | Preserve pre-existing targets and append task leaf targets | `READ` |
| `.agents/worklog/README.md` | Read-set, preflight, and required worklog sections | Follow same-type preflight and audit trail rules | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required fields and evidence tables | Keep worklog complete and machine-validatable | `READ` |
| `scripts/select-worklogs.mjs` | `--type test --limit 3` metadata output | Run mandatory prior-work preflight | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-12/ad07-demo-test-fix.md` | Relevant environment, test, and fixture cleanup findings | Carry forward only local demo lessons | `READ` |
| `.agents/worklog/2026-12-12/ad19_ui_ux_logic_test.md` | Relevant browser and fixture policy | Carry forward local visual QA constraints | `READ` |
| `.agents/worklog/2026-12-12/test-ad01-dashboard.md` | Relevant server/browser runtime evidence | Recheck potentially stale server state | `READ` |
| `.agents/worklog/2026-12-12/study_ui_optimization_context.md` | Design tokens and Study Web architecture summary | Carry forward relevant context from the immediately prior task | `READ` |
| `.agents/web-work/AGENTS.md` | Scope routing and coding constraints | Apply web-work rules | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web screen and layer rules | Apply screen-specific frontend rules | `READ` |
| `.agents/web-work/study/INDEX.md` | AD13 pointers and current implementation status | Load the exact screen context | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD/image, demo, browser, regression, fixture cleanup sections | Follow registered screen workflow | `READ` |
| `.agents/web-study/design.md` | Layout, tokens, responsive, and accessibility requirements | Compare live AD13 to canonical Study Web styling | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen structure, data flow, and test rules | Keep any source fix within Web conventions | `READ` |
| `.agents/server-study/AGENTS.md` | Server scope requirements | Apply only to API #83 if runtime failure is reproduced | `READ` |
| `.agents/server-study/INDEX.md` | API #83 and server context routing | Route to exact API/backend source | `READ` |
| `.agents/server-study/core/runtime.md` | Local startup and health semantics | Start only missing service and verify its health | `READ` |
| `.agents/server-study/core/database-security.md` | DB target checks and secret handling | Confirm local DB without exposing credentials | `READ` |
| `.agents/server-study/database.md` | Study DB schema and environment boundaries | Safely create and clean only demo fixtures | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #83 runtime registration | Trace route to handler before any backend fix | `READ` |
| `.agents/server-study/tests.md` | API #83 test conventions | Run focused API #83 regression | `READ` |
| `.agents/web-work/study/INDEX.md` | AD13 page graph | Locate exact DD/API and screen files | `READ` |
| `apps/study-client/docs/list_screen.md` | AD13 inventory row | Verify route and screen package mapping | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_endpoint.md` | API #83 inventory row | Verify client/API contract linkage | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD13 index row | Verify canonical DD package status | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-13-ChiTietBaiHocQuanTri/00-overview.md` through `07-test-cases.md` | All eight AD13 sections | Define UI, data, navigation, errors, and acceptance cases | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-13-ChiTietBaiHocQuanTri/images/README.md` | Design image provenance | Confirm which screenshot is canonical | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-13-ChiTietBaiHocQuanTri/images/screen-clean.png` and `screen-numbered.png` | Visual inspection | Compare rendered page with clean target and numbered elements | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-13-ChiTietBaiHocQuanTri/code.html` | Prototype source | Compare mock structure and distinguish static unsupported content | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-13_chi-tiet-bai-hoc-quan-tri/AD-13.md` and `AD-13_PLAN.md` | Design description and implementation plan | Confirm selected design intent and limitations | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-13_chi-tiet-bai-hoc-quan-tri/code.html` | Stitch prototype markup | Compare layout and semantics | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-13_chi-tiet-bai-hoc-quan-tri/screen.png` and `screen_annotated.png` | Visual inspection | Compare live screenshot and design markers | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-13_chi-tiet-bai-hoc-quan-tri/AD-13_markers.json` and `AD-13_markers.svg` | Marker geometry and labels | Map UI mismatches to design elements | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.ts` | Route ID parsing and request state | Trace screen caller | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.html` | Rendered fields, states, and actions | Compare visible content and UX | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.css` | Screen-specific styles | Check local responsive and accessibility rules | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.spec.ts` | Focused screen cases | Re-run and extend only if an observed issue needs coverage | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD13/data-access/ad13-api.service.ts` and `ad13-api-boundary.ts` | API request and response projection | Trace client #83 call and contract validation | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD13/models/ad13-screen.model.ts` and `ui/ad13-screen.ui.ts` | View model and display labels | Check exact supported fields and unavailable states | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD13 route registration | Verify browser route | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts`, `admin-layout.html`, and `admin-layout.css` | Login gate, shell and outlet | Exercise AD13 through its real layout | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin login/token lifecycle | Authenticate to the local demo | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #83 descriptor | Confirm exact endpoint descriptor | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/http/study-api.service.ts`, `admin-api.service.ts`, and `api-envelope.ts` | HTTP, auth header, and response envelope | Trace the client request through shared transport | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Shared detail layout and breakpoints | Compare AD13 layout and responsive behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/styles.css` | AD02 user changes in diff; global tokens and widths | Preserve unrelated user edits; read only current diff and relevant rules | `READ` |
| `apps/study-client/proxy.conf.json` | API proxy target | Confirm browser sends API traffic to local Study Server | `READ` |
| `apps/study-client/package.json` and `apps/study-client/angular.json` | Start/test configuration | Run the supported local commands | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/83_admin_lesson_detail/00_Cover.md`, `01_Lich_su.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `07_table.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md`, and `VERIFICATION_REPORT.md` | Full API #83 DD and status | Confirm exact behavior and prevent unsupported API additions | `READ_FROM_CONTEXT` |
| `apps/study-server/app/api/v1.py` | API #83 route declaration | Verify runtime route wiring | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_83_admin_lesson_detail/view.py`, `query.py`, `validate.py`, `models.py`, and `__init__.py` | API #83 request, query, auth, projection, and envelope | Diagnose only a reproduced backend mismatch | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/admin/api_83_admin_lesson_detail/test_admin_lesson_detail.py` | Focused API #83 cases | Verify regression coverage and rerun | `READ_FROM_CONTEXT` |
| `apps/study-server/README.md` and `apps/study-server/pyproject.toml` | Local run command and runtime | Start Study Server if no verified listener exists | `READ_FROM_CONTEXT` |
| `apps/study-server/scripts/create_admin.py` | Local-only account bootstrap behavior | Create a disposable Admin using the guarded existing path | `READ_FROM_CONTEXT` |
| `apps/study-server/app/core/config.py` and `apps/study-server/app/core/database.py` | Sanitized settings and engine lifecycle | Verify the selected local DB and start the server safely | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` and `query.py` | Login token/session persistence only | Identify and clean any test-only side effect caused by authenticating the fixture Admin | `READ` |
| `/tmp/study2work-ad13-cdp-20261212T0345/DevToolsActivePort` | Local temporary Chrome debugging port only | Connect to the task-launched headless browser without exposing a remote port |
| `/tmp/study2work-ad13-cdp-20261212T0345/probe.mjs` | Temporary CDP DOM probe | Read the local Admin login form and confirm headless rendering before submitting credentials |
| `/tmp/study2work-ad13-cdp-20261212T0345/qa.mjs` | Temporary CDP test harness | Exercise only the local AD13 UI and capture disposable screenshots without altering repository files |
| `/tmp/study2work-ad13-cdp-20261212T0345/ad13-desktop.png` and `ad13-mobile.png` | Temporary local browser screenshots | Inspect rendered desktop/mobile states against AD13 assets; delete after review |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study Server local phản hồi health | Check health and process origin without restarting an existing service | Health returns HTTP 200 from the expected workspace process |
| Xác nhận Study Web trả app shell tại route AD13 | Request the deep URL from the local frontend server | HTTP 200 returns the Angular app shell for the AD13 URL |
| Tạo fixture Admin, Course và Lesson tạm trong DB local | Create only marked fixture rows after confirming local/test target | Exact generated IDs recorded; required rows visible |
| Xác minh API #83 trả đúng fixture Lesson | Call GET #83 with local Admin token | Response matches all seven documented Lesson fields |
| Đối chiếu giao diện desktop AD13 với tài liệu | Compare browser screenshot and interactions with DD/Stitch | Findings map to supported DD elements; unsupported mock data is absent/unavailable |
| Kiểm tra bố cục AD13 ở viewport mobile | Inspect the same route at mobile width | No clipping/overflow; controls and content remain usable |
| Kiểm tra trạng thái và điều hướng AD13 trên browser | Exercise loaded, invalid ID, failure, back link, disabled action and text safety | Each state/action matches documented behavior |
| Sửa sai lệch AD13 đã tái hiện | Apply the smallest DD-backed change | Browser and regression evidence confirm the specific discrepancy is fixed |
| Chạy kiểm thử Angular tập trung AD13 | Execute the focused AD13 spec | Focused suite passes after any source change |
| Chạy pytest tập trung API #83 | Execute the focused API test file | API suite passes after any backend change |
| Dọn fixture và dịch vụ tạm của AD13 | Delete only recorded fixtures and stop only task-started processes | No task fixture remains; pre-existing services remain untouched |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `node scripts/select-worklogs.mjs --type test --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad07-demo-test-fix.md`
    - carry_forward: Local DB authentication and listeners have varied across runs; recheck before fixture writes or starting services. Preserve any existing server process and only use verified local fixtures.
  - path: `.agents/worklog/2026-12-12/ad19_ui_ux_logic_test.md`
    - carry_forward: Prefer a real local browser session for screen evidence; do not seed unless the target is verified local/test and fixture is necessary.
  - path: `.agents/worklog/2026-12-12/test-ad01-dashboard.md`
    - carry_forward: `/health/ready` reports configuration only; health is not DB evidence. Earlier browser tooling had no interactive target, so retry current CUA before choosing a fallback.
- shortage: `none` (13 same-type candidates; three selected)

## EXPECTED_BEHAVIOR

- Requirement: Run the local Study Web and Study Server if missing, test AD13 against screen DD and Stitch, fix reproduced discrepancies, and repair API #83 only if a live API failure is confirmed.
- Canonical contract/approved DD: AD13 and API #83 support seven Lesson fields only. Do not invent dependency counts, learner metrics, completion/rating, SSE, or additional API fields; show unsupported areas as unavailable. User selected contract-first acceptance.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Each target above | `0% → 0%` | Created before live verification; acceptance evidence is specified in `LEAF_TARGET_PLAN`. |
| Xác nhận Study Server local phản hồi health | `0% → 100%` | Existing Uvicorn process is from `apps/study-server`; `/health/live` returned HTTP 200 with `SYSTEM_HEALTH_LIVE`, environment `local`. |
| Xác nhận Study Server local phản hồi health | `100% → REMOVED` | Completion evidence recorded; no server restart was needed. |
| Xác nhận Study Web trả app shell tại route AD13 | `0% → 100%` | Existing Angular process is from `apps/study-client`; `GET /admin/lessons/1` returned HTTP 200 and the Angular app shell. |
| Xác nhận Study Web trả app shell tại route AD13 | `100% → REMOVED` | Completion evidence recorded; no frontend restart was needed. |

## CURRENT_BEHAVIOR

- Source/config: Prior plan-phase review found AD13 renders the documented Lesson fields and guards raw signed-int64 IDs; current source must be rechecked before any edit. Existing worktree changes in `.agents/target.md` and `apps/study-client/src/styles.css` are unrelated and must be preserved.
- Runnable tests: Before implementation, focused Angular AD13 tests passed 5/5 and API #83 pytest passed 15/15; both use mocks/fakes and do not prove browser or live DB behavior.
- Runtime wiring: Prior plan-phase checks found local PostgreSQL on 127.0.0.1:5432 and verified access to the configured `study2work` database, with no Admin or Lesson rows. Web/API listeners and CUA browser availability must be rechecked now.

## SOURCE_TRACE

```text
AdminLayout session -> AD13 route -> AD13Page -> AD13ApiService/boundary
  -> AdminApiService/StudyApiService -> GET API #83
  -> Study Server v1 route -> ADMIN validation + int64 parsing
  -> one read-only legacy lessons query excluding DELETED
  -> Lesson envelope -> AD13 view model/template
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Stitch includes static dependency, metric, and SSE claims absent from API #83 | Prior screen/API DD comparison; live view to recheck | `DISCREPANCY` | Keep these areas explicitly unavailable and do not fabricate values |
| Existing targeted tests are mocked/fake DB | Client and API #83 focused test output from plan phase | `VERIFIED_TEST_ONLY` | Must also inspect live browser/API behavior |
| Local Admin/Lesson fixture missing | Prior read-only database inventory found zero such rows | `CHECK_REQUIRED` | Create exact temporary rows only after verifying DB remains local/test |

## CHANGES

- Files changed: Worklog and target tracker only so far; implementation pending browser comparison.
- CONTEXT_UPDATES: None planned unless verified source changes require an accurate context update.
- Context pages changed: None.
- Assumptions: Use only the local `study2work` database, existing Admin bootstrap, and uniquely marked temporary fixture rows. Preserve services not started by this task and preserve all pre-existing worktree changes.
- Target progress updates and completion evidence: See `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `ng test --watch=false --include src/app/features/admin/AD13/pages/ad13-page.spec.ts` | Plan-phase baseline: 5 tests passed | `BASELINE_PASS` |
| `uv run --no-sync pytest -q tests/modules/admin/api_83_admin_lesson_detail/test_admin_lesson_detail.py` | Plan-phase baseline: 15 tests passed; upstream Starlette/httpx deprecation warning | `BASELINE_PASS` |

## HANDOFF

- Remaining blockers: Live process state, browser availability, and local Admin/demo fixture setup remain to be rechecked.
- Next owner/action: Continue with scoped context loading, local runtime verification, and AD13 browser demo.
