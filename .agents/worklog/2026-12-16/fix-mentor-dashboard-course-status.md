---
task_id: "2026-12-16-fix-mentor-dashboard-course-status"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work"]
cross_scope_dependencies: ["server-study API #46 status contract"]
status: "VERIFIED"
---

# Worklog: Sửa lỗi danh sách khóa học trên tổng quan Mentor

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Worklog, target và validation rules | Áp dụng router trong checkout | `READ` |
| `.agents/context-map.md` | Scope tree và API boundary | Xác nhận scope đã chọn | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Target table hiện tại | Ghi target lá và xóa khi hoàn tất | `READ` |
| `.agents/worklog/README.md` | Worklog preflight | Tuân thủ format và trạng thái | `READ` |
| `.agents/worklog/TEMPLATE.md` | Cấu trúc worklog | Tuân thủ template | `READ` |
| `scripts/select-worklogs.mjs` | Selector fix | Chọn tối đa ba worklog liên quan | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Source trace, changes, verification | Kế thừa liên quan khóa học nếu có | `READ_RELEVANT` |
| `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md` | Source trace, changes, verification | Kế thừa liên quan trạng thái chờ duyệt | `READ_RELEVANT` |
| `.agents/worklog/2026-12-16/fix-mentor-lecture-content-tree.md` | Source trace, changes, verification | Kiểm tra trạng thái hiện có ở cây nội dung | `READ_RELEVANT` |
| `.agents/web-work/study/MAP.md` | Route screen Angular | Xác nhận scope ME-01 | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | Entry ME-01 và API #46 | Xác nhận source ownership/route | `READ_RELEVANT` |
| `.agents/web-work/study/AGENTS.md` | Rule cho page/test source | Tuân thủ conventions | `READ_RELEVANT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Workflow fix screen | Theo workflow sửa và regression | `READ_RELEVANT` |
| `.agents/web-study/frontend-rules.md` | Validation/UI rules liên quan | Bảo toàn frontend conventions | `READ_RELEVANT` |
| `.agents/server-study/MAP.md` | API route ownership | Xác nhận API #46 boundary | `READ_FROM_CONTEXT` |
| `.agents/server-study/apis/declared-routes.md` | API #46 response status list | So khớp status contract | `READ_RELEVANT` |
| `.agents/project/workflows.md` | Workflow `fix` | Theo quy trình sửa lỗi | `READ_RELEVANT` |
| `apps/study-client/docs/dd_screens/screen-index.md` | Entry ME-01 locator | Chọn đúng DD sections cần đọc | `READ_RELEVANT` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/validate.py` | Current `COURSE_STATUS_VALUES` | Reconfirm response status contract before editing | `READ` |
| `apps/study-client/src/app/features/mentor/ME01/pages/me01-page.ts` | Current `isCoursePreview()` and status display | Reconfirm implementation before edit | `READ` |
| `apps/study-client/src/app/features/mentor/ME01/pages/me01-page.spec.ts` | ME-01 course load cases | Thêm hồi quy cho trạng thái hợp lệ và không hợp lệ | `READ` |
| `apps/study-client/src/app/features/mentor/ME01/data-access/me01-dashboard.service.ts` | `courses()` API #46 caller | Trace dashboard data source | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API_046 descriptor | Confirm exact client route identifier | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/view.py` | Response mapping and `COURSE_STATUS_VALUES` check | Confirm contract enforcement at server response | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/query.py` | API #46 page/count predicates | Confirm pending/rejected rows are not filtered out | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | Course status allowlist | Đối chiếu màn hình danh sách | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | Test/build scripts | Chọn lệnh xác minh | `READ_FROM_CONTEXT` |
| `apps/study-client/dist/study-client/browser/brand/study2work-mark.png` and parent `brand/` directory | Build cleanup error metadata only | Xác định lý do `npm run build` bị chặn sau khi bundle xong | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/ME-01-DashboardMentor/{00-overview,01-ui-elements,02-events,03-data-flow,04-api-integration,05-business-rules,06-navigation,07-test-cases}.md` | ME-01 screen behavior and test cases | Confirm screen contract and regression expectations | `READ_RELEVANT` |
| `apps/study-client/docs/dd_screens/ME-01-DashboardMentor/images/{README.md,screen-clean.png,screen-numbered.png}` | Image provenance and current visual reference | Confirm the target screen and whether visual changes are needed | `READ_RELEVANT; IMAGES_INSPECTED` |
| `apps/study-client/docs/dd_screens/ME-01-DashboardMentor/code.html` | Source prototype | Reconcile interaction context for this screen | `READ_RELEVANT` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-01_dashboard-mentor/ME-01.md` | Prototype content for ME-01 | Reconcile current behavior context | `READ_RELEVANT` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-01_dashboard-mentor/{code.html,ME-01_PLAN.md,ME-01_markers.json}` | Prototype layout, plan and markers | Crosswalk the screen error state and controls | `READ_RELEVANT` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-01_dashboard-mentor/{screen.png,screen_annotated.png,ME-01_markers_overlay.svg}` | Prototype images and overlay | Check image reference/provenance | `READ_RELEVANT; IMAGES_INSPECTED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| ME-01 course status guard | Chấp nhận bốn trạng thái API #46 hỗ trợ | Regression xác nhận PENDING_REVIEW/REJECTED hiển thị, status ngoài allowlist bị từ chối |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3` (Node unavailable)
- prior_worklogs_reviewed: selected paths above
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: ME-01 renders course rows returned by API #46 when their status is one of `DRAFT`, `PENDING_REVIEW`, `REJECTED`, or `PUBLISHED`.
- Canonical contract: API #46 `COURSE_STATUS_VALUES` and ME-02's course status list both enumerate these four values.

## CURRENT_BEHAVIOR

- Source: ME-01 calls API #46 and validates each row with `isCoursePreview()`; before this fix that guard allowed only `DRAFT` and `PUBLISHED`.
- Runnable tests: a new mixed-status regression failed before the source change; all four ME-01 tests pass after the change. Full suite has one separate AD-11 assertion failure.
- Runtime wiring: API #46 excludes `DELETED` rows and returns the four allowed statuses; live deployment was not checked.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| ME-01 course status guard | `0% → 100%` | Focused ME-01 tests pass for all four supported statuses and reject an unsupported status; production bundle compiles with an isolated output path. |

## SOURCE_TRACE

```text
ME01Page.ngOnInit -> ME01DashboardService.courses() -> API #46 GET /mentor/courses
-> API #46 list query returns non-DELETED course statuses -> isMentorPage(..., isCoursePreview)
-> invalid-list error when any row's status fails the client allowlist
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| ME-01 course status validation | ME-01 allowed only `DRAFT`/`PUBLISHED`; API #46 and ME-02 allow four statuses | `RESOLVED` | `PENDING_REVIEW`/`REJECTED` rows no longer invalidate the dashboard page |

## CHANGES

- Files changed: ME-01 dashboard course guard and page spec; this worklog. A temporary target entry was registered and removed after evidence was recorded; existing tracker entries remain preserved.
- CONTEXT_UPDATES: none; no API or DD contract changed.
- Assumptions: retain the API #46 allowlist exactly; keep rejecting any status outside it.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test -- --include=src/app/features/mentor/ME01/pages/me01-page.spec.ts` before source change | New supported-status regression failed because dashboard rendered zero course rows | `RED_CONFIRMED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test -- --include=src/app/features/mentor/ME01/pages/me01-page.spec.ts` after source change | 1 spec file, 4 tests passed | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test` | 116 spec files and 633 tests passed; 1 unrelated AD-11 test failed because its expected confirmation copy is stale | `PARTIAL_UNRELATED_FAILURE` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run build` | Bundle generated, then failed while cleaning existing `dist` output: `brand/` is owned by root and not writable | `BLOCKED_BY_EXISTING_OUTPUT_PERMISSIONS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run build -- --output-path=/tmp/study2work-me01-course-status-build` | Bundle generation completed; existing bundle/CSS budget warnings remain | `PASS_WITH_WARNINGS` |
| Browser demo on the existing `/mentor` tab | CUA attachment was rejected because the desktop app requires a network-policy update | `RUNTIME_NOT_VERIFIED` |
| `git diff --check` | No whitespace errors | `PASS` |

## HANDOFF

- Remaining blockers: the full client suite has one unrelated stale AD-11 copy assertion; default `dist` build cleanup is blocked by the root-owned `dist/.../brand` directory; live browser behavior remains unverified because CUA attachment was rejected by the desktop app's network policy. Focused ME-01 regression and an isolated-output production build pass.
- Next owner/action: no further action is needed for the ME-01 course-list bug. Handle the unrelated AD-11 test and dist directory ownership separately; rerun the browser demo when CUA attachment is available.
