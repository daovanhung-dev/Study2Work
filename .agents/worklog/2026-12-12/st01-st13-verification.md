---
task_id: "2026-12-12-st01-st13-verification"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: [test]
project_scopes: [web-work]
cross_scope_dependencies: []
status: "PARTIAL"
---
# ST01-ST13 verification and fixes
primary_task_type: fix
secondary_task_types: [test]
project_scopes: [web-work]
cross_scope_dependencies: []

## READ_PLAN
- Bootstrap: root AGENTS.md; .agents/AGENTS.md; .agents/context-map.md; .agents/context-manifest.json; .agents/project/agent-control.md; .agents/target.md; .agents/worklog/README.md; .agents/worklog/TEMPLATE.md; scripts/select-worklogs.mjs: routing and worklog rules.
- .agents/web-work/AGENTS.md; .agents/web-work/study/AGENTS.md; .agents/web-work/study/INDEX.md: Study routing.
- .agents/web-study/design.md; .agents/web-study/frontend-rules.md; .agents/web-work/study/workflows/screen-implementation.md: implementation rules.
- .agents/worklog/2026-12-12/st01-st13-fix.md: existing task changes and evidence.
- apps/study-client/docs/dd_screens/ST-01* through ST-13*: all screen DD requirement sections.
- apps/study-client/package.json; apps/study-client/angular.json: runnable checks.
- apps/study-client/src/app/features/student/ST01 through ST13: UI, data-access, tests, caller/callee.
- apps/study-client/src/app/core and app routes: referenced API contracts and session behavior only.

## LEAF_TARGET_PLAN
- Compare each of 13 DDs with its corresponding route and source; record discrepancies.
- Reproduce each discrepancy and apply minimal in-scope corrections.
- Run focused student checks and build.
- Record website checks separately from local code verification.

## PRIOR_WORKLOG_REVIEW
Pending selector and existing worklog inspection.

## Evidence
Existing changes: ST02 HTML, ST04 service/page, ST13 page. Preserve them.
HTTP in-app browser request blocked by client before application loaded.
Worklog temporarily stored in authorized workspace because D: is read-only under current sandbox.

## TARGET_UPDATES
Pending source verification.

## READ_PLAN additions
- .agents/worklog/2026-12-12/2026-12-12-fix-study-web-build-local.md; ad04-demo-ui-logic-fix.md; ad06-demo-ui-ux-fix-test.md: selected fix preflight, verification facts only.
- apps/study-client/docs/list_screen.md; list_endpoint.md: ST01–13/API entries.
- apps/study-client/src/app/features/student/shared/models/*: direct model/guard dependencies.
- apps/study-client/src/app/shared/ui/student-public-frame.*: existing frame reuse.
- .agents/server-study/AGENTS.md; INDEX.md; APIs/modules for #09/#15/#25/#27: source-only contract trace.
- apps/study-server/app/modules/guest/api_09*; student/api_15*; student/api_25*; student/api_27*: actual supported payloads for fixes.

## SOURCE_TRACE and implementation plan
Verified API #09 returns published LessonPage for the whole course. ST09 renders only lesson titles and links through ST10 access/start. #25 accepts percent/completed only and returns Lesson with DESIGN_RESOURCE_UPDATED; explicit complete only. #27 returns NextLesson or 404; route through ST10 and never infer course completion.
ST07 reads Student-authenticated #15 for current route courseId, confirms ACTIVE only, never submits enrollment or payment on entry.
ST11 renders native video controls for validated HTTP(S) authorized #24 URL, explicit #25 save, then #27; independent errors and route-change guards.
ST05/06 remain blocked by UNWIRED #16/#17 and missing payment protocol; no simulated payment.
Live login, profile, courses and achievements pass against configured backend http://serverstudy.s2w.click/api/v1. Test account is STUDENT; catalog and active courses both have total=0. No live data mutations performed.
Baseline focused ST01–13: 16 spec files, 43 passed. This does not establish DD functional completeness.
Selected prior fix worklogs were read for verification/environment facts only; historical Linux runtime and counts do not prove current Windows/live state.

## READ_PLAN additions
- apps/study-client/.prettierrc: exact formatting configuration.
- apps/study-client/src/app/features/mentor/ME02 and ME03 pages/data-access: read-only check of mentor course creation requirement, no changes.
- apps/study-client/src/app/features/shared/SH02 and SH03 tests: auth prerequisite coverage, no changes.
- .agents/web-work/study/INDEX.md: update only current ST07/ST09/ST11 caller facts.
- scripts/validate-agent-context.mjs: required context validation.


## EXPECTED_BEHAVIOR
Only ST01–ST13 changes on tvduc-fix-st01-st13-dd. Functional DD behavior with simple consistent UI. Auth and Mentor prerequisites are inspected but not modified.

## CURRENT_BEHAVIOR
ST01 course/achievement/unread widgets are wired; aggregate #21 returns the wrong projection. ST02 profile and ST03 supported name/phone/avatar flows exist. ST04 free enrollment and paid handoff exist. ST05/06 payment remains unavailable. ST08 supports lists/filter/paging. ST10 gates access/start; ST12 lists resources and routes to GS07. ST13 summary/start supports one-shot attempt creation.

## DISCREPANCIES_AND_STATUSES
DD packages contain historical source-absent statements, superseded by current source. ST05/06 remain BLOCKED by payment contract/provider/storage. ST03 Bio is unsupported by current API. ST11 position is unsupported by #25. Live catalog is empty; paid/enrolled learning cannot be verified on live data. Mentor ME02 has course listing but no course-create action or Mentor create-course API in current catalog; this is outside the user-limited edit scope.

## CHANGES
Source corrections/additions confined to ST04/ST07/ST09/ST11/ST13; preserve initial ST02 phone and ST04 pagination and ST13 late-success changes. Context updates: .agents/web-work/study/INDEX.md for only ST07/ST09/ST11 caller facts.

## VERIFICATION
Baseline: 16 files / 43 tests passed. After first fix: 16 files / 61 tests passed. Additional HTTP integration, production build, auth prerequisite tests and context validation pending.

## HANDOFF
No deployment or push requested. Do not claim live website updated. Do not claim paid checkout or Mentor creation complete. Do not control user's screen per latest instruction.

## Final verification — 2026-12-12 20:42 Asia/Saigon
- Focused ST01–13 plus SH02/SH03 prerequisite tests: 20 files / 81 tests passed, of which 63 Student and 18 auth prerequisite cases. HTTP integration ST09→ST10→ST11→ST12 passed with fake HTTP backend and actual pages/services; no DB mutation.
- Production npm run build exit 0. Initial bundle 505kB; existing global/component CSS budget warnings retained. No changes to other screens for these warnings.
- git diff --check passed.
- Context validator exit 1 with 2404 output lines: missing db-admin paths, existing target format/number/progress issues and historical worklog/registry/source drift. No diagnostic matched st01-st13-verification. Output saved in task workspace st01-st13-context-validation.txt; do not repair unrelated scope.
- Test-only integration corrections: session mock needed isAuthenticated/profile; resource fixture needed explicit url:null per existing #26 guard. Final integration passes.
- ST07 route apiIds metadata updated to [15] to match actual read-only caller; no other route changed.
- Full per-screen outcome, remaining gaps and live evidence saved in ST01-ST13-ket-qua-kiem-tra.md in authorized task workspace.
- Scope check: all runtime edits are requested ST screens or ST07 route metadata. .agents change contains only relevant ST caller facts. Initial dirty ST02/ST04/ST13 work preserved.
- No commit, push, deployment or production data modification performed. User screen automation stopped at explicit request.

## TARGET_UPDATES — final evidence
All independently implemented corrections and corresponding tests are verified as recorded above. Remaining DD behaviors are BLOCKED or NOT VERIFIED rather than marked complete. Existing unrelated tracker rows were preserved.

## Continuation READ_PLAN — user repeats functional completion requirement
- ST01/ST08 pages, templates, services and existing tests: replace unavailable progress presentation with current #37 per-course data, independently validated; no inferred aggregate or #21 profile used as progress.
- ST05 page/template/tests and GuestPublicCoursePage guards/CourseDetailService: show verified course/price and robust malformed-response handling while payment provider remains unavailable.
- ST13 quiz detail guard and current ST14 supported question-type guard plus #28 models: accept source-backed SINGLE_CHOICE/MULTIPLE_CHOICE/TRUE_FALSE in intro.
- Student API #16/#17/#21/#37 models/views: verify backend capabilities only, no backend changes authorized by screen-only scope.

## Continuation plan
Complete independently specified frontend behavior using existing server contracts. Progress display in ST01/ST08 can reuse #37 without inventing #21 aggregate fields. Keep each course visible if progress fails. Add checkout course/price summary from #08. Fix ST13 validation rejecting supported question types. Test late responses, partial failure, filtering and malformed payloads.
Do not invent provider, payment success, Bio persistence, video-position server storage or attempt recovery APIs. These need backend changes outside the allowed screen-only scope.

## Continuation verification — functional completion and file package
- Extended ST01/ST08 with current #37 per-course progress and independent errors/retry; ST08 COMPLETED filter. ST05 validates ID/projection and displays course/mentor/price with free-enrollment handoff. ST13 accepts source-supported SINGLE_CHOICE/MULTIPLE_CHOICE/TRUE_FALSE. No backend source changes.
- Final automated suite 21 spec files / 101 tests passed. Production build passed with bundle/CSS budget warnings. git diff --check passed.
- Located local DB config independently at D:/Study2Work/Study2Work-develop/Study2Work-develop/apps/study-server/.env without printing secrets. File targeted postgres/study_dev0, while actual UUID data resides in study/study_dev0. Current API requires legacy BIGINT projection; do not migrate/overwrite old data under screen-only task.
- Created own isolated schema st0113_qa_20261212_b5f61387 on local DB study using current bootstrap with search_path redirected only in memory. Seeded mentor=1, courses=42/43, lessons=7/8/9, quiz=28, resources=3/4. Runtime students created by actual registration in QA only; final evidence records IDs.
- Real runtime headless test: 16 checks passed with no mocked APIs or page errors. Registration/login/enrollment/course list/curriculum/access/start/video/complete/next/resources/profile/25-percent progress/SINGLE_CHOICE quiz/attempt creation/Mentor read passed. ST06 payment is BLOCKED; Mentor course creation OUT_OF_SCOPE.
- Test setup issues corrected only in workspace harness: use normal create_app() dependency path and read HTMLProgressElement.value rather than inputValue(). No server source change for harness.
- QA frontend/API processes stopped. QA schema dropped by exact owned name. Cleanup verified schema_absent=true, original_counts_preserved=true (users7/courses5/lessons12). Real-data screenshots and evidence retained without credentials.
- Refreshed original new screenshots for all 13 screens plus three regression scenarios. Old originals remain commit d13f8c94. Full original PNGs and paired JPGs, detailed per-screen notes and separate real-DB evidence packaged for the user's latest request.
