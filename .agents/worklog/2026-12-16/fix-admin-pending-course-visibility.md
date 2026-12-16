---
task_id: "2026-12-16-fix-admin-pending-course-visibility"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: []
project_scopes: ["server-study", "web-work"]
cross_scope_dependencies: ["Study Server API #118 course submission ↔ API #73 Admin course list ↔ API #119 review detail"]
status: "COMPLETE"
---

# Worklog: Khóa học chờ duyệt không hiển thị trong Admin

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Router, read-set, worklog and preservation rules | Follow repository workflow and protect the pre-existing worktree | `READ` |
| `.agents/context-map.md` | Scope and cross-scope routes | Select only the owning Study Web/Server scopes | `READ` |
| `.agents/target.md` | Current target table | Add and later close one leaf target without altering existing targets | `READ` |
| `.agents/worklog/README.md` | Worklog preflight and evidence rules | Record scope, source trace and verification | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Keep this worklog consistent with repository format | `READ` |
| `scripts/select-worklogs.mjs` | Fix selector behavior | Select up to three relevant prior fix logs | `READ` |
| `/home/daovanhung/.codex/memories/MEMORY.md` | Study2Work Course review lifecycle, approved entity separation and local verification limits | Carry forward relevant review decisions | `READ` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Prior Course creation/current status evidence | Carry forward only relevant findings | `READ` |
| `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md` | Prior review workflow and status separation | Preserve the approved course/content review boundary | `READ` |
| `.agents/worklog/2026-12-16/fix-me03-approved-lesson-label.md` | Recent Mentor course lifecycle context | Check existing dashboard/status adjustments | `READ` |
| `.agents/server-study/MAP.md` | Routes for API #73, #118, #119 and their tests | Select exact Server leaf context | `READ` |
| `.agents/web-work/MAP.md` | Study Web route | Select the Study Web sub-map | `READ` |
| `.agents/web-work/study/MAP.md` | Routes for ME-03, AD-06, AD-07 and API callers | Select exact UI/API caller context | `READ` |
| `.agents/server-study/AGENTS.md` | View/query/model/test conventions | Follow Study Server implementation rules if a server fix is needed | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Angular source conventions | Follow Study Web implementation rules if a UI fix is needed | `READ` |
| `.agents/web-work/study/INDEX.md` | Exact ME-03, AD-06 and AD-07 entries | Check routed leaf decisions and current screen wiring | `READ_RELEVANT` |
| `.agents/server-study/apis/declared-routes.md` | API #73, #118, #119 behavior and request/response | Trace Course submit-to-Admin queue contract | `READ_RELEVANT` |
| `.agents/server-study/modules/README.md` | Module ownership and caller/callee for APIs #73/#118/#119 | Trace the Course review flow without scanning unrelated modules | `READ_RELEVANT` |
| `.agents/server-study/tests.md` | Focused API verification commands | Choose narrow server checks | `READ_RELEVANT` |
| `.agents/project/workflows.md` | `fix` workflow | Follow the routed fix workflow | `READ_RELEVANT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Fix workflow preflight and screen acceptance | Apply the routed Study Web screen workflow | `READ_RELEVANT` |
| `apps/study-client/docs/list_screen.md` | ME-03, AD-06, AD-07 route rows | Complete mandatory Study Web screen/API preflight | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API #73, #118, #119 rows | Confirm screen-to-API ownership and caller boundary | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | ME-03, AD-06, AD-07 package locator entries | Locate the precise screen DDs | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/{00-overview.md,04-api-integration.md,05-business-rules.md}` | Course status and submission behavior | Confirm Mentor-facing expected behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/00-overview.md` | Admin Course list route and state | Confirm Admin-facing expected behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/04-api-integration.md` | API #73 integration | Confirm Admin list contract | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/05-business-rules.md` | Course status and review behavior | Confirm expected pending-list behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/00-overview.md` | Admin Course review detail route | Confirm list item destination | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/04-api-integration.md` | API #119/#120 integration | Confirm detail/review behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/05-business-rules.md` | Approval/rejection rules | Preserve Admin approval gate | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/06-navigation.md` | Route into course review detail | Record the pending review queue handoff | `READ_RELEVANT` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/07-test-cases.md` | Existing Admin list/filter cases | Keep DD cases aligned with the new queue shortcut | `READ_RELEVANT` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/06-navigation.md` | Content queue navigation | Record the link to the separate Course review queue | `READ_RELEVANT` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/07-test-cases.md` | Content queue empty/list cases | Record the Course review handoff without changing Content queue semantics | `READ_RELEVANT` |
| `.agents/web-study/frontend-rules.md` | API error/display handling rules for screens | Follow screen workflow conventions | `PLANNED` |
| `.agents/server-study/database.md` | Course status schema and local DB verification limits | Avoid assuming database/runtime state | `READ_RELEVANT` |
| `.agents/server-study/core/database-security.md` | Read-only session and transaction boundaries | Ensure local data inspection cannot mutate records | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Query parsing, status filter, row projection and route | Trace why PENDING_REVIEW Course #8 is absent | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Filter controls, empty state and row links | Confirm pending course visibility and navigation | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | API #73 call and query serialization | Verify the status reaches the server | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Pending filter and list rendering cases | Add/adjust a regression case if source defect is found | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.html` | Content queue heading/navigation | Add direct course-review handoff while preserving content scope | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.spec.ts` | Content queue route/render tests | Verify the course-review link targets AD-06 with pending filter | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.css` | Heading/action styling | Match the existing Admin screen visual system | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.css` | Existing list action styling | Reuse the current Admin button treatment | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-query-params.ts` | Optional query serialization | Check the status parameter is not dropped | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #73 descriptor | Verify the Admin API URL/method | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD07/data-access/ad07-api.service.ts` | Course review detail caller | Verify pending rows can open the review flow | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.ts` | Detail loading and route ID handling | Verify pending rows can open review detail | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | Review detail route and API request | Confirm AD-06 destination remains wired | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.ts` | Course status and submit action | Confirm Mentor status semantics | `READ_RELEVANT` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.html` | Pending course label/action rendering | Confirm the displayed status | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME03/data-access/me03-workspace.service.ts` | API #118 submit caller | Trace the status transition call | `READ_RELEVANT` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.spec.ts` | Submit/status regression coverage | Verify Mentor side remains correct | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/query.py` | API #73 list/count SQL predicates and order | Confirm pending courses are in the result set | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/view.py` | API #73 query validation, projection and pagination | Trace result mapping and empty response behavior | `READ_RELEVANT` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/validate.py` | API #73 status/query input handling | Confirm PENDING_REVIEW is accepted | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` | Status filter and result projection cases | Verify exact PENDING_REVIEW server behavior | `READ_RELEVANT` |
| `apps/study-server/app/modules/mentor/api_118_mentor_course_submit/view.py` | API #118 status transition | Confirm submit persists PENDING_REVIEW in Course | `READ_RELEVANT` |
| `apps/study-server/app/modules/mentor/api_118_mentor_course_submit/query.py` | API #118 Course update SQL | Confirm same Course entity is updated | `READ` |
| `apps/study-server/tests/modules/mentor/api_118_mentor_course_submit/test_mentor_course_submit.py` | API #118 status and transaction cases | Verify submission behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/view.py` | API #119 detail response | Verify pending Course review data is readable | `PLANNED` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/query.py` | API #119 Course detail query | Confirm review detail can resolve the pending row | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_119_admin_course_review_detail/test_admin_course_review_detail.py` | API #119 detail cases | Verify list destination behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/course_models.py` | Shared Admin Course response mapping | Confirm PENDING_REVIEW mapping is accepted | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API #73/#118 route wiring | Confirm request reaches current handlers | `PLANNED` |
| `apps/study-server/app/core/database.py` | Session/config access needed for local read-only verification | Reconcile current local DB row with list predicates | `READ_RELEVANT` |
| `apps/study-client/proxy.conf.json` | API target | Check the running Study Web-to-Server boundary if source paths disagree | `READ` |

Study FE scope: screens=ME-03, AD-06, AD-07; APIs=#46, #49, #73, #118, #119, #120.

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Course review listing | Make the pending Course visible and openable from Admin AD-06 | API #73 and AD-06 return/render a PENDING_REVIEW course and link to AD-07; content queue remains separate |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`; Node unavailable, Deno fallback used
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`
    - carry_forward: `PLANNED`
  - path: `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md`
    - carry_forward: `PLANNED`
  - path: `.agents/worklog/2026-12-16/fix-me03-approved-lesson-label.md`
    - carry_forward: `PLANNED`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: A Course in `PENDING_REVIEW` appears in the Admin course list/filter and opens the Admin Course review flow; approval is required before publication.
- Canonical contract/approved DD: API #118 submits Courses to `PENDING_REVIEW`; APIs #119/#120 inspect and decide Course review; API #73 lists Courses. The `/admin/content/pending` queue remains for Content/Lessons only.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Course review listing | `0% → 100%` | Added a direct pending-course route from AD-10, an AD-06 queue action that clears stale filters, and focused regressions for query serialization and row navigation; API #73 returns the PENDING_REVIEW row |

## CURRENT_BEHAVIOR

- Source/config: `/admin/content/pending` is the Lesson/Content queue; Course review is separate. API #118 writes the Course row to `PENDING_REVIEW`; API #73 lists Courses and accepts that exact filter; AD-06 renders the status. A read-only query against the running local DB confirms Course #8 (`PENDING_REVIEW`, mentor 10) is on the first filtered page. AD-06 now has a one-click pending queue action, and AD-10 links to the separate Course queue.
- Runnable tests: Focused AD-06/AD-10 Angular suite passed (2 files, 18 tests); API #73 server suite passed (26 tests). `git diff --check` passed.
- Runtime wiring: Local Angular server at port 4200 and Study Server at port 3003 run from this checkout; current proxy targets 3003. Browser attachment remains unavailable, so authenticated UI runtime is not verified.

## SOURCE_TRACE

```text
Mentor course submission #118 -> courses.status=PENDING_REVIEW -> Admin AD-06 API #73 -> AD-07 API #119 detail -> API #120 decision
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Mentor pending vs Admin queue empty | DB Course #8 is `PENDING_REVIEW` and is included in the first-page API #73 filtered result; `/admin/content/pending` is the Content queue, while AD-06 is the Course queue | `VERIFIED` | Added direct access to the distinct Course review list and a one-click pending filter; live authenticated browser behavior remains unverified |

## CHANGES

- Files changed: `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts`, `ad06-page.html`, `ad06-page.css`, `ad06-page.spec.ts`; `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.html`, `ad10-page.css`, `ad10-page.spec.ts`; `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py`.
- CONTEXT_UPDATES: Updated AD-06 queue/navigation/business/test notes and AD-10 handoff/test notes to preserve the separate Course and Content review queues.
- Context pages changed: `.agents/web-work/study/INDEX.md`; AD-06 `00-overview.md`, `04-api-integration.md`, `05-business-rules.md`, `06-navigation.md`, `07-test-cases.md`; AD-10 `06-navigation.md`, `07-test-cases.md`.
- Assumptions: Keep Course review separate from Lesson Content review; do not alter Course #8's data to make it appear.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm test -- --include=src/app/features/admin/AD06/pages/ad06-page.spec.ts --include=src/app/features/admin/AD10/pages/ad10-page.spec.ts` (`apps/study-client`) | 2 files passed; 18 tests passed | `PASS` |
| `./.venv/bin/pytest -q tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` (`apps/study-server`) | 26 passed | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |

## HANDOFF

- Remaining blockers: Authenticated browser attachment was unavailable, so the rendered flow was not manually checked in the running UI.
- Next owner/action: None for this source fix. In AD-06, use **Khóa học chờ duyệt**; it applies only `status=PENDING_REVIEW` and opens each result in AD-07. AD-10 now links to the same queue.
