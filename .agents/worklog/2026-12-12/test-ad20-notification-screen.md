---
task_id: "2026-12-12-test-ad20-notifications"
date: "2026-12-12"
primary_task_type: "test"
secondary_task_types: ["fix", "coding"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD20 -> API #68", "AD20 -> API #93", "AD20 -> SH-07 -> API #18"]
status: "IN_PROGRESS"
---

# Worklog: AD20 notification composer test and correction

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied root router | Record router as supplied context, without rereading | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Routing, read-set, worklog and target rules | Load required repository workflow | `READ` |
| `.agents/context-map.md` | Study Web, Study Server, AD20/API dependency and workflow sections | Follow page graph and scope boundaries | `READ` |
| `.agents/context-manifest.json` | `utc-screen`, `study-web-screen-coding`, `web-work`, `server-study` entries | Verify the registered skill/workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Full task-control rules | Follow worklog/read-set/target requirements | `READ` |
| `.agents/project/workflows.md` | `test`, `fix`, `coding` sections | Follow verification order | `READ` |
| `.agents/project/INDEX.md` | Cross-scope ownership and evidence rules | Confirm API handoff boundary | `READ` |
| `.agents/project/dependencies.md` | Study Web proxy and Study API edges | Confirm web/server dependency | `READ` |
| `.agents/target.md` | Existing three-column table | Preserve concurrent targets and add this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog contract and preflight | Use canonical task evidence format | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections and tables | Keep evidence in canonical format | `READ` |
| `scripts/select-worklogs.mjs` | Selector options/metadata matching | Select same-type prior context | `READ` |
| `.agents/worklog/2026-12-12/ad07-demo-test-fix.md` | Current local demo/test/fixture evidence | Carry forward local runtime safety facts | `READ` |
| `.agents/worklog/2026-12-12/ad19_ui_ux_logic_test.md` | Admin notification screen and workflow evidence | Reuse adjacent notification QA constraints | `READ` |
| `.agents/worklog/2026-12-12/test-ad01-dashboard.md` | Local browser/auth test evidence | Carry forward authenticated Admin browser constraints | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Follow Study Web constraints | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web UI/layer/test rules | Follow screen-specific constraints | `READ` |
| `.agents/web-work/study/INDEX.md` | AD20/Admin screen and current verification entries | Load exact caller status | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD, browser demo, test and fixture-cleanup steps | Follow registered screen workflow | `READ` |
| `.agents/web-study/design.md` | Visual and interaction rules | Apply Study Web design expectations | `READ` |
| `.agents/web-study/frontend-rules.md` | Four-folder boundaries and UI/data dependencies | Keep any fix in the correct layer | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server source/test rules | Follow backend fix boundary | `READ` |
| `.agents/server-study/INDEX.md` | API routing and page graph | Route relevant backend context | `READ` |
| `.agents/server-study/core/runtime.md` | Local service and APIs #68/#93/#18 | Verify route/runtime behavior | `READ` |
| `.agents/server-study/core/database-security.md` | DB/session/auth ownership | Trace DB and authentication boundaries | `READ` |
| `.agents/server-study/tests.md` | Focused test conventions/status | Select runnable API suites | `READ` |
| `.agents/server-study/workflows/README.md` | Backend fix/test order | Follow server workflow | `READ` |
| `.agents/skills/utc-screen-skill/SKILL.md` | Full workflow | Produce traceable AD20 test artifacts | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_screen.md` | AD20 row only | Follow mandatory screen inventory preflight | `READ` |
| `apps/study-client/docs/list_endpoint.md` | APIs #68/#93/#18 rows only | Follow mandatory endpoint inventory preflight | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD20 row only | Confirm canonical DD package path/status | `READ` |
| `.agents/skills/utc-screen-skill/huong-dan/01_Quy_trinh_12_buoc.md` | Twelve-step test workflow | Follow artifact generation and execution evidence | `PLANNED` |
| `.agents/skills/utc-screen-skill/huong-dan/02_Quy_tac_sinh_ca.md` | Case design rules | Cover screen, each component and each event | `PLANNED` |
| `.agents/skills/utc-screen-skill/huong-dan/03_Anh_xa_Excel_JSON.md` | JSON/Excel field mapping | Generate the required four-sheet workbook | `PLANNED` |
| `.agents/skills/utc-screen-skill/huong-dan/04_Mau_lenh_giao_viec_cho_AI.md` | Execution checklist | Apply required handoff checks | `PLANNED` |
| `.agents/skills/utc-screen-skill/tham-chieu/Nguon_quoc_te.md` | Applicability notes | Respect reference limitations | `PLANNED` |
| `.agents/skills/utc-screen-skill/schema/utc-spec.schema.json` | JSON schema | Validate generated UTC data | `PLANNED` |
| `.agents/skills/utc-screen-skill/vi-du/GS-01/utc-gs01.json` | Example structure | Match expected output shape | `PLANNED` |
| `.agents/skills/utc-screen-skill/scripts/kiem_tra_utc.py` | CLI usage | Validate coverage and references | `PLANNED` |
| `.agents/skills/utc-screen-skill/scripts/tao_utc.py` | CLI usage | Generate UTC workbook | `PLANNED` |
| `.agents/skills/utc-screen-skill/scripts/kiem_tra_excel.py` | CLI usage | Validate workbook structure | `PLANNED` |
| `.agents/skills/utc-screen-skill/mau/Mau_UTC_Screen.xlsx` | Workbook template | Use canonical sheet layout | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/00-overview.md` | Full screen overview | Establish screen scope and DD status | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_screen.md` | AD20 row only | Follow mandatory screen inventory preflight | `READ` |
| `apps/study-client/docs/list_endpoint.md` | APIs #68/#93/#18 rows only | Follow mandatory endpoint inventory preflight | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD20 row only | Confirm canonical DD package path/status | `READ` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/01-ui-elements.md` | Full component inventory | Trace markers and visible controls | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/02-events.md` | Full event inventory | Trace user interactions | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/03-data-flow.md` | Full data flow | Trace screen request/response flow | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/04-api-integration.md` | API #68/#93/#18 mapping | Compare screen integration with API DD | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/05-business-rules.md` | All rules and status labels | Establish current approved slice and unresolved rules | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/06-navigation.md` | Routes and handoffs | Verify AD20/SH-07 transitions | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/07-test-cases.md` | Test-case source status | Separate planning references from executed evidence | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/images/README.md` | Image provenance and marker key | Interpret screenshots without inventing behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/images/screen-clean.png` | Clean design image | Compare layout and visual hierarchy | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/images/screen-numbered.png` | Numbered design image | Trace each visual marker | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-20-SoanGuiThongBaoHeThong/code.html` | Prototype markup only; do not execute scripts | Compare design-only affordances | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-20_soan-gui-thong-bao-he-thong/AD-20.md` | Historical design note | Record stale design claims and conflicts | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-20_soan-gui-thong-bao-he-thong/AD-20_PLAN.md` | Historical plan | Record original design scope/status | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-20_soan-gui-thong-bao-he-thong/AD-20_markers.json` | Marker IDs and descriptions | Trace visual elements to screenshot | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-20_soan-gui-thong-bao-he-thong/code.html` | Prototype markup only; do not execute scripts | Compare source design affordances | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-20_soan-gui-thong-bao-he-thong/screen.png` | Original design screenshot | Compare rendered visual layout | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-20_soan-gui-thong-bao-he-thong/screen_annotated.png` | Annotated design screenshot | Trace markers and component bounds | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/02_Overview.md` | Overview/current status | Verify list runtime boundary | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/03_Request.md` | Query inputs | Verify page/list request shape | `READ` |
| `apps/study-server/docs/dd/68_admin_users_list/04_Response.md` | Success/error envelope | Verify page response shape | `READ` |
| `apps/study-server/docs/dd/68_admin_users_list/05_Data_Mapping.md` | Query/projection mapping | Verify recipient fields and side effects | `READ` |
| `apps/study-server/docs/dd/68_admin_users_list/06_Error.md` | Errors and rollback | Verify list failure handling | `READ` |
| `apps/study-server/docs/dd/93_admin_notifications_create/02_Overview.md` | Overview/current status | Verify the approved explicit-recipient slice | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/93_admin_notifications_create/03_Request.md` | Request fields and rules | Verify title/content/recipient/channel payload | `READ` |
| `apps/study-server/docs/dd/93_admin_notifications_create/04_Response.md` | Acceptance envelope | Verify HTTP 202 and operation metadata | `READ` |
| `apps/study-server/docs/dd/93_admin_notifications_create/05_Data_Mapping.md` | Persistence and transaction mapping | Verify notification/outbox write semantics | `READ` |
| `apps/study-server/docs/dd/93_admin_notifications_create/06_Error.md` | Error branches and rollback | Verify 401/403/422/503/500 handling | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/93_admin_notifications_create/OPEN_QUESTIONS.md` | Current open questions | Keep unresolved behavior gated | `READ` |
| `apps/study-server/docs/dd/18_operations/02_Overview.md` | Notification-only SH-07 decision | Verify owner-bound status scope | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/18_operations/03_Request.md` | UUID path and role requirements | Verify poll request | `READ` |
| `apps/study-server/docs/dd/18_operations/04_Response.md` | Notification operation projection | Verify queued status response | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/18_operations/05_Data_Mapping.md` | Owner-bound query mapping | Verify ID/owner semantics | `READ` |
| `apps/study-server/docs/dd/18_operations/06_Error.md` | 401/403/404/500 branches | Verify poll failures | `READ` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.ts` | Submit/selection/loading handlers | Trace AD20 behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.html` | Rendered controls and states | Compare UI with DD | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.css` | Layout, responsive, focus and spacing | Compare visual/keyboard behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.spec.ts` | Focused component tests | Assess and extend regression coverage | `READ` |
| `apps/study-client/src/app/features/admin/AD20/data-access/ad20-api-boundary.ts` | API boundary validation | Trace response guards | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD20/data-access/ad20-notification.service.ts` | #68/#93 requests | Trace API payload and status preservation | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD20/models/ad20-screen.model.ts` | Screen data types | Verify current screen interface | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD20/ui/ad20-screen.ui.ts` | Screen marker/metadata | Verify design mapping | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | `notifications/new` route | Confirm browser path | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin login gate | Determine browser authentication requirement | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | API #3 login and token lifecycle | Determine authorized browser login path | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | `test` and `start` scripts | Run focused Angular test | `READ_FROM_CONTEXT` |
| `apps/study-client/angular.json` | Test target/include and dev-server proxy | Run one screen test safely | `READ_FROM_CONTEXT` |
| `apps/study-client/proxy.conf.json` | API target | Verify current local proxy | `READ_FROM_CONTEXT` |
| `apps/study-server/README.md` | Runtime and local database setup | Verify current server config without restarting | `READ_FROM_CONTEXT` |
| `apps/study-server/.env.example` | Variable names/defaults only | Understand runtime defaults without reading secrets | `READ_FROM_CONTEXT` |
| `apps/study-server/.env` | Existence only; do not read values | Confirm whether local settings file is available without exposing credentials | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/view.py` | Caller auth/query/response | Trace API #68 if runtime fails | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/query.py` | Read-only SQL | Trace #68 recipient source | `PLANNED` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/validate.py` | Query validation | Trace #68 request errors | `PLANNED` |
| `apps/study-server/app/modules/admin/api_93_admin_notifications_create/view.py` | Auth/write/commit/error branches | Trace #93 side effects | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_93_admin_notifications_create/query.py` | Recipient/notification/outbox SQL | Trace #93 persistence | `PLANNED` |
| `apps/study-server/app/modules/admin/api_93_admin_notifications_create/validate.py` | Payload validation | Trace #93 errors | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/shared/api_18_operations/view.py` | Owner-bound status projection | Trace #18 response | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/shared/api_18_operations/query.py` | Notification operation query | Trace #18 persistence projection | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_68_admin_users_list/test_admin_users_list.py` | API #68 focused suite | Verify list cases | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_93_admin_notifications_create/test_admin_notifications_create.py` | API #93 focused suite | Verify commit/rollback/error cases | `READ` |
| `apps/study-server/tests/modules/shared/api_18_operations/test_operations.py` | API #18 focused suite | Verify owner/status cases | `PLANNED` |
| `.agents/worklog/2026-12-12/ad20-test-artifacts/utc-spec.json` | Generated AD20 UTC input | Validate all screen, marker and event cases | `PLANNED` |
| `.agents/worklog/2026-12-12/ad20-test-artifacts/utc-validation-report.json` | Generated UTC checker output | Record structural/coverage validation | `PLANNED` |
| `.agents/worklog/2026-12-12/ad20-test-artifacts/utc-ad20.xlsx` | Generated four-sheet workbook | Validate workbook sheets and formulas | `PLANNED` |
| `.agents/worklog/2026-12-12/ad20-test-artifacts/excel-validation-report.json` | Generated workbook checker output | Record workbook validation | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Mở route AD20 bằng phiên Admin local | Open `/admin/notifications/new` with an authorized local Admin session | AD20 is visibly rendered; authentication state is recorded |
| Đối chiếu AD20 trên viewport desktop | Compare desktop browser screenshot with DD images | Discrepancies map to marker/requirement and approved status |
| Đối chiếu AD20 trên viewport mobile | Compare mobile browser screenshot with DD and responsive rules | No clipped primary action or unusable control |
| Xác minh luồng AD20 qua API #68, #93 và #18 | Exercise one end-to-end notification flow in an isolated local/test DB | #68 recipient, #93 202/QUEUED/UUID and owner-bound #18 result are observed |
| Chạy Angular test tập trung AD20 | Execute the AD20 focused spec | Command and pass/fail count are recorded |
| Chạy pytest tập trung API #68 | Execute the API #68 test file | Command and pass/fail count are recorded |
| Chạy pytest tập trung API #93 | Execute the API #93 test file | Command and pass/fail count are recorded |
| Chạy pytest tập trung API #18 | Execute the API #18 test file | Command and pass/fail count are recorded |
| Tạo UTC JSON có truy vết cho AD20 | Generate the spec from all screen DD elements/events | Requirements, markers, events, APIs and DD status are traced |
| Kiểm tra độ phủ UTC JSON AD20 | Run the UTC JSON checker | No duplicate IDs or missing requirement/element/event cases |
| Tạo workbook UTC AD20 bốn trang tính | Generate the workbook from validated UTC JSON | Workbook exists with all four required Vietnamese sheets |
| Kiểm tra cấu trúc workbook UTC AD20 | Run the Excel structure checker | Workbook structure passes |
| Dọn đúng các dòng notification test do AD20 tạo | Remove only exact test-created notification/delivery IDs | Created IDs are queried and confirmed absent |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type test --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad07-demo-test-fix.md`
    - carry_forward: historical local DB authentication failed; the current run must recheck actual DB connectivity and cannot assume the default local database is disposable.
  - path: `.agents/worklog/2026-12-12/ad19_ui_ux_logic_test.md`
    - carry_forward: notification screen browser QA requires a local Admin session; do not create fixtures without verified DB isolation and exact cleanup.
  - path: `.agents/worklog/2026-12-12/test-ad01-dashboard.md`
    - carry_forward: prior browser smoke reached only the Admin login gate; health readiness was configuration-only, so record `/api/v1/test/db` separately and do not change credentials.
- shortage: `none` (12 available; 3 selected).

## EXPECTED_BEHAVIOR

- Requirement: test and correct Study Web screen AD20 against its current DD Screen and verify backend API failures against API DD before any backend fix.
- Canonical contract/approved DD: explicit selected recipients from #68, title/content and `PUSH`/`EMAIL` to #93, accept only HTTP 202 with `DESIGN_OPERATION_ACCEPTED`, `data.status=QUEUED` and valid UUID in `meta.operation_id`, then owner-bound status via SH-07/#18.
- Broad mockup features without an approved contract remain `Chờ xác nhận DD`; they are not implementation acceptance criteria.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Rows 117–129 in `.agents/target.md` | `created → 0%` | Added individual AD20 browser, API, test artifact and cleanup targets after reading the existing table. |

## CURRENT_BEHAVIOR

- Source/config: pending current-source verification.
- Runnable tests: pending focused execution.
- Runtime wiring: current local process checks are recorded after selector and source review.

## SOURCE_TRACE

```text
AD20 page -> AD20 service -> API #68 / API #93 -> notification/outbox transaction -> SH-07 -> API #18 owner-bound query -> operation response
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Broad design mockup vs approved AD20 slice | Current DD Screen/API DD and older screen-stitch prototype | `DISCREPANCY` | Unsupported segment/draft/priority/provider status remain blocked |

## CHANGES

- Files changed: pending.
- CONTEXT_UPDATES: pending.
- Context pages changed: pending.
- Assumptions: reuse current loopback Web/Server; do not restart; use only local test data; do not create/reset privileged credentials.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Current service health checks | pending capture | `PLANNED` |
| Focused Angular/API tests | pending | `PLANNED` |
| UTC JSON/workbook checks | pending | `PLANNED` |

## HANDOFF

- Remaining blockers: authorized Admin login availability and test-recipient suitability are not yet confirmed.
- Next owner/action: run selector, inspect prior worklogs, then complete local browser/API verification.
