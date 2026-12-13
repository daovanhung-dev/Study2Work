# ST-01 through ST-13 task working read plan
primary_task_type: fix
secondary_task_types: test
project_scopes: web-work
Repository .agents writes blocked despite permissions; temporary worklog kept here until new checkout exists.
## READ_PLAN
Bootstrap .agents/AGENTS.md, context-map.md, context-manifest.json (web skills), project/agent-control.md, worklog/README.md and TEMPLATE.md: READ.
.agents/target.md: READ, preserve unrelated rows.
.agents/web-work/AGENTS.md; study/AGENTS.md; study/INDEX.md; study/workflows/screen-implementation.md: READ.
.agents/web-study/frontend-rules.md: READ; design.md: PLANNED.
apps/study-client/package.json: READ, identify verification commands.
.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md; 2026-12-07/study-screen-audit.md; 2026-12-06/push-study-fixes.md: PLANNED selected fix logs, carry forward blockers.
apps/study-client/docs/list_screen.md; list_endpoint.md; dd_screens/screen-index.md: PLANNED ST01–13 and API mapping.
apps/study-client/docs/dd_screens/ST-01 through ST-13 package files: PLANNED full DD and image/reference inspection.
## LEAF_TARGET_PLAN
Compare each requested screen DD to implementation/runtime; record independent event findings.
Reproduce scoped bugs; apply minimal fixes with regression coverage.
Verify requested screen routes and relevant tests/build.
Push only tvduc-fix-st01-st13-dd, never develop.
## PRIOR_WORKLOG_REVIEW
Selector fix --limit 3 returned above paths; pending bodies.
## EXPECTED_BEHAVIOR
Only ST-01 through ST-13 edits, simple consistent UI, DD functions. Read auth/catalog prerequisites without editing unrelated screens.
## CURRENT_BEHAVIOR
Live home loaded and catalog/categories both empty. Source checkout develop clean. Remote develop hash d13f8c94eb3955e1ccf9549da15aa4cd95e7a0c1 verified via ls-remote.
## TARGET_UPDATES
Pending writable checkout. No source changes made.
## SOURCE_TRACE
Pending.
## DISCREPANCIES_AND_STATUSES
Original Git metadata not writable; independent clone in progress.
## CHANGES
None.
## VERIFICATION
No functional test run yet.
## HANDOFF
Continue original ST01–13 goal; final branch name tvduc-fix-st01-st13-dd.

## Read plan additions
.agents/web-study/design.md (visual rules); docs/list_screen.md and list_endpoint.md (ST01–13 entries); docs/dd_screens/screen-index.md (locators): PLANNED.
apps/study-client/src/app/features/student/ST01..ST13/pages/*, data-access/*, models/*, ui/*: PLANNED bounded source and regression tests for requested screens.
apps/study-client/src/app/features/student/student.route.ts; shared/models/student-api.models.ts; shared/models/student-api.validation.ts; src/app/core/http/student-api.service.ts; src/app/core/auth/student-session.service.ts; angular.json; package.json: PLANNED route/API/test trace.
Prior worklogs read: server quality checks pass historically; runtime/DB must be separately verified; earlier all-screen audit left schema/quiz gates. No historical pass counts accepted as current.

Read plan: .agents/server-study/AGENTS.md, INDEX.md, apis/declared-routes.md and modules/README.md (only Student API #09, #15, #19, #24, #25, #27, #28–29 entries); apps/study-server/app/modules/guest/api_09_courses_curriculum/* and student/api_24_lessons_detail/*, api_25_lessons_progress/*, api_27_lessons_next/*: planned to verify ST09–11 functionality contracts; no server edits assumed.
apps/study-client/src/app/features/shared/course-catalog/data-access/course-detail.service.ts and guest/GS03/data-access/* plus guest/shared/models/*: planned reuse of existing curriculum caller/schema.

## Implementation plan (source traced)
- ST04: #19 mutation -> #20 ACTIVE page traversal; fix false refresh failure for enrollments beyond page 1. Keep existing destination /student/courses to preserve established flow.
- ST07: read #15 by validated route courseId; show success only for matching ACTIVE enrollment. Direct entry reload is read-only. No payment inference or enrollment mutation.
- ST09: after #20 ACTIVE membership, call public #09 outline and #37 progress independently. Show only title/order from #09; lesson links go through ST10/#22/#23, never play public curriculum media. Validate IDs/course scope and duplicate rows. Keep errors independently retryable.
- ST11: render native controls for HTTP(S) video returned only by authorized #24; preserve text/resource links. Manual Complete sends existing #25 body {percent:100,completed:true}; no timer/autosave/position field invented. Only validated #25 success enables #27 next lookup; next link goes through ST10. A next 404 is no-next-found, never a course-completion claim.
- ST02: show source-supported phone after ST03 save.
- ST13: ignore late attempt navigation after changing quiz/destroying the component, retaining one-shot mutation handling.
- ST05/ST06: payment provider, order/operation protocol remains blocked by source/DD; do not simulate successful payment.
Reusable existing shared frame, API styles, models and transport used; all runtime edits confined to ST01–ST13 screen folders.
Verification: routed Angular regression tests, HTTP method/payload assertions, production build, browser local demo using isolated fixture API (no DB seed), live account login/profile checks already passed and profile data restored.

READ_PLAN additions: .agents/skills/impeccable/SKILL.md; reference/craft-floor.md; reference/harden.md; .codex/hooks.json; PRODUCT.md and DESIGN.md when present: UI quality guidance, no external engine installation. Context launcher failed because engine cache path was not writable; per skill, read context directly. Current working checkout is now D:/5_Study2Work_FE on tvduc-fix-st01-st13-dd at d13f8c94. Original develop ref remains 6e722d45. Remote branch exists at d13f8c94 verified via Git ls-remote and browser. GitHub app write returns 403; web branch creation succeeded through the authenticated browser.
