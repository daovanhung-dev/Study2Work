---
task_id: "2026-12-16-fix-course-creation-with-first-lecture"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "IN_PROGRESS"
---

# Worklog: Dẫn tiếp từ tạo khóa học tới bài giảng đầu tiên

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| AGENTS.md | Router instructions supplied in conversation | Follow Study2Work workflow | READ_FROM_CONTEXT |
| .agents/AGENTS.md | Workflow, worklog, target and evidence rules | Follow repository process | READ |
| .agents/context-map.md | Scope tree and routing | Select Study Web scope | READ |
| .agents/target.md | Existing three-column tracker | Preserve unrelated open targets | READ |
| .agents/worklog/README.md | Worklog and target requirements | Create bounded task log | READ |
| .agents/worklog/TEMPLATE.md | Required worklog sections | Match repository template | READ |
| scripts/select-worklogs.mjs | --type fix --limit 3 | Select same-type prior logs | CHECKED_BY_TOOL |
| .agents/worklog/2026-12-16/fix-mentor-lecture-video-upload.md | ME-04 upload flow and local storage result | Carry forward recent lecture workflow | PLANNED |
| .agents/worklog/2026-12-16/study-client-angular-cache-permission.md | Study Client runtime facts | Preserve relevant dev-server boundary | PLANNED |
| .agents/worklog/2026-12-15/authenticated-route-shell-redirect.md | Navigation/runtime constraints | Carry forward route behavior | PLANNED |
| .agents/web-work/MAP.md | Study Web route | Confirm client ownership | READ_FROM_CONTEXT |
| .agents/web-work/study/MAP.md | Fix-screen route | Choose ME-02/ME-04 leaf context | READ_FROM_CONTEXT |
| .agents/web-work/study/INDEX.md | ME-02 and ME-04 behavior entries | Confirm course-create and lecture routes | READ_FROM_CONTEXT |
| .agents/web-work/study/AGENTS.md | Screen-layer source rules | Check implementation constraints | PLANNED |
| .agents/web-work/study/workflows/screen-implementation.md | Fix/test workflow | Follow screen implementation/verification | PLANNED |
| apps/study-client/docs/list_screen.md | Mentor screen inventory | Confirm ME-02 and ME-04 names/routes | PLANNED |
| apps/study-client/docs/list_endpoint.md | Screen/API mapping | Confirm required API scope | PLANNED |
| apps/study-client/docs/dd_screens/screen-index.md | ME-02/ME-04 package pointers and status | Locate exact DD leaves | PLANNED |
| apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/00-overview.md through 07-test-cases.md | Full ME-02 DD package | Compare current handoff with expected create flow | PLANNED |
| apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/README.md and screen images | ME-02 image provenance and layout | Check source design for create-success state | PLANNED |
| apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/code.html | ME-02 prototype | Compare create-success continuation | PLANNED |
| apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/00-overview.md through 07-test-cases.md | Full ME-04 DD package | Confirm first lecture form expected fields/navigation | PLANNED |
| apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/images/README.md and screen images | ME-04 image provenance and layout | Check destination context | PLANNED |
| apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/code.html | ME-04 prototype | Compare destination flow | PLANNED |
| apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02.md | ME-02 plan and prototype markup | Check create form confirmation content | PLANNED |
| apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04.md | ME-04 plan and prototype markup | Check first lecture interaction | PLANNED |
| apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_PLAN.md | ME-04 design plan | Preserve approved destination workflow | PLANNED |
| apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_markers.json | ME-04 markers | Identify primary form/action | PLANNED |
| apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_PLAN.md | ME-02 design plan | Preserve approved course-create workflow | PLANNED |
| apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_markers.json | ME-02 markers | Identify create-success elements | PLANNED |
| apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts | createCourse success branch | Change post-create navigation | PLANNED |
| apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html | Created-course state and CTA | Make next step explicit | PLANNED |
| apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts | Successful creation scenario | Add navigation regression coverage | PLANNED |
| apps/study-client/src/app/features/mentor/mentor.route.ts | ME-04 route definition | Confirm direct lecture route | PLANNED |
| apps/study-client/src/app/features/mentor/ME04/pages/me04-page.html | Page title, back/cancel action | Confirm destination is usable | PLANNED |
| apps/study-client/src/app/features/mentor/ME04/pages/me04-page.spec.ts | Direct route behavior | Reuse existing route test patterns | PLANNED |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Dẫn Mentor tới bài giảng đầu tiên sau khi tạo khóa học | Điều hướng từ phản hồi tạo khóa học thành công tới ME-04 của khóa vừa tạo | ME-02 regression test asserts route; focused ME-02/ME-04 tests pass |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: fix
- selector_command: PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3
- prior_worklogs_reviewed:
  - path: .agents/worklog/2026-12-16/fix-mentor-lecture-video-upload.md
    - carry_forward: ME-04 already creates a lecture and supports video upload; local storage setup is separate.
  - path: .agents/worklog/2026-12-16/study-client-angular-cache-permission.md
    - carry_forward: client dev-server runtime status must not be inferred from source tests.
  - path: .agents/worklog/2026-12-15/authenticated-route-shell-redirect.md
    - carry_forward: verify route behavior independently from browser runtime.
- shortage: none

## EXPECTED_BEHAVIOR

- Requirement: after course creation succeeds, take the Mentor to the first lecture form for that course so they can enter actual content and attach a video.
- Contract: reuse the existing ME-04 route and API #47; do not create empty lecture records or change server/API contracts.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Dẫn Mentor tới bài giảng đầu tiên sau khi tạo khóa học | 0% → 0% | Target registered; source and route behavior under review. |

## CURRENT_BEHAVIOR

- Source/config: pending exact-source verification.
- Runnable tests: pending.
- Runtime wiring: browser runtime not assumed from local source.

## SOURCE_TRACE

ME02 createCourse -> API #107 -> confirmed DRAFT -> currently remains on course list

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Post-create continuation | Current code shows a course-success state but direct first-lecture handoff requires current-source confirmation | SOURCE_REQUIRED | Inspect exact implementation before editing |

## CHANGES

- Files changed: pending.
- CONTEXT_UPDATES: none planned.
- Context pages changed: none planned.
- Assumptions: first content means a Mentor-authored lecture/video; a lecture requires actual title/content input and must not be auto-created empty.
- Target progress updates and completion evidence: pending.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| | | PENDING |

## HANDOFF

- Remaining blockers: none identified.
- Next owner/action: implement and verify the post-create route to ME-04.
