---
task_id: "2026-12-16-fix-lecture-admin-review-approval"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["docs"]
project_scopes: ["server-study", "web-work"]
cross_scope_dependencies: ["Study Web ↔ Study Server API contracts #47, #49, #52, #78–#81, #85"]
status: "PARTIAL"
---

# Worklog: Gửi duyệt bài giảng và chỉ xuất bản sau khi Admin duyệt

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Quy trình đọc, worklog và bảo toàn worktree | Tuân thủ router và giới hạn thay đổi | `READ` |
| `.agents/context-map.md` | Scope tree và contract tree | Chọn đúng scope | `READ` |
| `.agents/target.md` | Bảng target hiện tại | Thêm các target độc lập | `READ` |
| `.agents/worklog/README.md` | Worklog preflight | Thực hiện đúng workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Front matter và cấu trúc log | Tạo worklog task | `READ` |
| `scripts/select-worklogs.mjs` | Selector fix | Chọn worklog trước đó | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Phần source trace, changes, handoff | Kế thừa trạng thái và không lặp việc đã làm | `READ` |
| `.agents/worklog/2026-12-16/fix-mentor-lecture-content-tree.md` | Phần source trace, changes, verification | Kế thừa quan hệ bài giảng/cây nội dung | `READ` |
| `.agents/worklog/2026-12-16/fix-mentor-lecture-video-upload.md` | Phần source trace và verification API #47/upload | Giữ nguyên luồng asset và storage | `READ` |
| `scripts/generate-agent-context-map.mjs`; `scripts/validate-agent-context.mjs` | Generated context map and static validator | Regenerate and validate routed context after source index updates | `GENERATED; VALIDATOR_FAILED_EXISTING` |
| `.agents/server-study/MAP.md` | Route API #47, #52, #78–#81 và test | Chọn leaf server chính xác | `READ` |
| `.agents/web-work/MAP.md` | Route Study Web | Chọn map screen con | `READ` |
| `.agents/web-work/study/MAP.md` | Route ME-04, ME-05, AD-10, AD-11 | Chọn DD/workflow/UI chính xác | `READ` |
| `.agents/server-study/AGENTS.md` | Quy tắc cho view/query/models/tests | Tuân thủ conventions khi sửa server | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Mục API #47, #52, #78–#81, #85 | Xác nhận request/response và side effects | `UPDATED` |
| `.agents/server-study/modules/README.md` | Mục module API #47/#52/#78–#81/#85 | Xác nhận ownership và module wiring | `UPDATED` |
| `.agents/server-study/core/database-security.md` | Transaction/auth boundaries liên quan API | Giữ nguyên authorization và atomicity | `READ_RELEVANT` |
| `.agents/server-study/database.md` | Schema/audit/migration caveats liên quan Lesson/Content | Chốt có cần DB change không | `READ_RELEVANT` |
| `.agents/server-study/tests.md` | Quy ước test API và xác minh | Chọn kiểm tra server tập trung | `UPDATED` |
| `.agents/project/workflows.md` | Workflow `fix` | Theo đúng quy trình fix | `READ` |
| `.agents/web-work/study/AGENTS.md` | Quy tắc source Angular screen | Tuân thủ source conventions | `READ` |
| `.agents/web-work/study/INDEX.md` | Chỉ các entry ME-04, ME-05, AD-10, AD-11 | Định tuyến leaf screen | `UPDATED` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Workflow fix screen | Chọn DD/source/test/demo read-set | `READ_RELEVANT` |
| `.agents/web-study/frontend-rules.md` | Quy tắc frontend áp dụng cho màn hình | Bảo toàn conventions/accessibility | `READ_RELEVANT` |
| `apps/study-client/docs/list_screen.md` | Rows ME-04, ME-05, AD-10, AD-11 | Xác nhận screen IDs/route hiện tại | `READ_RELEVANT` |
| `apps/study-client/docs/list_endpoint.md` | Rows API #47, #78–#81 | Xác nhận screen/API mapping | `READ_RELEVANT` |
| `apps/study-client/docs/dd_screens/screen-index.md` | Entries ME-04, ME-05, AD-10, AD-11 | Định vị đúng DD package và ảnh | `READ_RELEVANT` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/{00-overview,01-ui-elements,02-events,03-data-flow,04-api-integration,05-business-rules,06-navigation,07-test-cases}.md` | Relevant create/status sections; other DD screens/media artifacts not opened | Align create-to-review contract and status | `PARTIAL_READ_UPDATED` |
| `apps/study-client/docs/dd_screens/ME-05-XemBaiGiangMentor/{00-overview,01-ui-elements,02-events,03-data-flow,04-api-integration,05-business-rules,06-navigation,07-test-cases}.md` | Relevant status and native player sections | Align Mentor status label with #48 response | `PARTIAL_READ_UPDATED` |
| `apps/study-client/docs/dd_screens/AD-11-DuyetTuChoiNoiDung/{00-overview,01-ui-elements,02-events,03-data-flow,04-api-integration,05-business-rules,06-navigation,07-test-cases}.md` | Review/preview/decision and status sections | Align Admin preview and decision behavior | `PARTIAL_READ_UPDATED` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/` | Locator and expected queue behavior only | Xác nhận API #78 queue hiện có | `READ_RELEVANT` |
| `apps/study-client/src/app/features/mentor/ME04/`, `ME05/`, `apps/study-client/src/app/features/admin/AD10/`, `AD11/` | `rg --files` inventory; then exact callers/pages/specs | Xác định source file thực sự cần sửa | `READ_RELEVANT` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/` and tests | Query, view, models, focused tests | Đổi trạng thái tạo và giữ transaction/asset behavior | `UPDATED` |
| `apps/study-server/app/modules/mentor/api_52_mentor_content_publish/` and tests | Query, view, validate, focused tests | Chặn Mentor xuất bản LESSON bypass | `UPDATED` |
| `apps/study-server/app/modules/admin/api_78_admin_content_pending/` and tests | Query/view/models and focused tests | Xác nhận pending queue filtering | `READ_RELEVANT` |
| `apps/study-server/app/modules/admin/api_79_admin_content_detail/` and tests | Query/view/models and focused tests | Thêm nullable lesson preview projection | `UPDATED` |
| `apps/study-server/app/modules/admin/api_80_admin_content_approve/` and tests | Query/view/models and focused tests | Xuất bản Lesson + Content và audit atomic | `UPDATED` |
| `apps/study-server/app/modules/admin/api_81_admin_content_reject/` and tests | Query/view/models and focused tests | Từ chối đồng bộ Lesson + Content | `UPDATED` |
| `apps/study-server/app/api/v1.py`, relevant client API descriptors/models | Routes and existing API client types for #47/#78–#81 | Xác nhận wiring, path, auth, type boundary | `READ_RELEVANT` |
| `infra/postgres/study-server/study.sql` and relevant Alembic versions | Lesson, Content, asset links and audit tables only | Kiểm tra cần migration hay không | `READ_RELEVANT` |
| `apps/study-server/app/modules/**/query.py` | Search exact SQL patterns `UPDATE lessons` and `SET status = 'PUBLISHED'` | Kiểm tra còn đường ghi trạng thái bài giảng khác có thể bypass Admin không | `READ_RELEVANT` |
| `apps/study-server/app/modules/admin/api_84_admin_lesson_update/{query.py,view.py,validate.py}`; `api_85_admin_lesson_status/{query.py,view.py,validate.py}`; matching tests; `apps/study-server/app/api/v1.py` | Trace status write callers, owner/auth, response and existing lesson status transitions | Xác định API Admin khác có cho xuất bản bài giảng khi Content chưa được duyệt | `READ_RELEVANT` |
| `apps/study-server/pyproject.toml` | Test/lint tool configuration only | Chọn lệnh kiểm tra server có sẵn | `READ_RELEVANT` |
| `apps/study-client/package.json`, `apps/study-client/angular.json` | Test/build scripts and project names only | Chọn lệnh kiểm tra FE có sẵn, không đổi tooling | `READ_RELEVANT` |
| `.agents/project/workflows.md` | Fix workflow | Theo quy trình reproduce → trace → fix nhỏ nhất → regression | `READ` |
| `.agents/server-study/AGENTS.md`; `apis/declared-routes.md`; `modules/README.md`; `core/database-security.md`; `database.md`; `tests.md` | API #47/#52/#78–#81, transaction/auth/schema/test sections | Server conventions, contracts, persistence and verification limits | `READ_RELEVANT` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/{query.py,view.py,models.py,validate.py}`; `tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py` | Create transaction/status/response and tests | Implement auto-submit without breaking asset links | `READ_RELEVANT` |
| `apps/study-server/app/modules/mentor/api_49_mentor_content_list/{query.py,view.py,models.py}`; matching focused tests; `apps/study-client/src/app/features/mentor/ME03/` tree rendering files/spec | Content status filters, LESSON pointer mapping, Mentor row visibility | Confirm a pending Lesson still appears in the Mentor course tree | `READ_RELEVANT` |
| `apps/study-server/app/modules/mentor/api_52_mentor_content_publish/{query.py,view.py,models.py,validate.py}`; `tests/modules/mentor/api_52_mentor_content_publish/test_mentor_content_publish.py` | Publish authorization, transition and tests | Ensure Mentor cannot bypass Admin for LESSON | `READ_RELEVANT` |
| `apps/study-server/app/modules/admin/api_78_admin_content_pending/{query.py,view.py,models.py,validate.py}`; `tests/modules/admin/api_78_admin_content_pending/test_admin_content_pending.py` | Pending query/status filter and tests | Verify new Content enters existing queue | `READ_RELEVANT` |
| `apps/study-server/app/modules/admin/api_79_admin_content_detail/{query.py,view.py,models.py,validate.py}`; `tests/modules/admin/api_79_admin_content_detail/test_admin_content_detail.py` | Detail projection/auth/mapping and tests | Add lesson preview with ordered upload metadata | `READ_RELEVANT` |
| `apps/study-server/app/modules/admin/api_80_admin_content_approve/{query.py,view.py,models.py,validate.py}`; `tests/modules/admin/api_80_admin_content_approve/test_admin_content_approve.py` | Approval lock/update/audit and tests | Publish linked Lesson atomically | `READ_RELEVANT` |
| `apps/study-server/app/modules/admin/api_81_admin_content_reject/{query.py,view.py,models.py,validate.py}`; `tests/modules/admin/api_81_admin_content_reject/test_admin_content_reject.py` | Rejection update/audit and tests | Keep rejected Lesson unavailable | `READ_RELEVANT` |
| `apps/study-server/app/api/v1.py` and `apps/study-client/src/app/core/constant/api.constants.ts` | Route and API descriptor identifiers #47/#78–#81/#85 | Confirm no new route and preserve caller paths | `READ_RELEVANT` |
| `apps/study-client/src/app/features/mentor/ME04/{pages/me04-page.ts,pages/me04-page.html,pages/me04-page.spec.ts,data-access/me04-lecture-create.service.ts}` | Create response validation, success UI, API call, focused cases | Update client contract to PENDING_REVIEW | `READ_RELEVANT` |
| `apps/study-client/src/app/features/mentor/ME05/{pages/me05-page.ts,pages/me05-page.html,pages/me05-page.css,pages/me05-page.spec.ts,data-access/me05-lecture-detail.service.ts}` | Status and native video display | Keep prior playback behavior and show status label | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD10/{pages/ad10-page.ts,pages/ad10-page.html,data-access/ad10-api.service.ts,models/ad10-screen.model.ts}` | Existing queue request and row linking | Confirm it already accepts API #78 pending rows | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD11/{pages/ad11-page.ts,pages/ad11-page.html,pages/ad11-page.css,pages/ad11-page.spec.ts,data-access/ad11-api.service.ts,data-access/ad11-api-boundary.ts,models/ad11-screen.model.ts,ui/ad11-screen.ui.ts}` | Detail/approval UI, data boundary and focused tests | Render actual Lesson preview and preserve review actions | `READ_RELEVANT` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.ts` | `confirmDecision()` lines reported by Angular compiler TS18047 (nullable `currentContent`) | Narrow Content once before the async decision and reuse it for expected status/copy | `UPDATED` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/` relevant Markdown sections | Create/status evidence; image artifacts not needed for this functional change | Update submission copy and lifecycle docs | `UPDATED_RELEVANT` |
| `apps/study-client/docs/dd_screens/ME-05-XemBaiGiangMentor/` relevant Markdown sections | Status labels and native player source description | Update Mentor status label documentation | `UPDATED_RELEVANT` |
| `apps/study-client/docs/dd_screens/AD-11-DuyetTuChoiNoiDung/` relevant Markdown sections | Preview, decision, navigation and test-plan sections | Update Admin review behavior | `UPDATED_RELEVANT` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/`; ME-05; AD-11 source HTML/plan/markers | Prototype layout unchanged; not needed for this behavior-only task | No visual redesign requested; source and supplied screenshots determine scope | `NOT_NEEDED` |
| `.agents/web-work/study/INDEX.md` and `.agents/server-study/{apis/declared-routes.md,modules/README.md,tests.md}` | Current ME-04/ME-05/AD-10/AD-11 and API #47/#52/#78–#81/#85 summaries | Update source-backed context after implementation | `UPDATED` |
| `apps/study-server/docs/dd/{47_mentor_lectures_create,52_mentor_content_publish,79_admin_content_detail,80_admin_content_approve,81_admin_content_reject,85_admin_lesson_status}/` | Status, response, side-effect and business-rule sections matching touched APIs | Keep API DD aligned with new PENDING_REVIEW/preview/admin decision gates | `UPDATED_RELEVANT` |

Study FE scope: screens=ME-04, ME-05, AD-11; APIs=#34, #47, #48, #78, #79, #80, #81.

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| API tạo/duyệt bài giảng | Đưa bài mới vào PENDING_REVIEW và đồng bộ quyết định Admin | API #47, #80, #81 cập nhật cả Content và Lesson; #52 không thể xuất bản LESSON; API #78 trả bài mới |
| Trang duyệt AD-11 | Hiển thị nội dung bài giảng và asset/video trước khi duyệt | API #79 trả preview; AD-11 render nội dung, tệp và video bằng controls chuẩn |
| Mentor ME-04/ME-05 và tài liệu | Thể hiện đúng trạng thái chờ duyệt trong UX/DD | ME-04 xác nhận đã gửi duyệt; ME-05 có nhãn trạng thái; DD và map phản ánh contract |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3` (`node` unavailable)
- prior_worklogs_reviewed: `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`, `fix-mentor-lecture-content-tree.md`, `fix-mentor-lecture-video-upload.md`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Tạo bài giảng tự gửi vào hàng đợi AD-10; Admin xem nội dung và asset ở AD-11; chỉ Admin duyệt mới xuất bản.
- Canonical contract/approved DD: Người dùng chọn `/admin/content/pending`, tự gửi khi tạo, Admin duyệt xuất bản ngay, xem nội dung + tệp/video; video dùng controls trình duyệt.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| API tạo/duyệt bài giảng | `0% → 100%` | #47 creates matching PENDING_REVIEW Lesson/Content; #52 blocks Mentor bypass; #78 queue filter verified; #80/#81 sync Lesson decision; #85 blocks direct publish bypass. Focused server run: 184 passed. |
| Trang duyệt AD-11 | `0% → 100%` | #79 returns linked Lesson Markdown/assets; AD-11 renders safe text/links/native video and calls #80/#81 after confirmation. Source specs added; browser specs unavailable because Node/npm are absent. |
| Mentor ME-04/ME-05 và tài liệu | `0% → 100%` | ME-04 expects PENDING_REVIEW and confirms submission; ME-05 labels status; DD/context docs aligned; server Ruff passed. Browser/runtime remains unverified. |

## CURRENT_BEHAVIOR

- Screenshot baseline: Mentor course tree displayed a newly created `LESSON` as `PUBLISHED`; `/admin/content/pending` showed an empty queue.
- Checked-in source baseline: API #47 inserted a `PUBLISHED` Lesson without the root `LESSON` Content pointer that API #78 queries as `PENDING_REVIEW`, so the Admin queue could not receive that lecture.
- Current worktree already had uncommitted course-tree and upload work; preserved and extended it. API #49 reads active Content across statuses and ME-03 renders pending rows, so a `PENDING_REVIEW` Lesson stays visible to its Mentor.
- Runnable server checks: 184 focused tests pass; targeted Ruff passes. Angular specs could not run because Node/npm are unavailable.
- Runtime wiring: source and fake-DB tests only; browser, live schema/database and deployment are unverified.

## SOURCE_TRACE

```text
ME-04/#47 POST -> lessons + ordered lesson_uploads + root contents(LESSON, payload.lecture_id), one transaction
  -> status PENDING_REVIEW on both rows -> ME-05/#48 shows pending label
  -> API #78 selects active contents.status=PENDING_REVIEW -> AD-10 row -> AD-11/#79
  -> Admin confirms #80: Lesson + pointer PUBLISHED, or #81: both REJECTED + reason audit
  -> #52 rejects Mentor LESSON status changes; #85 blocks direct PUBLISHED while pointer is not PUBLISHED
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Create-to-queue mismatch | #47 previously wrote a PUBLISHED Lesson without the #78 PENDING_REVIEW Content row | `FIXED_IN_SOURCE` | New Lesson and tree pointer enter the existing Admin queue atomically. |
| Admin detail omitted Lesson content/assets | #79 previously returned only Content fields | `FIXED_IN_SOURCE` | Lesson Markdown and ordered upload metadata are returned and rendered safely. |
| Approval did not publish Lesson; rejection did not sync Lesson status | #80/#81 previously mutated only Content review row | `FIXED_IN_SOURCE` | Admin decision now synchronizes Content and Lesson within one transaction. |
| Alternate status writes could bypass review | #52 and #85 had status update paths | `FIXED_IN_SOURCE` | Mentor cannot change LESSON status; direct Admin publish is gated while linked Content is unapproved. |

## CHANGES

- Files changed: API #47/#52/#79/#80/#81/#85 handlers/tests; AD-11 Admin API models/page/template/styles/spec; ME-04/ME-05 status UI/spec; API and screen DDs; `.agents` server/web context pages.
- CONTEXT_UPDATES: `.agents/server-study/apis/declared-routes.md`, `modules/README.md`, `tests.md`, `.agents/web-work/study/INDEX.md`; generated maps were regenerated. Validator exits invalid because `.agents/skills/{create_dd_screen,impeccable}` are unregistered resources and all seven routed scope snapshots reference unavailable base commit `9a70eb6764a6587093a92d3bd7e4cc0bea1651c4`.
- No database migration added; checked-in DDL already provides Content pointers, lessons, lesson_uploads, uploads and audit candidates. Live schema/deployment are unverified.
- Assumptions: Existing published lessons remain unchanged; course-level approval remains a separate student-access gate; only Admin API #80 publishes new Mentor LESSONs.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Focused API #78/#47/#52/#79/#80/#81/#85 pytest run | 184 passed, 1 upstream Starlette/httpx deprecation warning | `PASS` |
| Targeted Ruff check over touched API modules/tests | All checks passed | `PASS` |
| `deno run --allow-read --allow-write scripts/generate-agent-context-map.mjs --write` | Regenerated context maps | `PASS` |
| `deno run --allow-read --allow-write --allow-env scripts/validate-agent-context.mjs` | Exits `AGENT_CONTEXT_INVALID`: orphan skill resources under `.agents/skills/{create_dd_screen,impeccable}` and missing base commit `9a70eb6764a6587093a92d3bd7e4cc0bea1651c4` for routed source-drift checks | `FAIL_EXISTING_CONTEXT_BASELINE` |
| Study Client test/build | Not run: `node`/`npm` are not installed in this environment | `BLOCKED_BY_TOOLING` |
| `git diff --check` after the TS18047 follow-up | No whitespace errors | `PASS` |
| Live browser/database/deployment verification | Not run | `NOT_VERIFIED` |

## HANDOFF

- Remaining blockers: Browser specs/build could not run without Node/npm; live schema, DB and deployment remain unverified. The context validator's orphan skill resources and unavailable base commit are pre-existing workspace findings outside this feature change.
- Follow-up TS18047 fix: `confirmDecision()` now explicitly returns when `content` is null before using `content_type`; `canConfirmCurrentContent()` only narrows the route ID, which TypeScript could not use to narrow the separate `content` value. `git diff --check` passes. Angular compilation remains unverified because Node/npm are unavailable in this environment.
- Next owner/action: rerun FE specs/build in a Node-enabled environment before claiming browser/build verification.
