---
task_id: "2026-12-14-topcv-it-course-categories"
date: "2026-12-14"
primary_task_type: "coding"
secondary_task_types: ["test", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web ↔ Study Server course/category contracts #5–#8, #20, #46, #73–#75, #104, #114, #117; shared PostgreSQL categories/courses schema"]
status: "DONE_WITH_LIMITATION"
---

# Worklog: TopCV IT course categories across Study Web

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied Study2Work router | Task classification, read-set, scope and safety rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Global context and worklog/target rules | Required global agent controls | `READ` |
| `.agents/context-map.md` | Scope graph for Study Web and Study Server | Route cross-scope dependencies | `READ` |
| `.agents/context-manifest.json` | Scope/workflow registry | Confirm registered Study Web workflow | `READ` |
| `.agents/project/agent-control.md` | Target, worklog, and quiet-chat rules | Track leaf targets and preserve existing state | `READ` |
| `.agents/target.md` | Active target table | Preserve existing rows and append this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog/read-set protocol | Mandatory same-type preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Match canonical format | `READ` |
| `scripts/select-worklogs.mjs` | Selector invocation only | Select three matching coding worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md` | Expected/current behavior, source and verification summary | Carry forward course/API/DB caveats | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md` | Expected/current behavior and handoff | Carry forward Study Web scope/verification boundaries | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-ui-session-persistence.md` | Course screen source/verification and handoff | Preserve ongoing course-screen work and identify shared changes | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation rules | Follow Angular screen boundaries | `READ` |
| `.agents/web-work/study/INDEX.md` | Current screen/API status | Identify affected role screens and contracts | `READ` |
| `.agents/web-study/frontend-rules.md` | Layers, screen groups and component rules | Implement cross-screen category flow in existing architecture | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen coding, DD and browser workflow | Required screen implementation workflow | `READ` |
| `.agents/server-study/AGENTS.md` | API/DB implementation rules | Follow Study Server ownership and migration rules | `READ` |
| `.agents/server-study/INDEX.md` | Study Server page graph | Route API and database context | `READ` |
| `.agents/server-study/modules/README.md` | Module conventions | Follow validation/query/view responsibilities | `READ` |
| `.agents/server-study/database.md` | Current schema and migration evidence | Check category table/course FK and target-schema limits | `READ` |
| `infra/postgres/study-server/study.sql` | Category table DDL only | Confirm the installed category key/uniqueness contract before migration changes | `PLANNED` |
| `apps/study-client/docs/list_screen.md` | Course screen groups and current source discrepancies | Bound Guest/Student/Mentor/Admin screen scope | `READ` |
| `apps/study-client/docs/list_endpoint.md` | APIs #5–#8, #20, #46, #73–#75, #104, #114, #117 | Current interface and declared category behavior | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | Package locator for affected course screens | Identify screen DD packages before opening them | `READ` |
| `apps/study-client/docs/screen_stitch/` | Filename-only inventory for matching course screen references | Locate supplied screen HTML/Markdown references | `PLANNED` |
| `apps/study-client/src/app/features/guest/` | Filename inventory, then exact affected screen files | Locate Guest catalog/search/detail callers and tests | `PLANNED` |
| `apps/study-client/src/app/features/student/` | Filename inventory, then exact affected screen files | Locate Student course card/detail consumers and tests | `PLANNED` |
| `apps/study-client/src/app/features/mentor/` | Filename inventory, then exact affected screen files | Locate Mentor course list consumers and tests | `PLANNED` |
| `apps/study-client/src/app/features/admin/` | Filename inventory, then exact affected screen files | Locate Admin course filter/create/detail/edit consumers and tests | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API #5–#8, #20, #46, #73–#75, #104, #114, #117 routes | Verify current route wiring and signatures | `PLANNED` |
| `apps/study-server/app/modules/guest/api_05_categories/` | Models, validation, query, view | Enforce the IT taxonomy in public category options | `PLANNED` |
| `apps/study-server/app/modules/guest/api_06_courses/` | Models, validation, query, view, tests | Implement category filtering in public catalog | `PLANNED` |
| `apps/study-server/app/modules/guest/api_07_courses_search/` | Models, validation, query, view, tests | Implement combined text/category search | `PLANNED` |
| `apps/study-server/app/modules/guest/api_08_courses_detail/` | Models, query, view, tests | Return category details in public course detail | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/` | Course models, helpers and constants | Add shared category projection and canonical taxonomy | `PLANNED` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/` | Models, query, view, tests | Return category with enrolled course summaries | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/` | Models, query, view, tests | Return category with Mentor-owned courses | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/` | Models, validation, query, view, tests | Keep Admin filtering and add display projection | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/` | Models, query, view, tests | Return named category on Admin course detail | `PLANNED` |
| `apps/study-server/app/modules/admin/api_75_admin_course_update/` | Models, validation, query, view, tests | Restrict assignment to active IT categories | `PLANNED` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/` | Models, validation, query, view, tests | Restrict new course category assignment to active IT categories | `PLANNED` |
| `apps/study-server/app/modules/admin/api_114_admin_directory_export/` | Validation and course query | Align Admin export category filters | `PLANNED` |
| `apps/study-server/app/modules/admin/api_117_admin_categories_list/` | Models, query, view, tests | Limit Admin options to the IT taxonomy | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_05_categories/test_categories.py` | Category API contract and query mocking | Update fixtures/assertions for the canonical public IT category list | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_06_courses/test_courses.py` | Public catalog API validation/query cases | Add non-positive/valid category filter and category projection coverage | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_07_courses_search/test_courses_search.py` | Search API validation/count/list cases | Add category-only and combined search filter coverage | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_08_courses_detail/test_courses_detail.py` | Public detail response cases | Verify nullable category projection | `PLANNED` |
| `apps/study-server/tests/modules/student/api_20_users_me_courses/` | Current module files and tests inventory | Verify whether student projection has an executable test location | `PLANNED` |
| `apps/study-server/tests/modules/student/api_20_users_me_courses/test_user_courses.py` | New focused API #20 response case | Verify category summary projection and canonical category join | `PLANNED` |
| `apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` | Mentor course query and response cases | Verify shared category mapper projection | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` | Admin list validation/query cases | Verify IT category filter and named projection | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_74_admin_course_detail/test_admin_course_detail.py` | Admin detail projection cases | Verify category summary and legacy null handling | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_75_admin_course_update/test_admin_course_update.py` | Admin category assignment/edit cases | Verify active IT assignment and rejection of other categories | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_104_admin_courses_create/test_admin_courses_create.py` | Admin create category validation/projection | Verify active IT category assignment on create | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_114_admin_directory_export/test_admin_directory_export.py` | Course export filters/query | Verify export filtering by canonical IT category | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_117_admin_categories_list/test_admin_categories_list.py` | Admin category-list response/query | Verify only canonical active categories are selectable | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API #5–#8, #20, #46, #73–#75, #104, #114, #117 details | Document implemented category query/response contracts | `PLANNED` |
| `apps/study-client/docs/dd_screens/{GS-01,GS-02,GS-03,ST-01,ST-04,ST-08,ST-09,ME-02,AD-06,AD-07,AD-08,AD-09}/04-api-integration.md` | API usage/payload notes | Update screen-facing API contract summaries | `PLANNED` |
| `apps/study-server/alembic/versions/20261214_01_course_category.py` | Upgrade behavior and schema assumptions | Check FK revision compatibility before adding seed data | `PLANNED` |
| `apps/study-server/docker-entrypoint.sh` | Migration/startup invocation only | Determine whether web deployment automatically applies Alembic revisions | `PLANNED` |
| `infra/docker/study-server/compose.yaml` | Study Server service command and bootstrap mount | Check whether the standalone package invokes migrations or only bootstrap DDL | `PLANNED` |
| `apps/study-server/Dockerfile` | Runtime entrypoint/command only | Confirm migration startup behavior for deploy artifacts | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #5–#8, #20, #46, #73–#75, #104, #114, #117 descriptors | Confirm existing HTTP transport contracts | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Guest catalog expectations before changing category discovery | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify search/filter expectations before changing category URL state | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify public course detail presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-01-TongQuanHocVien/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Student dashboard course summaries | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Student course-detail/enrollment presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-08-KhoaHocCuaToi/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Student course list presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-09-TongQuanKhoaDangHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify course-context detail presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Mentor course list presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Admin search/filter/create behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Admin course detail projection | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Admin category assignment/edit behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/` | Full package: `00-overview.md`–`07-test-cases.md`, image README/clean/numbered PNGs, `code.html` | Verify Admin course action summary | `PLANNED` |
| `apps/study-server/app/api/v1.py` | Category/course route declarations and dependency wiring | Trace current HTTP route registration for affected APIs | `PLANNED` |
| `apps/study-server/app/modules/guest/api_05_categories/models.py` | Category and pagination response types | Verify public category payload | `PLANNED` |
| `apps/study-server/app/modules/guest/api_05_categories/query.py` | Active category query | Confirm ordering/locale/status predicates | `PLANNED` |
| `apps/study-server/app/modules/guest/api_05_categories/view.py` | API #5 query/mapping/response flow | Restrict public options to IT categories | `PLANNED` |
| `apps/study-server/app/modules/guest/api_05_categories/validate.py` | Locale normalization | Preserve current public locale behavior | `PLANNED` |
| `apps/study-server/app/modules/guest/api_06_courses/models.py` | Public catalog query model | Confirm existing category query parameter type | `PLANNED` |
| `apps/study-server/app/modules/guest/api_06_courses/query.py` | Count and course list SQL | Add identical category predicates to count/page | `PLANNED` |
| `apps/study-server/app/modules/guest/api_06_courses/validate.py` | Query validation | Replace unsupported-category rejection with source-backed validation | `PLANNED` |
| `apps/study-server/app/modules/guest/api_06_courses/view.py` | API #6 orchestration | Pass category through count, list and response mapping | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_06_courses/test_courses.py` | Existing query validation and filters | Extend catalog regression coverage | `PLANNED` |
| `apps/study-server/app/modules/guest/api_07_courses_search/models.py` | Search query model | Confirm category/query fields | `PLANNED` |
| `apps/study-server/app/modules/guest/api_07_courses_search/query.py` | Count and search SQL | Add identical text/category predicates to count/page | `PLANNED` |
| `apps/study-server/app/modules/guest/api_07_courses_search/validate.py` | Search validation | Validate category and retain query normalization | `PLANNED` |
| `apps/study-server/app/modules/guest/api_07_courses_search/view.py` | API #7 orchestration | Pass category through search and response mapping | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_07_courses_search/test_courses_search.py` | Search route coverage | Extend category-only/combined filter cases | `PLANNED` |
| `apps/study-server/app/modules/guest/api_08_courses_detail/query.py` | Detail SQL | Join the assigned category for API #8 | `PLANNED` |
| `apps/study-server/app/modules/guest/api_08_courses_detail/view.py` | Detail mapping | Return category summary in detail response | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_08_courses_detail/test_courses_detail.py` | Detail response cases | Extend category summary/null cases | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/models.py` | Shared Course response shape | Add nullable category summary interface | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/helpers.py` | Course mapper | Map category projection consistently across roles | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/constants.py` | Shared catalog constants | House canonical IT names/slugs/order if supported by current architecture | `PLANNED` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/models.py` | Student course summary | Add nullable category summary | `PLANNED` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/query.py` | Count/list query | Join category without changing enrollment count semantics | `PLANNED` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/view.py` | Student course list mapping | Verify projection mapping and errors | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/query.py` | Owner-course queries | Join category on both status/list variants | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/view.py` | Mentor course mapping | Confirm shared course mapper use | `PLANNED` |
| `apps/study-server/app/modules/admin/course_models.py` | Admin course shape/mapper | Add named category while preserving category_id | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/query.py` | Count/list SQL | Keep existing category filters; join category for display | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/validate.py` | Filter parsing | Confirm category ID validation | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/query.py` | Detail SQL | Join category for detail response | `PLANNED` |
| `apps/study-server/app/modules/admin/api_75_admin_course_update/query.py` | Category lookup/update SQL | Enforce IT category assignment and response projection | `PLANNED` |
| `apps/study-server/app/modules/admin/api_75_admin_course_update/view.py` | Update flow | Verify active category validation and mapping | `PLANNED` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/query.py` | Active category lookup/insert SQL | Enforce IT taxonomy on create | `PLANNED` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/view.py` | Create flow | Verify category validation and response mapping | `PLANNED` |
| `apps/study-server/app/modules/admin/api_114_admin_directory_export/query.py` | Course export SQL | Ensure category data remains consistent in CSV | `PLANNED` |
| `apps/study-server/app/modules/admin/api_114_admin_directory_export/validate.py` | Export filter validation | Restrict direct category filters to taxonomy | `PLANNED` |
| `apps/study-server/app/modules/admin/api_117_admin_categories_list/query.py` | Admin options SQL | Return canonical IT options in fixed order | `PLANNED` |
| `apps/study-server/app/modules/admin/api_117_admin_categories_list/view.py` | Admin options response | Confirm auth and response projection | `PLANNED` |
| `apps/study-server/alembic/env.py` | Schema/transaction setup | Ensure migration follows current schema-aware runner | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, `images/screen-clean.png`, `images/screen-numbered.png`, `code.html` | Verify Guest catalog expectations before changing category discovery | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify search/filter expectations before changing category URL state | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify public course detail presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-01-TongQuanHocVien/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Student dashboard course summaries | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Student course-detail/enrollment presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-08-KhoaHocCuaToi/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Student course list presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-09-TongQuanKhoaDangHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify course-context detail presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Mentor course list presentation | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Admin search/filter/create behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Admin course detail projection | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Admin category assignment/edit behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/` | Full package: `00-overview.md`–`07-test-cases.md`, `images/README.md`, both screen PNGs, `code.html` | Verify Admin course action summary | `PLANNED` |
| `apps/study-client/src/app/features/guest/shared/models/guest-course.models.ts` | Public Course/Page guards and mappings | Accept and validate nullable category summaries across Guest/Student views | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` | StudentCourseSummary response contract | Add optional nullable category summary for API #20 consumers | `PLANNED` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | MentorCourse contract and response guard helpers | Add and validate optional nullable category summary for API #46 | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | AdminCourse, request and AdminCategory shapes | Extend category display while preserving category_id | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Course/category response guards | Keep API boundary validation aligned with additive fields | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.ts` | Category and course states/actions | Connect category selection to public search | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.html` | Category and course-card rendering | Make category options actionable and show course category | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.spec.ts` | Catalog/category cases | Extend focused UI verification | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.ts` | URL query handling, search and pagination state | Support category-only and combined search | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.html` | Search form/results | Add IT category selector and category labels | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.spec.ts` | Search query and results cases | Verify category URL/filter behavior | `PLANNED` |
| `apps/study-client/package.json` | Scripts section only | Use the repository's declared Angular test and production build commands | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS02/data-access/gs02-search.service.ts` | API #7 params | Send category with q/page | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS01/data-access/gs01-catalog.service.ts` | API #5/#6 request construction | Reuse category options and verify filter transport | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS02/models/gs02-search.models.ts` | Search state machine | Add category-only/search state without breaking pagination | `PLANNED` |
| `apps/study-client/src/app/features/guest/shared/data-access/guest-category.service.ts` | Shared category API #5 access | Reuse one category source on catalog and search screens | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | Admin #73/#104/#114/#117 client transport | Verify category params and create payload | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api-boundary.ts` | API response validation | Preserve strict category response validation | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/data-access/ad08-api.service.ts` | Admin #74/#75/#117 transport | Verify edit/category request shape | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/data-access/ad08-api-boundary.ts` | API response validation | Preserve strict category/course validation | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/models/ad08-screen.model.ts` | Edit form state model | Preserve legacy category selection safely | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Admin course list/detail projections | Render named category and preserved legacy IDs | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.html` | Shared catalog card rendering | Display assigned IT category on course cards | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS02/ui/gs02-course-card.html` | Search result card rendering | Display assigned IT category on search results | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.css` | Category navigation chips | Style actionable IT category links | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.css` | Course category badges | Keep category tag aligned with existing course card metadata | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS02/ui/gs02-course-card.css` | Search card metadata | Style category label beside course fields | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.css` | Detail category badge | Keep category visible without shifting detail content | `PLANNED` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.css` | Course summary category label | Fit category within dashboard progress rows | `PLANNED` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.css` | Enrollment detail category label | Fit category within enrollment confirmation states | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.css` | Enrolled course category label | Fit category within course cards | `PLANNED` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.css` | Learning course category label | Fit category within course overview header | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.css` | Mentor course category label | Fit category within course workspace cards | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.css` | Admin list category marker | Style list category without changing table structure | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.css` | Category preview and legacy note | Style selected category/legacy status | `PLANNED` |
| `TopCV IT taxonomy page` | Category list at page footer | Verify exact category names/order used by the accepted plan | `VERIFIED_EXTERNAL` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html` | Course-detail metadata | Render category summary | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | #8 response guard/state | Consume category summary without weakening response validation | `PLANNED` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.spec.ts` | Detail rendering/response cases | Verify category and null states | `PLANNED` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.html` | Course summary card | Render category from #20 | `PLANNED` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.ts` | Course response mapping | Preserve validated category data | `PLANNED` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.spec.ts` | Course summary cases | Verify category display | `PLANNED` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.html` | Course/enrollment summary | Render category from #8 | `PLANNED` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.ts` | Course response mapping | Preserve validated category data | `PLANNED` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.spec.ts` | Course detail cases | Verify category display/null state | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.html` | My-course cards | Render category from #20 | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.ts` | Course summary mapping | Preserve validated category data | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.spec.ts` | Course list cases | Verify category display | `PLANNED` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.html` | Learning course header | Render category when course summary is present | `PLANNED` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.ts` | Course response mapping | Preserve category data in course context | `PLANNED` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.spec.ts` | Course overview cases | Verify category display/null state | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` | Mentor course cards | Render category from #46 | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | Course response guard/state | Preserve category summary | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts` | Course list cases | Verify category display | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Category load/filter/create state | Align UI with IT options and export filters | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Course table/filter/create form | Display and select IT categories | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Filter/create/export cases | Preserve existing tests and add category edge cases | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html` | Course detail metadata | Render category label | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | Detail response cases | Verify named category and legacy/null handling | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.html` | Edit category selector/help | Restrict options to IT while preserving old assignment safely | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.ts` | Category load/update flow | Submit only valid IT category selections | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.spec.ts` | Edit category cases | Verify select, clear and legacy assignment behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.html` | Course action summary | Render category label if the current projection exposes it | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.spec.ts` | Course action summary cases | Verify category rendering without changing action behavior | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Seed 14 TopCV IT categories | Add schema-compatible migrations for category relation and canonical seed data | Upgrade succeeds on missing/existing-table fixtures; local DB has 14 active entries; existing assignments remain unchanged |
| Restrict API category options and writes to IT taxonomy | Filter category options and validate create/update category IDs | #5/#117 and #104/#75 tests pass for accepted/rejected categories |
| Enable category filtering on public course APIs | Apply category predicate to #6/#7 count and list | Public API tests and HTTP checks cover valid, unknown, malformed and combined text/category queries |
| Return category summaries from Guest/Student/Mentor/Admin APIs | Add nullable category summaries to all supported course projections | #8/#20/#46/#73/#74 tests and client guards cover valid/null/legacy data |
| Complete Admin category filter/create/edit flow | Wire AD-06 filters/create and AD-08 category editing to Admin APIs | Admin client/API tests confirm category selection, create, update, clear and legacy preservation |
| Display categories throughout course views | Render category values in Guest, Student, Mentor and Admin course screens | Angular tests/build confirm category labels, selector labels and null handling |
| Align endpoint and screen documentation | Update endpoint catalog, affected screen API notes and DB context | Documentation reflects source contract, local migration evidence and production boundary |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: coding
- selector_command: `deno run -A scripts/select-worklogs.mjs --type coding --limit 3` (`node` unavailable)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md`
    - carry_forward: Existing Admin/course work relies on current Study source and local DB schema evidence; production schema/deployment remain separate and must not be inferred from local QA.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md`
    - carry_forward: Preserve ongoing AD-23/AD-25 and UI changes; previous browser/API fixture evidence was scoped and does not prove production behavior.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-ui-session-persistence.md`
    - carry_forward: Admin AD-06/07/08/09 have ongoing targets; current course screens, target rows, and dirty files must be preserved while this category slice is added.
- shortage: none

## EXPECTED_BEHAVIOR

- Requirement: Seed the 14 TopCV IT job categories and make them consistent in course search, creation and viewing across the system.
- Canonical source: TopCV IT taxonomy; current API inventory already declares category filters on public #6/#7. Existing user requirement leaves category optionality and legacy-record migration to practical inference.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Seed 14 TopCV IT categories | `0% → 99%` | Migration #01/#02 verified on missing/existing-table isolated schemas; local DB advanced to #02 and contains 14 ACTIVE `vi-VN` categories. Existing courses were not backfilled. |
| Restrict API category options and writes to IT taxonomy | `0% → 99%` | Server tests verify #5/#117 allowlists and #104/#75 validation for active IT categories. |
| Enable category filtering on public course APIs | `0% → 99%` | #6/#7 validation/count/list tests pass; local HTTP smoke checks returned 200 for valid/unknown filters and 422 for zero. |
| Return category summaries from Guest/Student/Mentor/Admin APIs | `0% → 99%` | API tests cover #8/#20/#46/#73/#74 and frontend tests cover nullable/legacy projection guards. |
| Complete Admin category filter/create/edit flow | `0% → 99%` | #73/#104/#114/#117/#74/#75 server tests and AD-06/07/08/09 client tests pass. |
| Display categories throughout course views | `0% → 99%` | Guest, Student, Mentor, Admin and ST-24 views consume server projections; full Angular suite/build pass. Visual Chrome review is blocked by browser attachment policy. |
| Align endpoint and screen documentation | `0% → 99%` | Endpoint catalog, 14 screen API integrations, Study Server database context and this worklog reflect source and local/production state. |

## CURRENT_BEHAVIOR

- Source/config: source now supports a canonical 14-category TopCV IT taxonomy, course category projections, public/Admin filtering and Admin create/update assignment. Guest, Student, Mentor and Admin course views consume the additive nullable projection.
- Runnable tests: affected Study Server tests pass 173/173; Study Web tests pass 592/592; production Angular build succeeds with existing/per-view CSS budget warnings.
- Runtime wiring: migrations #01/#02 are applied to local `study2work`; isolated migration compatibility and local HTTP #5/#6 checks passed. Production schema/deployment remain unverified. Chrome visual review could not run because this desktop session blocks Chrome attachment and has no IAB.

## SOURCE_TRACE

```text
TopCV #05/#117 + migration #02 → canonical ACTIVE vi-VN options
  → #104 create / #75 update writes category_id
  → #06/#07/#73 filter count and list with the same category predicate
  → #08/#20/#46/#73/#74 course projections carry nullable category summary
  → SH-01, GS-01/02/03, ST-01/04/08/09/24, ME-02, AD-06/07/08/09 render the server value
  → API and Angular tests verify filtering, creation/edit validation, category display and legacy/null handling.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Public category filters | Source #6/#7 and the API catalog now agree; API tests plus local/isolated HTTP checks cover valid, unknown and malformed IDs | `RESOLVED_LOCALLY` | Production deployment must apply schema/category migrations before the new filter contract is available |
| Legacy category assignments | Historical category rows and `courses.category_id` are preserved; only canonical active IT categories can be selected; no title-based backfill | `SAFE_COMPATIBILITY` | Legacy/unassigned courses may return `category:null` |
| Browser visual review | Chrome attachment returned the desktop network-policy blocker; IAB is unavailable | `NOT_VERIFIED` | UI was verified by Angular tests/build, not a live browser screenshot |

## CHANGES

- Files changed: Study Server category taxonomy/API/migrations/tests; Study Web Guest, Student, Mentor and Admin category models/guards/views/tests; endpoint and screen API documentation.
- CONTEXT_UPDATES: `.agents/server-study/database.md` now records the two migrations, local isolated/runtime evidence and production boundary.
- Context pages changed: `.agents/server-study/database.md`, `.agents/target.md`.
- Assumptions: category is optional; existing course category assignments and historical category rows are preserved; no title-based automatic backfill; unknown/non-IT/inactive filter IDs produce no matches while malformed/non-positive IDs return validation errors.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type coding --limit 3` | Node is unavailable in this environment | `BLOCKED` |
| `deno run -A scripts/select-worklogs.mjs --type coding --limit 3` | Selected and read 3 same-type worklogs | `PASS` |
| Focused Angular screens/routes | 54 tests across 6 files passed | `PASS` |
| Full Angular test suite | 116 files, 592 tests passed | `PASS` |
| Angular production build | Build succeeded; existing component CSS budget warnings remain, including SH-01 at 5.99 kB / 4 kB | `PASS_WITH_WARNINGS` |
| Affected Study Server tests | 173 passed; one Starlette/httpx deprecation warning | `PASS_WITH_WARNING` |
| Alembic isolated fixtures | Missing/existing category table upgrades and repeat-upgrade idempotency passed; prior course assignment preserved | `PASS` |
| Local DB migration | Verified `127.0.0.1:5432/study2work/public`; advanced to #02; 14 canonical categories, 3 existing courses unchanged/unassigned | `PASS` |
| Local API HTTP smoke | #5/#6 valid and unknown categories return 200; #6/#7 zero category returns 422; #5 returns 14 rows | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |
| `node scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID`: repository manifest references missing DB Admin paths; retained tracker numbering conflicts with validator sequential index expectations, including rows 412–418 | `BLOCKED_BY_EXISTING_CONTEXT_STATE` |
| Chrome visual review | Chrome extension requires desktop network-policy update; IAB unavailable | `BLOCKED_BY_BROWSER_ENVIRONMENT` |

## HANDOFF

- Remaining blockers: live Chrome visual review is unavailable in this desktop session; production schema/migration/deployment are not verified or changed.
- Next owner/action: deploy the Study Server migration revisions with the deployment's explicit migration job before releasing the client/API changes; perform browser review once Chrome attachment is available.

### READ_PLAN addendum — system-wide course consumers

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-client/src/app/features/student/shared/models/student-course-page.guard.ts` | API #20 page/course guard | Validate additive nullable category summaries at the Student API boundary | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` | `StudentCourseSummary` | Additive category response type for all Student #20 consumers | `PLANNED` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | `MentorCourse` response type | Additive category response type for Mentor #46 | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | `isMentorCourse` guard | Validate optional category response projection | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/` | Filename inventory, then exact course selector files | Include category in course selection for discussion creation | `PLANNED` |
| `apps/study-client/src/app/features/student/ST07/` | Filename inventory, then exact course-result files | Check if #20 course result views need the category projection | `PLANNED` |
| `apps/study-client/src/app/features/guest/SH01/` | Filename inventory, then exact landing-page files | Include category in the system-wide public course view | `PLANNED` |
| `apps/study-client/docs/dd_screens/` | Filename inventory for SH-01 and ST-24 API integration packages | Locate screen contracts before updating package notes | `PLANNED` |
| `apps/study-client/docs/list_screen.md` | SH-01 and ST-24 rows | Cross-check complete course-consuming screen inventory | `PLANNED` |

### READ_PLAN addendum — exact source and DD files

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Featured course section | Render category on the shared public landing page | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.ts` | Course state and response validation | Confirm SH-01 uses category-bearing shared models | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Course response/rendering cases | Verify category rendering and null fallback | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.html` | Course card metadata | Display course category on all landing cards | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.ts` | Card input type | Ensure category is present in the SH-01 card projection | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.css` | Course metadata styles | Style category metadata consistently | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/data-access/sh01-catalog.service.ts` | #5/#6 requests and mappings | Check catalog request and response handling | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/models/sh01-catalog.models.ts` | Catalog response guards/types | Validate category fields in SH-01 projection | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.html` | Course selector | Show category with selected course | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.ts` | #20 course loading | Confirm selected course data shape | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.spec.ts` | Course selection/render cases | Verify category label in selector | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/04-api-integration.md` | #20 course options | Record additive category projection | `PLANNED` |
| `apps/study-client/src/app/features/student/ST07/pages/st07-page.html` | Enrollment result course projection | Confirm whether this screen renders course details needing a category | `PLANNED` |
| `apps/study-client/src/app/features/student/ST07/pages/st07-page.ts` | Enrollment result course state | Trace supported course data source before modifying | `PLANNED` |
| `apps/study-client/src/app/features/student/ST07/pages/st07-page.spec.ts` | Result rendering cases | Verify category only if course projection is rendered | `PLANNED` |
| `apps/study-client/docs/dd_screens/SH-01-TrangChu/04-api-integration.md` | #5/#6 featured courses | Record category projection/filter behavior | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/models/student-course-page.guard.spec.ts` | API #20 response guard cases | Validate optional nullable/malformed category summary behavior | `PLANNED` |

- Read-set correction: SH-01 DD integration file is `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/04-api-integration.md`; no existing `student-course-page.guard.spec.ts` exists, so create that exact test file only after adding it to `READ_PLAN`.

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/04-api-integration.md` | #5/#6 | Record current SH-01 category projection source | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/models/student-course-page.guard.spec.ts` | New focused guard cases | Verify optional nullable category validation and invalid nested values | `PLANNED` |

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | Category chips and card grid | Style category links on the landing page | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.css` | Course selector styling | Check safe course/category option readability | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/models/student-course-page.guard.spec.ts` | New focused guard cases | Path is absent today; add a focused test for category projection | `PLANNED` |

### READ_PLAN addendum — affected screen contracts and DB status

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/04-api-integration.md` | #5/#6 course/category mapping | Keep Guest catalog DD aligned with active IT category options and course projection | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/04-api-integration.md` | #7 filter/query mapping | Document category-only and combined search | `PLANNED` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/04-api-integration.md` | #8 course detail | Document category summary/legacy null | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-01-TongQuanHocVien/04-api-integration.md` | #20 course summary | Document category display in Student dashboard | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/04-api-integration.md` | #8 enrollment detail | Document category on course view | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-08-KhoaHocCuaToi/04-api-integration.md` | #20 my courses | Document category display | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-09-TongQuanKhoaDangHoc/04-api-integration.md` | #20 learning course | Document category display | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/04-api-integration.md` | #46 mentor courses | Document category summary/display | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/04-api-integration.md` | #73/#104/#114/#117 | Document Admin category filters/create options | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/04-api-integration.md` | #74 course detail | Document category summary/legacy null | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/04-api-integration.md` | #74/#75/#117 | Document IT category assignment and safe legacy handling | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/04-api-integration.md` | #74/#76/#77 | Document category summary on action view | `PLANNED` |
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/04-api-integration.md` | #5/#6 landing view | Document live category navigation and course category projection | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/04-api-integration.md` | #20 course options | Document category label in enrolled-course selector | `PLANNED` |
| `.agents/server-study/database.md` | migration evidence and local/production state | Record revisions #01/#02 and preserve production boundary | `PLANNED` |

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-client/src/app/app.routes.spec.ts` | SH-01 home-route request assertions | Update route integration fixture for the newly required #05 category request | `PLANNED` |

## VERIFICATION_PROGRESS (before follow-up)

- Full Angular client suite ran after the category view/type changes: 108 files passed, 8 files failed; 526 tests passed, 66 failed. The first failure is an unflushed new `GET /api/v1/categories` in `app.routes.spec.ts` when landing on SH-01, which leaves shared TestBed state contaminated and causes cascading failures in that run. One independent AD-08 category-clear assertion also failed and is being isolated. Source/test fixes are needed before final verification.

- Full test/build evidence: Angular app-route suite 14/14; focused category suites 40/40; full Angular suite 592/592; production build succeeded with component CSS budget warnings; affected Study Server suite 173 passed with one Starlette/httpx deprecation warning.

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-server/app/core/` | Filename inventory, then exact DB settings/engine source | Verify that the migration connection targets local `study2work` before applying the seed revision | `PLANNED` |
| `apps/study-server/alembic/env.py` | Settings and engine URL construction | Confirm the Alembic command uses the same local DB target being verified | `PLANNED` |

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `apps/study-server/app/core/config.py` | Database settings fields/defaults | Identify local DB target metadata without exposing credentials | `PLANNED` |
| `apps/study-server/app/core/database.py` | Engine creation and connection setup | Confirm active application engine used by Alembic and runtime | `PLANNED` |
| `apps/study-server/alembic/env.py` | Settings import and SQLAlchemy URL binding | Trace Alembic to the selected DB settings | `PLANNED` |

## LOCAL DATABASE CURRENT STATE (after migration verification)

The local `study2work` database now reports Alembic revision `20261214_02`; a read-only query confirmed 14 active `vi-VN` canonical rows and no automatic course assignment. The local API on port 3304 returned #5 HTTP 200 with 14 categories, #6 HTTP 200 with the empty published-course set, valid/unknown category filters HTTP 200 with zero matches, and a zero category filter HTTP 422. The existing browser could not be attached in this desktop runtime because the Chrome extension reported a network-policy requirement and IAB was unavailable.


## READ_PLAN_FINAL_STATUS

| Path / group | Status | Evidence / correction |
|---|---|---|
| Router/bootstrap paths and selected coding worklogs | `READ` | Reviewed before source work; three same-type worklogs read |
| Study Web/Study Server source, affected API modules, migrations and test files | `READ_AND_UPDATED` | Source/caller trace used for implementation; affected API tests executed |
| SH-01, GS-01/02/03, ST-01/04/08/09/24, ME-02, AD-06/07/08/09 API integration notes | `READ_AND_UPDATED` | Current category contracts added; historical category-unsupported statements explicitly superseded |
| SH-01 DD path `SH-01-TrangChu/04-api-integration.md` | `NOT_FOUND` | Filename inventory found actual package `SH-01-TrangGioiThieuStudyVariant1`; corrected path read and updated |
| Student guard spec path `student-course-page.guard.spec.ts` | `NOT_NEEDED` | File did not exist; malformed category behavior is covered through the existing ST-24 screen test |
| ST-07 course result page | `READ_NO_CHANGE` | It confirms enrollment by course ID and does not display course metadata |
| `.agents/server-study/database.md` and `.agents/target.md` | `READ_AND_UPDATED` | Local migration state and all seven leaf-target percentages recorded at 99% pending deployment/browser acceptance |
| Browser attachment | `BLOCKED_BY_BROWSER_ENVIRONMENT` | Chrome extension requires a desktop network-policy update; IAB is unavailable |
