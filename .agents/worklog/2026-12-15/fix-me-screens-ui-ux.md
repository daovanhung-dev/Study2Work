---
task_id: "2026-12-15-fix-me-screens-ui-ux"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: ["review"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "PARTIAL"
---

# Worklog: Audit and improve Mentor (ME) screens

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Scope routing, worklog and read-set rules | Required project router supplied by task | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web map, design workflow and skill wiring | Route to authoritative ME/UI context | `READ` |
| `.agents/context-manifest.json` | Study Web and design skill entries | Confirm registered instructions before loading them | `CHECKED_BY_TOOL` |
| `.agents/project/agent-control.md` | Worklog, target and task-scope rules | Follow project control requirements | `READ` |
| `.agents/project/workflows.md` | `fix` and `study-web-screen-coding` workflow registration | Confirm the selected implementation workflow | `SEARCHED` |
| `.agents/target.md` | Current target table | Record or identify target tracking constraint | `READ (conflicted)` |
| `.agents/worklog/README.md` | Worklog rules and fix preflight | Apply required matching-type preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match canonical worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Selector CLI behavior | Select prior `fix` worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md` | Current worklog returned by selector | Track scope, read set, findings and changes; complete exact-type preflight | `READ / SELECTED` |
| `.agents/skills/impeccable/SKILL.md` | Full skill instructions | Follow user-requested UI/UX workflow | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/scripts/impeccable` | `context` and one `surface-brief read` command | Load design context once and resolve the requested Mentor surface | `CHECKED_BY_TOOL (context complete; no Mentor brief found)` |
| `PRODUCT.md` | Context-returned product purpose/users and constraints | Preserve product truth during Mentor redesign | `READ_FROM_CONTEXT` |
| `DESIGN.md` | Context-returned design map and global visual constraints | Understand shared brand boundaries before changing Mentor UI | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-15/fix-npm-start.md` | Selected prior fix worklog | Carry forward relevant Study Web runtime findings | `READ` |
| `.agents/worklog/2026-12-15/student-course-discovery-sync.md` | Selected prior fix worklog | Carry forward current Study Web conventions or shared UI changes | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope and Study Web subcontext routing | Load parent scope requirements | `READ` |
| `.agents/web-work/INDEX.md` | Study Web context routing | Locate Mentor-specific source and design pages | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web-specific implementation requirements | Apply Study Web UI/source conventions | `READ` |
| `.agents/web-work/study/INDEX.md` | Mentor screen/design/workflow map | Load targeted ME context | `SEARCHED` |
| `.agents/web-study/design.md` | Mentor UI, accessibility and interaction guidance | Use canonical incumbent design constraints | `SEARCHED (contains unresolved merge markers)` |
| `.agents/web-study/frontend-rules.md` | Frontend layer and dependency rules | Keep UI changes within allowed layers | `SEARCHED` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Fix/demo and verification requirements | Follow registered Study Web screen implementation workflow | `READ` |
| `.agents/project/workflows.md` | `fix` and `study-web-screen-coding` workflow registration | Confirm the selected implementation workflow | `SEARCHED` |
| `.agents/skills/impeccable/reference/critique.md` | Critique flow, orchestration, report and persistence | Structure the requested UI/UX review before edits | `READ` |
| `.agents/skills/impeccable/reference/critique-rubric.md` | Cognitive load, Nielsen heuristics and persona checks | Score findings consistently | `READ` |
| `.agents/skills/impeccable/reference/audit.md` | Responsive, accessibility and UI robustness review requirements | Include usable screen sizes and accessible controls in the all-ME audit | `READ` |
| `.agents/skills/impeccable/reference/operate.md` | Operate-mode guidance | Set visual ambition for a task workspace | `READ` |
| `.agents/skills/impeccable/reference/routing.md` | Command routing for a concrete UI audit-and-fix request | Select the right design workflow without inventing scope | `READ` |
| `.agents/skills/impeccable/reference/new-work.md` | Existing-surface redesign workflow if critique warrants a replacement world | Follow the correct design process if the current ME world needs replacement | `READ` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Craft requirements immediately before UI edits | Apply production UI quality constraints before changing any screen | `READ` |
| `.impeccable/critique/ignore.md` | Existing critique exclusion rules, if present | Avoid repeating explicitly ignored findings | `PLANNED (if present)` |
| `apps/study-client/docs/list_screen.md` | Screen inventory preflight | Confirm screen identifiers and labels for current Study Web | `MODIFIED` |
| `apps/study-client/docs/list_endpoint.md` | Screen-to-endpoint inventory preflight | Record screen/API scope without changing endpoint behavior | `SEARCHED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | ME DD package locator | Find relevant visual/behavior expectations before screen edits | `SEARCHED` |
| `apps/study-client/gui/architech.md` | Angular screen scaffold architecture | Preserve the current feature/layout boundaries | `SEARCHED` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Current ME route inventory | Resolve the concrete requested surface and enumerate active screens | `READ` |
| `apps/study-client/src/app/features/mentor/ME13/pages/me13-page.ts` | Recipient selection state and next-step handoff | Preserve course, recipient and notification draft state during the return flow | `READ` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.ts` | Compose state, recipient handoff, submit effect and accepted operation route | Trace unsaved draft loss and notification status handoff before changing UI navigation | `READ` |
| `apps/study-client/src/app/features/mentor/ME13/data-access/me13-recipients.service.ts` | Existing course and roster reads | Verify the current data source available for restoring recipient selection | `READ` |
| `apps/study-client/src/app/features/mentor/ME14/data-access/me14-notification-create.service.ts` | Notification create request | Preserve the current API call contract | `READ` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | Notification-operation response model | Verify fields available for status navigation | `READ` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api-errors.ts` | User-visible shared error messages | Remove service naming from shared request error copy | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/` | Filename inventory for the existing operation-status route | Check whether the accepted notification flow already exposes per-notification status links | `READ` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.html` | Operation status actions and result display | Check whether the accepted handoff can link users to individual notification status | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.ts` | Operation state and returned data handling | Trace the current Mentor notification operation result | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.css` | Existing operation status screen styles | Place per-notification status links in the current SH-07 visual system | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.spec.ts` | Existing SH-07 routing and status behavior expectations | Preserve generic operation status behavior with optional Mentor status links | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/models/sh07-operation.models.ts` | Operation payload metadata fields | Verify whether notification IDs are represented in the operation model | `READ` |
| `apps/study-client/package.json` | Available Study Web start script | Start the existing dev server for visual inspection after checking its current state | `READ` |
| `apps/study-client/src/app/features/mentor/` | Filename inventory and bounded search of ME page/UI/style source | Enumerate all currently routed ME screens and shared files | `SEARCHED` |
| `apps/study-client/src/app/layouts/mentor/` | Mentor shared layout source and styles | Audit navigation, shell and responsive constraints shared by ME screens | `SEARCHED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.ts` | Shared layout component and navigation state | Trace shell behavior before group-wide redesign | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.html` | Mentor navigation and router outlet | Audit shell structure, active states, labels and escape paths | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.css` | Shared Mentor shell styles | Audit responsive navigation and layout constraints | `READ` |
| `apps/study-client/src/app/features/mentor/shared/ui/mentor-page-header.ts` | Shared page header component | Reuse the existing Mentor-specific title/context pattern | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/shared/ui/mentor-pages.css` | Shared Mentor control and page tokens | Identify reusable styles before adding or changing controls | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/mentor.route.spec.ts` | Route registration coverage | Confirm all 18 routes and the current layout contract | `PLANNED` |
| `apps/study-client/src/app/features/mentor/mentor-uncovered-screens.spec.ts` | Coverage inventory for ME pages | Check source-backed UI state coverage without executing tests | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME01/pages/me01-page.spec.ts` | ME-01 view and state expectations | Preserve dashboard widget behavior and states | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME01/data-access/me01-dashboard.service.spec.ts` | ME-01 request expectations | Preserve data-access call boundaries | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts` | ME-02 list behavior and user-facing course action label | Keep the navigation expectation aligned with plain language | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.spec.ts` | ME-03 route and state expectations | Align the invalid-course message with the updated UI | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.spec.ts` | ME-04 form/upload and departure guard behavior | Align the invalid-course message with the updated UI | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME07/pages/me07-page.spec.ts` | ME-07 view-only state and gated mutations | Align UI assertion with plain-language gating | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME08/pages/me08-page.spec.ts` | ME-08 action gate behavior | Preserve disabled publish/delete actions and align the reason copy | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.spec.ts` | ME-12 support reply and resolve gate | Preserve source-backed actions and explicit gates | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME12/data-access/me12-support-thread.service.spec.ts` | ME-12 detail/reply API calls | Preserve supported API use | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.spec.ts` | ME-14 recipient handoff and notification creation behavior | Preserve supported flow and operation handoff | `MODIFIED` |
| `apps/study-client/src/styles.css` | Global CSS tokens, typography and focus/reduced-motion rules | Reuse the existing global foundation and avoid cross-role regressions | `READ` |
| `apps/study-client/src/app/features/mentor/ME01/pages/me01-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME01/pages/me01-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME01/pages/me01-page.css` | Toolbar alignment and label usage | Check the dashboard reload control after removing session noise | `SEARCHED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.ts` | Progress values and course-analytics action handler | Verify progress naming and the course-analytics route action | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME05/pages/me05-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME05/pages/me05-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME05/pages/me05-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME06/pages/me06-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME06/pages/me06-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME06/pages/me06-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME07/pages/me07-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME07/pages/me07-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME07/pages/me07-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME08/pages/me08-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME08/pages/me08-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME08/pages/me08-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME09/pages/me09-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME09/pages/me09-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME09/pages/me09-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME13/pages/me13-page.ts` | Page state, event handlers, route params and data-access calls | Preserve course, recipients and draft during the return flow | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME13/pages/me13-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME13/pages/me13-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.ts` | Page state, event handlers, route params and data-access calls | Preserve the draft when editing recipients and expose returned status IDs | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME15/pages/me15-page.ts` | Operation status values and state presentation | Localize known notification status values for ME-15 | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME15/pages/me15-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME15/pages/me15-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME16/pages/me16-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME16/pages/me16-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME16/pages/me16-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME17/pages/me17-page.ts` | Progress values and page labels | Localize known lesson progress states in the student detail view | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME17/pages/me17-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME17/pages/me17-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |
| `apps/study-client/src/app/features/mentor/ME18/pages/me18-page.ts` | Page state, event handlers, route params and data-access calls | Audit current UI behavior and retain supported flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME18/pages/me18-page.html` | Full screen template | Audit hierarchy, copy, states, semantics and action discoverability | `MODIFIED` |
| `apps/study-client/src/app/features/mentor/ME18/pages/me18-page.css` | Full screen stylesheet | Audit visual consistency, focus, reflow and touch sizes | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận danh sách route ME | Đối chiếu `mentor.route.ts` với các feature page | Router hiện mount ME-01 đến ME-18 |
| Rà soát ME-01 dashboard | Kiểm tra widget, trạng thái lỗi/rỗng và đường mở chi tiết | Giữ ba khu vực công việc và thao tác tải lại; bỏ nhãn phiên không giúp ra quyết định |
| Rà soát ME-02 danh sách khóa học | Kiểm tra bộ lọc, phân trang, tạo và mở khóa học | Hành động mở khóa học dùng nhãn dễ hiểu; trạng thái danh sách được giữ |
| Rà soát ME-03 không gian khóa học | Kiểm tra nội dung, tiến độ, thao tác và điều hướng | Progressbar có tên; thêm đường sang ME-18; trạng thái rỗng nói theo ngữ cảnh khóa học |
| Rà soát ME-04 tạo bài giảng | Kiểm tra biểu mẫu, upload, lỗi xác thực và rời trang | Nêu rõ tạo là xuất bản ngay; giữ cảnh báo tệp đã tải không tự xóa |
| Rà soát ME-05 chi tiết bài giảng | Kiểm tra trạng thái, tài nguyên và điều hướng | Nội dung tập trung vào khóa học, tài nguyên và bài giảng hiện tại |
| Rà soát ME-06 cây nội dung | Kiểm tra cấu trúc cha-con, quyền truy cập và thao tác | Bỏ nhãn API; trạng thái quyền truy cập được viết cho người dùng |
| Rà soát ME-07 nội dung bài giảng | Kiểm tra trạng thái tạo/sửa và quyền ghi hiện tại | Thay biểu mẫu giả thành trang chỉ xem có lý do khóa và lối về cây nội dung |
| Rà soát ME-08 trạng thái nội dung | Kiểm tra các thao tác phụ thuộc contract chưa duyệt | Giữ các thao tác bị khóa và giải thích bằng ngôn ngữ nghiệp vụ |
| Rà soát ME-09 danh sách bài nộp | Kiểm tra bộ lọc, kết quả rỗng, bảng và phân trang | Bảng cuộn được bằng bàn phím; trạng thái rỗng mô tả bộ lọc đã chọn |
| Rà soát ME-10 xem và chấm bài | Kiểm tra nội dung bài làm, điểm, nhận xét và khả năng ghi | Điểm/nhận xét chỉ xem không còn dùng trường nhập giả |
| Rà soát ME-11 hộp thư hỗ trợ | Kiểm tra bộ lọc, thẻ yêu cầu và đường mở chi tiết | Nhãn khóa học và bộ lọc nói trực tiếp theo ngữ cảnh Mentor |
| Rà soát ME-12 trao đổi hỗ trợ | Kiểm tra hội thoại, trả lời và trạng thái khóa | Các thông báo người dùng không dùng thuật ngữ `thread`/`Request ID` |
| Rà soát ME-13 chọn người nhận | Kiểm tra chọn khóa học, chọn tất cả và tiếp tục | Nhãn vùng chọn dễ thao tác trên màn hình cảm ứng |
| Rà soát ME-14 soạn thông báo | Kiểm tra bản xem trước, sửa người nhận và gửi | Bản nháp/khóa học/người nhận được phục hồi khi quay lại chọn người nhận |
| Rà soát ME-15 trạng thái thông báo | Kiểm tra mã thông báo, trạng thái và đường cập nhật | Trạng thái biết trước được Việt hóa; liên kết theo từng thông báo đến từ kết quả ME-14 |
| Rà soát ME-16 tiến độ toàn khóa | Kiểm tra bảng, tiến độ và tên thành phần hỗ trợ | Progressbar có tên học viên; bảng có vùng cuộn truy cập được |
| Rà soát ME-17 chi tiết tiến độ học viên | Kiểm tra tóm tắt, từng bài giảng và trạng thái | Tiến độ có nhãn truy cập; trạng thái và phạm vi dữ liệu viết rõ bằng tiếng Việt |
| Rà soát ME-18 phân tích khóa học | Kiểm tra nội dung phân tích và đường quay lại | Có thể mở phân tích trực tiếp từ ME-03 và trở về khóa học |
| Chuẩn hóa header và kích thước thao tác ME | Chỉnh component/header và stylesheet dùng chung | Bỏ nhãn API khỏi 18 header; nút nhỏ cao tối thiểu 44px |
| Nâng khả năng truy cập bảng ME | Chỉnh vùng cuộn bảng và mô tả tiến độ | Bảng cuộn bằng bàn phím, tiêu đề cột có scope, progressbar có tên |
| Nối trang trạng thái từng thông báo | Chuyển `meta.notification_ids` đã xác thực qua SH-07 | ME-15 mở được cho từng ID nhận từ #63; không thay đổi API request |
| Đồng bộ screen inventory Study Web | Sửa dòng SH-07 và các tuyến ME hiện dùng | `list_screen.md` khớp với route và metadata hiện có |
| Kiểm tra bundle Study Web | Theo dõi `npm start` sau thay đổi | Angular bundle biên dịch thành công |
| Chụp lại viewport desktop và mobile | Mở `/mentor` ở 1440×900 và 390×844 | Ghi nhận login guard; không suy diễn trạng thái sau đăng nhập |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- selection: `available: 53`, `selected: 3`, `status: READY`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md`
    - carry_forward: Selector included this active worklog; its classification and leaf plan were reviewed.
  - path: `.agents/worklog/2026-12-15/fix-npm-start.md`
    - carry_forward: A previous fix left Study Web `npm start` serving at localhost:4200; verify that listener before browser capture because the process may have changed since then.
  - path: `.agents/worklog/2026-12-15/student-course-discovery-sync.md`
    - carry_forward: Recent Study Web route and shared shell changes affect Guest/Student; no Mentor source changes were identified in the task-specific search.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Audit all Study Web Mentor (`ME`) screens for UI/UX problems and fix confirmed issues; redesign where the current design warrants it.
- Design mode: `Operate` — mentor workflows should stay fast to scan and reliable to complete.
- Design brief: Preserve product truth and behavior. User explicitly authorizes a strong visual change within the Mentor surface if it improves UX; the user chose “Tự quyết định; có thể thay đổi mạnh nếu cải thiện UX.” No Mentor-specific persisted surface brief was found by the required Impeccable context lookup.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Register leaf targets | blocked | `.agents/target.md` contains unresolved merge markers and competing target rows; leave the tracker untouched and record progress in this worklog. |

## CURRENT_BEHAVIOR

- Source/design context: Current `mentor.route.ts` mounts ME-01 through ME-18. The role guide defines an ocean-blue Mentor identity, 44px controls, keyboard accessibility and responsive reflow; its scope section contains unresolved merge markers, so the guide was left untouched. The DD index is historical and does not establish authenticated Mentor rendering.
- Rendered UI: `impeccable shot` at `http://127.0.0.1:4200/mentor` captured desktop 1440×900 and mobile 390×844. Both show the sign-in gate; no authenticated Mentor session was available, so the 18 post-login screens could not be visually rendered in the browser.
- Verification: `npm start` watch build completed after the final source edits. Impeccable static scan reported `[]`. Tests were not run. Context validation reports repository-level missing `db-admin` context/source and malformed target tracker entries.

## FINDINGS

| ID | Priority | Screen(s) | Finding / evidence | Resolution |
|---|---|---|---|---|
| A-01 | P1 | ME-07, ME-08, ME-10 | The UI presented form-like controls despite writes being gated; read-only inputs and disabled save controls looked actionable. | `FIXED` — ME-07 is now a view-only detail card; ME-10 presents score and feedback as readable values; ME-08 explains why the actions remain unavailable. |
| A-02 | P1 | ME-04 | The create button did not make immediate publication clear; removing an uploaded file from the list could be mistaken for deleting the uploaded file. | `FIXED` — the action says “Tạo và xuất bản bài giảng”; the submit note states immediate publication and the upload note says uploaded files remain stored. |
| A-03 | P1 | ME-13, ME-14 | Going back to change recipients discarded the unsent notification draft and selection. | `FIXED` — history-state handoff restores course page, selected recipients, title, body and channels when returning to ME-13/ME-14. |
| A-04 | P2 | All ME pages | API IDs/badges, technical labels and mixed backend terms made the pages harder to scan. | `FIXED` — shared API badges removed; remaining visible copy was localized or simplified; known ME-15 operation and ME-17 lesson statuses now have user-facing labels. API request/response contracts were not changed. |
| A-05 | P2 | ME-03, ME-14, ME-15, ME-18, SH-07 | Course analytics and per-notification status were hard to reach from the normal Mentor flow. | `FIXED` — ME-03 links to ME-18; accepted notification results pass safe notification IDs through SH-07 to ME-15. |
| A-06 | P2 | ME-03, ME-09, ME-16, ME-17 and shared ME controls | Progress bars lacked accessible names on some screens, horizontal tables did not offer a keyboard-focusable scroll region, and compact controls were below the 44px touch target. | `FIXED` — progressbars have names, affected table regions support keyboard scrolling, and shared compact controls meet the 44px minimum. |
| A-07 | Verification limitation | ME-01 through ME-18 | Local `/mentor` rendering redirects to the Mentor sign-in gate; authenticated page visuals could not be inspected. | `OPEN` — source review and static scan covered all routed pages; post-login visual review needs an authenticated session. |

## CHANGES

- Files changed: all 18 ME page templates; shared Mentor header and control styles; ME-04, ME-07, ME-10, ME-13 and ME-14 screen styles; ME-03/13/14/15/17 page state where needed; SH-07 notification status handoff; the shared Mentor error copy; directly affected existing screen assertions; `apps/study-client/docs/list_screen.md`; this worklog.
- Context updates: `list_screen.md` now reflects current SH-07 `meta.notification_ids`, ME-18 analytics route and ME-14 to ME-15 navigation. No API behavior or server contract changed.
- Assumptions: “All ME screens” means the currently routed Mentor pages in Study Web. The user authorized a strong visual redesign; changes kept the established ocean-blue visual language while removing false affordances and reducing technical copy.

## VERIFICATION

| Command / method | Result | Status |
|---|---|---|
| `npm start` (`apps/study-client`) | Angular watch build completed for the final edits at `2026-12-15T05:44:34Z`; Mentor route bundle generated. | `PASS` |
| `./.agents/skills/impeccable/scripts/impeccable detect --json apps/study-client/src/app/features/mentor/ME*/pages/*.html apps/study-client/src/app/features/shared/SH07/pages/sh07-page.html` | Returned `[]`. | `PASS` |
| `./.agents/skills/impeccable/scripts/impeccable shot http://127.0.0.1:4200/mentor --viewport 1440x900,390x844 --full --out /tmp/mentor-audit-final` | Captured both sizes; each shows the sign-in gate rather than an authenticated ME screen. | `LIMITED` |
| `git diff --check` | No whitespace errors. | `PASS` |
| `node scripts/validate-agent-context.mjs` | Failed on missing `db-admin` context/source entries, orphan skill resources and malformed `.agents/target.md` rows. The tracker contains unresolved merge markers and was left untouched. | `BLOCKED_BY_REPO_CONTEXT` |
| Study Web test suites | Not run. | `NOT_RUN` |

## HANDOFF

- Remaining blockers: Authenticated visual review of the post-login Mentor pages; `.agents/target.md` cannot be updated until its existing merge conflict is resolved.
- Next owner/action: If an authenticated Mentor browser session is available, inspect the 18 routes at desktop and mobile widths. Source changes are complete and the local dev server remains running at `http://127.0.0.1:4200/`.
