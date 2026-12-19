---
task_id: "2026-12-17-finish-study"
date: "2026-12-17"
primary_task_type: "fix"
secondary_task_types: ["coding", "test", "review"]
project_scopes: ["web-work/study", "server-study", "server-ai"]
cross_scope_dependencies: ["Study Web ↔ Study Server system-health API", "Study Server ↔ AI Server readiness API"]
status: "PARTIAL"
---

# Worklog: Hoàn tất dự án Study

## READ_PLAN

| Path | Needed section/query | Reason | Status |
| --- | --- | --- | --- |
| `.agents/skills/impeccable/scripts/impeccable` | `detect` command usage and JSON output | Rerun the bundled detector after the ST25 CSS fix | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-17/finish-study.md` | Existing sections and evidence placeholders | Complete the task worklog accurately | `READ` |
| `.agents/AGENTS.md` | Load flow, read-set and preservation rules | Follow repository workflow | `READ` |
| `.agents/context-map.md` | Scope tree and routing | Select Study Web/Server/AI owners | `READ` |
| `.agents/target.md` | Existing three-column target rows | Preserve active work and register leaf targets | `READ` |
| `.agents/worklog/README.md` | Preflight, target and evidence rules | Keep this worklog compliant | `READ` |
| `.agents/worklog/TEMPLATE.md` | Frontmatter and required sections | Keep this worklog compliant | `READ` |
| `scripts/select-worklogs.mjs` | `--type fix --limit 3` selection | Select same-type context | `READ` |
| `scripts/validate-agent-context.mjs` | Existing context-map/registry validation baseline | Compare validator findings before/after context leaf updates | `SKIPPED` |
| `scripts/generate-agent-context-map.mjs` | Regenerate routing map after source/context leaf updates | Keep context routing synchronized | `READ` |
| `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md` | Current result, source trace, verification | Carry forward Admin course queue behavior | `READ` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Current result and verification | Carry forward course/first-lesson setup | `READ` |
| `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md` | Current result and source trace | Carry forward lesson review lifecycle | `READ` |
| `.agents/web-work/study/MAP.md` | ME-10, AD-01, all-screen review routes | Select Study UI leaves | `READ` |
| `.agents/server-study/MAP.md` | Admin API, storage and test routes | Select Study API leaves | `READ` |
| `.agents/server-ai/MAP.md` | AI API and test routes | Select readiness leaf | `READ` |
| `.agents/web-work/study/AGENTS.md` | UI/source and design constraints | Preserve Study shell/component ownership | `READ` |
| `.agents/web-work/study/INDEX.md` | ME-10, AD-01, learning/review identifiers | Confirm current screen/API status | `READ` |
| `apps/study-client/docs/list_screen.md` | Active screen IDs and routes | Enumerate browser review scope | `READ` |
| `apps/study-client/docs/list_endpoint.md` | Referenced caller IDs | Trace existing interfaces | `READ` |
| `.agents/web-study/design.md` | Tokens, typography, shells, accessibility | Review/refine all Study surfaces coherently | `READ` |
| `.agents/skills/impeccable/SKILL.md` | Command routing | Follow user-requested design workflow | `READ` |
| `.agents/skills/impeccable/reference/audit.md` | Audit dimensions/report | Evaluate technical UI quality | `READ` |
| `.agents/skills/impeccable/reference/critique.md` | Assessment orchestration/report | Run independent UX critique | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/critique-rubric.md` | Cognitive-load/heuristic criteria | Score UX evidence consistently | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/harden.md` | Edge/failure testing | Verify resilience | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/polish.md` | Final design verification | Close visual pass | `SKIPPED` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Craft constraints immediately before the ME11 UI fix | Keep the functional form fix within the existing product language | `READ` |
| `.impeccable/critique/ignore.md` | Existing ignored findings if present | Avoid repeating previously dismissed defects | `SKIPPED` |
| `/home/daovanhung/.codex/skills/agent-browser/SKILL.md` | Firefox session, interaction and evidence guidance | Operate the app as a user | `READ_FROM_CONTEXT` |
| Agent-browser `core` guide from `agent-browser skills get core` | Firefox session, interaction, waits and evidence | Use the supported Firefox workflow | `READ` |
| Agent-browser `dogfood` guide from `agent-browser skills get dogfood` | Exploration, issue proof and reporting | Complete role based user testing | `READ` |
| Agent-browser `core` commands reference from `agent-browser skills get core --ref commands` | Viewport and inspection command syntax | Capture responsive evidence in Firefox | `READ` |
| Agent-browser dogfood `references/issue-taxonomy.md` | Severity and exploration checklist | Classify only reproducible user impact | `SKIPPED` |
| Agent-browser dogfood `templates/dogfood-report-template.md` | Required repro report fields | Structure the requested review evidence | `SKIPPED` |
| `apps/study-client/docs/list_screen.md` | Active screen IDs, role routes and linked pages | Bound the all screen review | `READ` |
| `docs/reviews/17-12-2026.md` | Existing report contents | Preserve prior notes and append verified final findings | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app` | Changed screen templates, styles and handlers | Run the Impeccable static detector against current UI code | `CHECKED_BY_TOOL` |
| `apps/study-client/tools/audit-accessibility.mjs` | Audit route filters and keyboard-focus checks | Interpret current a11y scan failures correctly | `READ` |
| `apps/study-client/angular.json` | Client style budgets and build output config | Correct the build blocker identified by the production build | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/app.html` | Global placement of Sowi and role shells | Decide whether the floating assistant can be mounted without covering workflow content | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-metrics.css` | Metric card accent implementation | Replace detector-reported top stripe with a compliant design token treatment | `READ` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.css` | Warning panel accent border | Replace detector-reported one-sided border with a full surface treatment | `READ` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.css` | Warning panel accent border | Replace detector-reported one-sided border with a full surface treatment | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.css` | Warning panel accent border | Replace detector-reported one-sided border with a full surface treatment | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.css` | Warning panel accent border | Replace detector-reported one-sided border with a full surface treatment | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.css` | Warning panel accent border | Replace detector-reported one-sided border with a full surface treatment | `READ` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-visual.css` | Discussion topic accent treatment | Resolve detector warning in the alternate visual shell | `READ` |
| `apps/study-client/src/app/features/student/shared/ui/student-api-learning.css` | API learning status accent | Resolve detector warning without losing state meaning | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.html` | Responsive navigation markup | Add a clear mobile navigation affordance after Firefox inspection | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.css` | Mobile navigation overflow and scroll affordance | Make every role destination reachable and discoverable on narrow screens | `READ` |
| `apps/study-server/app/modules/mentor/api_50_mentor_content_create/query.py` | INSERT/RETURNING target | Confirm whether API #50 writes `course_contents` or the assignment table | `READ` |
| `apps/study-server/app/modules/mentor/api_50_mentor_content_create/view.py` | Request transaction and payload behavior | Confirm the create boundary before assessing assignment authoring | `READ` |
| `apps/study-server/app/modules/mentor/api_50_mentor_content_create/models.py` | Existing request fields | Confirm whether API #50 defines assignment data | `READ` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/query.py` | Assignment read table | Trace the Student assignment surface to the legacy schema | `READ` |
| `apps/study-server/app/modules/student/api_35_assignments_submissions/query.py` | Submission persistence table | Trace the Student submit flow needed before Mentor grading | `READ` |
| `apps/study-client/src/app/features/mentor/ME07/pages/me07-page.html` | Current assignment/content authoring gate | Document the supported UI boundary | `READ` |
| `apps/study-client/src/app/features/mentor/ME07/pages/me07-page.ts` | Disabled create/update calls | Confirm source behavior and gate reason | `READ` |
| `apps/study-client/src/app/features/mentor/ME07/pages/me07-page.spec.ts` | Current create gate regression | Confirm no unsupported create request is sent | `READ` |
| `apps/study-client/src/app/features/mentor/ME07/data-access/me07-content-editor.service.ts` | API #49/#50/#51 caller | Confirm generic content request shape | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | Changed Sowi component style size and structure | Remove non-semantic bytes needed to meet the existing budget | `READ` |
| `apps/study-client/dist/study-client/browser/brand/study2work-mark.png` | File and parent permissions only | Diagnose the failed generated-output overwrite | `SKIPPED` |
| `apps/study-client/src/app/features/mentor/ME10/**` | Grading UI, API caller, tests | Restore supported score/feedback action | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD01/**` | Dashboard view/data access/specs | Integrate system health | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/GS03/**` | Course detail interactions and route states | Locate the Student enrollment handoff | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST04/**` | Enrollment action and result navigation | Verify Student joining journey | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | Course detail action rendering | Verify join CTA / enrolled state | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html` | Course detail actions | Check entry to ST-04 | `READ` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.ts` | Enrollment flow | Trace #19 response/result navigation | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.html` | Enrollment confirmation | Check user-visible join action | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST04/data-access/st04-enrollment.service.ts` | API #19 caller | Verify request and errors | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.ts` | Grade page state and handlers | Trace current grading UI | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.html` | Submission detail/actions | Trace user-visible grade controls | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/data-access/me10-submission-review.service.ts` | API #56/#57 callers | Reuse supported request boundary | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.ts` | Dashboard orchestration | Wire health request/refresh lifecycle | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.html` | Dashboard view | Place accessible health panel | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.spec.ts` | Routed page cases | Add health success/failure regressions | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-api-boundary.ts` | API response validators | Validate health payload | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.html` | Activity/server panel | Replace placeholder with health states | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.ts` | Overview inputs/outputs | Connect health state and refresh | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | Admin/health API constants | Add the approved interface | `READ` |
| `apps/study-server/app/main.py` | Existing health/readiness routes | Reuse DB readiness behavior | `SKIPPED` |
| `apps/study-server/app/modules/admin/**` | Existing Admin guards and route patterns | Add a protected read-only health API | `CHECKED_BY_TOOL` |
| `apps/study-server/app/api/v1.py` | API #120 vicinity and Admin route imports | Register the next Admin API consistently | `READ` |
| `apps/study-server/app/modules/admin/api_106_admin_activity/view.py` | Admin auth/response pattern | Match current guard and envelope convention | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/admin/api_120_admin_course_review_decision/view.py` | Newest Admin route pattern | Match current API module convention | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/admin/api_106_admin_activity/test_admin_activity.py` | Admin fake-session route tests | Reuse auth and response fixture pattern | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/admin/api_120_admin_course_review_decision/test_admin_course_review_decision.py` | Recent Admin route tests | Reuse auth and rollback test pattern | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/mentor/api_56_mentor_submissions_grade/models.py` | Grade request model | Confirm supported score/rubric input | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/mentor/api_56_mentor_submissions_grade/validate.py` | Grade validation | Honor source-defined score bounds | `SKIPPED` |
| `apps/study-server/app/modules/mentor/api_56_mentor_submissions_grade/view.py` | Grade persistence and projection | Confirm persisted grade behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/mentor/api_57_mentor_submissions_feedback/models.py` | Feedback request model | Confirm feedback/attachment fields | `SKIPPED` |
| `apps/study-server/app/modules/mentor/api_57_mentor_submissions_feedback/view.py` | Feedback persistence | Confirm what fields survive reload | `READ_FROM_CONTEXT` |
| `apps/study-server/app/service/object_storage/upload.py` | S3 provider/configuration | Use a non-mutating bucket probe | `READ` |
| `apps/study-server/.env.example` | Optional AI readiness URL | Document server-to-server readiness configuration | `READ` |
| `apps/study-server/app/core/config.py` | Environment-loading allowlist | Decide whether readiness URL belongs to typed configuration | `SKIPPED` |
| `apps/ai-server/app/service/ai/ollama_service.py` | Ollama tags/model configuration | Implement bounded model readiness without exposing model details | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.css` | Course detail heading/actions | Add responsive Student enrollment handoff | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.css` | Grade and feedback forms | Style supported Mentor actions | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.ts` | Course list/category state | Add compact categories without hiding returned courses | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Landing hierarchy and section order | Surface courses and direct course actions | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page-responsive.css` | 320/390/desktop breakpoints | Fix mobile density and 44px targets | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | Landing page layout and footer spacing | Refine desktop/mobile hierarchy | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.ts` | Course card inputs/routes | Preserve API data and add link action | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.html` | Home course card interaction/fallback | Add direct course detail action | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.css` | Card image fallback and content | Improve missing-thumbnail state | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | Public navigation and footer artwork | Reduce mobile shell height and decorative weight | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Sticky header/footer responsive rules | Improve mobile viewport space | `READ` |
| `apps/study-client/src/guest-design-system.css` | GS03 tabs/guest action tokens | Show all detail tabs and retain focus states | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | Floating assistant placement | Reduce obstruction at phone widths | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Assistant open/close state | Keep controls accessible after repositioning | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html` | Login recovery affordance | Confirm only source-supported account-help path | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Login form behavior/routes | Avoid promising unsupported password reset | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | Registration password help | Explain only server-supported password requirement | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.ts` | Registration validation | Preserve API validation semantics | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Landing categories/course card regressions | Verify mobile disclosure and direct navigation | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.spec.ts` | Course card render/actions | Verify accessibility and preserved course content | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Markdown/current failure and launcher behavior | Fix observed baseline spec issue without weakening safe rendering | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.spec.ts` | Current approval copy failure | Align expectation with verified source behavior | `READ` |
| `apps/study-client/src/app/core/http/mentor-api.service.ts` | Mentor request descriptor validation | Confirm API #56/#57 usage | `READ` |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | Submission response projection | Validate returned score and feedback types | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-activity.service.ts` | Admin GET service pattern | Add read-only health caller | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-system-health.service.ts` | New API #122 reader | Call the protected health endpoint | `READ` |
| `apps/study-client/src/app/features/admin/AD01/models/ad01-system-health.model.ts` | New response boundary | Validate health status projection before rendering | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.css` | Dashboard overview responsive states | Style service check rows | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.spec.ts` | Overview health interaction cases | Verify status, retry and refresh affordances | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.css` | Dashboard layout/responsive states | Style health status panel | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/list_endpoint.md` | API #121 extension row | Add API #122 contract to endpoint catalog | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Latest local extension routes | Record API #122 source/limitations | `READ` |
| `apps/study-server/tests/conftest.py` | Shared client/db fixture | Register focused API #122 test overrides | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/service/object_storage` | Storage provider test routes | Test read-only bucket probe if an existing suite owns it | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/admin` (course review detail query/view only) | Trace the reproduced API 500 from Firefox into its SQL owner | Fix only the source-backed review failure | `SKIPPED` |
| `apps/study-server/app/modules/mentor/api_121_mentor_course_images` | Trace the reproduced optional-image API 500 for a course without images | Restore empty-gallery behavior or record unsupported dependency | `SKIPPED` |
| `apps/study-server/alembic/versions/20261217_06_course_image_gallery.py` | Check the declared schema for the course image route | Align local runtime with current additive migration | `SKIPPED` |
| `apps/study-client/src/app/shared/sowi-assistant` | Trace the user-visible stream lifecycle after a real Firefox chat remains in composing state | Fix only the stream completion/timeout defect supported by both sides | `CHECKED_BY_TOOL` |
| `apps/ai-server/app/api/v1.py` and `apps/ai-server/app/service/ai` | Verify the server stream emits a completion/close signal | Correct protocol behavior if the source confirms the defect | `CHECKED_BY_TOOL` |
| `apps/ai-server/app/module/chat/view.py` and chat stream tests | Trace Ollama's terminal event through the HTTP stream | Reconcile response completion with the Firefox composer state | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST01` | Trace the dashboard's active course label against loaded course progress | Resolve the observed 100% / ACTIVE display without claiming an unsupported enrollment mutation | `READ` |
| `apps/study-client/src/app/features/student/ST08` and `ST21` | Trace enrollment status versus API #37 completion projection | Resolve the observed 100% / ACTIVE display against current contract | `READ` |
| `apps/study-client/src/app/features/student/**` | Locate the course overview route by the Firefox-visible heading and trace the empty state | Keep a completed enrollment reachable after the API status transition | `READ` |
| `apps/study-client/src/app/features/student/ST09` | Trace enrollment lookup, completion state and available navigation | Let a completed course open its existing overview and progress page | `READ` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course` | Confirm how progress counts and completion are defined | Do not infer or persist a new course-completion rule without source support | `READ` |
| `apps/study-server/app/modules/student/api_25_lessons_progress/query.py` | Inspect the write transaction and enrollment query contract | Implement the user-requested completion transition without adding an endpoint | `READ` |
| `apps/study-server/app/modules/student/api_25_lessons_progress/view.py` and `apps/study-server/app/api/v1.py` | Trace the lesson progress write and existing route | Implement the user-requested completion transition without adding an endpoint | `READ` |
| `apps/study-server/tests/modules/student/api_25_lessons_progress/test_lessons_progress.py` | Preserve route auth, progress update and transaction regressions; cover completion transition | Test only the established API #25 flow | `READ` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/query.py` and `view.py` | Reuse the existing aggregate definition for course completion and keep completed progress readable | Avoid inventing a second rule | `READ` |
| `apps/study-server/tests/modules/student/api_37_users_me_progress_course/test_course_progress.py` | Cover progress reads for completed enrollment | Keep the existing completed-course learning view available | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/query.py`, `view.py`, and `tests/modules/student/api_20_users_me_courses/test_user_courses.py` | Verify ACTIVE/COMPLETED filters after status transition | Confirm the existing completed list receives the Student course | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Inspect student navigation structure at 390px | Keep every destination reachable on mobile | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Fix clipped mobile navigation without horizontal overflow | Improve Student shell responsiveness | `READ` |
| `apps/study-client/src/student-workspace.css` | Locate and adjust responsive workspace navigation used by ST-01 | Fix the rendered mobile shell in Firefox | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.spec.ts` | Cover mobile navigation structure/accessible labels | Prevent regressions in the role shell | `READ` |
| `apps/study-client/src/app/layouts/admin` | Inspect Admin shell navigation at 390px | Keep Admin destinations discoverable on mobile | `READ` |
| `apps/study-client/src/app/features/admin/AD02` | Inspect user-table overflow and row actions at 390px | Keep account management actions reachable on mobile | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` and `.css` | Verify mobile navigation and overflow rules | Make all Admin destinations reachable without clipping | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.css` | Check table action layout and mobile scroll affordance | Fix truncated account management actions | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html` and `.ts` | Check Guest enrollment next step | Give a visitor a clear register/login handoff without inventing return routing | `READ` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-page.css` | Check maximum discussion reading width | Improve long-form readability on desktop | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.html` and `.css` | Check Q&A visibility and support filter labels | Surface student questions and make filter intent clear | `READ` |
| `apps/study-client/src/app/features/student/ST23` through `ST25` | Verify student discussion creation, detail and reply flow | Assess whether existing discussion path supports an instructor reply | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/student` (discussion API #39–#42 only) | Trace role and course authorization on discussion and reply APIs | Verify instructor Q&A support without inventing an interface | `SKIPPED` |
| `apps/study-server/app/modules/student/api_39_discussions` through `api_42_discussions_detail` | Inspect list/detail/comment queries and route tests before widening roles | Allow Mentor access only for owned courses and retain Student enrollment scope | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/student/api_41_discussions_comment/test_mentor_discussion_reply.py` | Route-level Mentor reply and owner-scope regression | Verify Mentor answers use existing comments API | `READ` |
| `apps/study-server/tests/modules/student/api_42_discussions_detail/test_mentor_discussion_detail.py` | Route-level Mentor detail and not-owned resource regression | Verify course ownership gates Mentor visibility | `READ` |
| `apps/study-server/app/utils/auth.py` | Multi-role auth validation and 403 behavior | Trace why the Mentor request is forbidden in the live app | `SKIPPED` |
| `apps/study-server/app/modules/student/api_39_discussions/` and `apps/study-server/app/api/v1.py` | API #39 route binding and guards | Check whether the HTTP route adds a Student-only guard | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts`, Mentor shell and ME11/ME12 | Add a Mentor discussion list/thread route using MentorApiService | Complete teacher side of existing Student question flow | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/ST23` and GS03 course detail | Improve copy and direct Q&A entry for the existing Student discussion flow | Give a learner a course scoped way to ask an instructor | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/ME11` and `ME12` | Trace mentor support inbox and reply flow against Student capabilities | Identify whether a Student can create the corresponding support request | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.ts`, `.html`, `.css` | Add course scoped Student discussion list and Mentor replies to the existing support screen | Complete user-visible Student to Mentor Q&A | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.spec.ts` | Q&A empty/list/reply interactions and response validation | Regress Mentor question care flow | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/data-access/me11-discussions.service.ts` | New read/reply caller using API #39/#41 | Reuse the existing discussion contract | `READ` |
| `apps/study-client/src/app/features/student/ST09` | Course detail entry to course scoped discussion creation | Make it easy for an enrolled learner to ask the instructor | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/ME07` | Existing content creation types and supported assignment fields | Assess whether the grading journey can be tested without database seeding | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/student/ST18` | Existing assignment read and submission handoff | Complete Mentor grade flow through a real Student submission | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student assignment/submission routes | Use only current user-facing navigation paths | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/mentor/mentor-uncovered-screens.spec.ts` | ME11 test providers and existing empty/loading assertions | Preserve support inbox coverage while adding the Q&A dependency | `READ` |
| `apps/study-client/docs/list_screen.md` | ST-09, ST-23, ME-11 entries | Keep screen/API catalog aligned with the new Q&A entry and reply UI | `READ` |
| `apps/study-server/app/modules/mentor/api_58_mentor_support_requests` through `api_60_mentor_support_reply` and support-request DDL | Verify the existing mentor reply storage contract and any Student creator | Decide whether an existing contract can complete instructor Q&A | `SKIPPED` |
| `infra/postgres/study-server/study.sql` | Read the checked-in `support_requests`, `support_messages`, and enrollment DDL | Avoid creating a table or field if the existing contract is sufficient | `READ` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.html` and Mentor/Admin lesson preview templates | Verify authored Markdown rendering across learner and review screens | Display course content in a readable safe format | `CHECKED_BY_TOOL` |
| `apps/study-client/src/styles.css` | Shared lesson Markdown typography and overflow rules | Style parsed content consistently across role screens | `READ` |
| `apps/ai-server/app/main.py` | FastAPI root/routes | Add readiness route | `READ` |
| `apps/ai-server/app/api/v1.py` | Router composition | Add readiness route consistently | `CHECKED_BY_TOOL` |
| `apps/ai-server/app/service/ai/ollama_service.py` | Model-list/health helper | Verify configured model without leaking config | `READ` |
| `apps/ai-server/tests/test_sowi.py` | Existing route/provider fixtures | Cover ready and unavailable dependencies | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Route group imports | Confirm active routes for browser audit | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/student.route.ts` | ST-01–ST-26 active paths | Locate enrollment and learning journeys | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/http/study-api.service.spec.ts` | Catalog cardinality assertion | Fix stale baseline registry test without hiding IDs | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.spec.ts` | Failed course/content approval assertion | Verify expected copy against current workflow | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.html` | Decision confirmation copy | Match user-visible action to behavior | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Failed Markdown rendering assertion | Verify safe rendering and assistant usability | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Markdown parser/render mapping | Trace participant rendering | `READ` |
| `apps/study-client/package.json` | Build/test/a11y scripts | Run requested client verification | `READ` |
| `apps/study-server/pyproject.toml` | Test/tool configuration | Run requested Study API verification | `READ` |
| `apps/ai-server/pyproject.toml` | Test/tool configuration | Run requested AI verification | `SKIPPED` |
| `docs/reviews/17-12-2026.md` | Existing content | Preserve and complete requested review | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | `fix` workflow | Follow Study Web task workflow | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular layers and edit rules | Keep UI changes within owned layers | `READ` |
| `.agents/web-work/study/shared-design.md` | Shells/shared components | Preserve role navigation and shared visual language | `READ` |
| `.agents/server-study/AGENTS.md` | API/module/query/test conventions | Follow Study Server source rules | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Admin endpoints and health routes | Trace and register endpoint behavior | `READ` |
| `.agents/server-study/modules/README.md` | Admin module ownership | Choose health endpoint implementation layer | `READ` |
| `.agents/server-study/core/runtime.md` | Response envelope/auth/runtime health | Reuse runtime contracts safely | `READ` |
| `.agents/server-study/core/database-security.md` | Auth and session rules | Protect the Admin health API | `READ` |
| `.agents/server-study/services/ai.md` | Study server AI integration | Resolve AI readiness probe configuration | `SKIPPED` |
| `.agents/server-study/tests.md` | Full/focused test commands | Run backend verification | `READ` |
| `.agents/server-ai/AGENTS.md` | AI route/service/test conventions | Follow AI Server source rules | `READ` |
| `.agents/server-ai/apis/chat.md` | Router structure and API behavior | Place readiness route consistently | `READ` |
| `.agents/server-ai/services/ollama.md` | Ollama health/test patterns | Verify readiness without exposing internals | `READ` |
| `.agents/server-ai/tests.md` | Unit test command | Run AI verification | `READ` |
| `.agents/project/workflows.md` | `fix` workflow | Follow mapped server fix process | `READ` |
| `.agents/skills/impeccable/SKILL.md` | Command routing | Follow user-requested design workflow | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/audit.md` | Audit dimensions/report | Evaluate technical UI quality | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/critique.md` | Assessment orchestration/report | Run independent UX critique | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/critique-rubric.md` | Cognitive-load/heuristic criteria | Score UX evidence consistently | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/harden.md` | Edge/failure testing | Verify resilience | `READ_FROM_CONTEXT` |
| `/home/daovanhung/.codex/skills/agent-browser/SKILL.md` | Firefox session, interaction/evidence guidance | Operate the app as a user | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-17/firefox-any-site.md` | Firefox version/path/session evidence | Carry forward compatible browser executable | `READ` |
| `.agents/worklog/2026-12-17/onlinegdb-greeting-sum.md` | Frontmatter/verification summary only | Selector preflight; unrelated task, no findings carried forward | `READ` |
| `.agents/worklog/2026-12-17/open-facebook-in-current-chrome.md` | Frontmatter/verification summary only | Selector preflight; unrelated task, no findings carried forward | `READ` |
## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Student account and completion journey | Register a QA Student, then complete a published Study course through the UI | Firefox evidence for account creation, enrollment, learning and completion state |
| Student conversations | Ask/reply through Mentor Q&A and receive a Sowi response | Both roles see persisted thread/reply; AI returns a completed answer |
| Mentor course and care workflow | Create/review a QA course and lesson; reply to and resolve learner support | Admin queue shows pending items; both roles see persisted updates |
| Mentor grading | Grade a submitted QA assignment and provide feedback | Student sees the saved grade/feedback after reload |
| Admin account and system oversight | Create a QA account, review courses, inspect health status | Admin UI confirms user/review actions and safe service statuses |
| Active-screen UX review | Inspect all active screen IDs, panels and responsive variants; fix reproduced defects | Browser evidence and Impeccable findings are resolved or documented |
| Quality verification and review report | Run project checks and write the requested review | Passing/reported command results and completed `docs/reviews/17-12-2026.md` |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md`
    - carry_forward: Use the existing Admin queue and review contract; verify current source before relying on historical fake-DB evidence.
  - path: `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`
    - carry_forward: Create test course and initial lesson through supported UI flow.
  - path: `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md`
    - carry_forward: Lesson review is a separate Admin decision and synchronizes lesson/content states.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Student đăng ký, tìm khóa, tham gia, học tới hoàn tất, hỏi Mentor và Sowi.
- Mentor tạo Course/Lesson, hỗ trợ học viên, chấm bài, theo dõi tiến độ.
- Admin tạo tài khoản, duyệt Course và theo dõi dịch vụ.
- Mọi màn có UI/UX tốt, dễ dùng, không lỗi; giữ brand/shell hiện tại và cho phép redesign lớn.
- Gửi Gmail xác minh bị loại khỏi tiêu chí theo yêu cầu; tạo tài khoản vẫn phải hoạt động.
- Nguồn hợp đồng là source/API hiện tại và user-approved read-only system-health API; không tự định nghĩa API assignment.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Student account, discover, enroll, complete | `0% → 100%` | Firefox tạo tài khoản thành công; Student tìm khóa, enroll, học Course #9 đến 100%, reload vẫn hiện `COMPLETED` và link xem lại. |
| Student Q&A and Sowi | `0% → 100%` | Câu hỏi và trả lời Mentor tồn tại ở cả hai role; Sowi trả lời qua UI. |
| Mentor create/care/monitor | `0% → 100%` | Tạo Course/Lesson QA, Admin duyệt, Student học; Mentor trả lời câu hỏi và xem analytics có học viên/tiến độ. |
| Mentor grade and Student receive grade | `0% → 25%` | ME-10/API #56/#57 và contract tests có; E2E bị chặn vì không có Mentor assignment-authoring contract để tạo bài nộp hợp lệ. |
| Admin account/review/health | `0% → 100%` | Admin tạo QA account, duyệt/publish Course, đọc API/DB/Sowi healthy và Object Storage unconfigured. |
| All-screen UX review | `0% → 90%` | 87/87 route scan, 83/83 screen IDs, 0 Axe violations; 2 critique độc lập; sửa các lỗi tái hiện. Còn issue performance, dữ liệu cũ và một số phụ thuộc media/storage. |
| Quality checks and review report | `0% → 100%` | 665 client tests, 1742 Study Server tests, 13 AI tests, production build, a11y scan, detector và report đều đã chạy. |

## CURRENT_BEHAVIOR

- Source/config: Course completion dùng API #25/#37; Mentor discussion dùng #39/#41/#42 với kiểm tra quyền sở hữu Course; Admin health dùng API #122 chỉ đọc. ME-07 hiện khóa tạo/chỉnh sửa Content.
- Firefox local: Student đăng ký thành công, khám phá/enroll/học Course #9 đến 100%, hỏi Mentor và Sowi; Mentor tạo Course/Lesson, trả lời; Admin tạo tài khoản, duyệt Course và xem health.
- Study Server full suite: 1742 passed, 1 upstream Starlette/httpx deprecation warning. AI Server: 13 passed. Client: 123 files, 665 tests passed.
- Production build thành công nhưng cảnh báo initial raw bundle 733.79 kB vượt budget 500 kB; estimated transfer 133.91 kB. Nhiều component stylesheet cũng vượt budget 4 kB.
- API #122 local báo Study API/DB/Sowi healthy; Object Storage chưa cấu hình. Một bài học seed hiển thị media chưa khả dụng.
- Seed Course #6 hiển thị 100% nhưng enrollment còn `ACTIVE`; không backfill trạng thái dữ liệu cũ trong lần QA này.
- Không kiểm tra email xác minh hoặc production/deployment. Không có bằng chứng từ production.

## SOURCE_TRACE

```text
GS-03 Guest CTA -> /register; Student CTA -> ST-04 -> API #19 enrollment.
ST-11 lesson progress -> API #25; aggregate API #37 determines completion and
returns ACTIVE/COMPLETED enrollments. Firefox reload verified Course #9 COMPLETED.
ST-23/ST-25 discussion uses API #39/#42; ME-11 reads and replies through API #41.
Server checks the Mentor owns the Course before returning or replying to threads.
Sowi UI -> AI Server chat stream; observed a completed answer in Firefox.
ME-07 caller exposes APIs #49/#50/#51 for generic contents. API #50 INSERTs
into contents. Student API #33/#35 reads assignments and creates submissions
in assignments/assignment_submissions. Mentor APIs #54-#57 read/grade existing
submissions, but the current route inventory has no Mentor assignment creation
endpoint and the ME-07 UI intentionally gates create/edit.
AD-01 -> protected read-only Admin API #122 for Study API, DB, Sowi/Ollama and
object-storage readiness; response omits secrets and labels absent storage config.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Mentor assignment grading E2E | API #50 writes generic `contents`; DDL/API #33/#35 use separate assignment tables; Mentor route inventory has #54-#57 but no assignment authoring; ME-07 create gate remains. | `SOURCE_REQUIRED` | No valid assignment/submission can be created through the approved UI contract, so grade persistence cannot be verified in a real role journey. No API or database seed was invented. |
| Admin system-health view | API #122 in local Firefox showed Study API, DB and Sowi healthy; Object Storage unconfigured. | `VERIFIED` | Read-only overview works; uploads/storage provider remain unavailable in this local configuration. |
| Legacy enrollment state | Local seed Course #6 reports 100% progress while enrollment is still `ACTIVE`; new Course #9 correctly reaches `COMPLETED`. | `DISCREPANCY` | The UI can show a complete percentage with a stale legacy enrollment status. No bulk data repair was applied. |
| Lesson media | Local lesson contains readable text but no playable media URL/configuration. | `DECLARED_NOT_RUNNABLE` | Text learning/completion passed; video playback and attachment upload are not proven in this environment. |
| Email verification | Signup succeeded; the follow-up email-confirmation action was not used. | `EXCLUDED` | Matches the user's explicit exception. |

## CHANGES

- Implemented Student Course completion transition/review state and student-to-Mentor discussion visibility/reply using existing API contracts.
- Added protected read-only Admin system-health API and dashboard state for Study API, database, Sowi/Ollama and Object Storage.
- Improved Guest course-detail registration handoff, collapsed Student mobile navigation, wrapped Mentor mobile navigation, and added Admin horizontal-scroll cues for mobile tables.
- Improved ME-11 Q&A shortcut/status filter, constrained ST-25 reading measure, and auto-placed Sowi away from nearby content/actions while preserving drag-to-move preference.
- Removed all eight Impeccable detector side-tab findings with full borders or by removing decorative stripes; final detector returned no findings.
- Preserved the existing shell/brand and did not invent assignment APIs or mutate production data.
- `docs/reviews/17-12-2026.md` records critique, technical audit, role journeys, remaining blockers and satisfaction assessment.
- Assumptions: QA was local-only; Gmail confirmation was excluded; existing seeded data and unrelated dirty worktree changes were preserved.
- Original targets 9, 10, 11, 13 and 15 are complete and removed from the tracker after recording evidence. Original targets 12 and 14 remain open at 25% and 90%; they appear as current tracker rows 9 and 10 because completed rows were removed.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Firefox via `agent-browser --engine firefox` | Signup success; Student enroll/learn/complete/Q&A/Sowi; Mentor create/reply/monitor; Admin create/review/health; mobile nav/table behaviors checked. | `PASS_WITH_BLOCKER` |
| `npx ng test --watch=false --include=src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | 1 file, 8 tests passed, including overlap-aware placement and manual position persistence. | `PASS` |
| `npm test` from `apps/study-client/` | 123 files, 665 tests passed. | `PASS` |
| `./.venv/bin/pytest -q` from `apps/study-server/` | 1742 passed; one upstream Starlette/httpx deprecation warning. | `PASS_WITH_WARNING` |
| `uv run python -m unittest discover -s tests -p 'test_*.py'` from `apps/ai-server/` | 13 tests passed. | `PASS` |
| `npm run build -- --output-path=/tmp/study2work-finish-study-client-final-2` | Build succeeded; initial raw bundle 733.79 kB over 500 kB budget by 233.79 kB; stylesheet budget warnings remain. | `PASS_WITH_WARNINGS` |
| `npm run audit:a11y` | 87/87 active route variants; 83/83 screen IDs; 0 Axe violations; no route/responsive blockers. | `PASS` |
| `./.agents/skills/impeccable/scripts/impeccable detect apps/study-client/src/app --json` | Empty finding list after CSS corrections. | `PASS` |
| `git diff --check` | No whitespace errors. | `PASS` |
| `node scripts/select-worklogs.mjs --type fix --limit 3` | Three prior fix worklogs selected; initial worktree was already dirty. | `PASS` |

## HANDOFF

- Remaining blocker: approve/specify the Mentor assignment-authoring contract and required fields so a real Student submission can be created and graded through the UI. Existing APIs #54-#57 can then be exercised end to end.
- Follow-up: configure local object storage and provide a test lesson media asset/URL to verify uploads and video playback.
- Follow-up: decide whether to backfill legacy completed enrollments such as Course #6; preserve current seeded data until the migration behavior is approved.
- Follow-up: reduce the production bundle and stylesheet budget warnings, then rerun the build.
- Handoff status: the Student discovery/learning/Q&A, Mentor create/care/monitor, and Admin create/review/health journeys passed local Firefox review; the full “finish Study” acceptance is not complete while Mentor grading remains untestable.
