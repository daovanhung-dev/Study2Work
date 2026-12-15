---
task_id: "2026-12-15-test-course-create-lesson-publish"
date: "2026-12-15"
primary_task_type: "test"
secondary_task_types: ["coding"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web Mentor course/lesson flow -> Study Server API", "Study Web Admin review flow -> Study Server API"]
status: "COMPLETE"
---

# Worklog: Test luồng tạo khóa học, bài giảng và duyệt xuất bản

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied router context; do not reopen | Route task, read-set and safety boundaries | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, state labels, task rules | Required repository context entrypoint | `READ` |
| `.agents/context-map.md` | Study Web/Study Server graph and contract links | Mandatory routing before code inspection | `READ` |
| `.agents/context-manifest.json` | Web/Study scopes, test workflow, contracts | Verify registered context and workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Target tracking, silent execution and worklog rules | Required all-scope workflow | `READ` |
| `.agents/target.md` | Current three-column active targets | Preserve existing targets and track task leaves | `READ` |
| `.agents/worklog/README.md` | Worklog read-set and preflight process | Required task procedure | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match canonical format | `READ` |
| `scripts/select-worklogs.mjs` | Selector CLI and exact-type selection | Select up to three prior `test` logs | `READ` |
| `.agents/worklog/2026-12-15/test-course-create-lesson-publish.md` | Current READ_PLAN, targets, and prior evidence | Reconcile this task's worklog before execution | `READ` |
| `.agents/worklog/2026-12-12/ad03-demo-ui-ux-logic-fix-test.md` | Relevant course/admin flow carry-forward only | Required selector-selected `test` history | `READ` |
| `.agents/worklog/2026-12-12/ad07-demo-test-fix.md` | Relevant course/admin flow carry-forward only | Required selector-selected `test` history | `READ` |
| `.agents/project/INDEX.md` | Cross-scope ownership and dependency links | Task spans Study Web and Study Server | `READ` |
| `.agents/project/contracts.md` | Study Web/Study Server contract authority and current status | Trace API producer and consumer boundary | `READ` |
| `.agents/project/workflows.md` | `test`, `fix`, and cross-scope verification sections | Follow registered task workflow | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web scope rules and source boundary | Required Web scope context | `READ` |
| `.agents/web-work/INDEX.md` | Study Web page graph and subcontext routing | Route to the Study app context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation and testing rules | Required Study Web subcontext | `READ` |
| `.agents/web-work/study/INDEX.md` | Mentor/Admin page/API graph for course flow | Select exact UI and data-access sources | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen coding, tests, local demo and fixture rules | Registered workflow for Study screen changes | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server implementation, DB and test rules | Required backend scope context | `READ` |
| `.agents/server-study/INDEX.md` | Course/lecture/review API and service graph | Route source modules and tests | `READ` |
| `.agents/server-study/architecture.md` | Runtime/module composition and DB ownership | Verify live source/config before changes | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Relevant course, lecture, review and upload routes | Identify exact handlers and contracts | `READ` |
| `.agents/server-study/tests.md` | Relevant test commands and fixtures | Run focused server verification | `READ` |
| `.agents/server-study/workflows/README.md` | Study Server testing/fix workflow | Respect backend scope workflow | `READ` |
| `.agents/server-study/modules/README.md` | Mentor/Admin course and content module map | Identify exact current source packages | `READ` |
| `.agents/server-study/database.md` | Local DB/migration target and schema evidence | Verify local persistence target before seeding | `READ` |
| `.agents/server-study/core/runtime.md` | Current runtime/config and safe probes | Verify listeners and active app process | `READ` |
| `.agents/server-study/core/database-security.md` | DB connection/query side-effect limits | Protect the actual DB target and credentials | `READ` |
| `.agents/web-study/frontend-rules.md` | Study Angular layer and test conventions | Follow current feature/data-access boundary | `READ` |
| `.agents/web-study/design.md` | Study role UI, interaction and accessibility rules | Required authority if course pages change | `READ` |
| `apps/study-client/docs/list_screen.md` | Course/Mentor/Admin screen rows | Required Study Web screen preflight | `READ` |
| `apps/study-client/docs/list_endpoint.md` | Matching API rows and status | Required Study Web contract preflight | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | Mentor course/lesson and Admin course screen locators | Locate package requirements before UI changes | `READ` |
| `apps/study-client/docs/dd_screens/` | Filename-only inventory for ME-02, ME-03, ME-04, AD-06 and AD-07 | Locate the full screen packages required by the registered workflow | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/` | Filename-only inventory for ME-02, ME-03 and ME-04 | Locate matching reference packages without reading unrelated screens | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/` | Filename-only inventory for AD-06 and AD-07 | Locate matching reference packages without reading unrelated screens | `READ` |
| `apps/study-client/package.json` | scripts and runtime requirements | Choose supported test/build commands | `READ` |
| `apps/study-client/angular.json` | serve/test/build target configuration | Confirm executable targets | `PLANNED` |
| `apps/study-server/pyproject.toml` | pytest/ruff scripts and dependencies | Choose supported backend verification commands | `READ` |
| `apps/study-server/app/modules/mentor/` | Filename-only inventory of APIs #46–#52 and #107 | Locate current teacher course/lecture handlers | `PLANNED` |
| `apps/study-server/app/modules/admin/` | Filename-only inventory of APIs #73–#81 | Locate current Admin course/content handlers | `PLANNED` |
| `apps/study-server/app/modules/shared/api_34_uploads/` | Filename-only inventory of upload contract modules | Locate existing video upload path | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/` | Filename-only inventory of Course projections | Locate current Course API response models | `PLANNED` |
| `apps/study-server/app/api/v1.py` | Router imports/mounts for relevant APIs | Confirm current API wiring | `READ` |
| `apps/study-server/app/core/config.py` | DB URL resolution without secret values | Confirm running API's database target | `READ` |
| `apps/study-server/app/core/database.py` | Engine/session ownership and read/write handling | Trace persistence boundary | `READ` |
| `apps/study-server/app/core/security/access_token.py` | Exact source section/file | Use the configured local JWT helper for authenticated end-to-end verification | `READ` |
| `apps/study-server/tests/conftest.py` | Exact test fixture source | Identify app/session overrides for focused API tests | `READ` |
| `infra/docker/study-server/compose.yaml` | Study service/database bindings only | Match running service to local DB target | `READ` |
| `infra/docker/study-server/README.md` | Local runtime commands and DB description | Confirm safe local fixture path | `READ` |
| `apps/study-server/alembic/` | Filename-only migration inventory | Locate current course DDL history | `PLANNED` |
| `apps/study-server/tests/modules/mentor/` | Filename-only test inventory | Locate course/lecture regression modules | `PLANNED` |
| `apps/study-server/tests/modules/admin/` | Filename-only test inventory | Locate Admin review/course regression modules | `PLANNED` |
| `apps/study-client/src/app/features/mentor/` | Filename-only screen source inventory | Locate ME course creation/lecture pages and services | `PLANNED` |
| `apps/study-client/src/app/features/admin/` | Filename-only screen source inventory | Locate course queue/detail pages and services | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API descriptors relevant to Mentor/Admin review | Trace typed client routes and status | `READ` |
| `apps/study-server/app/core/constants.py` | Exact source section/file | Immutable local Study constants and error code definitions | `READ` |
| `apps/study-server/app/utils/auth.py` | Exact source section/file | Shared Mentor/Admin JWT guard and token signing helpers | `READ` |
| `apps/study-server/app/modules/guest/api_06_courses/view.py` | Exact source section/file | Public catalog publication filter | `PLANNED` |
| `apps/study-server/app/modules/guest/api_06_courses/query.py` | Exact source section/file | Public course visibility SQL | `PLANNED` |
| `apps/study-server/app/modules/guest/api_09_courses_curriculum/view.py` | Exact source section/file | Public lesson visibility after approval | `READ` |
| `apps/study-server/app/modules/guest/api_09_courses_curriculum/query.py` | Exact source section/file | Public curriculum SQL ordering and course status filter | `READ` |
| `apps/study-server/app/modules/guest/api_09_courses_curriculum/models.py` | Exact source section/file | Public lesson video projection shape | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/models.py` | Exact source section/file | Mentor course list/filter models | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/validate.py` | Exact source section/file | Mentor course status filters | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/query.py` | Exact source section/file | Mentor course list query | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/models.py` | Exact source section/file | Admin course list query/page models | `PLANNED` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/models.py` | Exact source section/file | Admin detail response envelope | `PLANNED` |
| `apps/study-server/app/modules/admin/api_76_admin_course_status/models.py` | Exact source section/file | Course status request/response fields | `PLANNED` |
| `apps/study-server/app/modules/shared/api_34_uploads/query.py` | Exact source section/file | Upload metadata SQL and ownership refs | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/validate.py` | Exact source section/file | Upload purpose/role validation | `READ` |
| `apps/study-server/tests/modules/guest/api_06_courses/test_courses.py` | Exact source section/file | Public catalog regression contract | `PLANNED` |
| `apps/study-server/tests/modules/guest/api_09_courses_curriculum/test_courses_curriculum.py` | Exact source section/file | Public curriculum regression contract | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/models/README.md` | Exact source section/file | Current Mentor course view model constraints | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/ui/README.md` | Exact source section/file | Existing course screen UI folder/reuse instructions | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME03/models/README.md` | Exact source section/file | Current Mentor course workspace model constraints | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME03/ui/README.md` | Exact source section/file | Existing workspace UI folder/reuse instructions | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME04/models/README.md` | Exact source section/file | Current lecture media model constraints | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME04/ui/README.md` | Exact source section/file | Existing lecture screen UI folder/reuse instructions | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/ui/ad06-screen.ui.ts` | Exact source section/file | Existing Admin course list screen configuration | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/ui/ad07-screen.ui.ts` | Exact source section/file | Existing Admin course detail screen configuration | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/models/ad07-screen.model.ts` | Exact source section/file | Current Admin detail mapping | `READ` |
| `infra/postgres/study-server/study.sql` | Course/lesson/upload/review table DDL only | Verify local persistence candidates before migration | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/00-overview.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/01-ui-elements.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/02-events.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/03-data-flow.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/04-api-integration.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/05-business-rules.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/06-navigation.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/07-test-cases.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/README.md` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-clean.png` | Full package asset/document | Implement and test ME-02 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-numbered.png` | Full package asset/document | Implement and test ME-02 within its verified behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02.md` | Screen reference | Compare marker and behavior expectations for ME-02 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/code.html` | Screen reference | Compare marker and behavior expectations for ME-02 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_PLAN.md` | Screen reference | Compare marker and behavior expectations for ME-02 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_markers.json` | Screen reference | Compare marker and behavior expectations for ME-02 | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/00-overview.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/01-ui-elements.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/02-events.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/03-data-flow.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/04-api-integration.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/05-business-rules.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/06-navigation.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/07-test-cases.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/README.md` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/screen-clean.png` | Full package asset/document | Implement and test ME-03 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/screen-numbered.png` | Full package asset/document | Implement and test ME-03 within its verified behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03.md` | Screen reference | Compare marker and behavior expectations for ME-03 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/code.html` | Screen reference | Compare marker and behavior expectations for ME-03 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_PLAN.md` | Screen reference | Compare marker and behavior expectations for ME-03 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_markers.json` | Screen reference | Compare marker and behavior expectations for ME-03 | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/00-overview.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/01-ui-elements.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/02-events.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/03-data-flow.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/04-api-integration.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/05-business-rules.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/06-navigation.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/07-test-cases.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/images/README.md` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/images/screen-clean.png` | Full package asset/document | Implement and test ME-04 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/images/screen-numbered.png` | Full package asset/document | Implement and test ME-04 within its verified behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04.md` | Screen reference | Compare marker and behavior expectations for ME-04 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/code.html` | Screen reference | Compare marker and behavior expectations for ME-04 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_PLAN.md` | Screen reference | Compare marker and behavior expectations for ME-04 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_markers.json` | Screen reference | Compare marker and behavior expectations for ME-04 | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/00-overview.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/01-ui-elements.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/02-events.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/03-data-flow.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/04-api-integration.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/05-business-rules.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/06-navigation.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/07-test-cases.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/README.md` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-clean.png` | Full package asset/document | Implement and test AD-06 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-numbered.png` | Full package asset/document | Implement and test AD-06 within its verified behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06.md` | Screen reference | Compare marker and behavior expectations for AD-06 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/code.html` | Screen reference | Compare marker and behavior expectations for AD-06 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06_PLAN.md` | Screen reference | Compare marker and behavior expectations for AD-06 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06_markers.json` | Screen reference | Compare marker and behavior expectations for AD-06 | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/00-overview.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/01-ui-elements.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/02-events.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/03-data-flow.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/04-api-integration.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/05-business-rules.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/06-navigation.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/07-test-cases.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/README.md` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-clean.png` | Full package asset/document | Implement and test AD-07 within its verified behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-numbered.png` | Full package asset/document | Implement and test AD-07 within its verified behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07.md` | Screen reference | Compare marker and behavior expectations for AD-07 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/code.html` | Screen reference | Compare marker and behavior expectations for AD-07 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_PLAN.md` | Screen reference | Compare marker and behavior expectations for AD-07 | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_markers.json` | Screen reference | Compare marker and behavior expectations for AD-07 | `PLANNED` |
| `apps/study-client/package.json` | Exact source/test area described | Scripts and dependencies for focused verification | `READ` |
| `apps/study-client/angular.json` | Exact source/test area described | Angular serve/test/build targets | `PLANNED` |
| `apps/study-server/pyproject.toml` | Exact source/test area described | Pytest/Ruff commands and package configuration | `READ` |
| `apps/study-server/app/api/v1.py` | Exact source/test area described | Current router imports and route registration | `READ` |
| `apps/study-server/app/main.py` | Exact source/test area described | App composition and route middleware registration | `PLANNED` |
| `apps/study-server/app/core/config.py` | Exact source/test area described | DB target settings, avoiding credential output | `READ` |
| `apps/study-server/app/core/database.py` | Exact source/test area described | Engine/session creation and transaction semantics | `READ` |
| `apps/study-server/app/core/middleware.py` | Exact source/test area described | Path classification and API business-code behavior | `PLANNED` |
| `apps/study-server/app/core/responses.py` | Exact source/test area described | Success/error envelope and field error shape | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/models.py` | Exact source/test area described | Current shared Course/Page projections | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/helpers.py` | Exact source/test area described | Current shared Course mapping | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_107_mentor_courses_create/view.py` | Exact source/test area described | Mentor course create caller and DB side effect | `READ` |
| `apps/study-server/app/modules/mentor/api_107_mentor_courses_create/models.py` | Exact source/test area described | Course creation request/response contract | `READ` |
| `apps/study-server/app/modules/mentor/api_107_mentor_courses_create/query.py` | Exact source/test area described | Course insertion SQL | `READ` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/view.py` | Exact source/test area described | Lesson creation and publication side effect | `READ` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/models.py` | Exact source/test area described | Lecture request/response contract | `READ` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/query.py` | Exact source/test area described | Lecture/assets persistence SQL | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/view.py` | Exact source/test area described | Upload role/purpose and object-storage side effects | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/models.py` | Exact source/test area described | Upload request and UploadAsset response | `READ` |
| `apps/study-server/app/service/object_storage/upload.py` | Exact storage provider source | Confirm local video URL/object upload behavior before seeding | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/view.py` | Exact source/test area described | Admin course list and filters | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/validate.py` | Exact source/test area described | Admin list auth and query validation | `PLANNED` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/query.py` | Exact source/test area described | Admin course queue SQL | `READ` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/view.py` | Exact source/test area described | Current Admin course detail response mapping | `READ` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/query.py` | Exact source/test area described | Current Admin course detail SQL | `READ` |
| `apps/study-server/app/modules/admin/api_76_admin_course_status/view.py` | Exact source/test area described | Existing status mutation/audit behavior | `READ` |
| `apps/study-server/app/modules/admin/api_76_admin_course_status/query.py` | Exact source/test area described | Existing course status/audit SQL | `READ` |
| `apps/study-server/app/modules/admin/course_models.py` | Exact source/test area described | Admin Course/Page models used by #73/#74 | `READ` |
| `apps/study-server/alembic.ini` | Exact source/test area described | Migration script path and DB configuration boundary | `PLANNED` |
| `apps/study-server/alembic/env.py` | Exact source/test area described | Migration transaction/schema configuration | `PLANNED` |
| `apps/study-server/alembic/versions/20261214_01_course_category.py` | Exact source/test area described | Current migration chain predecessor | `READ` |
| `apps/study-server/alembic/versions/20261214_02_seed_topcv_it_categories.py` | Exact source/test area described | Current migration chain | `READ` |
| `apps/study-server/alembic/versions/20261214_03_user_bio.py` | Exact source/test area described | Current migration chain head | `READ` |
| `infra/postgres/study-server/study.sql` | Exact source/test area described | Candidate DDL for courses, lessons, uploads and audit | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | Exact source/test area described | Typed API ID/path registry | `READ` |
| `apps/study-client/src/app/core/http/mentor-api.service.ts` | Exact source/test area described | Mentor request transport/auth | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Exact source/test area described | Admin request transport/auth | `PLANNED` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | Exact source/test area described | Shared Mentor API model types | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Exact source/test area described | Shared Admin API model types | `READ` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Exact source section/file | Existing Admin course response guards reused by AD-07 | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Exact source section/file | Reuse route loading/error state in AD-07 | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Exact source/test area described | Mentor route composition | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Exact source/test area described | Admin route composition | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | Exact source/test area described | Mentor course list/create page behavior | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` | Exact source/test area described | Mentor course list/create template | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.css` | Exact source/test area described | Mentor course list/create presentation | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts` | Exact source/test area described | Mentor course list/create regression tests | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/data-access/me02-courses.service.ts` | Exact source/test area described | Mentor course API data access | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.ts` | Exact source/test area described | Course workspace and submit action | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.html` | Exact source/test area described | Course workspace template | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.spec.ts` | Exact source/test area described | Course workspace regression tests | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/data-access/me03-workspace.service.ts` | Exact source/test area described | Course workspace API data access | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.ts` | Exact source/test area described | Lesson creation and upload flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.html` | Exact source/test area described | Lesson creation template | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.spec.ts` | Exact source/test area described | Lesson creation regression tests | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME04/data-access/me04-lecture-create.service.ts` | Exact source/test area described | Lesson create/upload data access | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Exact source/test area described | Admin course queue page behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Exact source/test area described | Admin course queue template | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.css` | Exact source/test area described | Admin course queue presentation | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Exact source/test area described | Admin queue regression tests | `READ` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | Exact source/test area described | Admin course queue API | `READ` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api-boundary.ts` | Exact source/test area described | Admin course queue response validation | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.ts` | Exact source/test area described | Admin course detail/review page behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html` | Exact source/test area described | Admin course detail/review template | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | Exact source/test area described | Admin course review regression tests | `READ` |
| `apps/study-client/src/app/features/admin/AD07/data-access/ad07-api.service.ts` | Exact source/test area described | Admin course review data access | `READ` |
| `apps/study-client/src/app/features/admin/AD07/data-access/ad07-api-boundary.ts` | Exact source/test area described | Admin course review response validation | `READ` |
| `apps/study-client/src/app/features/admin/AD07/models/ad07-screen.model.ts` | Exact source/test area described | Admin course detail view mapping | `READ` |
| `apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` | Exact source/test area described | Mentor course list contract regressions | `READ` |
| `apps/study-server/tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py` | Exact source/test area described | Mentor lecture creation contract regressions | `READ` |
| `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` | Exact source/test area described | Admin course list and filter regressions | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_74_admin_course_detail/test_admin_course_detail.py` | Exact source/test area described | Admin course detail regressions | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_76_admin_course_status/test_admin_course_status.py` | Exact source/test area described | Admin status and audit regressions | `PLANNED` |
| `apps/study-server/tests/modules/mentor/api_107_mentor_courses_create/test_mentor_courses_create.py` | Exact source/test area described | Check for existing Mentor course creation tests | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_118_mentor_course_submit/__init__.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/mentor/api_118_mentor_course_submit/models.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/mentor/api_118_mentor_course_submit/query.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/mentor/api_118_mentor_course_submit/validate.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/mentor/api_118_mentor_course_submit/view.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/tests/modules/mentor/api_118_mentor_course_submit/test_mentor_course_submit.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/__init__.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/models.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/query.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/validate.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/view.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/tests/modules/admin/api_119_admin_course_review_detail/test_admin_course_review_detail.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_120_admin_course_review_decision/__init__.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_120_admin_course_review_decision/models.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_120_admin_course_review_decision/query.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_120_admin_course_review_decision/validate.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/app/modules/admin/api_120_admin_course_review_decision/view.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/tests/modules/admin/api_120_admin_course_review_decision/test_admin_course_review_decision.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-server/alembic/versions/20261215_04_course_review_lifecycle.py` | Planned new task source or regression test | Implement Course-level review lifecycle approved by user | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/00-overview.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/01-ui-elements.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/02-events.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/03-data-flow.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/04-api-integration.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/05-business-rules.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/06-navigation.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/07-test-cases.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/README.md` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-clean.png` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-numbered.png` | Full screen package file | Required ME-02 workflow evidence: mentor course list and creation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02.md` | Screen reference and linked elements | Compare ME-02 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/code.html` | Screen reference and linked elements | Compare ME-02 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_PLAN.md` | Screen reference and linked elements | Compare ME-02 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_markers.json` | Screen reference and linked elements | Compare ME-02 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/00-overview.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/01-ui-elements.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/02-events.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/03-data-flow.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/04-api-integration.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/05-business-rules.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/06-navigation.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/07-test-cases.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/README.md` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/screen-clean.png` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/screen-numbered.png` | Full screen package file | Required ME-03 workflow evidence: mentor workspace and review submission | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03.md` | Screen reference and linked elements | Compare ME-03 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/code.html` | Screen reference and linked elements | Compare ME-03 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_PLAN.md` | Screen reference and linked elements | Compare ME-03 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_markers.json` | Screen reference and linked elements | Compare ME-03 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/00-overview.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/01-ui-elements.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/02-events.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/03-data-flow.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/04-api-integration.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/05-business-rules.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/06-navigation.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/07-test-cases.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/images/README.md` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/images/screen-clean.png` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/images/screen-numbered.png` | Full screen package file | Required ME-04 workflow evidence: lesson creation and media upload | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04.md` | Screen reference and linked elements | Compare ME-04 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/code.html` | Screen reference and linked elements | Compare ME-04 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_PLAN.md` | Screen reference and linked elements | Compare ME-04 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_markers.json` | Screen reference and linked elements | Compare ME-04 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/00-overview.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/01-ui-elements.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/02-events.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/03-data-flow.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/04-api-integration.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/05-business-rules.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/06-navigation.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/07-test-cases.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/README.md` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-clean.png` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-numbered.png` | Full screen package file | Required AD-06 workflow evidence: Admin course review queue | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06.md` | Screen reference and linked elements | Compare AD-06 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/code.html` | Screen reference and linked elements | Compare AD-06 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06_PLAN.md` | Screen reference and linked elements | Compare AD-06 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06_markers.json` | Screen reference and linked elements | Compare AD-06 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/00-overview.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/01-ui-elements.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/02-events.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/03-data-flow.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/04-api-integration.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/05-business-rules.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/06-navigation.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/07-test-cases.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/README.md` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-clean.png` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-numbered.png` | Full screen package file | Required AD-07 workflow evidence: Admin course detail and decision | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07.md` | Screen reference and linked elements | Compare AD-07 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/code.html` | Screen reference and linked elements | Compare AD-07 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_PLAN.md` | Screen reference and linked elements | Compare AD-07 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_markers.json` | Screen reference and linked elements | Compare AD-07 DD with its Stitch reference before implementation | `PLANNED` |
| `apps/study-server/app/modules/` | Bounded search for current numbered API identifiers #108–#111 | Confirm whether the runtime route inventory has these source modules | `READ` |
| `apps/study-server/tests/modules/` | Bounded search for API identifiers #108–#111 | Confirm current focused test package inventory | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Thêm trạng thái chờ duyệt và lý do từ chối cho Course | Persist the course review lifecycle in Study Server | Source migration/model/service tests prove pending, published, rejected, and reason persistence |
| Gửi khóa học của giáo viên sang hàng chờ Admin | Submit an owned draft course through the Mentor flow | API/UI result and Admin queue show the same pending course |
| Hiển thị khóa học cùng bài giảng trong Admin detail | Load and render complete course details and ordered lectures | Admin sees course metadata and all ten lessons before deciding |
| Duyệt hoặc từ chối khóa học tại Admin | Apply each Admin decision through the Course workflow | Approved seed publishes; rejected QA course retains visible reason and stays unpublished |
| Tạo seed khóa học với mười bài giảng và video 5 giây | Persist realistic seed content through the teacher workflow | Ten lessons and uploaded playable `s2w` video are verified |
| Xác minh luồng tạo, duyệt và xuất bản khóa học | Run focused regressions and end-to-end scenarios | Worklog contains exact IDs, checks, and remaining limitations |

## SEED_MANIFEST

- Published Course ID 6: Python thực chiến với AI: lộ trình từ nền tảng đến dự án — S2W seed 2026-12-15.
- Lesson IDs 2–11, in order:
  1. Chào mừng và thiết lập môi trường Python
  2. Biến, kiểu dữ liệu và biểu thức
  3. Điều khiển luồng với điều kiện và vòng lặp
  4. Hàm, module và tái sử dụng mã
  5. Cấu trúc dữ liệu: list, dict và set
  6. Đọc ghi tệp và xử lý dữ liệu CSV
  7. Xử lý ngoại lệ và ghi log
  8. Kiểm thử tự động bằng pytest
  9. Gọi API và xử lý JSON an toàn
  10. Dự án cuối khóa: phân tích dữ liệu tuyển dụng
- Lesson 1 has UploadAsset ID 1, an actual MP4 with measured duration 4.994 seconds and 1280×720 resolution; a headless browser screenshot confirmed centered s2w text.
- Rejected QA Course ID 7 is separate from the published seed. The exact saved Admin reason is recorded in HANDOFF.

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type test --limit 3` (Node unavailable)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/test-course-create-lesson-publish.md`
    - carry_forward: existing request and initial leaf plan reviewed; no prior completion evidence.
  - path: `.agents/worklog/2026-12-12/ad03-demo-ui-ux-logic-fix-test.md`
    - carry_forward: earlier Admin browser run only reached login without a local Admin session; AD03 API/unit tests were fake-backed. It made no fixture writes.
  - path: `.agents/worklog/2026-12-12/ad07-demo-test-fix.md`
    - carry_forward: earlier AD07 run reported local DB authentication failure and no fixture creation; prior mock tests/build do not prove authenticated browser behavior. Recheck current modified DB config and runtime before writes.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: A teacher creates a realistic course, adds 10 lessons and a 5-second video showing `s2w`, submits it for Admin review, and Admin can approve or reject with a stated reason. Approval publishes the course.
- Canonical contract/approved DD: user request plus current registered Study Web/Study Server contracts and source. Do not infer missing endpoints or fields.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Thêm trạng thái chờ duyệt và lý do từ chối cho Course | new → 99% | Migration, state transitions, API tests and local persistence confirm reason handling |
| Gửi khóa học của giáo viên sang hàng chờ Admin | new → 99% | Mentor API/UI submission appears in Admin queue as pending |
| Hiển thị khóa học cùng bài giảng trong Admin detail | new → 99% | Admin review detail shows course, ten ordered lessons, assets and video |
| Duyệt hoặc từ chối khóa học tại Admin | new → 99% | Local approve and reject branches passed; rejection reason persisted |
| Tạo seed khóa học với mười bài giảng và video 5 giây | new → 99% | Course 6 has ten lessons; browser loaded s2w MP4 for 4.994s |
| Xác minh luồng tạo, duyệt và xuất bản khóa học | new → 99% | Focused tests and local end-to-end flow completed; findings recorded |

## CURRENT_BEHAVIOR

- API #107 and ME-02 create Mentor-owned Course records as DRAFT. API #46 now filters DRAFT, PENDING_REVIEW, REJECTED and PUBLISHED.
- API #47 creates PUBLISHED lessons and attached UploadAssets only while parent Course is DRAFT or REJECTED; it locks the parent and projects the first video asset URL into video_url.
- APIs #118–#120 implement Course-level submission, Admin detail, approval/publication and reason-bearing rejection. Public catalog/curriculum remain limited to published Course data.
- Local PostgreSQL is at Alembic revision 20261215_04; production DB/schema/deployment are not verified.

## SOURCE_TRACE

```text
ME-02 / API #107 -> ME-04 / API #34 upload -> API #47 lesson create -> ME-03 / API #118 submit -> AD-06 / API #73 review queue -> AD-07 / API #119 detail -> API #120 approve/reject -> public #06/#09.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Formal Study OpenAPI contract artifact | API routes and client constants are wired; no generated Study OpenAPI artifact exists. | FORMAL_OPENAPI_NOT_FOUND | Current implementation is source-backed; generated contract coverage remains absent. |
| Video duration | Browser metadata measured 4.994 seconds at 1280×720; frame shows s2w. | VERIFIED_WITHIN_5_SECONDS | UI time display truncates to 0:04; media itself is approximately five seconds. |
| Local video availability | Public URL is served by temporary local Moto S3-compatible storage at 127.0.0.1:5002. | LOCAL_ONLY | URL is accessible while the Moto service remains running; no production storage is configured/verified. |

## CHANGES

- Added nullable courses.review_reason with forward-only Alembic migration 20261215_04.
- Added Mentor API #118 submit, Admin APIs #119 detail and #120 decision; wired all three into app/api/v1.py and the Study Web API registry.
- Changed API #46 status filters and API #47 lesson parent lock, allowed parent statuses and video_url projection.
- Added Mentor ME-03 submission, Admin AD-06 review filtering and AD-07 full Course/lesson detail and decision controls; updated ME-02 status labels.
- Updated API/screen catalogs and Study Server/Web/project context pages with current source and runtime evidence.
- Preserved unrelated pre-existing worktree changes; did not stage or commit.
- CONTEXT_UPDATES: server routes/architecture/tests/database; web Study INDEX; project contract registry; Study Web endpoint/screen catalogs.
- Target progress updates and completion evidence are recorded below.

## VERIFICATION

| Command/check | Result | Status |
|---|---|---|
| `cd apps/study-server && ./.venv/bin/pytest -q tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py tests/modules/mentor/api_118_mentor_course_submit/test_mentor_course_submit.py tests/modules/admin/api_119_admin_course_review_detail/test_admin_course_review_detail.py tests/modules/admin/api_120_admin_course_review_decision/test_admin_course_review_decision.py` | 79 passed; one upstream Starlette/httpx deprecation warning | PASS |
| `cd apps/study-client && PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH ./node_modules/.bin/ng test --watch=false --include src/app/features/admin/AD06/pages/ad06-page.spec.ts --include src/app/features/admin/AD07/pages/ad07-page.spec.ts --include src/app/features/mentor/ME02/pages/me02-page.spec.ts --include src/app/features/mentor/ME03/pages/me03-page.spec.ts` | 4 spec files / 30 tests passed | PASS |
| `cd apps/study-client && PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH ./node_modules/.bin/ng build --output-path /tmp/study2work-course-review-build` | Build completed; initial bundle 630.23 kB exceeds 500 kB budget and AD07 component stylesheet exceeds 4 kB warning budget | PASS_WITH_BUDGET_WARNINGS |
| Initial Angular build to repository dist | Compilation succeeded but final cleanup got EACCES unlinking a pre-existing protected artifact; rerun wrote to /tmp and completed | RECOVERED |
| Public curriculum probe script | First assertion assumed a raw array; source returns Page with items/pagination. Corrected the probe and verified all ten ordered lessons; no product code change was needed | TEST_SCRIPT_CORRECTED |
| Scoped Ruff and format checks for changed server modules/tests/migration | Passed; app/api/v1.py required excluding existing I001/E501 baseline findings | PASS_WITH_BASELINE_EXCLUSIONS |
| Runtime OpenAPI inspection | 104 /api/v1 path templates, 123 operations; new #118–#120 present | PASS |
| Local PostgreSQL migration | Upgraded from 20261214_03 to 20261215_04; review_reason exists | PASS_LOCAL_ONLY |
| Local API + browser E2E | Published Course 6 with ten lessons; rejected Course 7 reason persisted. After stopping temporary port 3004, current local API on port 3003 returned Course 6 as PUBLISHED, curriculum with 10 lessons ordered 1–10, and 404 for Course 7. Video GET returned HTTP 200, video/mp4, 31,488 bytes | PASS_LOCAL_ONLY |
| node scripts/validate-agent-context.mjs (via installed Node 22 path) | Exit 1: AGENT_CONTEXT_INVALID due to existing missing Db Admin/contracts paths, orphan skills, broken context references and other unrelated worktree deletions. No course-review-specific findings after checking the target progress range. | BLOCKED_BY_PREEXISTING_CONTEXT_CHANGES |

## HANDOFF

- Remaining limitations: no full backend/frontend suite rerun after these changes; generated Study OpenAPI artifact is absent; production schema, deployment and object storage were not touched or verified. The seed video URL depends on local Moto remaining online.
- Task outcome: complete. The published seed is Course ID 6 with lesson IDs 2–11; the separate rejected QA Course is ID 7 and retains its Admin reason.
- Exact rejection reason: Bổ sung mục tiêu học tập đo lường được, nội dung đầy đủ cho từng bài và nguồn tham khảo; bản hiện tại chỉ mô tả mục đích kiểm thử.
- Task objectives are complete; this repository validator requires active target entries to stay within 0–99%. The six task targets remain at 99% while the worklog records completion. Repository-wide validation is blocked by pre-existing missing contexts/deletions and the concurrent tracker entries outside this task.
