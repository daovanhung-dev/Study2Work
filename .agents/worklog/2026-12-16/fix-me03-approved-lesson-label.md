---
task_id: "2026-12-16-fix-me03-approved-lesson-label"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Làm rõ trạng thái bài giảng đã được Admin duyệt trong ME-03

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Load flow, read-set, evidence | Quy trình map-first và bảo toàn worktree | `READ` |
| `.agents/context-map.md` | Scope tree và route web-work | Chọn scope sở hữu giao diện ME-03 | `READ` |
| `.agents/target.md` | Bảng target hiện tại | Theo dõi thao tác lá độc lập | `READ` |
| `.agents/worklog/README.md` | Worklog preflight | Quy tắc tạo worklog và selector | `READ` |
| `.agents/worklog/TEMPLATE.md` | Cấu trúc READ_PLAN và evidence | Tạo worklog đúng mẫu | `READ` |
| `scripts/select-worklogs.mjs` | Luồng chọn worklog theo type | Chọn tối đa ba log fix liên quan | `READ` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Nội dung và quyết định liên quan luồng tạo bài giảng | Kiểm tra thay đổi trước đó có ảnh hưởng | `READ` |
| `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md` | Nội dung và quyết định duyệt bài giảng | Giữ tương thích với luồng duyệt hiện hành | `READ` |
| `.agents/worklog/2026-12-16/fix-mentor-dashboard-course-status.md` | Nội dung và kết quả sửa trạng thái khóa học Mentor | Tránh lặp hoặc xung đột với chỉnh sửa hiện có | `READ` |
| `.agents/web-work/MAP.md` | Route cho Angular Study Web | Chọn trang lá cần đọc | `READ` |
| `.agents/web-work/study/MAP.md` | Route màn hình ME-03 và test | Xác định chính xác source/DD/test | `READ` |
| `.agents/web-work/study/INDEX.md` | Entry và các dòng cho ME-03 | Định vị chính xác source/context | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Workflow fix màn hình | Tuân thủ verification và preservation hiện hành | `READ` |
| `.agents/web-work/study/AGENTS.md` | Quy tắc source layer Study Web | Xác định hướng dẫn áp dụng cho sửa component/page | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/01-ui-elements.md` | Thành phần cây nội dung và cách biểu thị trạng thái | Đối chiếu nhãn mong muốn với DD | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/05-business-rules.md` | Quy tắc trạng thái khóa học/bài giảng | Bảo toàn lifecycle riêng | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/07-test-cases.md` | Kịch bản status ME-03 | Thêm regression đúng behavior đã chốt | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.ts` | Dữ liệu/status mapping và caller liên quan cây nội dung | Theo trace UI trước khi đổi mapping | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.html` | Phần render trạng thái cây nội dung | Đổi nhãn hiển thị chính xác cho LESSON/PUBLISHED | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.spec.ts` | Tests cho course status và content tree | Tạo regression tránh nhầm status | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/data-access/me03-workspace.service.ts` | Caller #49 dùng để nạp content tree | Trace dữ liệu trước khi chỉ sửa presentation | `READ` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | `MentorContent` và response guards | Xác nhận mapping dùng kiểu dữ liệu có sẵn | `READ` |
| `apps/study-client/package.json` | Test/build scripts | Dùng đúng lệnh kiểm tra có trong workspace | `READ` |
| `apps/study-client/angular.json` | Test target/configuration | Xác nhận test include được hỗ trợ | `READ` |
| `apps/study-client/docs/list_screen.md` | Entry ME-03 | Hoàn thành screen workflow preflight | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API rows cho ME-03 | Xác nhận screen API scope, không sửa API | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | Entry ME-03 | Định vị DD và trạng thái package | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/00-overview.md`–`07-test-cases.md` | Gói DD ME-03 | Đối chiếu yêu cầu hiển thị và trạng thái; ghi discrepancy | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/README.md`, `screen-clean.png`, `screen-numbered.png` | Provenance và ảnh thiết kế ME-03 | Theo workflow kiểm tra nguồn thiết kế | `READ` |
| `apps/study-client/docs/screen_stitch/` | Chỉ filename inventory khớp ME-03; sau đó đọc artifact được index chỉ định | Xác định HTML/marker tham chiếu có giới hạn | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/code.html` | HTML trong package ME-03 | Kiểm tra nguồn prototype của màn hình | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03.md`, `ME-03_PLAN.md`, `ME-03_markers.json`, `code.html` | Mô tả, plan, marker map, HTML của artifact được screen-index trỏ đến | Kiểm tra provenance/đối chiếu DD với source | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/screen.png`, `screen_annotated.png`, `ME-03_markers_overlay.svg` | Visual references và overlay ME-03 | Đối chiếu trực quan artifact theo workflow | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-16/fix-me03-approved-lesson-label.md` | READ_PLAN status and evidence completion | Update task audit after verification | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| ME-03 lesson approval label | Hiển thị “Admin đã duyệt bài giảng” cho mục LESSON có status PUBLISHED | Bài giảng PUBLISHED mang nhãn mới; trạng thái khóa học và các nhãn khác giữ nguyên |

## IMPLEMENTATION_PLAN

- Sửa riêng ME03 page display mapper/template; khi `LESSON` và `PUBLISHED`, thay text hiển thị bằng `Admin đã duyệt bài giảng`.
- Thêm focused ME03 regression fixture bao phủ khóa học `PENDING_REVIEW`, bài giảng `PUBLISHED`, bài giảng `PENDING_REVIEW`, và một content type khác với status `PUBLISHED`.
- Không thay route, service/API, model, server lifecycle, course status hoặc quyền truy cập. Test chỉ dùng HTTP mocks; không tạo dữ liệu DB.
- Chạy focused ME03 Angular test và build với output tạm nếu cần để tránh ghi lên `dist` hiện có; browser demo chỉ dùng nếu có runtime sẵn, không seed data.

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`
    - carry_forward: Luồng tạo bài giảng là phần riêng; task này chỉ sửa cách trình bày trạng thái ở ME-03.
  - path: `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md`
    - carry_forward: Bài giảng có quy trình duyệt riêng và Admin duyệt sẽ xuất bản bài giảng; không gộp với duyệt khóa học.
  - path: `.agents/worklog/2026-12-16/fix-mentor-dashboard-course-status.md`
    - carry_forward: Trạng thái khóa học `PENDING_REVIEW` là hợp lệ và phải tiếp tục hiển thị đúng ở Mentor.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Mục `LESSON` có status `PUBLISHED` hiển thị `Admin đã duyệt bài giảng`; trạng thái khóa học hiển thị riêng, ví dụ `Chờ Admin duyệt`.
- Canonical contract/approved DD: ME03-B04 còn mở taxonomy/status chung; quyết định sản phẩm đã chốt cho task này là nhãn LESSON PUBLISHED “Admin đã duyệt bài giảng”.

## CURRENT_BEHAVIOR

- Source/config: Trước thay đổi, ME03 workspace gọi `ME03WorkspaceService.content(courseId)` → API #49; template in `row.content_type · row.status`. Course badge lấy `course.status` từ #46 qua `courseStatusLabel()`. `MentorContent.content_type/status` là string.
- Runnable tests: Trước thay đổi, spec có 6 routed HTTP-backed cases, chưa có regression cho nhãn trạng thái bài giảng.
- Runtime wiring: Route/page callers hiện có trong source. CUA không attach được Chrome vì desktop app yêu cầu cập nhật network policy; browser runtime chưa xác minh.

## SOURCE_TRACE

```text
ME03Page -> ME03WorkspaceService.content(courseId) -> read-only API #49 Content[] -> contentStatusLabel(row) -> template text; separate course badge from #46/courseStatusLabel() -> focused ME03 spec
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| ME03 thô hóa nhãn lesson thành mã trạng thái | `me03-page.html` in trực tiếp `row.status`; header course status lấy riêng từ #46 | `RESOLVED` | Dùng nhãn dễ hiểu mà không sửa lifecycle |
| DD chưa định nghĩa đầy đủ Content type/status semantics | ME03-B04 giữ Content taxonomy/status/revision open; người dùng đã chốt riêng cách diễn giải `LESSON/PUBLISHED` trên ME-03 | `DISCREPANCY` | Áp dụng đúng mapping được người dùng duyệt; không khái quát sang loại khác |

## CHANGES

- Files changed by this operation: `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.ts`, `me03-page.html`, `me03-page.spec.ts`; new task worklog. The three app files already had uncommitted LESSON detail-link changes before this operation; those changes were preserved.
- CONTEXT_UPDATES: none.
- Context pages changed: none.
- Assumptions: Chỉ sửa nhãn ở ME-03 cho LESSON/PUBLISHED; không thay đổi API, trạng thái dữ liệu hay quyền truy cập.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| ME-03 lesson approval label | `0% → 100%` | Focused ME03 tests 7/7 pass; isolated Angular build succeeds; `git diff --check` passes. Browser attach blocked by desktop network policy. |

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm test -- --include=src/app/features/mentor/ME03/pages/me03-page.spec.ts` (cwd `apps/study-client`) | 1 spec file; 7 tests passed | `PASS` |
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm run build -- --output-path=/tmp/study2work-me03-approved-lesson-label-build` (cwd `apps/study-client`) | Bundle compiled; initial bundle and CSS budget warnings remain | `PASS_WITH_WARNINGS` |
| `git diff --check` | No whitespace errors | `PASS` |
| Attach Chrome tab `http://localhost:4200/mentor/courses/8` via CUA | Rejected: desktop app requires a network-policy update | `RUNTIME_NOT_VERIFIED` |

## HANDOFF

- Remaining blockers: Browser runtime remains unverified because CUA attach was rejected by desktop network policy; no DB data was created.
- Next owner/action: None for this source fix.
