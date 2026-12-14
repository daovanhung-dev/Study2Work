---
task_id: "2026-12-12-ad14-ui-demo-fix"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD14 -> Study Server API #83 GET; load server-study only if runtime reveals an API defect"]
status: "IN_PROGRESS"
---

# Worklog: AD14 UI/UX alignment and local demo verification

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied root router context, Sections 1–5 | Route the AD14 implementation and preserve repository constraints | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, read-set, worklog and context maintenance rules | Follow current scope and task workflow | `READ` |
| `.agents/context-map.md` | Canonical load flow and web-work/Study Web nodes | Select exact UI context and dependencies | `READ` |
| `.agents/context-manifest.json` | Skills/workflows entries for web-work and Study Web | Confirm registered workflow and scope wiring | `READ` |
| `.agents/project/agent-control.md` | Silent communication, target tracking, worklog and verification rules | Track leaf targets while preserving unrelated user work | `READ` |
| `.agents/target.md` | Existing active target table | Preserve current targets and add AD14 leaf targets | `READ` |
| `.agents/worklog/README.md` | Read-set discipline and mandatory preflight | Initialize and maintain the required worklog | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields and sections | Use the canonical worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Selector parsing and ordering behavior | Run required fix-type prior-worklog selection | `READ` |
| `.agents/worklog/2026-12-12/ad14-ui-demo-fix.md` | Current READ_PLAN and preflight record | Maintain this task's audit trail | `READ` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | AD04 task summary, runtime/demo and test evidence | Carry forward same-type Study screen demo practices and limitations | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | AD06 task summary, source trace, verification and cleanup | Carry forward same-type screen implementation evidence | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | AD10 task summary, source trace, verification and cleanup | Carry forward same-type screen implementation evidence | `READ` |
| `.agents/project/INDEX.md` | Cross-scope load map | Confirm Web-to-Study-Server boundary for #83 | `READ` |
| `.agents/project/contracts.md` | Study API contract ownership/status | Keep API #83 behavior source-backed and note draft gaps | `READ` |
| `.agents/project/dependencies.md` | Study Web proxy and server relationship | Choose a safe local demo path | `READ` |
| `.agents/project/workflows.md` | Fix and test workflow | Apply reproduce-trace-minimal-fix order | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Route to Study Web screen implementation context | `READ` |
| `.agents/web-work/INDEX.md` | Web page graph | Select Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web coding/demo workflow | Follow screen implementation requirements | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web context graph | Select design, frontend and screen workflow pages | `READ` |
| `.agents/web-study/design.md` | Study visual, responsive and accessibility requirements | Compare and correct AD14 presentation | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular layers and screen folder boundaries | Keep AD14 changes in its established layers | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD/image/source/demo/fixture workflow | Follow registered screen verification and cleanup | `READ` |
| `apps/study-client/docs/list_screen.md` | AD14 inventory row | Verify canonical screen name and route | `READ` |
| `apps/study-client/docs/list_endpoint.md` | AD14 API mapping row | Verify declared API IDs and caller boundary | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD14 package locator row | Confirm exact package and status | `READ` |
| `.agents/server-study/AGENTS.md` | Server scope rules | Route API runtime validation and conditional backend repair | `READ` |
| `.agents/server-study/INDEX.md` | Server context graph | Select runtime/database/test pages for the demo | `READ` |
| `.agents/server-study/core/runtime.md` | Server start/health semantics | Run or reuse Study Server safely | `READ` |
| `.agents/server-study/database.md` | Local schema/DB status | Avoid connecting demo to an unknown DB | `READ` |
| `.agents/server-study/core/database-security.md` | DB target and transaction safety rules | Keep fixture and DB side effects isolated | `READ` |
| `.agents/server-study/tests.md` | Focused test commands and known limits | Run backend regression checks only if needed | `READ` |
| `.agents/server-study/workflows/README.md` | Server fix/test workflow | Bound backend repair to a reproduced contract issue | `READ` |
| `apps/study-client/docs/dd_screens/AD-14-SuaDoiTrangThaiXoaBaiHoc/00-overview.md`–`07-test-cases.md` | Complete AD14 screen package | Establish expected states, fields, events, API and test cases | `READ` |
| `apps/study-client/docs/dd_screens/AD-14-SuaDoiTrangThaiXoaBaiHoc/images/README.md` | Image mapping | Select canonical screen capture | `READ` |
| `apps/study-client/docs/dd_screens/AD-14-SuaDoiTrangThaiXoaBaiHoc/images/` | Filename inventory of image assets only | Identify the clean reference before opening it | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-14-SuaDoiTrangThaiXoaBaiHoc/images/screen-clean.png` | Clean image | Compare expected AD14 UI | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-14-SuaDoiTrangThaiXoaBaiHoc/images/screen-numbered.png` | Numbered image | Map visible elements to DD IDs | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-14_sua-doi-trang-thai-xoa-bai-hoc/AD-14.md` | AD14 screen sections | Compare screen intent, interactions and states | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-14_sua-doi-trang-thai-xoa-bai-hoc/AD-14_PLAN.md` | Latest continuation and gates | Preserve approved scope and current status | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-14_sua-doi-trang-thai-xoa-bai-hoc/AD-14_markers.json` | Marker IDs and geometry | Map annotations to implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-14_sua-doi-trang-thai-xoa-bai-hoc/screen.png` | Clean visual reference | Compare actual composition | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-14_sua-doi-trang-thai-xoa-bai-hoc/code.html` | HTML reference | Compare structure/copy as design evidence | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-14_sua-doi-trang-thai-xoa-bai-hoc/screen_annotated.png` | Annotated Stitch image | Match markers to visible elements | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.ts` | Route ID, API call, states and draft logic | Trace page behavior before editing | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.html` | Controls and state rendering | Compare rendered UI and data with DD | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.css` | Responsive visual rules | Compare layout/tokens with Study design | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.spec.ts` | Existing component cases | Add regression assertions for expected behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD14/data-access/ad14-api.service.ts` | API #83 caller | Trace request method/path/transport | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/data-access/ad14-api-boundary.ts` | Response guard and mapping | Confirm fields are source-backed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/models/ad14-screen.model.ts` | Page and draft model | Verify fields and state types | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/ui/ad14-screen.ui.ts` | Screen UI constants | Preserve/adjust presentation values | `READ` |
| `apps/study-client/src/app/features/admin/` | Filename inventory limited to route/auth/API transport | Locate exact caller and transport without broad source search | `PLANNED` |
| `apps/study-client/src/app/core/` | Filename inventory limited to API transport and session services | Locate exact shared transport/session path before reading implementation | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/` | Filename inventory only | Locate Admin layout template and auth/session gate for browser route | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Outer landmarks and session gate | Avoid nested landmarks and understand route rendering | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Session/login state transitions | Understand unauthenticated browser redirect | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD14 route and layout wiring | Confirm direct route and parent layout | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.spec.ts` | Route tests relevant to AD14 | Verify route registration/test coverage | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.css` | Stylesheet source only if the existing global import is confirmed broken | Diagnose unrelated stylesheet resolution failure that blocks Angular bundle | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | `isAdminLesson` guard | Confirm exact Lesson response validation | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | `AdminLesson` fields | Verify source-supported fields and nullability | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API_083 descriptor | Verify frontend method/path catalog wiring | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | GET transport and auth header | Trace caller to HTTP request | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | in-memory Admin session and login state | Understand protected route/demo authentication | `PLANNED` |
| `apps/study-client/src/styles.css` | shared tokens and Admin page-width styles | Apply canonical Study visual tokens/width | `READ` |
| `apps/study-client/proxy.conf.json` | `/api/v1` target | Confirm local API proxy destination | `READ` |
| `apps/study-client/package.json` | Scripts and package manager | Choose supported test/start commands | `READ` |
| `apps/study-client/angular.json` | Serve/test configuration and global styles | Confirm local serve/CSS integration | `READ` |
| `apps/study-server/README.md` | Local run and environment instructions | Start only against a verified demo target | `READ` |
| `infra/docker/study-server/compose.yaml` | Services, ports, env and volume declarations | Determine disposable demo DB feasibility | `READ` |
| `infra/docker/study-server/README.md` | Initialization and seed behavior | Verify fixture boundary before startup | `READ` |
| `apps/study-server/docs/dd/83_admin_lesson_detail/` | Filename inventory only, if API #83 runtime fails | Locate exact API DD before reading contents | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Chuẩn hóa trạng thái hiển thị AD14 theo DD và design Study Web | Sửa giao diện AD14 để dữ liệu và thao tác phản ánh đúng contract đọc hiện hành | Source và focused tests xác nhận trường/mutations không cho thao tác trái DD; bố cục theo design guide |
| Xác minh luồng đọc AD14 bằng test tập trung | Chạy bộ test AD14 sau khi sửa | Lệnh test tập trung hoàn tất và kết quả được ghi lại |
| Kiểm tra AD14 trên demo cục bộ | Khởi động các dịch vụ còn thiếu và kiểm tra trang trên browser ở desktop/tablet/mobile | Browser cho thấy route, dữ liệu #83 và trạng thái loading/error đúng; ghi rõ nếu browser/API thực tế bị chặn |
| Thu hồi fixture và dịch vụ demo tạm | Dọn dữ liệu thử cùng tài nguyên demo do task tạo | Fixture được xác nhận đã xóa; trạng thái trước đó của dịch vụ người dùng được giữ nguyên |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/opt/node-v22.23.4/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Keep unsupported writes disabled; verify local auth and DB target before runtime; prior focused AD04 suite had four cases.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: Use isolated disposable test data; compare desktop/tablet/mobile; drop only task-owned temporary schema.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Unauthenticated 401 is an access gate, not an API defect; do not bypass auth or seed unapproved user/content data.
- shortage: `none` (31 matching entries; selector returned 3)

## EXPECTED_BEHAVIOR

- Requirement: Compare AD14 with its screen DD and Stitch design, correct UI/UX/logic discrepancies, run the web/server demo when absent, test AD14, and read the matching API DD before fixing a backend API defect.
- Canonical contract/approved DD: AD14 currently supports the API #83 lesson read flow. Screen DD marks save/status/delete mutations blocked and lists unresolved form mappings; these operations must remain disabled. Only fields backed by the API #83 response may be rendered as lesson data.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Chuẩn hóa trạng thái hiển thị AD14 theo DD và design Study Web | `0% → 75%` | Read-only fields, truthful action gates, route copy and responsive design implemented; pending focused tests |
| Xác minh luồng đọc AD14 bằng test tập trung | `0% → 0%` | Initial leaf target; focused suite not run yet |
| Kiểm tra AD14 trên demo cục bộ | `0% → 20%` | Existing local health checks and SPA route respond; browser session is unavailable and DB target is unsafe to exercise |
| Thu hồi fixture và dịch vụ demo tạm | `0% → 100%` | No fixtures or services were created by this task; pre-existing services remain untouched |

## CURRENT_BEHAVIOR

- Source/config: route validates raw signed-int64 `lessonId`; AD14 reads #83 and validates the response envelope/lesson shape. Title, content and order were local drafts; they are now rendered as disabled controls. #84–#86 have no Web caller. Course name/content type/dependency preview are not returned by #83; status is raw and not mapped. The route returns to AD-12 at `/admin/lessons`.
- Runnable tests: baseline focused suite passed 4/4 before editing; post-change test build stopped before running any tests because Angular could not resolve an AD15 global CSS import. Angular test coverage uses a fake Admin login and mocked HTTP.
- Runtime wiring: Study Web `/admin/lessons/:lessonId/edit` returned SPA HTML; Study Server live/ready health checks returned 200. This does not verify an authenticated #83 request. Running processes predate the task; configured DB target is not confirmed safe. CUA reported no browser surface, so visual screenshots and responsive inspection are unavailable.

## SOURCE_TRACE

```text
AD14 route/page -> AD14 data-access -> AdminApiService/core HTTP transport -> Study Server API #83 -> lesson lookup -> validated response -> AD14 UI and tests
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| AD14 fields and mutation controls versus current DD | Current source now displays five disabled data controls and four disabled mutation buttons; focused regression pending | `IN_PROGRESS` | Preserve the DD read-only gate and source mapping |
| API #83 runtime response | No authenticated call was made; server health is not API #83 evidence | `UNVERIFIED` | If an API error is reproduced, read API #83 DD before backend changes |
| Browser visual acceptance | CUA browser unavailable; the app is running but no authenticated browser session exists | `BLOCKED` | Do not claim desktop/tablet/mobile visual pass |

## CHANGES

- Files changed: `ad14-page.ts`, `ad14-page.html`, `ad14-page.css`, `ad14-screen.ui.ts`, `ad14-api-boundary.ts`, `ad14-page.spec.ts`; current-state notes in the AD14 inventory/DD will be updated after verification.
- CONTEXT_UPDATES: none expected unless implementation changes a registered behavior/contract page.
- Context pages changed: none.
- Assumptions: Follow the current DD read-only gate; use an isolated disposable demo database if a database is needed; preserve unrelated worktree changes.
- Implementation decision: show only #83-backed Lesson data; disable every form control and mutation; remove editable local draft state and non-mockup video projection; keep raw status and accurately describe contract gaps. Apply Study tokens, 1120px content width, 14px helper/action copy, 44px targets and 1024/768 responsive breakpoints.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test -- --include=src/app/features/admin/AD14/pages/ad14-page.spec.ts` (`apps/study-client/`) | Angular bundle failed before tests: unresolved global import `src/app/features/admin/AD15/pages/ad15-page.css` (file exists in the worktree; import resolution requires diagnosis) | `BLOCKED` |
| Same focused Angular test command | Bundle succeeded on retry; 5/6 tests passed. The updated read-only screen no longer includes course ID in plain text; the old assertion was too broad for a disabled input. | `FIXTURE_ASSERTION_NEEDS_UPDATE` |

## HANDOFF

- Remaining blockers: pending runtime/browser check.
- Next owner/action: continue mandatory worklog preflight, then inspect the Study Web screen context and exact AD14 source/DD paths.
