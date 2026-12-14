---
primary_task_type: fix
secondary_task_types: [coding, test, docs]
project_scopes: [web-work, server-study]
status: COMPLETED_SELECTED_SCOPE
---
# Close scoped DD gaps and test remaining applicability
## READ_PLAN
- Root/Study Web/Study Server routing and context plus selected fix worklogs: preserve previous scoped dirty work and architecture.
- Latest handoff matrix, prior worklogs and scripts: reproduce listed gaps, retain evidence.
- Student ST01–ST14 pages/services/tests; Mentor ME02; shared Student models and core Student auth/HTTP; student routes: exact caller and UI state traces.
- Student APIs04/14/21/22/23/24/25/28/29/30/31/32/37 and learning_extensions; avatar provider/API13; resource API12/26; security/auth helper; config: contracts, persistence and validation.
- DD ST01–ST13 00–07 files; referenced AC02 only if permissions semantics needed: expected vs historical source.
- Database bootstrap/migration and targeted backend/frontend tests: additive schema only if needed; preserve UUID data.
- Local QA env path already identified, state files and fixture/headless scripts: real DB without desktop control or secret output.
## LEAF_TARGET_PLAN
- Fix navigation context ST05/ST06/ST10/ST13.
- Implement source-backed aggregate course progress, per-lesson status and last-lesson continuation with curriculum in player.
- Verify self-profile permissions/current DB status freshness and cache behavior.
- Exercise avatar validation/save/refresh, free checkout, pagination races, network ambiguity, navigation and accessibility basics.
- Exercise real local quiz grading/history and private resource boundaries where configured; keep real-money gateway/proctoring/certification outside the user's simple local-test criterion.
- Refresh requirement matrix and handoff evidence with explicit applicability; do not claim full WCAG/storage/gateway verification from unit tests.
## EXPECTED_BEHAVIOR
Simple consistent UI, student register/login/browse/enroll/learn and Mentor view/create DRAFT. Local payments only. Only ST01–ST13 and already authorized dependencies ST14/ME02/backend. No desktop automation, real payment, unrelated screen edit, commit/push/deploy.

## READ_PLAN_ADDENDUM
- Student ST20 service/page read-only: ensure API21 extension does not alter its existing legacy caller; no ST20 edits.
- .agents/server-study/core/database-security.md, database.md, tests.md and modules/README.md: request/DB/testing conventions already source-backed.
- Selected fix worklogs above read, carry forward preserve concurrent/unrelated Admin work.


## SOURCE_TRACE_AND_CHANGES
- ST01/ST08 -> API21 aggregate (now default; aggregate=false explicit legacy projection), course_id filters -> same safe course counters/checkpoints as37. No ST20/ST21 UI edits.
- API37 -> published lesson checkpoints owner-bound + latest IN_PROGRESS resume, fallback first pending. ST09 renders per-lesson state/resume; ST11 renders curriculum; links route through ST10.
- API23 updates last_accessed_at on start/retry while preserving completed and position. ST05/ST06/ST10 retain courseId on return, ST13 reviews course, ST01 exposes profile link.
- CurrentUserProfile permissions + current DB role/status guard in04;14 updates only ACTIVE Student. Admin UserProfile unchanged. ST02 coalesces only in-flight reads keyed to user identity and never caches completed profile.
- Local avatar provider uses real filesystem with immutable UUID keys, explicitly gated by APP_ENV local/test + storage dir/base URL. Production S3 selection remains unchanged; main mounts local files only under explicit local config.
- Scoped contrast/CSS fixes in ST01/03/06/08/09/10/11/12/13, no shared global style changes or unrelated screen edits.

## VERIFICATION
- 26 frontend files /134 tests PASS, including new avatar MIME/size, refresh-only retry, pagination shrink and cross-user profile cache tests.
- 164 backend tests PASS including avatar, progress, current role/status, aggregate, immutable local files and Admin68–70 profile projection regressions.
- mypy app576 files PASS; scoped Ruff lint PASS, formatter changed files PASS; production build PASS with existing size warnings.
- Real Chromium/API/PostgreSQL workflows PASS: local avatar upload/GET, failed PUT preserving saved avatar, enrollment/start/payment response loss AFTER real commit, safe reconciliation and no payment duplication, per-lesson progress/resume, graded quiz history/result reload, role/status change with still-valid JWT.
- Correctly signed expired JWT rejected401 for profile/access/enrollment; real DB resume follows Start lesson8 then7. API21 default HTTP response is courses aggregate, not profile.
- PRIVATE resource actual401 +503 when signer missing, no original URL exposed. External S3 download/expiry is not claimed.
- Final axe WCAG2A/2AA/2.1AA automated checks:13/13 main screens, zero violations; width390/768/1440 no overflow. Keyboard form/native video and navigation smoke PASS. This is not a human screen-reader/caption/full-WCAG certification.
- Original study/study_dev0 remains users7/courses5/lessons12. Isolated QA preview retained; helper-owned st_ddhandoff_d305b77da9f52be2 created, smoke-tested with API3006 and real avatar, then dropped; API3006 stopped. Preview4204/API3005 retained.

## DISCREPANCIES_AND_APPLICABILITY
Updated110 criteria:101 PASS within selected local/simple-UI/function scope;9 explicitly outside selected local integration or unsupported prototype/policy. Do not implement real money, proctoring/certification or fake E2E/one-time/polling claims. Keep originals and report that full literal DD / human WCAG / external private-storage integration is not certified. LOCAL_TEST uses synchronous payment and ST07 stays read-only to avoid duplicate mutations, resolving DD's ambiguous orchestration according to the user's original functional criterion.

## TARGET_UPDATES
All selected functional fix/test leaves completed with source and execution evidence. No pending selected leaf; unrelated target rows preserved. External/prototype requirements retained separately and not silently marked PASS.

## HANDOFF
New package ST01-ST13_DaSua_Va_Test_DBLocal.zip contains current patch/source, migration/runbook helper,134/164 test logs, post-fix screenshots, source hashes and updated DD table. No commit, push, deployment, desktop control, real payment or original UUID-data mutation.
