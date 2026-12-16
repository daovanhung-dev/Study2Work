---
task_id: "2026-12-15-remove-course-tuition"
date: "2026-12-15"
primary_task_type: "coding"
secondary_task_types: ["fix"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web and Study Server Course API contract", "Study Server course/payment storage"]
status: "COMPLETED_LOCAL"
---

# Worklog: Remove course tuition from product


## READ_PLAN


| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Load flow, read-set, worklog, evidence and scope registry | Required project router | `READ` |
| `.agents/context-map.md` | Scope tree and cross-scope contract tree | Route affected Study Web and Study Server scopes | `READ` |
| `.agents/context-manifest.json` | Registered web screen workflow, its source paths, and Study Server route paths for course/payment APIs | Confirm canonical skill/workflow and source map | `READ` |
| `.agents/project/agent-control.md` | Target tracking, read-set, worklog, verification | Follow leaf-target and evidence rules | `READ` |
| `.agents/target.md` | Current tracker table before preserving/adding this task's leaf targets | Avoid overwriting active targets | `READ` |
| `.agents/worklog/README.md` | Read-set, selector, target and evidence rules | Create compliant task log | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections and row format | Structure this worklog | `READ` |
| `scripts/select-worklogs.mjs` | CLI selection behavior and same-type prior log paths | Required coding preflight | `CHECKED_BY_TOOL` |
| `.agents/web-work/MAP.md` | Study Web scope routing | Route Course UI/API callers | `READ` |
| `.agents/web-work/study/MAP.md` | Course screen/API subcontext route | Identify affected screens, DD and source | `READ` |
| `.agents/server-study/MAP.md` | Study Server route for course, enrollment, order/payment and DB | Identify handlers, persistence and focused tests | `READ` |
| `.agents/worklog/2026-12-15/mentor-course-create-form.md` | Carry-forward facts for the initial ME-02 form task | Required same-type prior-worklog review | `READ` |
| `.agents/worklog/2026-12-15/mentor-courses-ui.md` | Carry-forward facts for Mentor course screen changes | Required same-type prior-worklog review | `READ` |
| `.agents/worklog/2026-12-15/public-footer-learning-constellation.md` | Carry forward only shared Study Web UI conventions | Required same-type prior-worklog review | `READ` |
| `.agents/web-work/study/AGENTS.md` | Source-edit rules matching Study Web screen/API client layer | Follow scope conventions | `READ` |
| `.agents/web-work/study/INDEX.md` | ME-02 and affected Course/payment screen/API entries only | Route exact screen and callers | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Coding and focused verification rules | Follow registered screen workflow | `READ` |
| `.agents/web-study/frontend-rules.md` | Form/model/client boundary rules relevant to screen edit | Preserve frontend conventions | `READ` |
| `.agents/web-study/design.md` | Form controls, spacing, type and responsive behavior tokens | Keep the remaining form visually balanced | `READ` |
| `.agents/skills/impeccable/SKILL.md` | UI change workflow and required visual checks | Apply the registered UI quality skill to the altered forms | `READ` |
| `.agents/skills/impeccable/reference/layout.md` | Layout refinements for a one-field-removed form | Remove the new whitespace without adding unsupported content | `READ` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Quality floor for Study Web form changes | Review immediately before editing UI | `READ` |
| `.agents/skills/impeccable/scripts/impeccable` | Load design context once for the ME-02 target | Follow the selected UI skill workflow | `READ` |
| `.agents/server-study/AGENTS.md` | Rules for API module, DB migration and tests | Follow server conventions | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Route entries #6/#7/#8/#16/#17/#19/#20/#104/#107 | Confirm route/module mapping | `READ` |
| `.agents/server-study/modules/README.md` | Course/enrollment/order/payment module pointers | Route exact business modules | `READ` |
| `.agents/server-study/core/database-security.md` | Database session/schema/migration rules | Preserve historical rows safely | `READ` |
| `.agents/server-study/database.md` | Migration and physical DB conventions | Make price storage nullable without rewriting history | `READ` |
| `.agents/server-study/tests.md` | Focused module test conventions | Add regression coverage | `READ` |
| `.agents/project/workflows.md` | Coding workflow entry for `server-study` | Follow registered server workflow | `READ` |
| `apps/study-client/src/app/features/guest` | Bounded search for price/tuition/payment content; filename inventory before opening hits | Verify public discovery has no fee display and find any remaining copy | `READ` |
| `apps/study-client/src/app/features/student` | Bounded search for price/tuition/payment/order/checkout content; filename inventory before opening hits | Find enrollment, checkout and payment screens/callers | `READ` |
| `apps/study-client/src/app/features/mentor` | Bounded search for price/tuition/payment content; filename inventory before opening hits | Find create/edit/list fee fields | `READ` |
| `apps/study-client/src/app/features/admin` | Bounded search for price/tuition/payment content; filename inventory before opening hits | Find Admin create/edit/report fee fields | `READ` |
| `apps/study-client/src/app/features/shared/course-catalog` | Bounded search for Course price projections and detail state | Remove price from shared active client contract | `READ` |
| `apps/study-server/app/modules` | Bounded search for `price`, tuition, payment, order and enrollment within Study modules | Locate current API callers, persistence effects and response models | `READ` |
| `apps/study-server/app` | Filename inventory only for route registry and API #16/#17/#19/#104/#107 modules | Resolve current source paths before reading handlers | `READ` |
| `apps/study-server/app/modules` | Filename inventory only for order/payment/enrollment/course modules | Resolve current source paths before reading handlers | `READ` |
| `apps/study-server/tests` | Bounded filename/content query for focused course/enrollment/payment tests | Identify regression test locations | `READ` |
| `infra/postgres/study-server` | Migration filename inventory, then course/payment schema sections only | Preserve existing values and define NULL for new course rows | `READ` |
| `apps/study-client/src/app/features/student` | Filename inventory only for ST-04..ST-07, checkout, order and payment screens | Locate exact Student screen files and route tests | `READ` |
| `apps/study-client/src/app/features/admin/AD06` | Filename inventory only | Locate Admin course creation files | `READ` |
| `apps/study-client/src/app/features/admin/AD08` | Filename inventory only | Locate Admin course-edit draft files | `READ` |
| ME-02 DD package | All sections, image README, clean/numbered screenshots and Stitch HTML | Required screen implementation preflight for changed form | `READ` |
| AD-06 and AD-08 DD packages | Relevant UI, events, data-flow, API, business-rules and test-case sections; image references | Trace Admin create/edit price UI before removal | `READ` |
| ST-04 through ST-07 DD packages | All sections and referenced images for affected enroll/checkout/payment route changes | Trace current free/paid flow and remove checkout state safely | `READ` |
| `apps/study-client/docs/list_endpoint.md` | Rows for #6, #7, #8, #16, #17, #19, #20, #104, #107 | Compare current API catalog with user-approved removal | `READ` |
| `apps/study-client/docs/list_screen.md` | Course and enrollment flow sections | Map UI callers and current direct-enrollment path | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #16/#17 descriptors and route readiness | Remove retired payment API descriptors | `READ` |
| `apps/study-client/src/app/features/guest/shared/models/guest-course.models.ts` | Course fields and response guard | Remove price from public Course projection | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.spec.ts` | Course fixtures and projection assertions | Update fixture contract after price removal | `READ` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.spec.ts` | Course fixtures and projection assertions | Update fixture contract after price removal | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.spec.ts` | Course fixtures and projection assertions | Update fixture contract after price removal | `READ` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | Mentor Course interface/guard | Remove active price field | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` | Create form fields | Remove tuition input and help text | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | Create state, validation, success and Course projection guard | Remove price state and payload field | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.css` | Form layout rules | Rebalance remaining fields after tuition removal | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/data-access/me02-courses.service.ts` | Create request type | Remove price from API request | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts` | Create behavior and Course fixtures | Cover fee-free draft creation | `READ` |
| `apps/study-client/src/app/features/mentor/ME01/pages/me01-page.ts` and `ME01/pages/me01-page.spec.ts` | Course response validation and fixtures | Remove required price projection | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/pages/me03-page.spec.ts` and `ME04/pages/me04-page.spec.ts` | Shared Mentor Course fixtures | Remove obsolete price fixture property | `READ` |
| `apps/study-client/src/app/features/mentor/ME13/pages/me13-page.ts` | Course selection guard | Remove required price projection | `READ` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Course and create/update request interfaces | Remove price fields | `READ` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Course response guards | Remove price requirement | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Course list/detail field renderers | Remove fee label/value | `READ` |
| `apps/study-client/src/app/features/admin/AD06/ui/ad06-screen.ui.ts` | Create dialog and course list columns | Remove fee field/column | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Course list and create form | Remove fee heading, column and input | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Create validation/state/payload | Remove price handling | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Create request and validation cases | Cover price-free course creation | `READ` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` and `ad06-api-boundary.ts` | Create API caller/body boundary | Remove request price | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html` and `ad07-page.ts` | Course detail fields | Remove fee value/label | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | Course detail fixtures/assertions | Update price-free projection | `READ` |
| `apps/study-client/src/app/features/admin/AD08/ui/ad08-screen.ui.ts` and `AD08/pages/ad08-page.html` | Course edit form/preview fields | Remove fee controls/copy | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.ts` | Draft model/dirty/validation/update flow | Remove price state and request field | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.spec.ts` | Edit form and update request | Cover update without price | `READ` |
| `apps/study-client/src/app/features/admin/AD08/data-access/ad08-api.service.ts`, `ad08-api-boundary.ts`, and `models/ad08-screen.model.ts` | Update body boundary and local draft model | Remove price from client contract | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.html` and `ad09-page.spec.ts` | Course status/detail fee projection | Remove fee display and fixture field | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.spec.ts` and `admin-detail-pages.spec.ts` | Admin Course fixtures | Keep test projections aligned | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` | Course/detail/summary guards | Remove price requirements | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-checkout.models.ts` | Order/payment models | Retire after route removal | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | ST-05/ST-06/ST-07 route wiring | Remove checkout and payment routes; retain enrollment result route | `READ` |
| `apps/study-client/src/app/features/student/student.route.spec.ts` | Student route map | Assert no checkout/payment route remains | `READ` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.html`, `st04-page.ts`, `st04-page.spec.ts`, and `data-access/st04-enrollment.service.ts` | Enrollment CTA, state, direct API #19 caller and tests | Enroll every eligible course directly without price branch | `READ` |
| `apps/study-client/src/app/features/student/ST05` | Checkout screen files and service; delete after removing route/caller | Remove fee checkout UI and order creation caller | `READ` |
| `apps/study-client/src/app/features/student/ST06` | Payment screen files and service; delete after removing route/caller | Remove payment UI and payment API caller | `READ` |
| `apps/study-client/src/app/features/student/ST07/pages/st07-page.html`, `st07-page.ts`, `st07-page.spec.ts`, and `data-access/st07-enrollment-result.service.ts` | Enrollment result display | Retain a fee-free confirmation/read-only enrollment result | `READ` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.ts` | Course learning overview model guard | Remove price requirement if present | `READ` |
| `apps/study-server/app/service/report_export/render.py` | Course export column allowlist only | `READ` |
| `apps/study-client/package.json` | Available scripts only | `READ` |
| `apps/study-server/pyproject.toml` | Test/tool configuration only | `READ` |
| `apps/study-client/src/app` | Course price/payment symbol search only | Verify no active course pricing UI/client fields/routes remain |
| `apps/study-server/tests/modules/admin/api_114_admin_directory_export/test_admin_directory_export.py` | Course CSV header/row cases only | Verify the retired tuition column is absent from exports |
| `apps/study-server/tests/service/report_export/test_report_export.py` | Existing renderer test conventions only if export test lacks coverage | Keep the change within verified export behavior |
| `apps/study-server/app/api/v1.py` | Route imports and registration for #16/#17/#19/#46/#104/#107 | Trace active routes before retiring payment and updating creation/enrollment | `READ` |
| `apps/study-server/app/modules/shared/course_catalog/models.py` | Shared active Course response schema | Remove price from Course contract | `READ` |
| `apps/study-server/app/modules/shared/course_catalog/helpers.py` | Course row mapping | Remove legacy price from API projection | `READ` |
| `apps/study-server/app/modules/guest/api_06_courses/query.py`, `models.py`, and `view.py` | Course list SQL/response projection | Stop selecting/returning stored price | `READ` |
| `apps/study-server/app/modules/guest/api_07_courses_search/query.py`, `models.py`, and `view.py` | Course search SQL/response projection | Stop selecting/returning stored price | `READ` |
| `apps/study-server/app/modules/guest/api_08_courses_detail/query.py`, `models.py`, and `view.py` | Course detail SQL/response projection | Stop selecting/returning stored price | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/models.py` and `query.py` | CourseSummary response/select | Remove active price if present | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/models.py`, `query.py`, and `view.py` | Mentor Course list projection | Remove active price from list response | `READ` |
| `apps/study-server/app/modules/mentor/api_107_mentor_courses_create/__init__.py`, `models.py`, `validate.py`, `query.py`, and `view.py` | Create request, validation, insert and response | Make Mentor create omit price | `READ` |
| `apps/study-server/app/modules/admin/course_models.py` | Admin Course schema and mapper | Remove active price from Admin Course projections | `READ` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/__init__.py`, `models.py`, `validate.py`, `query.py`, and `view.py` | Create request, validation, insert and response | Make Admin create omit price | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list/models.py`, `query.py`, and `view.py` | Admin Course list projection | Remove active price if selected | `READ` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/models.py`, `query.py`, and `view.py` | Admin Course detail projection | Remove active price if selected | `READ` |
| `apps/study-server/app/modules/admin/api_75_admin_course_update/models.py`, `validate.py`, `query.py`, and `view.py` | Update request, validation, write and response | Remove price mutation from Admin edit API | `READ` |
| `apps/study-server/app/modules/student/api_16_orders/__init__.py`, `models.py`, `validate.py`, `query.py`, and `view.py` | Order route and persistence effects | Retire order creation while retaining stored order rows | `READ` |
| `apps/study-server/app/modules/student/api_17_payments/__init__.py`, `models.py`, `validate.py`, `query.py`, and `view.py` | Payment route and persistence effects | Retire payment writes while retaining stored transaction rows | `READ` |
| `apps/study-server/app/modules/student/api_19_courses_enrollments/__init__.py`, `models.py`, `validate.py`, `query.py`, and `view.py` | Enrollment request, validation, SQL, transaction and response | Remove historical-price/Paid-Order gate; preserve Student ownership and duplicate safeguards | `READ` |
| `apps/study-server/app/main.py` | App assembly/OpenAPI registration if route changes require it | Verify mounted routes and public schema | `READ` |
| `apps/study-server/app/core` | Filename inventory only for settings/env payment toggles | Locate feature flag to retire only if no remaining payment route uses it | `READ` |
| `apps/study-server/app/core/config.py` | Payment-test settings only | Remove payment-only toggle after route trace | `READ` |
| `apps/study-server/.env.example` | Payment feature flag only | Remove stale payment configuration from developer setup | `READ` |
| `infra/docker/study-server/.env.example` | Payment feature flag only | Remove stale payment configuration from deployment template | `READ` |
| `infra/docker/study-server/docker-compose.yml` | Study Server env references only | Remove stale payment configuration wiring if present | `READ` |
| `infra/docker/study-server/compose.yaml` | Study Server env references only | Remove stale payment configuration wiring if present | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` and `student.route.spec.ts` | Student route declarations and route assertions | Retire checkout/payment routes while preserving enrollment result navigation | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` and `student-checkout.models.ts` | Active course/order/payment DTOs | Remove obsolete price/order/payment client contract | `READ` |
| `apps/study-client/src/app/features/student/ST05` and `ST06` route/API references | Caller inventory only | Ensure no remaining consumers before retiring screen packages | `READ` |
| `apps/study-server/app/api/v1.py` | Payment/order imports and route declarations | Retire active order/payment/provider endpoints while retaining #19 enrollment | `READ` |
| `apps/study-server/app/modules/student/api_19_courses_enrollments` | Enrollment request, validation, SQL, transaction and response | Preserve auth/status/duplicate/progress behavior while removing price gate | `READ` |
| `apps/study-server/app/modules/student/api_16_orders` and `api_17_payments` references | Bounded search for imports and call sites | Confirm modules can be retired without breaking unrelated APIs | `READ` |
| `apps/study-client/src/app/features/shared/SH01/models/sh01-catalog.models.ts` and `SH01/pages/sh01-page.spec.ts` | Catalog Course projection and fixtures | Remove legacy price from shared public catalog client model | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.spec.ts` | Course-option fixtures only | Keep Admin quiz workflow fixtures aligned to price-free Course projection | `READ` |
| `apps/study-server/app/modules/admin/api_114_admin_directory_export/query.py` | Course export columns only | Remove tuition from Admin course export output | `READ` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/query.py` | Course projection columns only | Check review detail does not require price | `READ` |
| `apps/study-server/tests/modules/student/test_learning_extensions_guards.py` | Route/storage guard assertions | Update assertions for retired payment endpoints while preserving historical storage guards | `READ` |
| `apps/study-server/tests/modules/student/api_19_courses_enrollments/test_course_enrollment.py` | New API #19 view regression cases | Prove published historical-price courses enroll without an order and still create progress | `READ` |
| `apps/study-server/tests/modules/mentor/api_107_mentor_courses_create/test_mentor_courses_create.py` | New API #107 view regression cases | Prove Mentor course creation accepts no price and stores no new amount | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` | Course response projection | Remove obsolete price requirement | `READ` |
| `apps/study-client/src/app/features/shared/SH07/data-access/README.md` and `models/README.md` | Content search results for fee/payment references only | Confirm whether learning list documentation contains any Course price contract | `READ` |
| `infra/docker/study-server` | Filename inventory for env/compose configuration only | Find exact payment-flag configuration files before opening | `READ` |
| `apps/study-server/app/api/v1.py` | Route import blocks and registration for #16/#17/#19/#46/#104/#107 | Trace mounted endpoints | `READ` |
| `apps/study-server/tests/modules/guest/api_06_courses/test_courses.py` | Course list fields and response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/guest/api_07_courses_search/test_courses_search.py` | Course search fields and response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/guest/api_08_courses_detail/test_courses_detail.py` | Course detail fields and response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/student/api_20_users_me_courses/test_user_courses.py` | CourseSummary response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` | List projection assertions | Ensure price-free Mentor response | `READ` |
| `apps/study-server/tests/modules/mentor/api_107_mentor_courses_create` | Filename inventory; add focused tests only if no existing suite | Price-free request/response regression coverage | `READ` |
| `apps/study-server/tests/modules/admin/api_104_admin_courses_create/test_admin_courses_create.py` | Create request/response/schema cases | Ensure price-free Admin create contract | `READ` |
| `apps/study-server/tests/modules/admin/api_73_admin_courses_list/test_admin_courses_list.py` | Course list response assertions | Ensure price-free Admin list projection | `READ` |
| `apps/study-server/tests/modules/admin/api_74_admin_course_detail` | Filename inventory and detail response assertion | Ensure price-free Admin detail projection | `READ` |
| `apps/study-server/tests/modules/admin/api_75_admin_course_update` | Filename inventory and update request tests | Remove tuition mutation contract | `READ` |
| `apps/study-server/tests` | Route registration test filename inventory only | Locate existing API path/OpenAPI assertions for #16/#17 removal | `READ` |
| `apps/study-server/tests/modules/student/api_19_courses_enrollments` | Filename inventory only; create a focused API test if absent | Verify direct free enrollment against legacy price | `READ` |
| `apps/study-server/tests/modules/student/api_16_orders` and `api_17_payments` | Filename inventory only | Find route tests to remove or replace with retired-route assertions | `READ` |
| `infra/postgres/study-server/study.sql` | `courses` price and `payments`/`orders` DDL only | Confirm historical storage and nullable new-row strategy | `READ` |
| `infra/postgres/study-server/migrations/20261212_learning_extensions.sql` | Course/order/payment DDL only | Confirm whether local extension adds storage to retain | `READ` |
| `apps/study-server/alembic/versions` | Filename inventory only | Identify migration head and exact predecessor | `READ` |
| `apps/study-server/alembic/versions/20261215_04_course_review_lifecycle.py` | Revision metadata and any courses DDL | Chain additive nullable-price revision safely | `READ` |
| `apps/study-server/alembic/versions/20261214_01_course_category.py` | Revision metadata only | Confirm existing migration lineage if needed | `READ` |
| `apps/study-server/alembic/versions/20261216_05_course_price_archive.py` | New revision metadata and forward-only behavior | Drop the default for future rows and retain all historical price values unchanged | `READ` |
| `apps/study-server/alembic/env.py` | Schema configuration and migration context | Follow existing migration schema pattern | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | ME-02, AD-06, AD-08, ST-04..ST-07 locators/status | Resolve exact DD packages for affected screens | `READ` |
| `.agents/server-study/apis/declared-routes.md` | #16/#17/#19/#104/#107 current source notes | Update canonical source route status/contract | `READ` |
| `.agents/server-study/modules/README.md` | Course create/edit and #16–#20 sections | Update current source context after change | `READ` |
| `.agents/web-work/study/INDEX.md` | Course create/edit and Student enrollment/payment sections | Update screen and API caller context | `READ` |
| `apps/study-client/docs/list_endpoint.md` | #16/#17/#19/#104/#107 and Course schema rows | Update public API catalog | `READ` |
| `apps/study-client/docs/list_screen.md` | F03 and ME-02/AD-06/AD-08/ST-04..ST-07 entries | Update product flow and screen status | `READ` |
| `apps/study-server/app/api/v1.py` | Route imports and registration for #16/#17/#19/#46/#104/#107 | Trace active routes before retiring payment and updating creation/enrollment | `READ` |
| `apps/study-server/app/main.py` | App assembly/OpenAPI registration only if route changes require it | Verify mounted routes and public schema | `READ` |
| `apps/study-server/app/modules/shared/course_catalog/models.py` | Shared active Course response schema | Remove price from Course contract | `READ` |
| `apps/study-server/app/modules/shared/course_catalog/helpers.py` | Course row mapping | Remove legacy price from API projection | `READ` |
| `apps/study-server/app/modules/admin/course_models.py` | Admin shared Course schema/mapping | Remove active price field from Admin Course projections | `READ` |
| `apps/study-server/app/modules/guest/api_06_courses/query.py` | List select and response mapping | Stop selecting/returning stored price | `READ` |
| `apps/study-server/app/modules/guest/api_07_courses_search/query.py` | Search select and response mapping | Stop selecting/returning stored price | `READ` |
| `apps/study-server/app/modules/guest/api_08_courses_detail/query.py` | Detail select and response mapping | Stop selecting/returning stored price | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/models.py` | CourseSummary response fields | Remove active price if present | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/query.py` | CourseSummary select/projection | Remove active price if present | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses` | Module route/list response files only | Remove price from Mentor Course list responses if present | `READ` |
| `apps/study-server/app/modules/mentor/api_107_mentor_courses_create` | Request, validation, SQL and response files only | Make Mentor create omit price | `READ` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create` | Request, validation, SQL and response files only | Make Admin create omit price | `READ` |
| `apps/study-server/app/modules/admin/api_73_admin_courses_list` and `api_74_admin_course_detail` | Course projections only | Remove active price from Admin list/detail | `READ` |
| `apps/study-server/app/modules/admin/api_75_admin_course_update` | Update request, validation, SQL and response files | Remove price mutation from Admin edit API | `READ` |
| `apps/study-server/app/modules/student/api_16_orders` and `api_17_payments` | Route handlers, SQL effects and module exports | Retire order/payment mutation paths, retain data tables | `READ` |
| `apps/study-server/app/modules/student/api_19_courses_enrollments` | Enrollment request, validation, SQL, transaction and response | Remove historical-price/Paid-Order gate; preserve Student ownership and duplicates | `READ` |
| `apps/study-server/app/core` | Filename inventory only for settings/env payment toggles | Locate feature flag to retire only if no remaining payment route uses it | `READ` |
| `apps/study-server/tests/modules/guest/api_06_courses/test_courses.py` | Course list fields and response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/guest/api_07_courses_search/test_courses_search.py` | Course search fields and response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/guest/api_08_courses_detail/test_courses_detail.py` | Course detail fields and response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/student/api_20_users_me_courses/test_user_courses.py` | CourseSummary response assertions | Regression coverage for price-free projection | `READ` |
| `apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` | List projection and any create path test | Ensure price-free Mentor response | `READ` |
| `apps/study-server/tests/modules/admin/api_104_admin_courses_create/test_admin_courses_create.py` | Create request/response/schema cases | Ensure price-free Admin create contract | `READ` |
| `apps/study-server/tests/modules/admin/api_75_admin_course_update` | Filename inventory and focused course update request tests | Remove tuition mutation contract | `READ` |
| `apps/study-server/tests` | Route registration test filename inventory only | Locate existing API path/OpenAPI assertions for #16/#17 removal | `READ` |
| `infra/postgres/study-server/study.sql` | `courses` price and `payments`/`orders` DDL only | Confirm historical storage and nullable new-row strategy | `READ` |
| `infra/postgres/study-server/migrations/20261212_learning_extensions.sql` | Course/order/payment DDL only | Confirm whether local extension adds storage to retain | `READ` |

| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-08_chinh-sua-khoa-hoc/AD-08.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-09-thay-doi-trang-thai-xoa-khoa/AD-09.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/ST-04.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-05-KiemTraDonHangCheckout/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-05_kiem-tra-don-hang-checkout/ST-05.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-06-ThucHienThanhToan/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-06_thuc-hien-thanh-toan/ST-06.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/00-overview.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/01-ui-elements.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/02-events.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/03-data-flow.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/04-api-integration.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/05-business-rules.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/06-navigation.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/07-test-cases.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/code.html` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/images/README.md` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/images/screen-clean.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/images/screen-numbered.png` | Full DD/image preflight for the affected screen | Preserve supported behavior while removing all tuition/payment UI | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-07_ket-qua-dang-ky-khoa-hoc/ST-07.md` | Canonical screen Stitch source | Compare current source boundaries with screen intent | `READ` |
| `apps/study-client/src/app/features/admin/AD07/data-access/ad07-api.service.ts` | `getCourse` endpoint and API #119 descriptor | Match shared AD-07 test requests to the current review API | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.spec.ts` | Catalog descriptor count and active IDs | Update registry assertions after retiring four endpoints | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-surface.spec.ts` | AD-06 list surface header count | Align its count with fee-column removal | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xóa học phí khỏi form tạo khóa học Mentor | Remove price input, validation, state and request property from ME-02 | Focused screen behavior no longer renders or sends price; draft create still works |
| Xóa học phí khỏi form tạo và sửa khóa học Admin | Remove price input/read-only draft state from AD-06/AD-08 | Admin screens contain no active fee field and preserve other supported metadata |
| Xóa học phí khỏi hợp đồng Course đang hoạt động | Remove price from Course API response/request DTOs and client projections | API tests/schemas and client models omit price; legacy values stay stored |
| Gỡ màn hình và tuyến thanh toán Student | Remove paid checkout and payment UI/routes while retaining enrollment result | No Student route or CTA opens a fee/payment UI |
| Gỡ API order/payment khỏi luồng ghi danh mới | Retire order/payment/provider entry points for fee flow | API route/client checks show no active fee transaction path; records remain stored |
| Ghi danh trực tiếp không xét giá lịch sử | Make #19 direct enrollment independent of historical course price | Eligible legacy-priced course enrolls without order/payment and preserves auth/duplicate safeguards |
| Giữ giá và giao dịch cũ, không gán giá cho khóa mới | Make legacy price nullable and omit it on course creation | Migration keeps existing prices and payment rows; new rows have NULL price |


## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3` (initial attempt: Node not found on inherited PATH; rerun with project-compatible Node path)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/mentor-course-create-form.md`
    - carry_forward: read next; preserve existing ME-02 changes and prior UI evidence.
  - path: `.agents/worklog/2026-12-15/mentor-courses-ui.md`
    - carry_forward: read next; preserve prior Mentor UI work.
  - path: `.agents/worklog/2026-12-15/public-footer-learning-constellation.md`
    - carry_forward: read only for possible shared frontend constraints.
- shortage: `none`


## EXPECTED_BEHAVIOR

- Requirement: Remove all active course tuition and new payment collection across Study Web and Study Server; retain existing course price values and payment transactions internally; all eligible courses enroll directly for free.
- Canonical contract/approved DD: User-approved implementation plan in conversation; current source and runnable tests will be recorded separately.


## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Xóa học phí khỏi form tạo khóa học Mentor | `new → 100%` | ME-02 accepts only title/description, uses a balanced one-column layout, and the passing screen spec verifies price-free draft creation. |
| Xóa học phí khỏi form tạo và sửa khóa học Admin | `new → 100%` | AD-06 create/list, AD-08 draft/update, AD-07 review and AD-09 actions no longer expose or send a fee; client suite passes. |
| Xóa học phí khỏi hợp đồng Course đang hoạt động | `new → 100%` | Guest/Mentor/Admin/Student Course projections and create/update DTOs omit price; API and model guards updated. |
| Gỡ màn hình và tuyến thanh toán Student | `new → 100%` | ST-05/ST-06 components, services, models and routes removed; ST-07 remains read-only. |
| Gỡ API order/payment khỏi luồng ghi danh mới | `new → 100%` | #16/#17 router modules and client descriptors removed; existing payments storage remains intact. |
| Ghi danh trực tiếp không xét giá lịch sử | `new → 100%` | #19 creates enrollment/progress without querying Course price or orders; focused regression test covers a non-zero historical price. |
| Giữ giá và giao dịch cũ, không gán giá cho khóa mới | `new → 100%` | Forward-only migration makes existing `courses.price` nullable and removes its default without changing stored values; DDL updated. Migration was not applied. |

## CURRENT_BEHAVIOR

- Source/config: all active Course projections and create/update request bodies are fee-free; Student enrollment uses #08/#15 → #19 → #20; order/payment routes and Student checkout pages are absent. Historical `courses.price` values and internal transaction rows remain stored.
- Runnable tests: Study Web 620/620 passed; 15 focused Study Server test targets passed (196 tests).
- Runtime wiring: source and local build/tests are verified. Browser visual QA could not be completed because the browser attachment requires a network policy update. The migration is present but unapplied; no live DB or deployment behavior is claimed.

## SOURCE_TRACE

```text
Mentor/Admin create -> #107/#104 without price -> course row with no price default -> fee-free Course response
Guest/Mentor/Admin/Student Course readers -> fee-free response models/guards -> no price in active UI or exports
Student eligible enrollment -> #08 PUBLISHED + authenticated #15 -> #19 enrollment + initial lesson progress -> #20 ACTIVE confirmation
#16/#17 order/payment routes and ST-05/ST-06 client flow -> retired; existing transaction storage retained
Legacy Course storage -> nullable price with no default via forward-only migration; old stored values remain untouched
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Historical Course prices | DDL retains nullable `courses.price`; migration removes default and preserves existing values | `VERIFIED_IN_SOURCE; MIGRATION_NOT_APPLIED` | Existing values are internal history only; no active API/UI or enrollment branch consumes them. |
| Historical transaction rows | Existing `payments` storage is retained; new #16/#17 write routes are removed | `VERIFIED_IN_SOURCE` | No new checkout/payment records are created by the active flow; live DB state not checked. |
| Browser visual demo | Chrome attachment returned “Browser attachment requires a network policy”; no local browser tab could be opened | `NOT_VERIFIED` | UI changes have source and full automated suite coverage, but visual behavior in a running browser remains unobserved. |
| Agent context validation | `scripts/validate-agent-context.mjs` reports existing `ORPHAN_SKILL_RESOURCE` and `CONTEXT_STALE` findings after map regeneration | `AGENT_CONTEXT_INVALID` | Repository context validator is not clean; no unrelated context cleanup was attempted. |

## CHANGES

- Files changed: Study Client course models/guards, Mentor/Admin course forms and lists, Student enrollment flow/routes, Study Server Course response/create/update/enrollment/report projections, route catalog, database DDL and a forward-only Alembic migration.
- CONTEXT_UPDATES: API route/module/test maps and current screen/API documentation now describe direct community enrollment and retired checkout/payment behavior.
- Context pages changed: `.agents/server-study/apis/declared-routes.md`, `.agents/server-study/modules/README.md`, `.agents/server-study/tests.md`, `.agents/web-work/study/INDEX.md`; generated context maps were refreshed.
- Assumptions: stored Course prices and existing payment transactions remain internal historical data; all eligible new enrollments are direct; no migration was applied to a database.
- Target progress updates and completion evidence: all seven targets reached 100% here; task rows were removed from `.agents/target.md` while pre-existing rows 1–2 were preserved.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm test -- --watch=false` (workdir `apps/study-client`) | 115 files, 620 tests passed | `PASS` |
| `uv run pytest -q` over the 15 affected Study Server targets | 196 passed; one Starlette/httpx deprecation warning | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |
| Scoped source audit for price/payment terms in Study Server app and Study Client app (excluding specs) | No active Course price, tuition, checkout, order or payment references found | `PASS` |
| `node scripts/generate-agent-context-map.mjs --write` | Generated context maps refreshed | `PASS` |
| `node scripts/validate-agent-context.mjs` | Existing `ORPHAN_SKILL_RESOURCE` and `CONTEXT_STALE` findings; validator remains invalid | `BASELINE FINDINGS` |
| Browser visual verification | Attachment blocked by local browser network-policy requirement | `NOT VERIFIED` |
| Database migration apply / deployment | Not performed | `NOT RUN` |

## HANDOFF

- Remaining blockers: none for local implementation; browser visual QA is unavailable in the current desktop browser-policy state. The included migration still needs to be applied through the project's normal database release process.
- Next owner/action: review and release the local code change; apply `20261216_05_course_price_archive.py` through the authorized migration workflow before relying on a deployed schema. No live DB/deployment claim is made.
