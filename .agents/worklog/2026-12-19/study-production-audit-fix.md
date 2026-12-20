---
task_id: "2026-12-19-study-production-audit-fix"
date: "2026-12-19"
primary_task_type: "fix"
secondary_task_types: ["test", "review"]
project_scopes: ["web-work", "server-study", "server-ai"]
cross_scope_dependencies: ["Study Web ↔ Study Server API", "Study Web Sowi ↔ AI Server API"]
status: "BLOCKED"
---

# Worklog: Study production audit, test, and fixes

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Toàn bộ | Bắt buộc đọc router và quy tắc scope/worklog cho task này. | `READ` |
| `.agents/context-map.md` | Toàn bộ | Chọn scope theo owner và Study API boundaries. | `READ` |
| `.agents/target.md` | Toàn bộ | Nối task với target Study UX còn mở và giữ tracker ba cột. | `READ` |
| `.agents/worklog/README.md` | Toàn bộ | Theo preflight, read-set và cách cập nhật target. | `READ` |
| `.agents/worklog/TEMPLATE.md` | Toàn bộ | Tuân theo cấu trúc worklog chuẩn. | `READ` |
| `scripts/select-worklogs.mjs` | Toàn bộ | Chọn ba worklog cùng loại `fix` trước khi đọc log cũ. | `READ` |
| `node scripts/select-worklogs.mjs --type fix --limit 3` | Kết quả lệnh | Chạy preflight selector theo loại task; kết quả tự chọn worklog hiện tại. | `CHECKED_BY_TOOL` |
| `node scripts/select-worklogs.mjs --type fix --limit 4` | Kết quả lệnh | Lấy ba worklog lịch sử sau khi bỏ self-match. | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-17/finish-study.md` | Toàn bộ; nhất là open blockers, QA results, and handoff | Worklog fix gần nhất về Study; carry forward blockers and revalidate against current source. | `READ` |
| `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md` | Toàn bộ | Review fix Study Admin tương ứng and preserve course/content queue boundary. | `READ` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Toàn bộ | Review unresolved create-course to first-lecture flow. | `READ` |
| `.agents/web-work/MAP.md` | Overview và route table | Chọn nhánh Study Web và các leaf page cần cho rà soát mọi Study screen. | `READ` |
| `.agents/web-work/study/MAP.md` | Toàn bộ overview/routes | Route Study screen, visual system and screen workflow. | `READ` |
| `.agents/server-study/MAP.md` | Overview và route table | Route API, business logic, test và runtime của Study Server. | `READ` |
| `.agents/server-ai/MAP.md` | Overview và route table | Xác minh scope Sowi/code runner qua API AI. | `READ` |
| `.agents/project/INDEX.md` | Ownership, deployables và cross-app context được map route | Handoff qua Study Web, Study Server và AI Server. | `READ` |
| `./.agents/skills/impeccable/scripts/impeccable context --target apps/study-client` | Context output for whole Study client | Required once-per-session setup; resolve product/surface directives and source candidates. | `CHECKED_BY_TOOL` |
| `.agents/skills/impeccable/SKILL.md` | Toàn bộ | Thực hiện đúng workflow skill người dùng chỉ định. | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/routing.md` | Routing for audit/review work | Chọn lệnh Impeccable tương ứng với UI/UX audit. | `READ` |
| `.agents/skills/impeccable/reference/audit.md` | Audit dimensions, detector and report rules | Audit accessibility, performance, theming, responsive UI and implementation integrity. | `READ` |
| `.agents/skills/impeccable/reference/critique.md` | Critique method and findings workflow | Reassess usability and interface quality across Study screens. | `READ` |
| `.agents/skills/impeccable/reference/critique-rubric.md` | Heuristics and severity model | Make UX findings consistent and reproducible. | `SKIPPED` |
| `.agents/skills/impeccable/reference/harden.md` | Edge/error/input/network states | Test resilient UI behavior on representative flows. | `READ` |
| `.agents/skills/impeccable/reference/polish.md` | Final quality and re-verification | Define final visual/accessibility pass after fixes. | `READ` |
| `.agents/skills/impeccable/scripts/impeccable` | Launcher setup and safe command dispatch | Load the mandated `context` command once. | `READ` |
| `.impeccable/surfaces/study-shared-body.md` | Entire surface brief | Context command identified this unscoped shared Study surface. | `READ` |
| `.impeccable/surfaces/ent-src-app-features-guest-guest-route-ts-6980d115.md` | Entire Guest surface brief | Resolve the Guest surface candidate from `impeccable context`. | `READ` |
| `.impeccable/surfaces/features-admin-ad01-pages-ad01-page-html-83b360af.md` | Entire Admin surface brief | Resolve the Admin surface candidate from `impeccable context`. | `READ` |
| `.impeccable/surfaces/features-shared-sh01-pages-sh01-page-html-956a91ab.md` | Entire Shared/Auth surface brief | Resolve the Shared/Auth surface candidate from `impeccable context`. | `READ` |
| `./.agents/skills/impeccable/scripts/impeccable surface-brief read apps/study-client/src/app/features/guest/guest.route.ts` | Guest brief read command | Load the route-selected brief before any Guest UI edit. | `CHECKED_BY_TOOL` |
| `./.agents/skills/impeccable/scripts/impeccable surface-brief read apps/study-client/src/app/features/admin/AD01/pages/ad01-page.html` | Admin brief read command | Load the route-selected brief before any Admin UI edit. | `CHECKED_BY_TOOL` |
| `./.agents/skills/impeccable/scripts/impeccable surface-brief read apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Shared/Auth brief read command | Load the route-selected brief before any shared UI edit. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/guest.route.ts` and the Guest screens named by `context` | Related surface brief identity and grouped screens | Resolve the Guest surface brief before any Guest UI edit. | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.html` and Admin routes/screens named by `context` | Related surface brief identity and grouped screens | Resolve the Admin surface brief before any Admin UI edit. | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` and SH02–SH07 screens named by `context` | Related surface brief identity and grouped screens | Resolve the shared/auth surface brief before any shared UI edit. | `READ` |
| `rg --files .impeccable/surfaces` | Surface brief path inventory | Identify all persisted briefs that context command left ambiguous. | `CHECKED_BY_TOOL` |
| `docs/reviews/17-12-2026.md` | All-screen QA report and unresolved findings | Continue current review evidence instead of repeating previously closed work blindly. | `READ` |
| `apps/study-client/docs/list_screen.md` | Current source notes and first endpoint/screen table review; rerun table projection for all IDs | Enumerate active/documented coverage and distinguish screens from URL routes. | `PARTIAL` |
| `rg -n '^\\|[[:space:]]*[0-9]{2}[[:space:]]*\\|' apps/study-client/docs/list_screen.md` | All screen inventory rows; output includes large per-row notes | First inventory extraction was truncated; rerun with ID/name/route projection for complete coverage. | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/list_endpoint.md` | All Study client endpoint references and status | Map active screens to server/AI contracts and find unsupported flow boundaries. | `PARTIAL` |
| `.agents/web-work/study/INDEX.md` | Current source status plus all screen/API entries in the Pages section | Cross-check Study screen ownership and context leaves. | `PARTIAL` |
| `apps/study-client/package.json` | Scripts and dependencies | Identify authoritative client test, a11y and production build commands. | `READ` |
| `apps/study-client/angular.json` | Build budgets and test/build configuration | Revalidate reported production bundle/style warnings. | `READ` |
| `apps/study-client/src/styles.css` | Global stylesheet imports only | Trace CSS included in the initial production chunk. | `READ` |
| `apps/study-client/src/admin-design-system.css` | Admin style entry imports and duplication only | Determine why Admin styles approach the size of the initial CSS bundle. | `PARTIAL` |
| `apps/study-client/src/study-design-system.css` | Shared design entry imports and global selectors only | Identify any all-role CSS imported eagerly. | `PARTIAL` |
| `apps/study-client/src/guest-design-system.css` | Guest design entry imports and global selectors only | Identify any all-role CSS imported eagerly. | `PARTIAL` |
| `apps/study-client/src/admin.css` | Admin global style entry selectors and imports only | Confirm where extracted Admin CSS is injected. | `READ` |
| `apps/study-client/src/student-workspace.css` | Student/Mentor global style entry selectors and imports only | Confirm whether role-specific CSS is eager or route-lazy. | `PARTIAL` |
| `rg -n 'admin\\.css|admin-design-system|admin-screen-surface' apps/study-client/src` | Admin style entry loader and active source references | Confirm route-lazy loading before removing duplicate eager style entries. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin shell lifecycle and lazy stylesheet loader only | Preserve route-time Admin visual styling. | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | Student shell lifecycle and style ownership only | Move its global CSS into a route-loaded bundle without changing shell behavior. | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Student shell root and initial render state | Ensure lazy styles are requested before visible student content. | `PARTIAL` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Existing shell layout and visibility states | Preserve shell rendering while loading route styles. | `PARTIAL` |
| `apps/study-client/src/app/app.routes.ts` | Active route composition | Enumerate currently mounted top-level Study flows. | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | SH-01–SH-07 registered paths | Cross-check Shared/Auth routes. | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | GS-01–GS-07 registered paths | Cross-check Guest routes. | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student route groups and paths | Cross-check Student routes. | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Mentor route groups and paths | Cross-check Mentor routes. | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route groups and paths | Cross-check Admin routes. | `READ` |
| `apps/study-client/src/app/features/system/system.routes.ts` | System route mount status | Determine whether system routes are included in UI acceptance. | `READ` |
| `apps/study-client/proxy.conf.json` | API origin/route mapping only | Establish local Web-to-API target without exposing secrets. | `READ` |
| `apps/study-client/tools/audit-accessibility.mjs` | Route enumeration, axe and responsive checks | Verify coverage and limitations of the existing a11y command. | `READ` |
| `node -e ... package scripts ...` | Script display attempt | Initial query had shell-quote syntax error; package was then read directly. | `CHECKED_BY_TOOL` |
| `apps/study-server/pyproject.toml` | Test dependencies and project commands | Select authoritative Study Server suite invocation. | `SKIPPED` |
| `apps/study-server/app/api/v1.py` | Current router registration | Confirm mounted Study API set. | `SKIPPED` |
| `apps/study-server/tests/conftest.py` | Fixture and database isolation only | Confirm server tests do not mutate shared/production data. | `READ` |
| `uv run pytest -q` (cwd `apps/study-server`) | Full test suite result after fixture review | User requested all-function testing; source-backed suite uses test Settings and mocked/fake DB cases. | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/**` | Search for database mutation fixtures, dependency overrides and integration markers | Confirm the test suite is isolated before running it against the configured `study2work_test` target. | `PARTIAL` |
| `apps/study-server/tests/test_health.py` | Health route test dependencies and assertions | Confirm health tests do not require an external DB. | `PARTIAL` |
| `apps/study-server/tests/modules/student/test_learning_closeout.py` | Test target and fixtures | Confirm the outlier client-call test is isolated. | `CHECKED_BY_TOOL` |
| `.agents/project/architecture.md` | Study deployable ownership and local verification boundaries only | Ground this cross-app audit and avoid treating local evidence as production runtime. | `READ` |
| `.agents/project/dependencies.md` | Study Web → Study Server → AI Server dependencies only | Select actual end-to-end boundaries for local browser validation. | `READ` |
| `.agents/project/contracts.md` | Study and Sowi/code-runner contract entries only | Preserve current contracts and identify blocked flows before browser actions. | `READ` |
| `.agents/server-study/AGENTS.md` | API/module/runtime change rules | Required before Study API changes or local runtime startup. | `READ` |
| `.agents/server-study/tests.md` | Full suite and integration test boundaries | Confirm safe test scope and any external service requirements. | `READ` |
| `apps/study-server/README.md` | Local runtime instructions and test stack | Find isolated local API setup without reading env secret values. | `READ` |
| `apps/ai-server/README.md` | Local Sowi and code-runner startup requirements | Determine which services are safe and necessary for real browser flows. | `READ` |
| `apps/study-server/app/core/constants.py` | Sensitive setting declarations; print declaration names/line numbers only, never values | Revalidate a documented hardcoded credential/key blocker without exposing it. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/config.py` | Settings defaults, APP_ENV validation and environment overrides/secret-file loading for database/JWT keys only | Confirm local Compose compatibility and the production-key fallback without displaying key material. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/database.py` | DB URL creation only | Trace how the Study API resolves the mounted DB credential in the container. | `READ` |
| `apps/study-server/Dockerfile` | Runtime entrypoint only | Confirm mounted secret paths are loaded before the API and bootstrap process starts. | `READ` |
| `rg --files apps/study-server` | Entrypoint script filenames only | Locate the canonical secret-loading script invoked by the server image. | `CHECKED_BY_TOOL` |
| `apps/study-server/docker-entrypoint.sh` | `_FILE` handling and exec behavior only | Verify how API/bootstrap containers load the mounted secret files. | `READ` |
| `rg --files apps/study-server/tests` | Config/settings test filenames only | Locate focused regression coverage for runtime secret-file loading. | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/core/test_config.py` | Settings secret-file/default and validation tests only | Not needed after the entrypoint's existing `_FILE` handling was confirmed. | `SKIPPED` |
| `apps/study-server/pyproject.toml` | Runtime dependencies and test/dev groups only | Check whether the API's top-level `httpx` import is installed in the production image. | `READ` |
| `apps/study-server/app/modules/admin/api_122_admin_system_health/view.py` | Import and health-probe call path only | Trace the startup import failure to its API caller and expected dependency behavior. | `READ` |
| `rg --files apps/study-server/tests` | API #122 health test filename only | Locate regression coverage for the health route after runtime dependency correction. | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/admin/api_122_admin_system_health/test_admin_system_health.py` | Dependency mocks and route behavior only | Run focused regression tests for the Admin system-health endpoint. | `READ` |
| `apps/study-server/uv.lock` | `httpx` package and dependency-group metadata only | Keep the lockfile aligned when moving the existing package from dev to runtime dependencies. | `READ` |
| `apps/study-server/scripts/bootstrap_local_object_storage.py` | Bucket creation and public-read policy only | Provision the documented lecture bucket in the newly isolated RustFS volume for upload tests. | `READ` |
| `apps/study-server/app/service/object_storage/upload.py` | Upload validation, provider endpoint and returned object URL only | Verify the exact side effects and browser-visible path before testing lesson media. | `READ` |
| `rg --files apps/study-client infra/docker/study-server scripts` | Web image Dockerfile, runtime config and packaging script paths only | Identify the safe way to run the current source build with the isolated API. | `CHECKED_BY_TOOL` |
| `scripts/package_study_web_image.sh` | Build inputs and output-directory handling only | Not needed; the isolated Compose build used a unique image tag directly. | `SKIPPED` |
| `apps/study-client/Dockerfile` | Build context, copy paths and runtime command only | Build a disposable Web image from the current tracked Study Web source. | `READ` |
| `apps/study-client/docker/runtime-config.sh` | API URL injection only | Verify the Web container points only to the loopback test API. | `READ` |
| `apps/study-client/nginx.conf` | SPA fallback and health endpoint only | Confirm direct deep-link routes work in the isolated browser test. | `READ` |
| `apps/study-client/.dockerignore` | Source/build output exclusions only | Determine whether the current image build picked up the tracked ME-02 source change. | `READ` |
| `rg -n 'URL_DATABASE|JWT_PUBLIC_KEY|JWT_PRIVATE_KEY' apps/study-server/app --glob '*.py'` | Setting name usage locations only | Verify whether key literals are active defaults without reading their values. | `CHECKED_BY_TOOL` |
| `rg --files apps/study-client/src/app/features/mentor/ME02 apps/study-client/src/app/features/mentor/ME04` | ME-02 course-list/create and ME-04 first-lesson package paths | Recheck open Mentor list filter and course-to-first-lesson handoff targets in current source. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/view.py` | API #46 status filtering and deleted-course query | Verify the active Mentor course-list behavior against target 1 and current query contract. | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/query.py` | API #46 SQL list/count predicates | Confirm the source SQL excludes soft-deleted courses on both page and count queries. | `READ` |
| `apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` | API #46 test cases around status and soft-deleted rows | Identify existing regression coverage before deciding whether a supported fix is needed. | `READ` |
| `rg --files apps/study-server/app/modules/mentor/api_46_mentor_courses` | API #46 query/model source path inventory | Resolve the SQL definition used by the current deleted-course filter. | `CHECKED_BY_TOOL` |
| `.agents/web-work/study/INDEX.md` | ME-02 lines 561–575 and ME-04 lines 540–559 | Verify the current handoff and direct-owner/API boundaries for targets 1–4. | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` | Course list/create affordances and status labels | Recheck Mentor's active course UI against deleted-course target and first-lesson handoff. | `READ` |
| `rg -n -C 8 'createdCourse|Tạo bài giảng|Tạo nội dung|Bắt đầu' apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` | Post-create state links and next action | Confirm whether a newly created Course offers the first-lesson route. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | Course list and create action handlers | Trace the source-backed route used for new Course creation. | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/data-access/me02-courses.service.ts` | API #46 request and response mapping | Verify current deleted-course filtering and supported status filters. | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts` | List filters, creation handoff and retry tests | Identify gaps before adding any focused regression. | `READ` |
| `rg -n -C 8 'createdCourse|Thêm bài giảng|Tạo bài giảng|navigateByUrl' apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts` | Post-create CTA navigation expectations | Update the regression to assert the first-lesson route after course creation. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.ts` | Upload/create flow, target course and navigation result | Trace source-supported first lesson creation and preserve current workflow. | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.html` | Mentor lecture upload and submission controls | Review visible states and action requirements for ME-04. | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/data-access/me04-lecture-create.service.ts` | API #34 upload and #47 create call sequence | Verify upload/create atomicity, cancellation and first lesson handoff. | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.spec.ts` | Upload/create validation and navigation tests | Reuse current route-backed coverage for targets 3–4. | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #34 upload and #47 lesson create entries only | Confirm request and response contracts before sending lesson data. | `READ` |
| `rg --files apps/study-server/app/modules apps/study-server/tests` | API #34 and #47 source/test paths only | Locate the active handlers and regression tests for the ME-04 submission flow. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/shared/api_34_uploads/models.py` | Request/response fields only | Match the actual upload response fields to the ME-04 caller. | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/validate.py` | File and purpose validation limits only | Identify supported file types and size limits to test and present accurately in the UI. | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/view.py` | Upload authorization, storage and DB side effects only | Trace upload creation and cleanup behavior end to end. | `READ` |
| `apps/study-server/tests/modules/shared/api_34_uploads/test_uploads.py` | Accepted/rejected input and storage behavior only | Reuse contract-backed upload coverage for the isolated browser flow. | `READ` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/models.py` | Create request/response fields only | Match lesson metadata and asset refs sent after upload. | `READ` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/validate.py` | Lesson and asset validation only | Confirm file reference rules and supported lesson fields. | `READ` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/view.py` | Authorization, transaction and response side effects only | Trace lesson creation, asset linking and video URL projection. | `READ` |
| `apps/study-server/tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py` | Multipart/upload-link/create cases only | Verify current create contract and use existing expectations during browser testing. | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Student `GET /api/v1/lessons/{lesson_id}/resources` entry only | Compare the live 200/empty response with the declared attachment projection and ownership rules. | `READ` |
| `rg --files apps/study-server/app/modules/student apps/study-server/tests/modules/student` | Lesson-resource endpoint source/test paths only | Locate the handler serving the empty Student resource list. | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/list_screen.md` | Route and screen ID for `/student/lessons/:lessonId/resources` only | Identify the leaf UI/API caller for the blank resource page. | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #26 `GET /api/v1/lessons/{lesson_id}/resources` entry only | Verify how API #26 should resolve attached UploadAssets for enrolled students. | `READ` |
| `apps/study-server/app/modules/student/api_26_lessons_resources/view.py` | Authentication, enrollment and response mapping only | Trace the 200 empty resource response to its source projection. | `READ` |
| `apps/study-server/app/modules/student/api_26_lessons_resources/query.py` | Lesson-resource SQL only | Check whether the query reads the same attachment links created by API #47. | `READ` |
| `apps/study-server/app/modules/student/api_26_lessons_resources/models.py` | Resource response fields only | Verify the visible Student resource fields. | `READ` |
| `apps/study-server/tests/modules/student/api_26_lessons_resources/test_lessons_resources.py` | Attachment join and empty/non-empty cases only | Confirm the missing link is covered by the current API regression suite. | `READ` |
| `rg --files apps/study-client/src/app/features/student` | ST-12 feature leaf filenames only | Locate the frontend caller and template for the blank attachment list. | `CHECKED_BY_TOOL` |
| `.agents/web-work/study/INDEX.md` | ST-12 lines for page and API ownership only | Confirm the screen's expected data source and API route. | `READ` |
| `.agents/server-study/apis/` | API #26/#12 resource entity contract pages only; search exact route or API IDs | Check whether Student lesson attachments can enter the existing resource-detail contract without inventing a new projection. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST12/pages/st12-page.ts` | Resource-list projection and selected-resource navigation only | Trace the blank page's data binding and route handoff. | `READ` |
| `apps/study-client/src/app/features/student/ST12/pages/st12-page.html` | Available/empty/error states only | Confirm whether an empty response is represented as an explicit state. | `READ` |
| `apps/study-client/src/app/features/student/ST12/pages/st12-page.spec.ts` | Available-list and empty-state assertions only | Identify regression coverage for the observed empty response. | `READ` |
| `apps/study-client/src/app/features/student/ST12/data-access/st12-resources.service.ts` | API #26 request and response mapping only | Verify the client consumes the current API projection as declared. | `READ` |
| `apps/study-client/src/app/features/student/ST12/data-access/st12-resources.service.spec.ts` | API #26 contract mapping only | Identify the service regression boundary. | `READ` |
| `rg --files apps/study-server/app/modules` | API #12 route-owner paths only | Locate the existing resource-detail route before assessing link compatibility. | `CHECKED_BY_TOOL` |
| `rg --files apps/study-server/app/modules/shared apps/study-server/tests/modules/shared` | API #12 source/test paths only | Locate the existing resource-detail route before assessing link compatibility. | `CHECKED_BY_TOOL` |
| `rg -n 'lesson_uploads|resources' apps/study-server/app/modules/mentor/api_47_mentor_lectures_create apps/study-server/app/modules/student/api_26_lessons_resources apps/study-server/app/modules/shared` | Existing attachment and resource table references only | Compare API #47's uploaded-asset relation with API #26/#12's resource relation. | `CHECKED_BY_TOOL` |
| `rg -n 'INSERT INTO resources|UPDATE resources|lesson_uploads' apps/study-server/app` | Existing resource writers and upload-link consumers only | Verify whether any current handler connects the Mentor UploadAsset link to the Student Resource entity. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/guest/api_12_resources_detail/{view,query,models,validate}.py` | Resource lookup, visibility and URL issuance only | Determine whether lesson_upload IDs can use the existing Student resource-detail handoff. | `READ` |
| `rg --files apps/study-server/tests/modules/guest` | API #12 focused test path only | Locate regression coverage for resource visibility and access. | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/guest/api_12_resources_detail/test_resources_detail.py` | Resource lookup and Student authorization cases only | Confirm the existing detail route only accepts `resources` IDs. | `READ` |
| `rg -n -C 3 'CREATE TABLE.*(resources|lesson_uploads|uploads)|lesson_uploads' apps/study-server infra/postgres` | DDL and existing `lesson_uploads` references | Locate resource/upload schema and note whether existing DDs explicitly govern the relation. | `CHECKED_BY_TOOL` |
| `rg --files apps/study-server/docs/dd` | API #12/#26/#47 DD leaf paths only | Locate current design decisions for Student resources and Mentor-uploaded lecture assets. | `CHECKED_BY_TOOL` |
| `apps/study-server/docs/dd/47_mentor_lectures_create/02_Overview.md` | Side effects and tables-write sections only | Check whether API #47's approved design permits creating `resources` rows. | `READ` |
| `apps/study-server/docs/dd/47_mentor_lectures_create/05_Data_Mapping.md` | Mutations M1–M4 and business invariants only | Verify the resource-write prohibition and asset-link intent. | `READ` |
| `apps/study-server/docs/dd/26_lessons_resources/02_Overview.md` | Source/status and resource projection only | Check whether API #26 accepts Mentor-uploaded UploadAssets as lesson resources. | `READ` |
| `apps/study-server/docs/dd/26_lessons_resources/05_Data_Mapping.md` | Resource query/data mapping only | Confirm which table and relation API #26 is designed to read. | `READ` |
| `apps/study-server/docs/dd/26_lessons_resources/04_Response.md` | Response schema only | Verify the declared response type and whether uploaded assets are part of it. | `READ` |
| `apps/study-server/docs/dd/26_lessons_resources/OPEN_QUESTIONS.md` | Q-26 response, cardinality, access and URL questions only | Check whether the upload/resource mismatch is an unresolved contract decision. | `READ` |
| `apps/study-server/docs/dd/12_resources_detail/02_Overview.md` | Privacy and route behavior only | Verify Student access rules for private Resource records. | `READ` |
| `apps/study-server/docs/dd/12_resources_detail/05_Data_Mapping.md` | Resource lookup/storage-signing mapping only | Determine whether the API #12 data source is compatible with UploadAsset records. | `READ` |
| `apps/study-server/docs/dd/12_resources_detail/01_Lich_su.md` | T041 decisions about Resource visibility/access only | Confirm whether the source implementation's PRIVATE signed-link behavior was explicitly approved. | `READ` |
| `apps/study-server/docs/dd/26_lessons_resources/01_Lich_su.md` | Decisions about response payload/resource relation only | Check whether a prior project decision resolved API #26's open resource contract. | `CHECKED_BY_TOOL` |
| `infra/postgres/study-server/study.sql` | `resources`, `uploads`, and `lesson_uploads` table definitions only | Confirm supported columns, nullability, and foreign keys for existing entities. | `READ` |
| `docs/lists/list_api.md` | API #12 and #26 rows only | Recheck the canonical catalog's response and actor statements against the current source/DD. | `READ` |
| `docs/diagrams/AC_UNICA/00_AC_API_INDEX.md` and `docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio` | First expected-path lookup | These expected root docs paths are absent; resolve actual locations through the Study Server docs tree. | `CHECKED_BY_TOOL` |
| `apps/study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md` | AC-15 endpoint mapping only | Verify which API the Student learning use case assigns to resource display. | `READ` |
| `apps/study-server/docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio` | AC-15 resource branch/sequence only | Determine whether the use case names UploadAsset or only generic lesson resources. | `READ` |
| `rg --files apps/study-server/docs/diagrams/AC_UNICA` | AC-15 diagram and index paths only | Confirm exact diagram location and filenames before targeted read. | `CHECKED_BY_TOOL` |
| `uv run pytest -q tests/modules/student/api_26_lessons_resources/test_lessons_resources.py tests/modules/guest/api_12_resources_detail/test_resources_detail.py` (cwd `apps/study-server`) | Focused Student resource-list and resource-detail regressions after reproducing the uploaded-asset gap. | `CHECKED_BY_TOOL` |
| `Firefox 164 / agent-browser ST-12 at 390x844` | Visually verify the local resource empty state and viewport fit after upload/create. | `CHECKED_BY_TOOL` |
| `docker inspect --format '{{index .Config.Labels "com.docker.compose.project.config_files"}}' study-audit-20261219-study-server-1` | Exact Compose file list for the disposable test project before cleanup. | `CHECKED_BY_TOOL` |
| `find /tmp/study-audit-20261219.4lbAfj -maxdepth 3 -type f -printf '%P\n'` | Temporary file names only; select the exact env-file path without reading values. | `CHECKED_BY_TOOL` |
| `agent-browser --engine firefox --session study-production-audit-current-278c27732c4c close` | Close this audit's Firefox session before deleting its temporary browser binary. | `CHECKED_BY_TOOL` |
| `docker volume ls --filter label=com.docker.compose.project=study-audit-20261219 --format '{{.Name}}'` | Confirm exact disposable database/object-storage volume names before removal. | `CHECKED_BY_TOOL` |
| `docker compose -p study-audit-20261219 --env-file /tmp/study-audit-20261219.4lbAfj/.env -f infra/docker/study-server/compose.yaml -f /tmp/study-audit-20261219.4lbAfj/compose.local-storage.yaml -f /tmp/study-audit-20261219.4lbAfj/study-server-image-override.yaml down --remove-orphans` | Stop and remove only this audit's loopback test containers/network after evidence is recorded. | `CHECKED_BY_TOOL` |
| `docker image inspect study-server:audit-20261219 study-web:audit-20261219 --format '{{.RepoTags}}'` | Confirm only the two unique test image tags before removing them. | `CHECKED_BY_TOOL` |
| `docker volume rm study-audit-20261219_study_local_object_data study-audit-20261219_study_postgres_data` | Remove only the two volumes labelled with the disposable audit project. | `CHECKED_BY_TOOL` |
| `docker image rm study-server:audit-20261219 study-web:audit-20261219` | Remove only the two uniquely tagged test images after their containers were removed. | `CHECKED_BY_TOOL` |
| `rm -r -- /tmp/study-audit-20261219.4lbAfj` | Remove only this audit's temporary secrets, uploaded fixture, screenshot and Firefox installation after stopping its session/stack. | `CHECKED_BY_TOOL` |
| `docker ps -a --filter label=com.docker.compose.project=study-audit-20261219 --format '{{.Names}}'` | Confirm no audit containers remain. | `CHECKED_BY_TOOL` |
| `docker volume ls --filter label=com.docker.compose.project=study-audit-20261219 --format '{{.Name}}'` | Confirm no audit volumes remain. | `CHECKED_BY_TOOL` |
| `test ! -e /tmp/study-audit-20261219.4lbAfj` | Confirm temporary secrets, fixture and Firefox installation were removed. | `CHECKED_BY_TOOL` |
| `docker inspect --format '{{.State.Status}} {{.Config.Image}}' study-server-rustfs-1` | Confirm the pre-existing shared RustFS container was not stopped or removed. | `CHECKED_BY_TOOL` |
| `git diff --check && git status --short` | Verify whitespace and enumerate final workspace changes while preserving existing untracked work. | `CHECKED_BY_TOOL` |
| `ss -ltnp` filtered to Study Web/API/AI, Ollama and Judge0 candidate ports | Current listeners only; do not start or change services. | `CHECKED_BY_TOOL` |
| `docker ps --format '{{.Names}} {{.Image}} {{.Ports}}'` filtered to Study/AI/Judge0 | Current container state only; determine whether any existing local runner can be tested without starting one. | `CHECKED_BY_TOOL` |
| `git diff --stat && git diff -- .agents/target.md apps/study-client/angular.json apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css apps/study-client/src/app/layouts/student/student-layout.ts apps/study-client/src/app/shared/ui/public-site-layout.css apps/study-server/pyproject.toml apps/study-server/uv.lock` | Review source/task-tracker edits made in this audit and preserve pre-existing worktree changes. | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #12 resource visibility/URL policy section only | Verify the supported behavior for opening an item selected in ST-12. | `READ` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Allowed repair scope and preserve constraints | Required immediately before any UI source edit. | `READ` |
| `./.agents/skills/impeccable/scripts/impeccable audit --help` | CLI target/scope options | Run the requested Impeccable code audit against the full Study client. | `CHECKED_BY_TOOL` |
| `./.agents/skills/impeccable/scripts/impeccable detect --json apps/study-client/src` | Active Angular source static scan | Separate runnable UI source from DD/`screen_stitch` HTML and list source-only detector findings. | `CHECKED_BY_TOOL` |
| `./.agents/skills/impeccable/scripts/impeccable detect http://127.0.0.1:14200/ --viewport 390x844` | Running responsive landing page scan | Inspect live rendered Study at mobile width for actionable visual findings. | `CHECKED_BY_TOOL` |
| `./.agents/skills/impeccable/scripts/impeccable detect apps/study-client` | Full client tree detector result | Record broad scan coverage and exclude non-runtime design prototypes from production fixes. | `CHECKED_BY_TOOL` |
| `rg -n '#cbcfd6|gray-on-color|linear-gradient' apps/study-client/src` | Exact source values and gradient surfaces | Locate Impeccable's two live low-contrast surface findings before reviewing the owning design system. | `CHECKED_BY_TOOL` |
| `rg --files apps/study-client/src/app/layouts` | Shared and Guest shell file paths | Locate the component that owns the rendered public footer. | `CHECKED_BY_TOOL` |
| `rg -n 'footer|contentinfo|study-muted|study-secondary' apps/study-client/src/app/layouts apps/study-client/src/shared-design.css apps/study-client/src/guest-design-system.css` | Footer markup and role token selector references | Trace the live gray footer headings to their exact semantic token before correction. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/study-design-system.css` | Footer-related semantic tokens and contrast values | Use the canonical palette for any focused contrast correction. | `PARTIAL` |
| `apps/study-client/src/shared-design.css` | Shared public surface tokens and footer styles | Identify Shared footer token ownership. | `PARTIAL` |
| `apps/study-client/src/guest-design-system.css` | Guest public surface tokens and footer styles | Identify Guest footer token ownership. | `PARTIAL` |
| `apps/study-client/src/app/layouts/guest/guest-layout.html` | Shared public shell and footer markup | Identify the source element matched by the rendered Impeccable finding. | `SKIPPED` |
| `apps/study-client/src/app/layouts/guest/guest-layout.css` | Shared public shell and footer component styles | Confirm ownership before changing the gray footer heading color. | `SKIPPED` |
| `apps/study-client/src/app/layouts/guest/guest-layout.ts` | Layout component style/template wiring | Confirm which stylesheet controls SH-01 and Guest footer rendering. | `SKIPPED` |
| `rg -n 'site-footer|public-site|site-layout|contentinfo|footer.*h2|h2.*footer' apps/study-client/src/app` | Public-shell/footer ownership across active components | Locate the actual route-level footer component and style selector. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | Public header, main region, footer markup | Confirm the two live findings map to the same shared footer headings. | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Footer heading, background, focus and responsive rules (especially lines 233–350) | Trace exact `color` value and choose smallest shared fix. | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | Component declaration and scoped stylesheet | Confirm shared source/behavior ownership. | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.spec.ts` | Footer markup and animation tests | Preserve existing footer links and load animation semantics while fixing contrast. | `SKIPPED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Landing hero paragraph and semantic class | Identify the exact one-line widow text without changing factual copy. | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | SH-01 heading copy and responsive layout | Scope line balancing to the actual landing description if no shared style already owns it. | `READ` |
| `rg -n 'sh01-heading__copy|text-wrap' apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css apps/study-client/src/styles.css` | Existing page/global wrapping rules | Avoid duplicating an existing copy-layout rule. | `CHECKED_BY_TOOL` |
| `apps/study-client/src/guest-design-system.css` | `.hero-intro` wrapping rule and role-specific responsive presentation | Consider a Firefox-supported text-wrap rule for the measured 390px orphan line. | `PARTIAL` |
| `.agents/web-study/design.md` | Canonical Study design tokens and accessibility floor | Preserve the shared Study world while correcting the verified live surface issue. | `READ` |
| `.agents/web-work/study/shared-design.md` | Shared public shell and footer composition | Trace the active root/footer ownership of the detector finding. | `READ` |
| `apps/ai-server/pyproject.toml` | Test dependencies and project commands | Select authoritative AI Server suite invocation. | `SKIPPED` |
| `apps/ai-server/app/api/v1.py` | Current chat/code routes | Confirm mounted Sowi and runner APIs. | `READ` |
| `apps/ai-server/tests/test_sowi.py` | Chat tests and provider fixtures | Confirm AI test isolation/coverage. | `READ` |
| `uv run python -m unittest discover -s tests -p 'test_*.py'` (cwd `apps/ai-server`) | Full AI server test result | User requested testing Sowi and code-runner contracts. | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-17/firefox-any-site.md` | Firefox version/path/session results | Carry forward Firefox execution evidence and recheck binary availability. | `READ` |
| `agent-browser skills get dogfood --ref templates/dogfood-report-template.md` | Report fields and evidence format | Use the requested browser skill's reproducible issue report. | `SKIPPED` |
| `/tmp/agent-browser-firefox-162/firefox/firefox` | Executable presence and version only | Check the previously verified compatible Firefox path before obtaining another browser build. | `CHECKED_BY_TOOL` |
| Firefox GET `http://study.s2w.click/`, `/courses`, and `/courses/search?q=accessibility` | Public deployed shell and public GET-only route behavior | Compare current deployed public rendering with local source without submitting forms or opening an authenticated session. | `CHECKED_BY_TOOL` |
| Firefox GET `https://study.s2w.click/` | HTTPS availability/redirect only | Verify whether the currently documented HTTP deployment has TLS; do not bypass certificate checks. | `CHECKED_BY_TOOL` |
| `curl -I --connect-timeout 3 --max-time 8 http://study.s2w.click/` and `https://study.s2w.click/` | Read-only status/connection probe only | Recheck whether production public routes are reachable in this continuation. | `CHECKED_BY_TOOL` |
| Firefox network log for the public production pages | Request host, scheme, method and status only | Distinguish rendered live API availability from local or source-only evidence. | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-18/docker-production-stack.md` | Exact disposable stack scope, verification and cleanup evidence | Reuse the current isolated Study runtime path if it does not touch production/shared data. | `READ` |
| `infra/docker/study-server/README.md` | Local isolated Study PostgreSQL/API startup and cleanup only | Determine whether authenticated browser flows can run against a disposable local DB. | `READ` |
| `rg --files infra/docker/study-server` | Compose, env example, and local runtime file inventory | Resolve the canonical stack paths before inspecting service/volume config. | `CHECKED_BY_TOOL` |
| `rg --files infra/postgres/study-server` | Bootstrap, migration, and seed inventory | Identify current schema sources for a new disposable database. | `CHECKED_BY_TOOL` |
| `infra/docker/study-server/compose.yaml` | Service names, bind ports, volumes and network isolation | Confirm startup cannot re-use existing or production data. | `READ` |
| `infra/docker/study-server/.env.example` | Variable names and local-only defaults; do not print secret-looking values | Prepare a loopback-only API configuration for the disposable stack. | `CHECKED_BY_TOOL` |
| `infra/postgres/study-server/study.sql` | Table/schema definitions required by current API routes | Verify the isolated DB bootstrap is current before applying it to a new test volume. | `CHECKED_BY_TOOL` |
| `infra/postgres/study-server/init/00-create-app-role.sh` | App role creation and secret mount handling | Verify how the new DB role is initialized in the isolated stack. | `READ` |
| `infra/postgres/study-server/init/30-grant-app-role.sh` | App schema/table/sequence privileges | Verify the API DB role receives the runtime grants. | `READ` |
| `infra/docker/study-server/compose.local-storage.yaml` | Local RustFS service, port mapping and volume names | Determine whether uploads can be tested with a new isolated object-storage volume. | `READ` |
| `apps/study-server/README.md` | Object-storage local setup section only | Verify the supported bucket, credentials and public base URL for lesson-media upload. | `READ` |
| `apps/study-server/scripts/bootstrap_admin.py` | Error handling and account transaction only | Diagnose why the isolated first Admin seed rolled back without exposing credentials. | `READ` |
| `apps/study-server/scripts/create_admin.py` | `prepare_admin_account` validation rules only | Check the generated local QA password/account fields against the supported Admin bootstrap rules. | `CHECKED_BY_TOOL` |
| `apps/study-server/app/main.py` | Health readiness route only | Confirm the API can be smoke tested with only PostgreSQL and does not depend on AI readiness. | `READ` |
| `infra/docker/study-server/.env.example` | Variable names only; do not print values | Prepare a loopback-only API configuration for the disposable stack. | `CHECKED_BY_TOOL` |
| `infra/postgres/study-server/study.sql` | Resource/upload table definitions only | Verify the isolated DB bootstrap for this contract investigation. | `READ` |
| `ss -ltnp` | Study web/API/AI candidate ports only | Reuse current local QA services safely; do not infer runtime from historical logs. | `CHECKED_BY_TOOL` |
| `docker ps --format '{{.Names}}\t{{.Ports}}'` | Running Study/AI/local-storage container names and ports | Identify an existing local test stack without changing containers or volumes. | `CHECKED_BY_TOOL` |
| `agent-browser session id --scope worktree --prefix study-production-audit` | Dedicated session name | Keep Firefox isolated from the user's and prior sessions. | `CHECKED_BY_TOOL` |
| `agent-browser` Firefox route census over active rows in `apps/study-client/docs/list_screen.md` | Direct-entry render, expected screen ID, main content, viewport overflow and browser exceptions for each current route | Exercise every active documented Study screen in the requested Firefox engine; save a compact machine-readable report in `/tmp`. | `CHECKED_BY_TOOL` |
| `/home/daovanhung/.codex/skills/agent-browser/SKILL.md` | Toàn bộ browser CLI entry and workflow routing | Use requested browser tool and determine Firefox workflow. | `READ_FROM_CONTEXT` |
| `agent-browser skills get core` | Firefox engine, sessions, waits, snapshots and verification | Use isolated Firefox browser session safely. | `CHECKED_BY_TOOL` |
| `agent-browser skills get core --ref references/commands.md` | Firefox flags, viewport, a11y and command limitations | Plan required Firefox actions and distinguish CDP-only checks. | `CHECKED_BY_TOOL` |
| `agent-browser skills get dogfood` | Full exploratory QA workflow | Test all user-visible Study routes/flows with repro evidence. | `CHECKED_BY_TOOL` |
| `agent-browser skills get dogfood --ref references/issue-taxonomy.md` | Severity and exploration checklist | Triage observed defects and cover required interaction states. | `CHECKED_BY_TOOL` |
| `.agents/web-work/study/AGENTS.md` | Source-layer edit constraints for Angular screens | Required before UI source edits. | `READ` |
| `.agents/web-work/study/INDEX.md` | All active screen/API entries needed for all-screen audit | Enumerate every Study screen and route from the routed index. | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Fix workflow, DD preflight and verification | Follow required Study Web screen workflow for fixes. | `READ` |
| `.agents/web-study/design.md` | Current design tokens, role shells, responsive/accessibility rules | Preserve the current Study visual system while fixing defects. | `READ` |
| `.agents/web-work/study/shared-design.md` | Study-specific shared components and layout ownership | Identify shared root causes before local UI edits. | `READ` |
| `.agents/web-study/frontend-rules.md` | Layer ownership and Angular source constraints | Apply UI changes in the correct feature/shared layer. | `READ` |
| `.agents/server-study/AGENTS.md` | API/module/query/test edit rules | Required before Study Server changes. | `READ` |
| `.agents/server-study/tests.md` | Full and focused server test commands | Select required Study API verification. | `READ` |
| `.agents/server-ai/tests.md` | Full and focused AI test commands | Select required chat/code runner verification. | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Current route/API IDs and status for referenced Study flows | Compare client callers to current server surface without inventing contracts. | `SKIPPED` |
| `.agents/server-ai/AGENTS.md` | API/service/test edit rules | Required before AI Server changes. | `READ` |
| `.agents/server-ai/tests.md` | AI API/service test commands | Select required Sowi/code-runner verification. | `READ` |
| `.agents/server-ai/apis/chat.md` | Study-used Sowi chat route and wiring | Verify the UI chat path and supported response behavior. | `PARTIAL` |
| `.agents/server-ai/apis/code-runner.md` | Study-used code runner route and wiring | Verify the in-product code run path and its actual boundary. | `PARTIAL` |
| `.agents/project/architecture.md` | Study Web/Study Server/AI deployables and ownership only | Ground cross-app testing and prevent claims beyond local source. | `READ` |
| `.agents/project/dependencies.md` | Study Web/API/AI dependency paths only | Map the real end-to-end paths to exercise. | `READ` |
| `.agents/project/contracts.md` | Study/API/AI entries only | Preserve current supported contracts and label missing contracts. | `READ` |

## LEAF_TARGET_PLAN

- Resolve the two measured SH-01 mobile presentation findings and the ME-02 first-lesson handoff, with source-backed regressions.
- Move duplicate Admin and Student global CSS out of the eager bundle, then test route-loaded styles in Firefox and rebuild against the configured budgets.
- Run complete Web, Study Server and AI Server suites; run all-route axe/reflow and Impeccable checks.
- Exercise all active Study route entries in isolated Firefox. Verify functional flows supported by current local services and label API/DB-dependent flows that cannot run.
- Recheck previous grading, legacy data, lesson media/storage, and runner blockers without inventing contracts. Public production URLs may receive read-only GET checks; do not authenticate, mutate data, or deploy.

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 4` (bỏ self-match, đọc ba log lịch sử)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-17/finish-study.md`
    - carry_forward: `Study Web/Study Server/AI suites and local Firefox role journeys passed in that run; all-screen UX was 90%. Remaining findings included bundle/style budget warnings, a legacy completed enrollment showing ACTIVE, lesson media/storage configuration, and the unimplementable grading E2E without an assignment-authoring contract. Reverify current source and environment.`
  - path: `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md`
    - carry_forward: `Keep Course review distinct from Content/Lesson review; the course queue fix was tested but authenticated browser verification was incomplete in that run.`
  - path: `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`
    - carry_forward: `This flow remained IN_PROGRESS; current ME-02/ME-04 source must be rechecked before relying on the planned first-lecture handoff.`
- shortage: `none` (three prior logs selected after skipping the active self-match)

## EXPECTED_BEHAVIOR

- Requirement: rà soát và sửa lỗi UI, UX, logic trong Study; kiểm thử chức năng và luồng chức năng bằng Firefox.
- Canonical contract/approved DD: source and Study design are authoritative; user confirmed “Giữ brand hiện tại; sửa cục bộ và đổi bố cục khi lỗi UX cần thiết.”
- Runtime boundary: user requested a production-ready audit, not deployment or production-data mutation. Keep findings from local code/tests/browser distinct from production verification.

## TARGET_UPDATES

- Close and remove targets 1–4 after recording current source and passing regression evidence: API #46 excludes `DELETED` from page/count, ME-02 links directly to ME-04, and the isolated Firefox flow uploaded a PDF, created and approved a lesson, enrolled a Student, and opened the lesson.
- Close and remove target 6 after the local Firefox Sowi run completed two turns against the local Ollama readiness endpoint.
- Keep targets 5 and 9 open: the runner was not launched, and assignment authoring is still absent from the supported Mentor contract.
- Keep target 10 at 95%; the all-route audit, actionable UI/performance fixes, and available local role flow are verified, while Student attachment delivery, grading authoring, and production runtime remain unresolved.

## CURRENT_BEHAVIOR

- Scope: the active inventory has 81 screen IDs; checkout/payment screens are retired and readiness routes are not mounted. The Firefox census covered 82 URL entries (81 active IDs with route/query variants), with expected auth gates/API retry states, zero unexpected screen IDs, zero horizontal overflow and zero browser errors. Three Guest detail tabs could not leave the seeded retry state because Study API was unavailable.
- Impeccable: the 390px rendered SH-01 scan is clean after repair. The source scan reports only two `overused-font` advisories for Inter, required by the canonical Study design guide. Browser review confirmed SH-01 text wrapping is balanced, footer headings render white, and `scrollWidth` equals the 390px viewport.
- Performance: production CSS previously duplicated Admin styles in the eager style list while also loading `admin.css` from `AdminLayout`; Student workspace CSS was also eager. The style entries are now route-loaded. Production initial bundle is 488.56 kB raw / 113.17 kB estimated transfer, below the 500 kB initial warning budget; `admin.css` and `student.css` are separate route-loaded outputs. The build still emits `anyComponentStyle` warnings for multiple existing feature styles, none above the 9 kB error threshold.
- Runnable suites: Study Web `npm test` passed 123 files / 665 tests after the latest changes; focused ME-02 run passed 9 tests. Study Server full suite passed 1742 tests and focused API #46 suite passed 32; AI Server suite passed 13. One upstream Starlette/httpx TestClient deprecation warning remains.
- Accessibility: `npm run audit:a11y` passed 87/87 route variants and 83/83 screen IDs, with zero axe violations and zero route/responsive blockers.
- Runtime wiring: unauthenticated route census and role CSS check used local Web `http://127.0.0.1:14200/` with Firefox 162. A separate disposable Compose stack used loopback API/Web/RustFS ports `31303/38081/39000` and unique Study images/volumes; all services reported healthy and migrations completed through `20261217_06`. Firefox 164 via agent-browser session `study-production-audit-current-278c27732c4c` completed Admin/Mentor/Student flows.
- Integration flow: on the disposable stack, Admin created a Mentor; Mentor created a course, uploaded a valid PDF, created a lesson and submitted the course; Admin approved the course and its pending lesson content; Student signup/login, discovery, enrollment, lesson start/detail and resource route completed. Email verification was not triggered. The resource page received HTTP 200 with `resources: []` even though Mentor/Admin detail showed the attached PDF. After verification, the audit's Firefox session, containers, network, exact DB/object-storage volumes, unique images, temporary fixture, screenshot and generated secrets were removed; the pre-existing shared RustFS container remained running.
- Contract discrepancy: AC-15 says Student must see lesson content, resources and next navigation; it routes resource display through API #26. The catalog still declares `ApiEnvelope<Lesson>` and the API #26 DD is Draft with response/cardinality/access/visibility/URL questions open, while current source adds `resources[]` from the `resources` table. Firefox shows `resources: []` after Mentor upload because #47 writes UploadAssets to `lesson_uploads`. API #47 DD M4 explicitly says not to create Resource rows, so linking the two requires an owner-approved contract change. No `INSERT/UPDATE resources` writer exists in current Study Server app source.
- Runtime limits: after cleanup, a current listener/container check found only local Ollama on `127.0.0.1:11434` and the pre-existing RustFS container; no Study Web/API, AI Server or Judge0 service is running. The code runner remains untested in browser. No production API, database, deployment, or storage credentials were used.
- Production reachability: the documented deployed public host `study.s2w.click` refused connections on both HTTP/80 and HTTPS/443 in Firefox/curl. No production page/API content was loaded, and no authenticated or mutating request was made.

## SOURCE_TRACE

| Flow | Current source trace | Verification |
|---|---|---|
| Mentor creates Course then adds first Lesson | ME-02 calls API #107, validates a DRAFT response, then routes its CTA to `/mentor/courses/:courseId/lectures/new`; ME-04 uploads through #34 and creates/links the lesson through #47. | ME-02 focused tests pass; Firefox 164 uploaded a PDF and created the lesson on the isolated Study stack. |
| Mentor upload/create → Admin review → Student learning | API #47 writes `lesson_uploads`; Admin #119/#120 and Content review expose and approve the course/lesson; Student enrolls and opens the published lesson. | Firefox 164 completed these steps. Mentor/Admin detail showed the PDF, while Student API #26 returned an empty resource list. |
| Student lesson resources | ST-12 validates #26 `resources[]` and routes selected resource IDs through GS-07/#12. #26 and #12 read the `resources` table; #47 links `UploadAsset` rows through `lesson_uploads`. | The test flow reproduced the gap: `200 resources: []` and `0 tài liệu` after a successful upload/create. No source writer bridges the entities. |
| AC-15 resource acceptance | Use-case index/diagram says Student sees lesson content, resources and next navigation; catalog API #26 response remains `ApiEnvelope<Lesson>`. | Confirms the Student-facing outcome, but does not define the resource row source, visibility, signing, or relation to #47 UploadAssets. |
| Mentor Course list | API #46 query filters `c.status IS DISTINCT FROM 'DELETED'` in both paged and count queries; its tests assert the predicates. | API #46 suite: 32 passed. |
| Role CSS delivery | `AdminLayout` loads `admin.css`; the build had also placed its component CSS eagerly. The Student shell now loads a dedicated `student.css`; both outputs are excluded from the initial CSS entry. | Firefox confirmed 200-loaded route styles, no role-style leak on `/`, no viewport overflow, and no browser exceptions. Production initial bundle is below budget. |
| Public landing/footer | SH-01 hero paragraph uses balanced wrapping; shared footer section headings use the foreground token on the navy gradient. | Firefox 162 at 390px and Impeccable rendered detector. |
| Sowi | Study Web `/sowi-api/chat/stream` proxies to AI Server; local Ollama readiness is available. | Firefox completed a normal prompt and a constrained second turn that returned `OK`. |
| Documented production host | `.agents/project/architecture.md` records Study Web/API HTTP hosts; current read-only probes to the Study Web host on ports 80/443 both returned connection refused. | `DECLARED_NOT_RUNNABLE` | No production route/API acceptance is claimed; no production state was read or changed. |

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| SH-01 hero paragraph orphaned its final word at 390px | Firefox screenshot and Impeccable rendered detector showed an unbalanced one-word final line; source paragraph is the measured node. | `FIXED_AND_VERIFIED` | Scoped `text-wrap: balance` keeps the existing copy intact; no horizontal overflow. |
| Shared footer headings were gray on a navy gradient | Firefox computed gray text and Impeccable flagged both footer headings. | `FIXED_AND_VERIFIED` | Use the canonical foreground token; Firefox computes white and rendered detector returns no finding. This was a token mismatch, not a measured WCAG failure. |
| ME-02 post-create action opened Course detail instead of Lesson creation | Current route table mounts ME-04 at `/mentor/courses/:courseId/lectures/new`; the old CTA went to `/mentor/courses/:courseId`. | `FIXED_AND_VERIFIED` | CTA now names and opens first-lesson creation; regression asserts the generated Course ID route. |
| Production initial CSS duplicated role CSS | `angular.json` eagerly listed Admin page styles already included in route-loaded `admin.css`; Student workspace was also eager. | `FIXED_AND_VERIFIED` | Admin styles use existing shell loader; Student styles now have a matching route loader. Initial bundle dropped from 733.79 kB to 488.56 kB raw and is below the configured 500 kB budget. Existing component-style warnings remain below error thresholds. |
| Live Study API/database and authenticated role journeys | Dev proxy returned `ECONNREFUSED 127.0.0.1:3003`; local Firefox routes show login gates and Guest retry states. | `DECLARED_NOT_RUNNABLE` | Unit/API suites and mocked route audit pass, but no live data, DB schema, authenticated Student/Mentor/Admin action or production behavior is claimed. |
| Mentor assignment grading end-to-end | Existing #54–#57 APIs review/grade submissions, but current Mentor authoring path gates create/edit and API #50 creates generic Content; no supported assignment-authoring contract creates a valid submission. | `SOURCE_REQUIRED` | Do not invent endpoint, fields, migration or seed; target 9 remains open. |
| Lesson PDF upload, lesson creation, course/content approval, and Student enrollment | A dedicated local DB/API/Web/RustFS runtime completed the supported flow with synthetic data; Mentor/Admin details showed the uploaded PDF. | `VERIFIED` | Target 4 is complete for the supported upload/create workflow. Video playback and production storage remain unverified. |
| Student access to Mentor-uploaded lesson attachments | API #47 DD M4 says “Do not create resource rows”; API #26 DD is Draft and leaves response type, cardinality, entitlement, visibility and URL/signing open. Runtime #47 writes `lesson_uploads`; #26/#12 query `resources`; Firefox confirms ST-12 gets an empty array. | `SOURCE_REQUIRED` | A Student-facing bridge would override/extend current design decisions. Await the product/API owner choice before changing contract or implementation. |
| AC-15 expected resources versus API #26 payload | AC-15 postcondition requires resources to display; catalog declares `ApiEnvelope<Lesson>`; current API #26 adds `resources[]`, but DD Q-26-01..05 remains open. | `SOURCE_REQUIRED` | Source evidence confirms a product outcome but not the data/access contract. The user must choose whether to revise the API/DD or keep the model split. |
| Code runner / Judge0 | The requested route can be reviewed statically and by tests, but the isolated runner stack was not available and repository guidance forbids starting privileged Judge0 here. | `DECLARED_NOT_RUNNABLE` | No claim that C/C++/Python execution works in the browser; target 5 remains open. |
| Production signing key configuration | `app/core/config.py` falls back to key constants in `app/core/constants.py`; no production environment override or key rotation was verified. Secret values were not printed. | `SOURCE_BACKED` | Production key provisioning/rotation must be confirmed before release; this audit did not change deployment secrets. |
| Deployed Study Web reachability | Firefox to `http://study.s2w.click/` failed `ERR_CONNECTION_REFUSED`; curl to both HTTP and HTTPS returned connection refused on 80/443. | `DECLARED_NOT_RUNNABLE` | Could not perform production route/API testing; a reachable host/network window is required. |

## CHANGES

- `apps/study-client/src/app/shared/ui/public-site-layout.css`: use foreground token for the shared navy footer headings.
- `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css`: balance the landing description at narrow widths.
- `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` and `.spec.ts`: route the post-create CTA to ME-04 and assert it.
- `apps/study-client/angular.json`: remove duplicate eager Admin CSS; emit the Student workspace CSS as a non-injected route bundle.
- `apps/study-client/src/app/layouts/student/student-layout.ts`: load and remove `student.css` with the Student shell lifecycle.
- `apps/study-server/pyproject.toml` and `uv.lock`: move existing `httpx` from dev-only to runtime dependencies because a production image using `uv sync --no-dev` failed to import a runtime module dependency.
- CONTEXT_UPDATES: none; no context registry changed.
- Assumptions: preserve the current Study brand; local code changes and isolated tests are authorized. Production deployment/data mutation, secret rotation, external email dispatch, and privileged Judge0 startup were not authorized.
- Closed tracker operations: targets 1, 2, 3, 4 and 6, with source/test/browser evidence above. Target 10 remains at 95% because Student attachment delivery, grading authoring, runner execution, and production reachability remain unresolved.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm test -- --include=src/app/features/mentor/ME02/pages/me02-page.spec.ts` (Study client) | 1 file, 9 tests passed | `PASS` |
| `npm test` (Study client, after final source/config edits) | 123 files, 665 tests passed | `PASS` |
| `npm run build -- --output-path=/tmp/study-production-audit/client-build-student` | Build succeeded; initial 488.56 kB raw / 113.17 kB transfer, below 500 kB budget. Existing `anyComponentStyle` warnings remain; none crosses the 9 kB error threshold. | `PASS_WITH_WARNINGS` |
| `npm run audit:a11y` (Study client) | 87/87 route variants, 83/83 screen IDs, zero axe violations, zero route/responsive blockers | `PASS` |
| `uv run pytest -q` (cwd `apps/study-server`) | 1742 passed; one upstream Starlette/httpx TestClient deprecation warning | `PASS_WITH_WARNING` |
| `uv run pytest -q tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` (cwd `apps/study-server`) | 32 passed; same upstream deprecation warning | `PASS_WITH_WARNING` |
| `uv run python -m unittest discover -s tests -p 'test_*.py'` (cwd `apps/ai-server`) | 13 passed | `PASS` |
| Firefox 162 via agent-browser: all active inventory route entries | 82 URL entries / 81 active screen IDs; 0 unexpected IDs, 0 overflow, 0 browser exceptions. Protected routes displayed expected unauthenticated gates; three Guest detail-tab variants remained in API retry states. | `PASS_WITH_RUNTIME_LIMITS` |
| Firefox 162: `/student/courses`, `/admin`, `/` after route-CSS split | Student/admin CSS requests returned 200 only in their route shells; root has neither role stylesheet; width/scrollWidth 390/390; no browser exceptions. | `PASS` |
| Firefox/curl read-only probes to documented production web host | HTTP and HTTPS both refused the connection; no page response or API data was received. | `BLOCKED_BY_UNREACHABLE_HOST` |
| `./.agents/skills/impeccable/scripts/impeccable detect http://127.0.0.1:14200/ --viewport 390x844` | Zero rendered anti-patterns/advisories on SH-01; source scan has only the two canonical Inter advisories. | `PASS_WITH_CANONICAL_ADVISORIES` |
| Firefox 162: local Sowi two-turn browser flow | AI `/health/ready` 200; chat stream 200; second constrained turn returned exactly `OK`. | `PASS_LOCAL_ONLY` |
| `uv lock --check && uv run pytest -q` (cwd `apps/study-server`) | After promoting the existing `httpx` runtime dependency, the lock check passed and the full Study Server suite passed 1742 tests; one Starlette/httpx TestClient deprecation warning. | `PASS_WITH_WARNING` |
| Isolated Compose startup: Study Postgres, RustFS, API/worker and Web | All five dedicated services reported healthy; disposable DB migrated through `20261217_06`; API image imported runtime `httpx`. | `PASS_LOCAL_ONLY` |
| Firefox 164 / agent-browser Admin → Mentor → Student flow | Admin created Mentor; Mentor created Course, uploaded PDF and created Lesson; Admin approved Course and pending lesson content; Student signup/login, discovery, enrollment, lesson start/detail and resource route completed. | `PASS_LOCAL_ONLY_WITH_ATTACHMENT_GAP` |
| Firefox 164 / Student lesson-resource route after upload | API #26 returned HTTP 200 with `resources: []`; ST-12 displayed `0 tài liệu` and its explicit empty state although Mentor/Admin detail showed the uploaded PDF. | `SOURCE_REQUIRED` |
| `uv run pytest -q tests/modules/student/api_26_lessons_resources/test_lessons_resources.py tests/modules/guest/api_12_resources_detail/test_resources_detail.py` | 29 focused tests passed; one upstream Starlette/httpx TestClient deprecation warning. | `PASS_WITH_WARNING` |
| Firefox 164 / agent-browser ST-12 at 390x844 | Reviewed screenshot shows the explicit no-resources message; `emptyStateVisible=true`, viewport and document widths are both 390px. | `PASS_LOCAL_ONLY` |
| `curl -I --connect-timeout 3 --max-time 8 http://study.s2w.click/` and `https://study.s2w.click/` | Recheck in the continuation still failed to connect to ports 80 and 443; no public response/content returned. | `BLOCKED_BY_UNREACHABLE_HOST` |
| Local listener/container recheck after isolated stack cleanup | Ollama alone listens on loopback `11434`; `study-server-rustfs-1` is the only matching container. No current Study API/Web/AI Server/Judge0 service is available to test. | `DECLARED_NOT_RUNNABLE` |
| Disposable runtime cleanup | No containers/volumes remain for `study-audit-20261219`, unique audit image tags and `/tmp/study-audit-20261219.4lbAfj` were removed; pre-existing `study-server-rustfs-1` remains running. `git diff --check` passed. | `PASS` |

## HANDOFF

- Remaining blockers: the documented production Web host refused HTTP/HTTPS; current APIs do not connect Mentor-uploaded lesson assets to the Student Resource detail flow; no supported assignment-authoring path exists for grading E2E; runner/Judge0 was not started; production signing-key override is unverified; existing component-style build warnings remain.
- Handoff status: source/unit/API suites, all-route accessibility, local Sowi and isolated Firefox Admin/Mentor/Student approval/enrollment flow are verified. The reproduced Student attachment gap remains `SOURCE_REQUIRED` because #12/#26 support the separate `resources` entity only. Production deployment/database behavior, video playback, code execution, and production key configuration remain unverified. The goal is blocked pending the user’s choice to change the Student attachment contract; the production host and live runner are also unavailable.
