---
task_id: "2026-12-15-student-progress-navigation-sync"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies:
  - "Study Client ST20 consumes Study Server APIs #20, #21 aggregate, and #38"
status: "COMPLETED_WITH_LIMITATIONS"
---

# Worklog: Đồng bộ điều hướng và dữ liệu tiến độ Student

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | supplied router context | Classify task and mandatory project boundaries without reopening the supplied file. | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | scope registry, read-set, maintenance, workflows | Route to web-work and server-study and follow project rules. | `READ` |
| `.agents/context-map.md` | task flow, web-work/study-web, server-study, workflows | Identify screen subcontext, cross-scope paths and workflow. | `READ` |
| `.agents/context-manifest.json` | matching web-work, server-study, fix and study-web-screen-coding records | Verify registered pages and workflow wiring. | `READ` |
| `.agents/project/agent-control.md` | all | Apply silent execution, target and evidence requirements. | `READ` |
| `.agents/target.md` | all | Preserve existing open targets and add task leaf targets. | `READ` |
| `.agents/worklog/README.md` | all | Follow preflight and worklog lifecycle. | `READ` |
| `.agents/worklog/TEMPLATE.md` | all | Use canonical worklog structure. | `READ` |
| `scripts/select-worklogs.mjs` | all | Understand exact-type prior-worklog selector; Node not on PATH, Deno used. | `READ` |
| `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md` | full selected worklog | Carry forward current route shell findings and preserve prior task changes. | `READ` |
| `.agents/worklog/2026-12-15/npm-start-fix.md` | relevant source, verification and handoff sections | Carry forward startup repair evidence relevant to running the client. | `READ` |
| `.agents/worklog/2026-12-15/student-course-discovery-sync.md` | current behavior, source trace, changes and verification | Carry forward discovery navigation and data findings. | `READ` |
| `.agents/server-study/AGENTS.md` | all | Apply Study Server scope boundary and test conventions. | `READ` |
| `.agents/server-study/INDEX.md` | Student API pages and test routing | Select exact #20/#21/#38 source and tests. | `READ` |
| `.agents/server-study/modules/README.md` | Student #20/#21/#38 API entries | Trace current API contracts and runtime registration. | `CHECKED_BY_TOOL` |
| `.agents/server-study/tests.md` | focused unit test commands/conventions | Choose supported backend regression checks. | `READ` |
| `.agents/server-study/workflows/README.md` | relevant source/test verification steps | Follow Study Server workflow. | `READ` |
| `.agents/web-work/AGENTS.md` | all | Apply Web scope boundary and Study Web routing. | `READ` |
| `.agents/web-work/INDEX.md` | Study Web subcontext routing | Follow current Study Web route entry. | `READ` |
| `.agents/web-work/study/AGENTS.md` | coding boundaries and mandatory workflow | Apply Study Web layered architecture and screen conventions. | `READ` |
| `.agents/web-work/study/INDEX.md` | Student route/API/source status around ST20–ST26 | Reconcile prior modifications and the current-source/DD discrepancy. | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | full registered workflow | Follow individual-screen implementation workflow. | `READ` |
| `.agents/web-study/frontend-rules.md` | route/layout, four-folder and data-access boundaries | Implement ST20 without violating Study Angular architecture. | `READ` |
| `.agents/web-study/design.md` | Student workspace shell authority and route styling | Keep navigation visually and behaviorally consistent. | `READ` |
| `apps/study-client/docs/list_screen.md` | ST20–ST22/ST26 rows and Student notes | Confirm screen ownership and current status. | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #20/#21/#38 entries | Confirm existing endpoint contracts and pagination. | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | ST20–ST22/ST26 package paths/status | Locate canonical screen DDs. | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/` | bounded filename inventory for ST20–ST22/ST26 packages | Find DD package files when the screen index has no direct match. | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/00-overview.md` | all | Read ST20 DD status, scope and open decisions. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/01-ui-elements.md` | all | Map progress UI elements to screen markers. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/02-events.md` | all | Trace visible events and retries. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/03-data-flow.md` | all | Trace intended progress/achievement data flow. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/04-api-integration.md` | all | Confirm DD API mapping and unresolved #21 contract. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/05-business-rules.md` | all | Preserve stated metric/award policy. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/06-navigation.md` | all | Confirm route links and back destinations. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/07-test-cases.md` | all | Map DD acceptance cases to regression tests. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/images/README.md` | all | Verify screenshot provenance and markers. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/images/screen-clean.png` | full image | Visually compare clean ST20 design. | `READ` |
| `apps/study-client/docs/dd_screens/ST-20-TongQuanTienDo/images/screen-numbered.png` | full image | Map marker IDs to ST20 elements. | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-20_tong-quan-tien-do/` | bounded filename inventory | Locate matching HTML and any referenced marker/plan files. | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/screen_stitch/03_student/ST-20_tong-quan-tien-do/code.html` | all; DOM-visible text/headings/buttons/links | Compare the original ST20 design reference with DD and current source. | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20_markers.json` | all | Map visual markers to DD elements. | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20_PLAN.md` | all | Read linked screen design plan. | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20.md` | all | Read source screen notes if referenced by DD package. | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/00-overview.md` | all | Confirm ST21 purpose and gate. | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/04-api-integration.md` | all | Preserve ST21's existing #37 data behavior. | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/06-navigation.md` | all | Confirm ST21 return navigation. | `READ` |
| `apps/study-client/docs/dd_screens/ST-22-ThanhTichVaChungNhan/00-overview.md` | all | Confirm ST22 award-only behavior. | `READ` |
| `apps/study-client/docs/dd_screens/ST-22-ThanhTichVaChungNhan/04-api-integration.md` | all | Preserve #38 source projection. | `READ` |
| `apps/study-client/docs/dd_screens/ST-22-ThanhTichVaChungNhan/06-navigation.md` | all | Confirm ST22 return navigation. | `READ` |
| `apps/study-client/docs/dd_screens/ST-26-ThongBaoHocVien/00-overview.md` | all | Confirm notification shell and supported behavior. | `READ` |
| `apps/study-client/docs/dd_screens/ST-26-ThongBaoHocVien/04-api-integration.md` | all | Preserve current #43–#45 behavior. | `READ` |
| `apps/study-client/docs/dd_screens/ST-26-ThongBaoHocVien/06-navigation.md` | all | Confirm ST26 navigation. | `READ` |
| `apps/study-client/package.json` | scripts and dependencies | Select frontend test and build commands. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/student.route.ts` | ST20–ST22/ST26 route data | Trace shell metadata and endpoint declarations. | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | section selection and shell mode | Trace active navigation and workspace shell logic. | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | nav and notification links | Trace user-visible progress and notification navigation. | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.spec.ts` | route shell/nav tests | Add shell and active-item regressions. | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | workspace shell and portal content sizing selectors | Confirm `studentWorkspace` preserves page sizing while switching shell. | `READ` |
| `apps/study-client/src/student-workspace.css` | workspace scoped theme and main layout | Determine visual impact of enabling workspace metadata on related screens. | `READ` |
| `apps/study-client/src/app/features/student/ST20/` | bounded filename inventory | Locate current model/service/page/test files. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST20/pages/st20-page.ts` | all | Trace ST20 page state and event handlers. | `READ` |
| `apps/study-client/src/app/features/student/ST20/pages/st20-page.html` | all | Trace rendered progress and achievement states. | `READ` |
| `apps/study-client/src/app/features/student/ST20/pages/st20-page.spec.ts` | all | Add/adjust ST20 UI behavior regressions. | `READ` |
| `apps/study-client/src/app/features/student/ST20/data-access/st20-progress.service.ts` | all | Trace current API #38 caller. | `READ` |
| `apps/study-client/src/app/features/student/ST20/data-access/st20-progress.service.spec.ts` | all | Add/adjust API mapping tests. | `READ` |
| `apps/study-client/src/app/features/student/ST20/models/st20-progress.models.ts` | aggregate progress types | Review the screen-owned shape used by the #21 response parser. | `READ` |
| `apps/study-client/src/app/features/student/ST20/models/st20-progress.guard.ts` | aggregate row parser | Review safe preservation and validation of returned progress rows. | `READ` |
| `apps/study-client/src/app/features/student/ST20/ui/st20-page.css` | progress card and responsive layout | Review the added UI presentation without changing data behavior. | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` | `StudentCourseProgress`, `StudentAchievement`, `StudentPage` definitions | Reuse established source-backed types without importing another screen. | `READ` |
| `apps/study-client/src/app/features/student/shared/models/` | bounded filename inventory | Confirm exact shared model/guard files used by ST20–ST22. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/shared/models/student-course-progress.guard.ts` | full guard | Validate API #21/#37 source fields and course identity. | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-course-page.guard.ts` | API #20 page/row guard | Validate paginated course summaries used for titles. | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-achievement-page.guard.ts` | API #38 page guard | Preserve existing award validation behavior. | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api-errors.ts` | error conversion helpers | Preserve existing Student API error presentation. | `READ` |
| `apps/study-client/src/app/features/student/ST08/` | bounded filename inventory | Locate current paginated course-list service/model patterns for API #20. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST08/data-access/st08-courses.service.ts` | API #20 caller and page parameters | Reuse contract understanding without importing another feature service. | `READ` |
| `apps/study-client/src/app/features/student/ST08/models/st08-course-list.models.ts` | course summary and pagination guards | Match existing API #20 projection if available. | `NOT_FOUND` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.ts` | progress/achievement/notification shortcut handlers | Trace existing entry links into related screens. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.html` | progress/achievement/notification shortcut links | Confirm visible destinations from Student overview. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST01/data-access/` | bounded filename inventory | Locate the existing overview progress caller before correcting the source map. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST01/data-access/st01-overview.service.ts` | API #21/#37 progress method | Confirm the overview's actual progress endpoint before correcting context. | `READ` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.ts` | progress action handlers only | Confirm any course-list progress entry routes. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.html` | progress/course links only | Confirm progress detail navigation from course cards. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST21/` | bounded filename inventory | Confirm existing route target files. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.ts` | all | Trace course progress page routing and state. | `READ` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.html` | all | Trace visible detail/back links. | `READ` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.spec.ts` | all | Preserve progress detail behavior. | `READ` |
| `apps/study-client/src/app/features/student/ST21/data-access/st21-course-progress.service.ts` | all | Trace API #37 behavior. | `READ` |
| `apps/study-client/src/app/features/student/ST21/data-access/st21-course-progress.service.spec.ts` | all | Preserve API #37 mapping coverage. | `READ` |
| `apps/study-client/src/app/features/student/ST22/` | bounded filename inventory | Confirm existing achievements route target files. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST22/pages/st22-page.ts` | all | Trace achievements page navigation and state. | `READ` |
| `apps/study-client/src/app/features/student/ST22/pages/st22-page.html` | all | Trace visible achievement states. | `READ` |
| `apps/study-client/src/app/features/student/ST22/pages/st22-page.spec.ts` | all | Preserve achievement page behavior. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST22/data-access/st22-achievements.service.ts` | all | Trace API #38 behavior. | `READ` |
| `apps/study-client/src/app/features/student/ST22/data-access/st22-achievements.service.spec.ts` | all | Preserve API #38 mapping coverage. | `NOT_NEEDED` |
| `apps/study-client/src/app/features/student/ST26/` | bounded filename inventory | Locate notification target files for shell navigation. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST26/pages/st26-page.ts` | route state only | Confirm notification route entry behavior. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST26/pages/st26-page.html` | navigation links only | Confirm links into related progress pages. | `NOT_NEEDED` |
| `apps/study-client/src/app/features/student/ST26/pages/st26-page.spec.ts` | relevant navigation cases | Preserve notification entry behavior. | `NOT_NEEDED` |
| `apps/study-client/src/app/app.routes.spec.ts` | route integration expectations | Ensure route wiring does not regress prior guards/aliases. | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #20/#21/#38 descriptors | Confirm client endpoint identities and request paths. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/http/` | bounded filename inventory | Locate shared API transport used by screen services. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/http/student-api.service.ts` | request method and auth transport | Confirm query and response behavior for Student endpoints. | `READ` |
| `apps/study-client/angular.json` | test target and global stylesheet wiring | Confirm actual Angular test builder and whether shell-only styles can stay out of component budgets. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/student/` | bounded module-directory inventory for APIs #20/#21/#37/#38 | Discover actual source module names before reading source. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/view.py` | all | Trace paginated course summary endpoint. | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/query.py` | relevant query constants | Trace course names and active enrollment projection. | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/models.py` | response types | Confirm course page fields. | `READ` |
| `apps/study-server/app/modules/student/api_21_users_me_progress/view.py` | aggregate branch and handler | Trace authentication, query calls and response. | `READ` |
| `apps/study-server/app/modules/student/api_21_users_me_progress/query.py` | enrolled-course query | Trace the API #21 aggregate course set. | `READ` |
| `apps/study-server/app/modules/student/api_21_users_me_progress/models.py` | progress and response types | Confirm source-backed fields. | `READ` |
| `apps/study-server/app/modules/student/api_21_users_me_progress/validate.py` | authentication and Student-role validation | Trace the existing authorization path exercised by aggregate requests. | `READ` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/view.py` | progress route handler | Trace #21 aggregate callee and returned progress. | `READ` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/query.py` | progress query constants | Confirm progress metric source. | `READ` |
| `apps/study-server/app/modules/student/api_38_users_me_achievements/view.py` | achievement handler | Trace API #38 response source. | `READ` |
| `apps/study-server/app/modules/student/api_38_users_me_achievements/query.py` | award query constants | Confirm recorded-only achievement behavior. | `READ` |
| `apps/study-server/tests/modules/student/api_21_users_me_progress/test_users_me_progress.py` | all | Add regression coverage for aggregate branch. | `READ` |
| `apps/study-server/app/api/v1.py` | student API #20/#21/#37/#38 router registration | Confirm endpoint runtime wiring. | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/` | bounded inventory for #20/#21/#37/#38 tests | Locate backend regression tests and reusable setup. | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | target parser and relevant web-work source/context checks | Validate tracker/context changes and distinguish baseline failures. | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| 3 — Đưa ST20–ST22 và ST26 vào shell Learning Workspace | Gắn chrome metadata cho các route Student liên quan. | Route/layout tests verify the four screens use the workspace chrome while retaining portal content sizing. |
| 4 — Đánh dấu đúng mục Tiến độ và chuông thông báo đang mở | Chọn active state theo route hiện hành. | Layout tests verify Progress/Achievements and Notifications active states. |
| 5 — Hiển thị tiến độ API #21 ghép tên từ API #20 | Map per-course source rows and paginated course names without deriving aggregate KPI. | ST20 tests verify fields, pagination, unmatched-ID fallback, warnings, and independent retries. |
| 6 — Xác minh nhánh aggregate API #21 bằng test tập trung | Cover populated/empty aggregate source behavior and error/auth paths. | Focused Study Server test file passes. |
| 7 — Cập nhật DD ST20 theo source hiện tại và giữ API #21 OPEN | Reconcile screen DD/context with source and preserve contract status. | Context validator result and DD diffs confirm current source evidence while API #21 stays Draft/OPEN. |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3` (Node not on PATH; compatibility invocation allowed by README)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md`
    - carry_forward: Authenticated route guards and Student discovery aliases are in place; preserve the existing shell and guards. Focused route tests and build passed, while browser attachment and one unrelated SH-03 assertion were blocked.
  - path: `.agents/worklog/2026-12-15/npm-start-fix.md`
    - carry_forward: Root `npm start` delegates to Study Client and PublicSiteLayout startup defects were repaired. Use the pinned Node path for npm commands; port 4200 may already be occupied.
  - path: `.agents/worklog/2026-12-15/student-course-discovery-sync.md`
    - carry_forward: Discovery aliases reuse GS01–GS03 in StudentLayout, with route-aware links and URL state; do not disturb this behavior. Browser attachment remained blocked and an unrelated SH-03 assertion failed in the broad route suite.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Learning Workspace navigation to progress-related destinations stays in the workspace; progress rows use API #21, names are joined from API #20, achievements use API #38, and no aggregate KPI is fabricated.
- Canonical contract/approved DD: User selected existing source APIs #20/#21 aggregate/#38. Existing #21 DD remains OPEN and is not rewritten as approved.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Đưa ST20–ST22 và ST26 vào shell Learning Workspace | `new → 100%` | Route/layout source and focused tests confirm the shared chrome metadata for all four destinations. |
| Đánh dấu đúng mục Tiến độ và chuông thông báo đang mở | `new → 100%` | Focused layout tests verify route-aware progress/achievement and notification active states. |
| Hiển thị tiến độ API #21 ghép tên từ API #20 | `new → 100%` | ST20 focused tests pass for source fields, paginated lookup, ID fallback, warnings, and independent retries. |
| Xác minh nhánh aggregate API #21 bằng test tập trung | `new → 100%` | Focused API #21 suite passes: 8 tests. |
| Cập nhật DD ST20 theo source hiện tại và giữ API #21 OPEN | `new → 100%` | DD/context updated; API #21 remains Draft/OPEN. Validator ran and reported repository-wide baseline failures outside this task's target files. |
| Preserve prior open targets 1 and 2 | `75% → 75%` | Resolved committed conflict markers by retaining both independently open rows, reindexing sequentially as required by validator, and removing completed rows per agent-control rules. |

## CURRENT_BEHAVIOR

- Source/config: Student routes ST20/ST21/ST22/ST26 use portal shell metadata and shared Student layout. ST20 now calls #21 with `aggregate=true`, pages API #20 `status=ACTIVE` to resolve course names, and reads #38 independently. It renders only source metrics; unmatched valid #21 records remain visible by ID with a sync warning.
- Runnable tests: focused Study Client and Study Server suites exist; current run results are recorded after verification below. An unrelated SH-03 assertion in the broad route suite was previously documented in prior worklogs and is not changed by this task.
- Runtime wiring: route registration and API callers exist in source; browser attachment was blocked by the CUA network-policy requirement, and no live API/DB/deployed runtime claim is made.

## SOURCE_TRACE

```text
Student click/navigation
  -> student.route.ts registers ST20/ST21/ST22/ST26 with Student workspace chrome metadata
  -> StudentLayout selects courses/progress section from route and sets notification bell active state
  -> ST20 page initializes #21 aggregate and #38 awards independently
  -> valid #21 course rows trigger paginated #20 ACTIVE course-name lookup
  -> page renders API-returned count/percentage fields; unmatched rows retain course ID + sync warning
  -> ST21/ ST22/ ST26 remain in the same shell; page bodies retain portal content sizing

Study Server #21 aggregate
  -> route validates Student principal
  -> aggregate query enumerates Student active/published courses
  -> per-course source delegates to #37 and returns `{courses}` aggregate response
  -> focused tests cover populated/empty/error/auth outcomes; handler unchanged in this task
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| `.agents/target.md` had committed merge conflict markers and completed rows | Initial file inspection; resolved tracker retains prior open targets and adds current targets with sequential STT | `RESOLVED` | Active tracker is now a valid three-column table. |
| ST20 DD/catalog API #21 `UserProfile` versus current aggregate source `{courses}` | `apps/study-client/docs/list_endpoint.md`; Study Server API #21 handler and focused tests; ST20 caller/guard | `OPEN / SOURCE-VERIFIED` | Implement the user-approved current source behavior but keep canonical API #21 contract unresolved. |
| Student progress destinations render another shell and lacked active route sync | Student route metadata, StudentLayout, route/layout tests | `RESOLVED IN SOURCE` | ST20/ST21/ST22/ST26 use one Learning Workspace chrome; browser rendering remains unverified. |
| Course titles are absent from API #21 aggregate rows | API #21 aggregate model and API #20 paginated ACTIVE summary projection | `HANDLED IN SOURCE` | Join names by course ID; preserve valid row with ID and visible sync warning if the join fails. |

## CHANGES

- Files changed: `.agents/target.md`, `.agents/web-study/design.md`, `.agents/web-work/study/INDEX.md`, ST20 DD files `00`, `02`–`07`, `apps/study-client/docs/list_screen.md`, Study Client route/layout/ST20 source and tests, and Study Server API #21 focused tests; pre-existing auth-route work remains preserved.
- CONTEXT_UPDATES: completed; current source and API contract discrepancy documented.
- Context pages changed: `.agents/web-study/design.md`, `.agents/web-work/study/INDEX.md`, `apps/study-client/docs/list_screen.md`, ST20 DD pages. Canonical API #21 DD remains OPEN.
- Assumptions: Use paginated API #20 course summaries to label #21 records; retain valid unmatched #21 records by ID with a sync warning.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type fix --limit 3` | `node` is not on default PATH; Deno compatibility path was used as allowed by worklog README. | `NOT_RUN` |
| `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3` | Selected three newest exact-type worklogs, all reviewed. | `VERIFIED` |
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm test -- --include=src/app/layouts/student/student-layout.spec.ts --include=src/app/features/student/ST20/pages/st20-page.spec.ts --include=src/app/features/student/ST20/data-access/st20-progress.service.spec.ts` | 3 files passed; 12 tests passed. | `VERIFIED` |
| `.venv/bin/pytest tests/modules/student/api_21_users_me_progress/test_users_me_progress.py -q` (cwd `apps/study-server`) | 8 passed; one Starlette deprecation warning. A first invocation used an incorrect project-relative path and exited 127; corrected cwd invocation passed. | `VERIFIED` |
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm test -- --include=src/app/app.routes.spec.ts` | 16 passed, 1 unrelated existing SH-03 registration selector assertion failed at line 365; the new Student progress route metadata test passed. | `PARTIAL` |
| Direct Vitest route-test filter | Angular linker/compiler setup unavailable when invoking Vitest directly; Angular CLI does not accept `--testNamePattern`. Full route suite above used the supported Angular test target. | `NOT_A_VALID_VERIFICATION_PATH` |
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm run build` (cwd `apps/study-client`) | Build succeeded. Existing initial bundle and stylesheet budget warnings remain, including `student-layout.css` 5.56 kB against 4 kB. | `VERIFIED_WITH_WARNINGS` |
| `git diff --check` | Passed after final source, docs, target and worklog edits. | `VERIFIED` |
| Browser demo | CUA could not attach because browser attachment requires a network policy update. | `BLOCKED_BY_TOOLING` |
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH node scripts/validate-agent-context.mjs` | Exit 1 from repository-wide `AGENT_CONTEXT_INVALID`: missing db-admin context/source paths, orphan skill resources, and stale source-manifest listings. Filtered output contained no target/worklog validation finding; these findings are outside the task scope. | `BASELINE_FAILURES` |

## HANDOFF

- Remaining blockers: browser visual/runtime review is unavailable through current CUA attachment; API #21 contract and AC-18 sequencing remain OPEN by design.
- Next owner/action: implementation and focused source verification are complete. Browser visual/runtime review remains blocked by CUA attachment policy; API #21 contract and AC-18 sequencing remain OPEN.
