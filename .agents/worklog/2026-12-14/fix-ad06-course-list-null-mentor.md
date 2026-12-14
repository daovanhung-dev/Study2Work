---
task_id: "2026-12-14-fix-ad06-course-list-null-mentor"
date: "2026-12-14"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Admin Course mentor nullable response contract across API #73/#74 and Study Web AD06/AD07"]
status: "IN_PROGRESS"
---

# Worklog: Fix Admin course list failure for unassigned course

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` (provided in task context) | Full router rules | Route task, preserve existing edits and obey worklog/read-set process | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Rules and required bootstrap flow | Apply repository-wide agent constraints | `READ` |
| `.agents/context-map.md` | Canonical load flow; web-work/study and server-study page graph | Select required cross-scope context | `READ` |
| `.agents/context-manifest.json` | Scope, skill, workflow, contract registry entries | Verify registered context wiring | `READ` |
| `.agents/project/agent-control.md` | Worklog, target and verification rules | Keep progress evidence and avoid overwriting user changes | `READ` |
| `.agents/target.md` | Active target table | Add leaf targets while preserving existing work | `READ` |
| `.agents/worklog/README.md` | Read-set/preflight contract | Initialize worklog and review prior fix logs | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Follow canonical format | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Select up to three prior fix worklogs | `READ` |
| `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md` | Full initial task log | Record preflight and evidence | `READ` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Relevant carry-forward facts | Review latest prior same-type task | `PLANNED` |
| `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md` | Current task record | Selector included the newly-created log; its contents were already created/read as this task's own record | `READ` |
| `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md` | Relevant carry-forward facts | Review next prior same-type task | `PLANNED` |
| `.agents/project/INDEX.md` | Dependency/contract routing | Trace Admin course response contract across Web and Study Server | `PLANNED` |
| `.agents/web-work/AGENTS.md` | Scope rules | Apply Study Web workflow | `PLANNED` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation workflow | Follow screen DD/source/QA conventions | `PLANNED` |
| `.agents/web-work/study/INDEX.md` | AD06/AD07 screen context routes | Select screen-specific source and design docs | `PLANNED` |
| `.agents/web-study/design.md` | Relevant admin table/detail UX requirements | Render unassigned mentor state clearly | `PLANNED` |
| `.agents/web-study/frontend-rules.md` | Admin screen/source organization | Keep changes within existing layers | `PLANNED` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Relevant implementation and verification steps | Follow Study Web change workflow | `PLANNED` |
| `.agents/server-study/AGENTS.md` | Scope rules | Apply Study Server boundaries | `PLANNED` |
| `.agents/server-study/INDEX.md` | API/module/database/test page graph | Select #73/#74 contract and test context | `PLANNED` |
| `.agents/server-study/modules/README.md` | Admin module/API routing | Trace #73/#74/#75 shared mapping | `PLANNED` |
| `.agents/server-study/apis/README.md` | API context routes | The path does not exist; exact APIs are documented under `docs/dd/73...` and `docs/dd/74...` | `SKIPPED` |
| `.agents/server-study/database.md` | Local DB facts relevant to `mentor_id` nullability | Confirm live local row/schema evidence | `PLANNED` |
| `.agents/server-study/tests.md` | Focused API test workflow and conventions | Select safe and relevant regression commands | `PLANNED` |
| `.agents/server-study/workflows/README.md` | Fix workflow and focused verification order | Trace cause and verify changed API behavior | `PLANNED` |
| `apps/study-server/docs/dd/73_admin_courses_list/02_Overview.md` | Expected response and mentor assumptions | Record contract discrepancy | `PLANNED` |
| `apps/study-server/docs/dd/73_admin_courses_list/05_Data_Mapping.md` | Mentor mapping rules | Align mapping with admin recovery requirement | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/02_Overview.md` | Detail response shape | Preserve list-to-detail navigation | `PLANNED` |
| `apps/study-server/docs/dd/74_admin_course_detail/05_Data_Mapping.md` | Detail mentor mapping rules | Align detail response for an unassigned course | `PLANNED` |
| `apps/study-server/docs/dd/75_admin_course_update/05_Data_Mapping.md` | Shared Admin Course response mapping | Document #75 nullable mentor response for an unassigned course | `PLANNED` |
| `apps/study-server/app/modules/admin/course_models.py` | Admin Course model/mapping | Permit unassigned mentor in Admin-only contract | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/query.py` | Count/list projection | Distinguish unassigned from dangling mentor reference | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/view.py` | Integrity handling | Stop failing the whole page for null mentor | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/view.py` | Detail mapping path | Keep row destination readable | `PLANNED` |
| `apps/study-server/app/modules/admin/api_75_admin_course_update/view.py` | Shared Admin Course mapping caller | Assess affected response and add regression coverage if needed | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` | Existing integrity and response tests | Add null-mentor regression and preserve dangling-reference failures | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_74_admin_course_detail/test_admin_course_detail.py` | Existing detail mapping tests | Add null-mentor detail regression | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_75_admin_course_update/test_admin_course_update.py` | Existing update response tests | Cover shared mapper compatibility | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | `AdminCourse` contract | Represent nullable Admin mentor | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Admin Course runtime guard | Accept nullable mentor only | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Course list/detail renderer | Show explicit unassigned state | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | AD06 load/error rendering cases | Verify list renders nullable mentor row | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-detail-pages.spec.ts` | Shared Admin detail test coverage | Verify course detail fallback | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | AD07 behavior affected by nullable mentor | Verify detail interaction where applicable | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.html` | Course edit mentor and preview bindings | Prevent runtime template access to null mentor | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.ts` | Course editing data mapping | Check nullable response handling | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.spec.ts` | Edit screen tests | Add/adjust null mentor render coverage if applicable | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.html` | Course status view mentor binding | Prevent runtime template access to null mentor | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.ts` | Status screen data mapping | Check nullable response handling | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.spec.ts` | Status screen tests | Add/adjust null mentor render coverage if applicable | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/` | AD06 DD sheets for response mapping/UX | Update only if current contract sheet requires a status note | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/` | AD07 DD sheets for mentor state/navigation | Update only if current contract sheet requires a status note | `PLANNED` |
| `apps/study-client/docs/list_screen.md` | AD06 screen inventory entry | Confirm screen route and flow | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | AD06 API mapping | Confirm API #73/#74 wiring contract | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD06/AD07 package locator | Confirm canonical DD paths and status | `PLANNED` |
| `apps/study-client/docs/dd_screens/` | Filename inventory for AD06/AD07 package only | Locate exact DD files, screenshots and Stitch HTML | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/00-overview.md` through `07-test-cases.md` | All eight AD06 DD sheets | Follow mandatory Study Web screen workflow and locate the mentor empty-state expectation | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/README.md` and both PNGs | Image provenance and visual requirements | Check list screen expectation and visible mentor cell behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/code.html` | AD06 reference markup | Compare screen state and table behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/00-overview.md` through `07-test-cases.md` | All eight AD07 DD sheets | Follow mandatory workflow for linked detail behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/README.md` and both PNGs | Image provenance and visual requirements | Check detail presentation of unassigned mentor | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/code.html` | AD07 reference markup | Compare detail state and mentor presentation | `PLANNED` |
| `apps/study-client/package.json` | Test/build scripts | Run only relevant focused checks and build | `PLANNED` |
| `apps/study-server/pyproject.toml` | Test/lint scripts | Run focused server tests | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| API #73 returns courses without assigned mentors | Map an unassigned course as an Admin Course with `mentor: null` | Focused API regression shows 200, correct count and row included; dangling non-null mentor remains safe error |
| API #74 returns details for unassigned courses | Reuse nullable Admin Course mapping on detail response | Focused detail regression shows singleton page and `mentor: null` |
| AD06 renders unassigned mentor status | Render nullable mentor as “Chưa phân công giảng viên” | Focused Angular assertion shows row and detail placeholder without load error |
| Study Web production bundle accepts nullable Admin mentor | Build Study Web with updated type guard/renderers | Build exits successfully |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3` (Node unavailable); fallback `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md`
    - carry_forward: Preserve existing AD07 worktree edits; verify AD06/AD07 cross-screen response compatibility before shared Admin Course model changes.
  - path: `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md`
    - carry_forward: Local database migration and course creation work are existing user changes; do not change database rows or migration state for this fix.
- shortage: `1 prior fix log not selected because the selector selected the current task worklog as its second entry`

## EXPECTED_BEHAVIOR

- Requirement: AD06 must load the complete course list when a saved draft has no assigned mentor; the UI must identify the missing assignment accurately.
- Canonical contract/approved DD: Admin Course currently extends shared Course with required mentor. The approved implementation plan permits nullable mentor for Admin endpoints #73/#74 to support recovery; public Course contracts remain unchanged.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| API #73 returns courses without assigned mentors | `0% → 0%` | Added from current user-approved implementation plan; awaits source changes and regression verification. |
| API #74 returns details for unassigned courses | `0% → 0%` | Added from current user-approved implementation plan; awaits source changes and regression verification. |
| AD06 renders unassigned mentor status | `0% → 0%` | Added from current user-approved implementation plan; awaits source changes and regression verification. |
| Study Web production bundle accepts nullable Admin mentor | `0% → 0%` | Added from current user-approved implementation plan; awaits build verification. |

## CURRENT_BEHAVIOR

- Source/config: API #73 counts `m.id IS NULL` as a data-integrity failure and returns safe 500. Admin `map_admin_course` delegates to shared Course mapper, which rejects absent mentor. Current local DB has three courses; one row has `mentor_id = NULL`.
- Runnable tests: Existing API #73 tests intentionally assert safe 500 for missing mentor; this behavior must change only for a genuinely unassigned (`mentor_id IS NULL`) course. API #74 uses the shared Admin mapping helper. AD06 guard/rendering assumes a non-null mentor.
- Runtime wiring: Chrome screenshot shows `/admin/courses` failing. Local API route responds at port 3003; unauthenticated probe confirms route/auth middleware, not authenticated success. Browser attachment is unavailable in this session.

## SOURCE_TRACE

```text
AD06Page -> AD06ApiService.getCourses -> AdminApiService -> API #73 -> COUNT/LIST SQL LEFT JOIN users -> missing_mentor_count guard/map_admin_course -> safe 500 -> adminQueryState error view
AD07Page -> API #74 -> FIND_ADMIN_COURSE_DETAIL -> map_admin_course -> safe 500 for same course
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Admin Course contract requires mentor, while local DB has an unassigned draft | `Course.mentor` required and DB query found one `mentor_id IS NULL` row | `DISCREPANCY` | A legitimate Admin recovery case blocks the full list and detail. |

## CHANGES

- Files changed: pending
- CONTEXT_UPDATES: pending assessment
- Context pages changed: pending assessment
- Assumptions: Only Admin response shape may return `mentor: null`; public/student course shape stays required. Preserve database rows and do not infer an owner assignment.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Read-only local DB aggregate and null-mentor query using Study Server settings | 3 courses; 1 unassigned row (course id 1, DRAFT); no writes | `VERIFIED` |
| Focused server and client regression checks | pending | `PLANNED` |
| Study Web build | pending | `PLANNED` |
| Chrome interactive verification | Browser attachment currently reports a network-policy requirement | `BLOCKED` |

## HANDOFF

- Remaining blockers: Authenticated Chrome attachment unavailable; local source/test/build verification remains executable.
- Next owner/action: Implement the nullable Admin response and focused regression coverage, then verify.
