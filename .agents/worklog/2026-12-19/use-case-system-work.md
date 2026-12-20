---
task_id: "2026-12-19-use-case-system-work"
date: "2026-12-19"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["mobile-work", "web-work", "server-work", "server-study", "server-ai", "db-admin"]
cross_scope_dependencies: ["Study, Work, AI and DB Admin deployable boundaries; client-to-server/API ownership"]
status: "COMPLETED"
---

# Worklog: Thiết kế Use Case toàn hệ thống và phân hệ Work

## READ_PLAN

Khai báo từng path, phần cần đọc và lý do trước khi mở/tìm nội dung.

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Toàn bộ | Router và quy tắc checkout; bản do người dùng cung cấp | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Toàn bộ | Load flow và giới hạn source | `READ` |
| `.agents/context-map.md` | Toàn bộ | Chọn scope và boundary toàn hệ thống | `READ` |
| `.agents/target.md` | Toàn bộ | Giữ target đang mở và quản lý hai deliverable | `READ` |
| `.agents/worklog/README.md` | Toàn bộ | Quy tắc read-set, worklog và target | `READ` |
| `.agents/worklog/TEMPLATE.md` | Toàn bộ | Cấu trúc audit log | `READ` |
| `scripts/select-worklogs.mjs` | Toàn bộ | Chọn tối đa 3 worklog cùng task type | `READ` |
| `.agents/worklog/2026-12-18/clean-study2work-report.md` | Mục scope/format có liên quan đến diagram | Carry forward quyết định tài liệu gần đây | `READ` |
| `.agents/worklog/2026-12-18/root-readme-production-build-command.md` | Mục app/system boundaries nếu có | Carry forward context docs gần đây | `READ` |
| `.agents/worklog/2026-12-18/study2work-report-format-review.md` | Mục yêu cầu sơ đồ/architecture nếu có | Carry forward format decisions | `READ` |
| `.agents/mobile-work/MAP.md` | Toàn bộ overview | Work Mobile scope và route | `READ` |
| `.agents/web-work/MAP.md` | Toàn bộ overview | Chọn Study Web và Work Web submap | `READ` |
| `.agents/web-work/study/MAP.md` | Toàn bộ overview | Study Web routes | `READ` |
| `.agents/web-work/work-web/MAP.md` | Toàn bộ overview | Work Web routes | `READ` |
| `.agents/server-work/MAP.md` | Toàn bộ overview | Work Server routes | `READ` |
| `.agents/server-study/MAP.md` | Toàn bộ overview | Study Server routes | `READ` |
| `.agents/server-ai/MAP.md` | Toàn bộ overview | AI Server routes | `READ` |
| `.agents/project/INDEX.md` | Toàn bộ overview | Request spans multiple deployable apps | `READ` |
| `.agents/project/architecture.md` | Ownership, deployables, actor/system boundaries | Establish system boundary before diagramming | `READ` |
| `docs/` | Filename inventory for existing architecture/UML/use-case diagrams | Place new artifacts consistently and avoid duplicate diagrams | `CHECKED_BY_TOOL` |
| `docs/diagrams/UC_UNICA.drawio` | Diagram labels/structure only | Determine whether current repository has a reusable UC format/example | `SEARCHED` |
| `docs/diagrams/UC_STUDY2WORK.drawio` | Write two pages: whole-system and Work subsystem Use Case | Deliver the requested diagrams in the repository's existing Draw.io format | `WRITTEN` |
| `docs/diagrams/UC_STUDY2WORK.md` | Write source-trace matrix, boundaries, assumptions and source limitations | Make each diagram actor/use case auditable against current source | `WRITTEN` |
| `.agents/project/dependencies.md` | App boundaries, upstream/downstream dependencies | Model external actors/integrations accurately | `READ` |
| `.agents/project/contracts.md` | Cross-app API/event/data boundaries and limitations | Avoid representing declared-only contracts as implemented use cases | `READ` |
| `.agents/project/source-status.md` | Work, Study, AI, DB Admin sections | Resolve stale architecture claims before modeling system-wide scope | `SEARCHED` |
| `.agents/mobile-work/flutter-student.md` | Feature flows: login, jobs/applications, CV, chat | Identify Work job-seeker use cases from mobile source context | `READ` |
| `.agents/mobile-work/flutter-business.md` | Feature flows: login, job management, candidates/applications, chat | Identify Work employer use cases from mobile source context | `READ` |
| `.agents/mobile-work/modules/README.md` | Module ownership and routes | Route to exact mobile feature sources | `READ` |
| `.agents/mobile-work/architecture.md` | App flavor and shared ownership | Understand app boundary | `SEARCHED` |
| `.agents/web-work/INDEX.md` | Work modules/routes plus top-level ownership only | Route to current Work Web screens and avoid unrelated source | `SEARCHED` |
| `.agents/web-work/architecture.md` | React/Express split and UI ownership | Establish Work Web feature boundary | `SEARCHED` |
| `.agents/web-work/dependencies.md` | Work client/server API boundary | Trace use cases to the current Work server | `SEARCHED` |
| `.agents/web-work/modules/README.md` | Work Web module inventory | Select exact route/component source paths | `SEARCHED` |
| `.agents/web-work/study/INDEX.md` | Role routes and screen-group headings only | Identify current Study Web role/action groups | `SEARCHED` |
| `.agents/server-work/apis/foundation.md` | Route inventory and source owners | Identify Work use cases/APIs that are supported by source | `SEARCHED` |
| `.agents/server-work/modules/foundation.md` | Module inventory and current mapping only | Route to exact Work server features | `SEARCHED` |
| `.agents/server-work/architecture.md` | Composition and ownership boundaries | Ground Work subsystem boundary | `SEARCHED` |
| `.agents/server-study/apis/declared-routes.md` | Route index and current status only | Identify Study use cases with current route evidence | `SEARCHED` |
| `.agents/server-study/modules/README.md` | Module inventory/current status | Route to Study server capabilities | `SEARCHED` |
| `.agents/server-study/architecture.md` | FastAPI composition and domain boundaries | Ground Study API boundary | `SEARCHED` |
| `.agents/server-ai/apis/chat.md` | Current chat route and wired status | Identify Sowi chat use case and limits | `SEARCHED` |
| `.agents/server-ai/apis/code-runner.md` | Current code runner route and wired status | Identify code execution use case and limits | `SEARCHED` |
| `.agents/server-ai/architecture.md` | AI Server composition/integrations | Ground AI use cases | `SEARCHED` |
| `.agents/db-admin/MAP.md` | NOT_FOUND summary and route status | Verify context/source discrepancy before including DB Admin | `READ` |
| `apps/study-client/src/app/` | Filename inventory of app/feature route files and data-access services | Locate active Study client route/action entrypoints | `CHECKED_BY_TOOL` |
| `apps/work-client/web/src/` | Filename inventory of router, role layouts, feature pages and API clients | Locate active Work Web use cases | `CHECKED_BY_TOOL` |
| `apps/work-client/mobile/lib/` | Filename inventory of app routers, flavor screens and repositories | Locate Student/Business mobile use cases | `CHECKED_BY_TOOL` |
| `apps/work-server/src/` | Filename inventory of app composition, v1 router and module route files | Locate current Work server routes/modules | `CHECKED_BY_TOOL` |
| `apps/study-server/app/` | Filename inventory of v1 router and module views/routers | Locate current Study server route groups | `CHECKED_BY_TOOL` |
| `apps/ai-server/app/` | Filename inventory of router and chat/code modules | Locate current AI server use cases | `CHECKED_BY_TOOL` |
| `apps/db-admin-web/src/` | Check directory and inventory route/component files | Resolve DB Admin source vs context map discrepancy | `CHECKED_BY_TOOL` |
| `apps/db-admin-server/app/` | Check directory and inventory route files | Resolve DB Admin source vs context map discrepancy | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/app.routes.ts` | Active top-level feature route imports | Confirm reachable Study subroute groups | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Shared route/action declarations | Confirm reachable shared use cases | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Guest route/action declarations | Confirm public Study use cases | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student route/action declarations | Confirm learner use cases | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Mentor route/action declarations | Confirm mentor use cases | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route/action declarations | Confirm admin use cases | `READ` |
| `apps/study-client/src/app/features/system/system.routes.ts` | Route declarations and mount status only | Check whether readiness route belongs in system UC | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Endpoint and caller-facing method names | Confirm Study assistant integration | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Chat/code actions and API calls | Confirm Sowi user use cases | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Visible chat and run-code controls | Confirm Sowi UI actions | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.models.ts` | Role resolution and supported actors | Identify which Study roles reach Sowi | `READ` |
| `apps/study-client/src/app/app.ts`, `apps/study-client/src/app/app.html` | Root component imports and template mount | Confirm Sowi is mounted in the active Study app root | `SEARCHED` |
| `apps/study-client/src/app` | Bounded search for `SowiAssistant` component mounting | Identify which Study roles can reach Sowi | `SEARCHED` |
| `apps/work-client/web/src/app/router.tsx` | Current public/student/business route tree and guards | Confirm reachable Work Web use cases | `READ` |
| `apps/work-client/web/src/pages/PublicPages.tsx` | Public job/list/detail/auth actions | Name public Work use cases from UI | `SEARCHED` |
| `apps/work-client/web/src/pages/WorkspacePages.tsx` | Student/business workspace API callsites/actions | Separate API-backed actions from mock pages | `SEARCHED` |
| `apps/work-client/web/src/shared/api/work.ts` | Current Work Web API methods/endpoints | Trace Work Web use cases to Work API | `READ` |
| `apps/work-client/mobile/lib/app/router/app_router.dart` | Flavor routes and startup path | Confirm Work Mobile reachable shells | `READ` |
| `apps/work-client/mobile/lib/features/student/presentation/student_shell_page.dart` | Student navigation/screen dispatch | Name reachable candidate actions | `READ` |
| `apps/work-client/mobile/lib/features/business/presentation/business_shell_page.dart` | Business navigation/screen dispatch | Name reachable employer actions | `READ` |
| `apps/work-client/mobile/lib/features/auth/presentation/role_login_page.dart` | Login/register role actions | Name Work Mobile identity use cases | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/views/dang_nhap/menu.dart` | Student menu and routed destinations | Find reachable candidate modules | `READ` |
| `apps/work-client/mobile/lib/features/business/legacy/views/dang_nhap/menu.dart` | Business menu and routed destinations | Find reachable employer modules | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/views/dang_nhap/dang_nhap.dart` | Login/registration actions | Confirm student authentication path | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/dang_nhap/dang_nhap.dart` | Login actions | Confirm business authentication path | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/views/trang_chu/main/trang_chu.dart` | Student home destinations/actions | Identify active job-search/application entrypoints | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/views/tim_kiem_cong_viec/tim_kiem_job.dart` | Search and job-detail actions | Confirm candidate discovery flow | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/views/trang_chu/main/xem_chi_tiet_view.dart` | Job detail and application controls only | Confirm reachable candidate job-detail/application action | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/controllers/ung_tuyen_ctrl.dart` | Application writes and side effects | Confirm apply-to-job behavior | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/views/trang_chu/tien_ich/Quan_ly_CV/quan_ly_cv.dart` | CV view/update actions only | Confirm candidate CV use case is user-reachable | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/controllers/trang_chu/trang_chu_ctrl.dart` | Home/job query and detail navigation | Confirm candidate home use cases | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/controllers/tim_kiem_job/tim_kiem_ctrl.dart` | Search query and filter behavior | Confirm candidate search use cases | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/controllers/trang_chu/quan_ly_CV/quan_ly_job_cv.dart` | CV repository calls and mutations | Confirm candidate CV operations | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/views/trang_chu/tien_ich/Quan_ly_CV/quan_ly_cv.dart` | CV management actions | Confirm candidate profile use case | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/views/tro_chuyen/tro_chuyen.dart` | Chat conversation list entrypoints | Confirm student chat use case | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/views/tro_chuyen/chat.dart` | Send/read chat flow | Confirm student chat operations | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/controllers/chat/chat_controller.dart` | Chat reads/writes and polling | Confirm student chat implementation | `READ` |
| `apps/work-client/mobile/lib/features/student/legacy/views/cai_dat/setting.dart` | Logout control and action only | Trace Work Mobile sign-out | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/trang_chu/main/trang_chu.dart` | Business home destinations/actions | Identify active hiring actions | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/trang_chu/main/dang_tin_tuyen_dung.dart` | Create job posting fields/action | Confirm job posting use case | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/trang_chu/tien_ich/Quan_ly_job/quan_ly_job.dart` | Job management actions | Confirm employer job use cases | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/trang_chu/tien_ich/Quan_ly_job/chi_tiet_job.dart` | Job detail/update entrypoints | Confirm job edit/delete flow | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/controllers/trang_chu/quan_ly_job/quan_ly_job_ctrl.dart` | Job CRUD writes and side effects | Confirm employer job management behavior | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/ung_vien/ung_vien.dart` | Candidate list/review actions | Confirm employer candidate use case | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/controllers/ung_vien/ung_vien_controller.dart` | Candidate state/chat side effects | Confirm current review outcomes | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/controllers/trang_chu/xem_chi_tiet.dart` | Candidate/job detail projection | No separate actor goal in the Work diagram; not needed after candidate-list/detail flow was traced | `NOT_NEEDED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/tro_chuyen/tro_chuyen.dart` | Chat conversation list entrypoints | Confirm business chat use case | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/views/tro_chuyen/chat.dart` | Send/read chat flow | Confirm business chat operations | `SEARCHED` |
| `apps/work-client/mobile/lib/features/business/legacy/controllers/chat/chat_controller.dart` | Chat reads/writes and polling | Confirm business chat implementation | `READ` |
| `apps/work-client/mobile/lib/features/business/legacy/views/cai_dat/setting.dart` | Logout control and action only | Trace Work Mobile sign-out | `SEARCHED` |
| `apps/work-client/mobile/lib/core/data/neon/neon_client.dart` | Database connectivity and query boundary | Verify Work Mobile persistence integration | `SEARCHED` |
| `apps/work-client/mobile/lib/features/student/legacy/helper_db/sinh_vien/helper_supabase.dart` | Student mobile job, application and CV persistence calls only | Confirm the actual backend behind legacy-named student helper | `READ` |
| `apps/work-client/mobile/lib/features/business/legacy/helper_db/helper_supabase.dart` | Business mobile candidate, job and chat persistence calls only | Confirm the actual backend behind legacy-named business helper | `READ` |
| `apps/work-server/src/app.ts` | Middleware and route mount composition | Confirm Work HTTP surface | `READ` |
| `apps/work-server/src/api/v1.ts` | Router composition | Confirm active Work API modules | `READ` |
| `apps/work-server/src/modules/auth/routes.ts` | Auth methods/paths | Confirm Work identity use cases | `READ` |
| `apps/work-server/src/modules/students/routes.ts` | Student methods/paths | Confirm Work student API surface | `READ` |
| `apps/work-server/src/modules/cv/routes.ts` | CV methods/paths | Confirm Work profile/CV API surface | `READ` |
| `apps/work-server/src/modules/applications/routes.ts` | Application methods/paths | Confirm apply/track API surface | `READ` |
| `apps/work-server/src/modules/jobs/routes.ts` | Public and business job methods/paths | Confirm Work job API surface | `READ` |
| `apps/work-server/src/modules/businesses/routes.ts` | Business methods/paths | Confirm Work employer API surface | `SEARCHED` |
| `apps/study-server/app/api/v1.py` | Current route registration and actor group | Confirm Study API source boundary | `READ` |
| `apps/ai-server/app/api/v1.py` | Current mounted AI endpoints | Confirm current AI use cases | `READ` |
| `apps/ai-server/app/main.py` | Root app includes and route mount | Confirm AI API routes are mounted | `READ` |
| `apps/ai-server/app/module/chat/view.py` | Sowi handler wiring | Confirm chat UC path and Ollama | `READ` |
| `apps/ai-server/app/module/code/view.py` | Code execution handler wiring | Confirm code UC path and Judge0 | `READ` |
| `apps/ai-server/app/service/ai/ollama_service.py` | Current outbound call | Confirm external AI actor | `READ` |
| `apps/ai-server/app/service/code/judge0_service.py` | Current outbound call | Confirm external code-runner actor | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/` | Bounded filename inventory for widget caller | Locate the reachable Study AI chat interface | `SEARCHED` |
| `apps/study-client/src/app`, `apps/work-client/web/src`, `apps/work-client/mobile/lib` | Bounded search for AI/code-runner endpoint caller names | Distinguish client-reachable AI cases from API-only endpoints | `SEARCHED` |
| `.agents/worklog/2026-12-19/use-case-system-work.md` | Entire current log | Self-check the read-set and evidence before closing targets | `READ` |
| `git status --short --branch` | Checkout state | Preserve unrelated changes | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Use Case toàn hệ thống | Tạo sơ đồ actor/use case cho các subsystem hiện có, source-backed | Sơ đồ thể hiện boundary, actor và use case có route/source evidence; ghi rõ subsystem NOT_FOUND nếu có |
| Use Case phân hệ Work | Tạo sơ đồ Work riêng, tách actor/use case theo source hiện tại | Sơ đồ Work khớp feature/routes được nối tới client hoặc server; nêu giới hạn phần chỉ có API |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3` (`available: 322`, `selected: 3`, `READY`)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-18/clean-study2work-report.md`
    - carry_forward: `Factual reporting; no UC-specific source convention`
  - path: `.agents/worklog/2026-12-18/root-readme-production-build-command.md`
    - carry_forward: `Build instructions do not establish runtime or deployment`
  - path: `.agents/worklog/2026-12-18/study2work-report-format-review.md`
    - carry_forward: `DOCX figure rules do not specify a UC diagram style`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Thiết kế hai UML Use Case diagrams dựa trên source hiện tại: một cho toàn hệ thống và một cho Work.
- Canonical contract/approved DD: Current reachable client routes/actions and current server routes; documentation is secondary evidence.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Use Case toàn hệ thống | `0% → 100%` | Hai trang sơ đồ có hệ thống Study/Work/AI, actor và source trace; ranh giới không có source được ghi chú. |
| Use Case phân hệ Work | `0% → 100%` | Trang Work tách Candidate/Business, Web/API và Mobile/Neon; companion matrix truy vết từng nhóm use case. |

## CURRENT_BEHAVIOR

- Source/config: Đã đối chiếu route hiện hành Study Web, Work Web/Mobile, Work Server và AI Server. Work Mobile import `NeonDatabase`; Work Web gọi Work Server API.
- Runnable tests: Không áp dụng cho tài liệu; không chạy test.
- Runtime wiring: Chỉ xác minh nối dây qua source; không xác minh runtime, dữ liệu production hoặc deployment.

## SOURCE_TRACE

```text
actor -> reachable client route/action -> client service -> server endpoint/module -> observed data/side effect
```

- Study: active Angular routes and role route files identify reachable Guest, Student, Mentor and Admin cases; screen routes carry API IDs and the current Study API router provides the server surface.
- Work Web: public/workspace routes and `work.ts` API methods trace to mounted Work Server routers for jobs, auth, CV and applications.
- Work Mobile: reachable flavor shell/pages call legacy-named helpers that import `NeonDatabase`; job applications, CV, applicant actions and chat do not traverse Work Server HTTP routes.
- Sowi: root-mounted widget resolves Study roles, calls `/sowi-api/chat/stream` or `/sowi-api/code/run`; mounted AI Server routes call Ollama or Judge0.
- No Study-to-Work caller/contract or DB Admin source was found in the selected current scope; those relationships are not drawn.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| `.agents/web-work/architecture.md` mô tả Study/Mentor như scaffold hoặc chưa có route | `apps/study-client/src/app/app.routes.ts` mount Guest/Student/Mentor/Admin; route files hiện tại liệt kê các nhóm màn hình | `DISCREPANCY` | Lấy route/source hiện hành làm chuẩn cho sơ đồ. |
| Project architecture liệt kê DB Admin trong hệ thống | `.agents/db-admin/MAP.md` báo `NOT_FOUND`; thư mục web/server DB Admin không có trong checkout | `DISCREPANCY` | Không đưa DB Admin vào boundary. |
| Helper Work Mobile còn tên `Supabase` | Helper import và gọi `NeonDatabase` trong source | `DISCREPANCY` | Ghi theo implementation là truy cập Neon trực tiếp. |
| Work Web có Business registration và Chat screens | Registration chỉ đổi local state; Work API route set không có business register/chat | `UNWIRED` | Không vẽ như chức năng backend đã nối. |
| Business xử lý ứng viên khác nhau theo channel | Work Server có API đọc applications; Mobile cập nhật/xóa hồ sơ qua Neon | `CHANNEL_GAP` | Gắn hành động Tuyển/Loại vào Mobile trên sơ đồ. |

## CHANGES

- Files changed: `docs/diagrams/UC_STUDY2WORK.drawio`, `docs/diagrams/UC_STUDY2WORK.md`.
- Context pages changed: none.
- Diagram format: reused existing Draw.io `.drawio` convention.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Draw.io XML parse and graph integrity check | 2 pages; 31/23 vertices; 28/17 associations; zero dangling actor/use-case references | `PASS` |
| Companion Markdown link check | All relative source/document links resolve in checkout | `PASS` |
| `git status --short --branch` | Started clean on `develop` ahead 15; final status contains only the two new diagrams and this worklog | `CHECKED_BY_TOOL` |

## HANDOFF

- Remaining blockers: None. XML/edge structure and Markdown links resolve; GUI render was not available in the environment.
- Next owner/action: Mở file Draw.io và chọn một trong hai tab trang để xem/chỉnh sửa; sơ đồ không khẳng định runtime/deployment.
