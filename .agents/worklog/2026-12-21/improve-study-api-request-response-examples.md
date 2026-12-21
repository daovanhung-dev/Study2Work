---
task_id: "2026-12-21-improve-study-api-request-response-examples"
date: "2026-12-21"
primary_task_type: "docs"
secondary_task_types: ["review"]
project_scopes: ["server-study"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Làm rõ ví dụ Request/Response cho Study API

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Study2Work router, read-set and safety rules | Follow user-provided repository workflow | READ_FROM_CONTEXT |
| `.agents/AGENTS.md` | Load flow, map-first scope selection and worklog requirements | Follow repository context rules | READ_FROM_CONTEXT |
| `.agents/context-map.md` | Study API scope route | Select only server-study | READ_FROM_CONTEXT |
| `.agents/target.md` | Existing tracker and current in-progress rows | Preserve unrelated/in-progress tracker changes | READ_FROM_CONTEXT |
| `.agents/worklog/README.md` | Read-set, prior-log and target rules | Keep this task auditable | READ_FROM_CONTEXT |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match the current worklog structure | READ_FROM_CONTEXT |
| `scripts/select-worklogs.mjs` | CLI and `--type docs --limit 3` behavior | Select same-type worklogs | READ_FROM_CONTEXT |
| `node scripts/select-worklogs.mjs --type docs --limit 3` | Selector output | Review same-type prior decisions | READ |
| `.agents/server-study/MAP.md` | API DD output route | Confirm Study API documentation ownership | READ_FROM_CONTEXT |
| `.agents/server-study/workflows/README.md` | Study API deliverable and Markdown-source boundary | Preserve canonical DD Markdown while updating requested Excel outputs | READ_FROM_CONTEXT |
| `.agents/project/workflows.md` | `Docs/DD` route | Follow documentation workflow | READ_FROM_CONTEXT |
| `.agents/worklog/2026-12-20/export-study-dd-to-excel.md` | Workbook/source mapping and artifact-tool workflow | Preserve workbook layout and source-to-sheet mapping | READ_FROM_CONTEXT |
| `.agents/worklog/2026-12-20/normalize-study-dd-excel-history.md` | Existing history edits and preservation evidence | Retain current history cleanup in the workbooks | READ_FROM_CONTEXT |
| `.agents/worklog/2026-12-20/normalize-study-dd-publish.md` | Current concurrent Study worktree and scope | Preserve unrelated screen publication work | READ_FROM_CONTEXT |
| `docs/outputs/study/api/*.xlsx` | `03_Request` and `04_Response` inventory, all API IDs and source-status counts | Identify exact target and excluded workbook sets | CHECKED_BY_TOOL |
| `docs/outputs/study/api/16_orders.xlsx` | Existing `03_Request` and `04_Response` sheets | Preserve NOT_FOUND API until contract approval | CHECKED_BY_TOOL |
| `docs/outputs/study/api/17_payments.xlsx` | Existing `03_Request` and `04_Response` sheets | Preserve NOT_FOUND API until contract approval | CHECKED_BY_TOOL |
| `docs/outputs/study/api/VERIFICATION_REPORT.xlsx` | Single report worksheet | Preserve report workbook outside Request/Response scope | CHECKED_BY_TOOL |
| `apps/study-server/app/api/v1.py` | Route registration and request/response signatures for API IDs #001–#103 | Verify endpoint and route ownership | READ_FROM_CONTEXT |
| `apps/study-server/app/main.py` | App composition and import-time setup only | Decide whether OpenAPI schema generation is safe and available | CHECKED_BY_TOOL |
| `apps/study-server/app/core/responses.py` | `success_response` envelope fields | Build exact common response examples | READ_FROM_CONTEXT |
| `apps/study-server/app/modules/guest/api_01_auth_register/models.py` | `RegisterRequest` fields | Verify Request example shape | READ_FROM_CONTEXT |
| `apps/study-server/app/modules/guest/api_01_auth_register/view.py` | Register success response and public user mapping | Verify Response example shape and business code | READ_FROM_CONTEXT |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login and refresh success branches | Keep API #003 example tied to login | READ_FROM_CONTEXT |
| `apps/study-server/app/modules/mentor/api_50_mentor_content_create/models.py` | `CreateContentRequest` and response model fields | Verify nested content example shape | READ_FROM_CONTEXT |
| `apps/study-server/app/modules/mentor/api_50_mentor_content_create/view.py` | Content creation and response mapping | Verify example status/data values | READ_FROM_CONTEXT |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/models.py` | Summary response fields and aliases | Verify response JSON keys/types | READ_FROM_CONTEXT |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/view.py` | Query defaults and report mapping | Verify query and response examples | READ_FROM_CONTEXT |
| `apps/study-server/tests/modules/mentor/api_50_mentor_content_create/test_mentor_content_create.py` | Existing successful request/response fixtures | Reuse safe source-backed example values | READ_FROM_CONTEXT |
| `apps/study-server/tests/modules/admin/api_101_admin_reports_summary/test_admin_reports_summary.py` | Existing query and response fixtures | Reuse safe source-backed example values | READ_FROM_CONTEXT |
| `apps/study-server/tests/modules/guest/api_01_auth_register/test_register.py` | Existing safe profile response fixture | Reuse source-backed example values | READ_FROM_CONTEXT |
| `docs/outputs/study/api/01_auth_register.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/02_auth_verify_email_send.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/03_auth_login.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/04_users_me.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/05_categories.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/06_courses.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/07_courses_search.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/08_courses_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/09_courses_curriculum.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/100_admin_discussions_delete.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/101_admin_reports_summary.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/102_admin_reports_community_impact.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/103_admin_reports_community_impact_export.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/10_courses_reviews.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/11_courses_resources.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/12_resources_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/13_users_me_avatar.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/14_users_me_profile.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/15_courses_enrollment_status.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/18_operations.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/19_courses_enrollments.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/20_users_me_courses.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/21_users_me_progress.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/22_lessons_access.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/23_lessons_start.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/24_lessons_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/25_lessons_progress.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/26_lessons_resources.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/27_lessons_next.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/28_quizzes_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/29_quizzes_attempts.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/30_attempts_answers.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/31_attempts_submit.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/32_attempts_result.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/33_assignments_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/34_uploads.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/35_assignments_submissions.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/36_submissions_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/37_users_me_progress_course.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/38_users_me_achievements.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/39_discussions.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/40_discussions_create.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/41_discussions_comment.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/42_discussions_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/43_users_me_notifications.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/44_notifications_mark_read.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/45_notifications_read_all.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/46_mentor_courses.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/47_mentor_lectures_create.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/48_mentor_lecture_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/49_mentor_content_list.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/50_mentor_content_create.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/51_mentor_content_update.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/52_mentor_content_publish.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/53_mentor_content_delete.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/54_mentor_submissions_list.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/55_mentor_submissions_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/56_mentor_submissions_grade.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/57_mentor_submissions_feedback.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/58_mentor_support_requests.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/59_mentor_support_request_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/60_mentor_support_reply.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/61_mentor_support_resolve.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/62_mentor_course_students.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/63_mentor_notifications_create.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/64_mentor_notifications_status.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/65_mentor_course_progress.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/66_mentor_course_analytics.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/67_mentor_student_progress.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/68_admin_users_list.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/69_admin_user_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/70_admin_user_update.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/71_admin_user_status.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/72_admin_user_delete.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/73_admin_courses_list.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/74_admin_course_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/75_admin_course_update.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/76_admin_course_status.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/77_admin_course_delete.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/78_admin_content_pending.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/79_admin_content_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/80_admin_content_approve.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/81_admin_content_reject.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/82_admin_lessons_list.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/83_admin_lesson_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/84_admin_lesson_update.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/85_admin_lesson_status.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/86_admin_lesson_delete.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/87_admin_quizzes_list.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/88_admin_quizzes_create.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/89_admin_quizzes_update.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/90_admin_quizzes_delete.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/91_admin_quizzes_statistics.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/92_admin_notifications_list.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/93_admin_notifications_create.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/94_admin_notifications_update.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/95_admin_notifications_delete.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/96_admin_notifications_status.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/97_admin_discussions_reported.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/98_admin_discussions_detail.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `docs/outputs/study/api/99_admin_discussions_moderate.xlsx` | `03_Request` and `04_Response` sheets | Add source-backed examples and simple Vietnamese notes to this workbook | CHECKED_BY_TOOL |
| `apps/study-server/app/modules/**/models.py` | Exact request/response fields, types, aliases and defaults for source-backed APIs | Build examples from current declarations | CHECKED_BY_TOOL |
| `apps/study-server/app/modules/**/validate.py` | Blanket scan of all validators | No blanket scan or runtime validation; selected validator is listed below | SKIPPED |
| `apps/study-server/app/modules/**/view.py` and `apps/study-server/app/core/responses.py` | Success data, status and response envelope | Verify each response example against current code | CHECKED_BY_TOOL |
| `apps/study-server/app/modules/admin/api_88_admin_quizzes_create/validate.py` | JSON-string decoding and nested quiz validation | Check that the quiz request example matches the source validator | READ |
| `apps/study-server/app/modules/student/_shared/discussions.py` | `DiscussionPage` response shape used by API #099 | Match the API #099 success example to the declared response model | READ |
| `apps/study-server/tests/modules/guest/api_01_auth_register/test_register.py` | Successful registration fixture | Use source-backed values for API #001 | READ |
| `apps/study-server/tests/modules/guest/api_02_auth_verify_email_send/test_verify_email_send.py` | Successful dispatch fixture | Use source-backed values for API #002 | READ |
| `apps/study-server/tests/modules/guest/api_03_auth_login/test_auth_login.py` | Successful login fixture | Confirm API #003 is the login route | READ |
| `apps/study-server/tests/modules/mentor/api_50_mentor_content_create/test_mentor_content_create.py` | Successful content response fixture | Use source-backed request/response values for API #050 | READ |
| `apps/study-server/tests/modules/admin/api_88_admin_quizzes_create/test_admin_quizzes_create.py` | Successful nested quiz fixture | Use source-backed JSON strings for API #088 | READ |
| `apps/study-server/tests/modules/admin/api_93_admin_notifications_create/test_admin_notifications_create.py` | Successful notification and batch metadata fixture | Use source-backed response values for API #093 | READ |
| `apps/study-server/tests/modules/admin/api_99_admin_discussions_moderate/test_admin_discussion_moderate.py` | HIDE action success fixture | Use source-backed path, body and response for API #099 | READ |
| `apps/study-server/tests/modules/admin/api_101_admin_reports_summary/test_admin_reports_summary.py` | Summary report success fixture | Use source-backed values for API #101 | READ |
| `apps/study-server/tests/modules/admin/api_102_admin_reports_community_impact/test_admin_community_impact.py` | Learning segment fixture | Use source-backed query and response for API #102 | READ |
| `apps/study-server/tests/modules/admin/api_103_admin_reports_community_impact_export/test_admin_community_impact_export.py` | Accepted export operation fixture | Use source-backed operation response for API #103 | READ |
| `/home/daovanhung/.codex/plugins/cache/openai-primary-runtime/spreadsheets/26.1123.11515/skills/spreadsheets/SKILL.md` | Existing-workbook editing, plain-language and verification rules | Preserve workbook features and use Artifact Tool | READ_FROM_CONTEXT |
| `/home/daovanhung/.codex/plugins/cache/openai-primary-runtime/spreadsheets/26.1123.11515/skills/spreadsheets/artifact_tool_docs/API_QUICK_START.md` | Import, range editing, render and export APIs | Use supported workbook APIs | READ |
| `/home/daovanhung/.codex/plugins/cache/openai-primary-runtime/spreadsheets/26.1123.11515/skills/spreadsheets/workflows/edit_workflows.md` | Existing-workbook preservation rules | Preserve workbook structure and formatting | READ_FROM_CONTEXT |
| `/home/daovanhung/.codex/plugins/cache/openai-primary-runtime/spreadsheets/26.1123.11515/skills/spreadsheets/style_guidelines.md` | Existing-workbook style and reader-facing sheets | Keep output legible without broad restyling | READ_FROM_CONTEXT |
| `/tmp/study-api-examples-20261221/workbooks.json` | Baseline worksheet values for all 103 API workbooks | Detect concurrent source workbook edits before copying outputs | CHECKED_BY_TOOL |
| `/tmp/study-api-examples-20261221/sourcefacts.json` and `/tmp/study-api-examples-20261221/source-models.json` | Extracted current routes, fields, aliases and model structures | Generate and type-check examples against current source | CHECKED_BY_TOOL |
| `/tmp/study-api-examples-20261221/baseline.json` | Worksheet names and non-target sheet value hashes | Verify workbook scope preservation | CHECKED_BY_TOOL |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool` | Availability only | Use the supported workbook editor without repository-local dependencies | CHECKED_BY_TOOL |
| `/tmp/study-api-examples-20261221/study-api-examples.mjs` | Workbook import, render, example generation, export and verification | Use one temporary builder for the batch edit | READ |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Study API Request/Response workbooks | Add one source-backed success example per side and simplify the explanatory text in the 101 source-backed API workbooks | All 202 example sections and bodies are present; request/response JSON types, route, HTTP status and business code align with source; 624 non-target sheets match baseline; API #016/#017 and the verification report retain their original hashes |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-20/export-study-dd-to-excel.md`
    - carry_forward: Preserve one source-to-sheet mapping per workbook and use the existing artifact-tool import/export workflow.
  - path: `.agents/worklog/2026-12-20/normalize-study-dd-excel-history.md`
    - carry_forward: Preserve history cleanup; previous verification found non-history sheets and report workbook unchanged.
- shortage: `none; selector included this current worklog and two prior docs logs`

## EXPECTED_BEHAVIOR

- Requirement: Improve only `03_Request` and `04_Response` in the 101 API workbooks with source-backed success examples and short Vietnamese explanations for developers.
- API #016 and #017 remain pending until an approved contract exists; do not invent examples.
- Keep source Markdown, server code, all other workbook sheets, and the verification report unchanged.
- Canonical contract: current Study Server routes, request/response models, response helper and relevant source test fixtures. Read validators only for examples with nested or specific validation behavior.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Request/Response examples for 101 APIs | `0% → 100%` | Delivered examples to all 202 target sheets; static source-model and envelope checks pass for all 101 APIs; non-target sheets and protected files match baseline |

## CURRENT_BEHAVIOR

- Before editing, the output directory contained 103 API workbooks plus `VERIFICATION_REPORT.xlsx`; each API workbook had `03_Request` and `04_Response`.
- 101 API workbooks had `source_status=VERIFIED`; API #016 and #017 had `source_status=NOT_FOUND` and no route/model.
- The 103 API workbooks already contained user changes from history normalization. Outputs were edited from the existing workbooks and checked against the captured baseline.
- The current worktree also contains unrelated Study Screen DD changes and an in-progress target; they were preserved.
- Application tests were not run; this is workbook documentation QA only.

## SOURCE_TRACE

- Extracted current method, route, auth, success status and business code from `apps/study-server/app/api/v1.py` and current view/model modules.
- Generated request field tables from current request models and route parameters, preserving wire aliases and supported enum/Literal values.
- Generated response structure tables and success envelopes from current response models, data models, views and `app/core/responses.py`.
- Used relevant existing source test fixtures for APIs #001, #002, #003, #050, #088, #093, #099, #101, #102 and #103. Other example values are illustrative and match source-declared types.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #016 and #017 | No current route or API module; their request/response DD sheets contain no request or response schema | NOT_FOUND | Leave current files as-is until approved contract is provided |
| API #003 route marker | Login and refresh routes share a source marker/module; current workbook is the login endpoint | DISCREPANCY | Keep example route-specific to login |
| Runtime example execution | FastAPI is missing from the local `.venv`; workbook examples were statically checked against source models, but no live HTTP call could run | DECLARED_NOT_RUNNABLE | The examples document current source contracts; runtime behavior was not claimed |

## CHANGES

- Files changed: 101 API `.xlsx` workbooks, only in `03_Request` and `04_Response`; this worklog and the completed-target row in `.agents/target.md` were updated.
- Context updates: none.
- Each Request sheet now has a concise endpoint/header/parameter table and a successful request example. Each Response sheet has the HTTP status, a concise response structure table and a successful JSON response example.
- Translated workbook metadata labels and reader-facing explanations into Vietnamese while keeping API field names, types, enum values, HTTP codes and business codes exact.
- Left API #016, API #017 and `VERIFICATION_REPORT.xlsx` byte-for-byte unchanged. Preserved all other sheet values and worksheet order.
- Assumptions: example tokens and values wrapped in `{{...}}` are placeholders; values are illustrative unless a source fixture was available. Examples were not sent to a live server.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `apps/study-server/.venv/bin/python -B -c 'from app.main import app; schema=app.openapi()'` | Could not import the app because FastAPI is missing in the local `.venv` | DECLARED_NOT_RUNNABLE |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-api-examples-20261221/verify-all.mjs` | 101 workbooks; 101 request and 101 response examples present; 35 JSON request bodies parse; no route/status/code/message mismatches | PASS |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-api-examples-20261221/verify-request-types.mjs` | 35 JSON bodies and 7 query values checked against source model/parameter types; no issues | PASS |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-api-examples-20261221/verify-response-types.mjs` | 101 response examples match their source response model shapes and value types | PASS |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-api-examples-20261221/verify-delivered.mjs` | 101 source-backed workbooks and 202 examples; 624 non-target sheets match baseline; 104 workbook files present; API #016/#017 and report hashes unchanged | PASS |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-api-examples-20261221/verify-source-unchanged.mjs` | All 103 API source workbooks matched the pre-copy baseline | PASS |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-api-examples-20261221/study-api-examples.mjs baseline-check` | All non-target sheet values and workbook structures match baseline | PASS |

## HANDOFF

- Remaining blockers for the 101 source-backed APIs: none.
- API #016 and #017 remain intentionally pending until their contracts are approved.
- Next owner/action: none for this task.
