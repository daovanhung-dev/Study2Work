---
task_id: "2026-12-12-study-expanded-functions"
date: "2026-12-12"
primary_task_type: "coding"
secondary_task_types: [fix, test]
project_scopes: [web-work, server-study]
cross_scope_dependencies: [Study-client-to-Study-server]
status: "COMPLETED_LOCAL_VERIFICATION"
---

# Extended Study functionality

## READ_PLAN
- Existing root router and Study Web/Server context already read in session; preserve current dirty work.
- .agents/project/INDEX.md; .agents/server-study/modules/README.md; tests.md; database.md; core/database-security.md: cross-scope contracts and local DB/testing rules.
- .agents/worklog/2026-12-12/st01-st13-verification.md: latest completed changes and real DB evidence.
- apps/study-client/docs/dd_screens/ME-02*, ST-03*, ST-05*, ST-06*, ST-11*, ST-13*: relevant events/contracts and gaps.
- apps/study-server/app/modules/student/api_04*, api_14*, api_16*, api_17*, api_24*, api_25*, api_28*, api_29*, api_32*: affected models/validation/queries/views.
- apps/study-server/app/modules/mentor/api_46*; admin/api_104*: reuse validated course creation/list projection.
- apps/study-server/app/api/v1.py; infra/postgres/study-server/study.sql; focused tests for those APIs: current wiring and schema.
- apps/study-client/src/app/features/mentor/ME02/**; student/ST02, ST03, ST05, ST06, ST11, ST13/**; student/shared/models and services; core/constant/api.constants.ts: current caller/callee, UI and validation.
- Local QA scripts/environment config discovered earlier: reuse isolated PostgreSQL test schema, preserve existing UUID data.

## LEAF_TARGET_PLAN
- Implement Mentor-owned course creation and permission checks.
- Persist and render profile Bio.
- Persist/retrieve video position and resume playback.
- Expose owner-bound quiz attempt history and resume without duplicate creation.
- Implement provider-backed order/payment flow after provider selection.
- Run focused frontend/backend tests, build and real local DB runtime checks; clean QA fixtures.

## PRIOR_WORKLOG_REVIEW
Reviewed the three selected Admin worklogs: preserve existing auth/UI changes; repository context-validator baseline remains blocked by db-admin/context and target tracker findings.

## EXPECTED_BEHAVIOR
User explicitly expanded scope to Mentor creation and supporting backend/DB changes, plus ST05/06, Bio, video position and quiz history/resume. Work remains on tvduc-fix-st01-st13-dd. Do not modify unrelated features or weaken authentication.

## CURRENT_BEHAVIOR
101 frontend tests and 16 isolated real-DB checks passed previously. Payment handler fails closed; Bio/position/history lack contracts. Existing local schema study/study_dev0 is UUID-based and incompatible with current BIGINT backend. Never overwrite it.

## SOURCE_TRACE
Pending targeted trace.

## DISCREPANCIES_AND_STATUSES
User chose LOCAL_TEST only, no real-money collection. Original UUID local schema differs from current BIGINT backend; use isolated QA schema. Bio shared-model regression was detected and fixed via CurrentUserProfile; Admin projection remains unchanged.

## CHANGES
Pending.

## VERIFICATION
Pending.

## TARGET_UPDATES
New leaf targets follow evidence, not elapsed time.

## HANDOFF
Completed local verification on requested branch. Preview runs at 127.0.0.1:4204 with API3005 and isolated QA schema kept for review. Existing UUID data preserved. No commit, push, deployment or desktop screen control.

## READ_PLAN_ADDENDUM
- apps/study-client/src/app/features/student/student.route.ts, student.route.spec.ts; mentor/mentor.route.ts: screen API metadata only.
- .agents/server-study/tests.md; .agents/web-work/study/INDEX.md: latest scoped verification notes.
- .agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md, 2026-12-12-admin-logo-dashboard-activity.md, 2026-12-12-admin-ui-session-persistence.md: preserve auth work; context validation baseline issues known.
- New guard regression tests and implementation contract note: local/test-only payments, owner authorization and limits.
- .agents/project/agent-control.md and .agents/target.md: completion bookkeeping.


- apps/study-client/src/app/core/http/study-api.service.spec.ts: API registry count regression now includes #107–#111 and local payments #16/#17.


## SOURCE_TRACE_AND_CONTRACT
ME02 -> #107 Mentor create -> JWT-owned DRAFT course. ST03/#14 -> users.bio -> ST02/#04 CurrentUserProfile. ST11/#25 -> lesson_progress.position_seconds -> #24 resume. ST13/#110 history -> ST14/#111 owner-bound answers. ST05/#108 provider -> #16 pending order -> ST06/#109 owned order + #17 LOCAL_TEST atomic payment/enrollment -> ST07/#15 verification. New numbered API contracts are implemented source, explicitly authorized by the expanded user request; existing DD documents were not rewritten as if these APIs already existed.

## CHANGES_FINAL
Added API107–111, local/test payment flag, orders/payment relation, Bio and video checkpoint additive schema migration. Existing shared Admin UserProfile stays unchanged; CurrentUserProfile is used only for self-profile endpoints. UI remains screen-local; ST14 is the necessary quiz-resume dependency explicitly requested by the user. No unrelated Admin/Guest screen fixes.

## VERIFICATION_FINAL
- 25 frontend files / 126 tests PASS (ST01–14, ME02, routes, registry, SH02/03).
- 120 backend tests PASS (learning/self-profile plus Admin68–70 projection regressions).
- mypy app: 575 source files PASS.
- Production build PASS; bundle/CSS size warnings remain.
- Six real HTTP API workflow groups PASS; duplicate concurrent payments return identical IDs; cross-owner order/payment/attempt access blocked.
- Five Chromium headless workflow groups PASS with real API/PostgreSQL, no page errors; original PNG evidence in expanded-ui-evidence.
- Additive migration run twice PASS; duplicate payment groups=0.
- Original study/study_dev0 counts unchanged: users7, courses5, lessons12. QA schema st0113_qa_20261212_cfe0398c kept for preview; no UUID migration.
- Broader backend run before projection repair: 1625 passed/13 failed; six introduced Bio shared-projection failures then fixed and covered by final 120-pass run. Remaining API97 seven failures use an outdated fake query matcher for its existing summary query; untouched by this task.
- Broader frontend run: 472 passed/35 failed; one API16 UNWIRED expectation fixed via synthetic descriptor and covered in final 126-pass run. Remaining failures are Admin/Guest/current TestBed lifecycle issues outside scope; full suite is not claimed green.

## TARGET_UPDATES_FINAL
Verified each requested leaf through source, focused regressions and real local runtime. No outstanding leaf target from this extension. Historical unrelated targets remain untouched.

## ARTIFACTS
ST-BoSung-KetQua-DBLocal.md; expanded-api-evidence.json; expanded-db-evidence.json; expanded-ui-evidence/*.png and evidence.json; combined before/after archive with a separate latest local-DB evidence folder. Credentials/tokens excluded from handoff artifacts.

## FINAL_CHECKS
- Scoped Ruff lint PASS; formatter check PASS for router/new API modules.
- git diff --check PASS after trimming extra EOF blank lines.
- Agent context validator remains AGENT_CONTEXT_INVALID on known missing db-admin/context and legacy target findings; no unrelated repair attempted.
- Combined archive verified: ST01-ST13_Full_Anh_Cu_Moi_Va_BoSung_DBLocal.zip, 6,181,914 bytes; includes previous original/paired images and 9 latest screenshots, safe evidence JSON and report. Tokens/config credentials excluded.

