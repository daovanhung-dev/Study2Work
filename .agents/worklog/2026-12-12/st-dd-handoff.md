---
primary_task_type: docs
secondary_task_types: [test]
project_scopes: [web-work, server-study]
status: COMPLETED
---
# ST01–ST13 handoff and DD traceability
## READ_PLAN
- Root AGENTS routing and mandatory .agents project/worklog selectors: handoff rules.
- .agents/web-work/study/AGENTS.md, INDEX.md; .agents/server-study/AGENTS.md; prior ST verification and expanded worklogs: current source and verified evidence.
- apps/study-client/docs/dd_screens/ST-01* through ST-13*: all Markdown requirement tables, events, validation, business rules, states and API references.
- apps/study-client/src/app/features/student/ST01 through ST14 and mentor/ME02: relevant source/tests for requirement evidence; shared profile/checkout/API models and route metadata.
- apps/study-server app/core/config.py, main.py, requirements/pyproject, affected student API04/14/16/17/24/25/29/learning_extensions and mentor107, tests; infra/postgres/study-server/study.sql and migration: local setup and persistence evidence.
- Existing workspace comparison archive/folder, report, verification logs and QA evidence/scripts: reuse factual test evidence, exclude secrets.
- Git status/diff on requested branch: capture scoped tracked + untracked changes only, base SHA, no .env/token data.
## LEAF_TARGET_PLAN
- Inventory DD requirements with exact source anchors.
- Map every normative requirement to status and specific source/test/runtime evidence.
- Export scoped reproducible Git patch including new files and migration, plus source snapshot/checksums.
- Write local setup and verification steps including isolated-schema limitation.
- Package full existing images with traceability/source/migration/runbook and verify archive contents.
## EXPECTED_BEHAVIOR
Deliver reviewable handoff artifacts; no unsupported 100% DD compliance claim; no unrelated code changes or deployment.

## READ_PLAN_ADDENDUM
- .agents/worklog/2026-12-12/2026-12-12-load-project-context.md; .agents/worklog/2026-12-09/load-study-context.md; .agents/worklog/2026-12-07/load-study-context.md: selected docs worklogs, handoff constraints and inherited context.
- apps/study-client/src/app/core/auth and core/http plus existing app route setup: source references for auth/security evidence; no edits.
- apps/study-server tests/modules/admin/api68–70: unchanged shared profile regression evidence only.


## PRIOR_WORKLOG_REVIEW
Read selected docs context-load worklogs from 2026-12-12, 2026-12-09 and 2026-12-07. Carry-forward: source/test evidence outranks historical context snapshots; preserve unrelated dirty work, UUID DB data and known repository context baseline diagnostics.

## CURRENT_BEHAVIOR_AND_DISCREPANCIES
Original DD bundles mix inventory expectations, historical static prototype descriptions, unresolved gates and docs-only planning references. User authorized simpler UI, Bio, local-only synchronous payment, checkpoint/resume and Mentor course creation. The handoff therefore preserves original DD and labels each compared functional criterion; it does not silently rewrite old DD or treat planning checkboxes as executed tests. Full-DD acceptance is not claimed.

## SOURCE_TRACE_AND_CHANGES
Read all 104 DD Markdown files through bounded inventory/extraction and relevant source/test traces. Built 110 manually described functional criteria (107 ST + 3 authorized dependencies), exact DD file/line links and specific unit/runtime/image evidence. Inventoried 247 element IDs, 113 event aliases and 4096 table/bullet fragments without auto-promoting untested subconditions to PASS. Exported 110 scoped changed/new source files as patch plus source snapshots/reference viewers and SHA256 manifest. No application code, DD originals, Git branch/index, user DB schema or deployment changed in this handoff task.

## VERIFICATION
- Fresh scoped frontend run: 25 files /126 tests PASS; log included.
- Fresh backend scope + shared Admin profile projection regression: 120 PASS; log included.
- Patch git apply --cached --check against base d13f8c94eb3955e1ccf9549da15aa4cd95e7a0c1 PASS using temporary index outside .git; actual index unchanged.
- 283 evidence/source/DD links resolve, including line anchors; source snapshot hash manifest matches current files.
- Headless local-file HTML:110 functional rows,12 not-met filter,2 ST09 not-met,4096 raw DD rows; no JavaScript errors.
- Portable runbook helper: setup, additive migration, serve on temporary API3006, Mentor login/create DRAFT, Student register/login and LOCAL_TEST payment PASS on owned isolated schema. Corrected demo email from reserved .test domain to example.com following actual validation; no source-app change.
- Helper-owned QA schemas were dropped after smoke tests with ownership verification; temporary API3006 stopped. Existing preview API3005/FE4204 and QA schema preserved.
- Legacy study/study_dev0 counts remain users7/courses5/lessons12; no duplicate payment group; additive migration twice PASS.
- ZIP CRC and per-file SHA256 validation PASS; no real credential/env/session token/private key included.

## TARGET_UPDATES
All handoff leaf targets verified and complete. No pending leaf row from this documentation task; unrelated existing target rows untouched.

## HANDOFF
ST01-ST13_BanGiao_DayDu_DD_Source_Migration_Local.zip and extracted folder contain the complete handoff. Functional status totals:76 Đạt/12 Chưa đạt/22 Chưa kiểm thử. The detailed 4096 DD fragments include historical metadata/planning and are not 4096 independent product requirements. Remaining not-met/untested conditions are explicitly listed for future implementation/acceptance. No commit/push/deploy.
