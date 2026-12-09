---
task_id: "2026-12-09-fix-study-server-quality-and-startup"
date: "2026-12-09"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["server-study"]
cross_scope_dependencies: ["Study Server -> local PostgreSQL role/database and .env"]
status: "COMPLETE"
---

# Worklog: Fix Study Server quality checks and startup

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router instructions | Apply scope, read-set, preservation and verification rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry/read-set workflow | Required bootstrap | `READ` |
| `.agents/context-map.md` | Study Server page graph and workflow registry | Required context routing | `READ` |
| `.agents/context-manifest.json` | `scopes.server-study`, `workflows.fix` and `workflows.test` | Verify registered paths and workflow | `CHECKED_BY_TOOL` |
| `.agents/project/agent-control.md` | Target and worklog control | Required task control | `READ` |
| `.agents/target.md` | Current target table | Preserve existing targets and add task leaves | `READ` |
| `.agents/worklog/README.md` | Required preflight and read-set rules | Follow worklog contract | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections | Follow canonical template | `READ` |
| `scripts/select-worklogs.mjs` | Selector metadata only | Select same-type `fix` logs | `CHECKED_BY_TOOL` |
| `.agents/server-study/AGENTS.md` | Fix/test and local DB safety rules | Load Study Server-specific conventions | `READ` |
| `.agents/server-study/INDEX.md` | Page graph and task routing | Locate relevant runtime, DB and tests pages | `READ` |
| `.agents/server-study/core/runtime.md` | Startup and error behavior | Confirm app/server composition | `READ` |
| `.agents/server-study/core/database-security.md` | Settings, engine, session lifecycle | Apply safe local DB credential handling | `READ` |
| `.agents/server-study/database.md` | Current local database selection and verified state | Record the configuration actually used by the restarted service | `READ` |
| `.agents/server-study/tests.md` | Current test commands and baseline | Distinguish test behavior from live DB | `READ` |
| `.agents/server-study/workflows/README.md` | Fix and verification order | Follow scope workflow | `READ` |
| `.agents/project/workflows.md` | `fix` and `test` workflow sections | Apply registered project workflow | `PLANNED` |
| `apps/study-server/` | Filename-only inventory and scoped Ruff/type configuration | Bound all checks and edits to approved server scope | `PLANNED` |
| `apps/study-server/pyproject.toml` | Ruff and mypy configuration/dependencies | Fix project-wide scope issues and library typing | `READ` |
| `apps/study-server/uv.lock` | Relevant typing packages | Keep dependency lock aligned if needed | `PLANNED` |
| `apps/study-server/app/` | Filename-only inventory for files named by mypy output | Locate exact type failures | `PLANNED` |
| `apps/study-server/tests/` | Filename-only inventory for files named by Ruff | Locate exact lint/format failures | `PLANNED` |
| `apps/study-server/scripts/` | Filename-only inventory for files named by Ruff | Locate exact lint/format failures | `PLANNED` |
| `apps/study-server/seed_data.py` | Filename-only inventory | Locate formatter findings | `PLANNED` |
| `apps/study-server/seed_data1.py` | Filename-only inventory | Locate formatter findings | `PLANNED` |
| `apps/study-server/seed_data2.py` | Filename-only inventory | Locate formatter findings | `PLANNED` |
| `apps/study-server/app/modules/mentor/_shared/support_request_projection.py` | Mypy-reported count comparisons | Narrow nullable DB aggregate values | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_63_mentor_notifications_create/validate.py` | Mypy-reported channel typing | Narrow validated channel literals | `PLANNED` |
| `apps/study-server/app/modules/admin/api_94_admin_notifications_update/validate.py` | Mypy-reported object conversions | Narrow validated request fields | `PLANNED` |
| `apps/study-server/app/modules/admin/api_93_admin_notifications_create/validate.py` | Mypy-reported channel typing | Narrow validated channel literals | `PLANNED` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/validate.py` | Mypy-reported nullable price return | Match validation return type | `PLANNED` |
| `apps/study-server/app/modules/shared/course_catalog/helpers.py` | Mypy-reported nullable integer assignment | Preserve nullable catalog count | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_64_mentor_notification_status/view.py` | Mypy-reported nullable aggregate counts | Normalize SQL aggregate counts | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_63_mentor_notifications_create/view.py` | Mypy-reported nullable comparison | Handle nullable DB result | `PLANNED` |
| `apps/study-server/app/modules/guest/api_12_resources_detail/view.py` | Mypy-reported nullable assignment | Narrow optional resource field | `PLANNED` |
| `apps/study-server/app/modules/admin/api_88_admin_quizzes_create/view.py` | Mypy-reported nullable mapped IDs | Narrow inserted row identifiers | `PLANNED` |
| `apps/study-server/app/modules/admin/api_75_admin_course_update/validate.py` | Mypy-reported operand and return types | Correct validation type narrowing | `PLANNED` |
| `apps/study-server/app/modules/student/api_30_attempts_answers/view.py` | Mypy-reported Any return | Type-check SQL value conversion | `PLANNED` |
| `apps/study-server/app/modules/student/api_29_quizzes_attempts/view.py` | Mypy-reported Any return | Type-check SQL value conversion | `PLANNED` |
| `apps/study-server/app/utils/auth.py` | Mypy-reported missing explicit export | Confirm helper export contract | `PLANNED` |
| `apps/study-server/app/modules/admin/api_91_admin_quizzes_statistics/view.py` | Mypy-reported nullable comparisons | Handle nullable DB values | `PLANNED` |
| `apps/study-server/app/modules/admin/api_89_admin_quizzes_update/view.py` | Mypy-reported nullable mapped ID | Narrow inserted row identifier | `PLANNED` |
| `apps/study-server/app/api/v1.py` | Mypy defaults and Ruff long lines | Correct route declarations and wrapping | `PLANNED` |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/models.py` | Ruff long line | Wrap model declaration | `PLANNED` |
| `apps/study-server/app/modules/guest/api_10_courses_reviews/view.py` | Ruff bare exceptions and long line | Narrow exception handling and wrap code | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/validate.py` | Ruff long lines | Wrap validation messages | `PLANNED` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/query.py` | Ruff long lines | Wrap SQL declarations | `PLANNED` |
| `apps/study-server/app/modules/student/api_31_attempts_submit/query.py` | Ruff long line | Wrap SQL declaration | `PLANNED` |
| `apps/study-server/app/modules/student/api_32_attempts_result/query.py` | Ruff long line | Wrap SQL declaration | `PLANNED` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/__init__.py` | Ruff long line | Wrap route setup | `PLANNED` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/validate.py` | Ruff bare exception | Narrow exception handling | `PLANNED` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/view.py` | Ruff bare exception | Narrow exception handling | `PLANNED` |
| `apps/study-server/app/modules/student/api_38_users_me_achievements/query.py` | Ruff long lines | Wrap SQL declarations | `PLANNED` |
| `apps/study-server/app/modules/student/api_39_discussions/query.py` | Ruff long lines | Wrap SQL declarations | `PLANNED` |
| `apps/study-server/app/modules/student/api_40_discussions_create/query.py` | Ruff long lines | Wrap SQL declarations | `PLANNED` |
| `apps/study-server/app/modules/student/api_41_discussions_comment/query.py` | Ruff long lines | Wrap SQL declarations | `PLANNED` |
| `apps/study-server/app/modules/student/api_42_discussions_detail/query.py` | Ruff long line | Wrap SQL declaration | `PLANNED` |
| `apps/study-server/tests/modules/student/api_22_lessons_access/test_lessons_access.py` | Ruff long line | Wrap test declaration | `PLANNED` |
| `apps/study-server/tests/modules/student/api_24_lessons_detail/test_lessons_detail.py` | Ruff long line | Wrap test declaration | `PLANNED` |
| `apps/study-server/scripts/seed_api_11_15.py` | Ruff import ordering and long data lines | Preserve seed payloads while fixing lint | `PLANNED` |
| `apps/study-server/scripts/seed_api_21_25.py` | Ruff import ordering and long data lines | Preserve seed payloads while fixing lint | `PLANNED` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/query.py` | Ruff SQL line lengths | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/student/api_31_attempts_submit/query.py` | Ruff SQL line length | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/student/api_32_attempts_result/query.py` | Ruff SQL line length | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/student/api_38_users_me_achievements/query.py` | Ruff SQL line lengths | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/student/api_39_discussions/query.py` | Ruff SQL line lengths | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/student/api_40_discussions_create/query.py` | Ruff SQL line lengths | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/student/api_41_discussions_comment/query.py` | Ruff SQL line lengths | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/student/api_42_discussions_detail/query.py` | Ruff SQL line length | Wrap SQL whitespace without changing query meaning | `PLANNED` |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/models.py` | Ruff long model declaration | Wrap the declaration | `PLANNED` |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/validate.py` | Ruff long validation messages | Wrap Python expressions | `PLANNED` |
| `apps/study-server/tests/modules/student/api_22_lessons_access/test_lessons_access.py` | Ruff long test line | Wrap test expression | `PLANNED` |
| `apps/study-server/tests/modules/student/api_24_lessons_detail/test_lessons_detail.py` | Ruff long test line | Wrap test expression | `PLANNED` |
| `scripts/validate-agent-context.mjs` | Validator execution only | Required after context updates | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/config.py` | DB env precedence and .env path | Confirm credential source without revealing secret | `PLANNED` |
| `apps/study-server/app/core/constants.py` | Local DB defaults | Confirm expected host/database/role | `PLANNED` |
| `apps/study-server/app/core/database.py` | Engine construction and connection lifecycle | Verify DB credential update target | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/validate.py` | Mypy-reported line and model type | Fix Literal narrowing safely | `READ` |
| `apps/study-server/app/service/report_export/render.py` | Mypy import diagnostics | Fix third-party typing boundary | `READ` |
| `apps/study-server/app/service/report_export/worker.py` | Mypy unused-ignore diagnostic | Fix strict typing without suppression | `READ` |
| `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md` | Selected same-type log metadata and current plan | Mandatory preflight; retain current plan and progress | `READ` |
| `.agents/worklog/2026-12-07/study-screen-audit.md` | Relevant fix findings and carry-forward | Mandatory same-type preflight | `READ` |
| `.agents/worklog/2026-12-06/push-study-fixes.md` | Relevant fix findings and carry-forward | Mandatory same-type preflight | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sửa Ruff và format trong Study Server | Fix reported Ruff findings and formatting under `apps/study-server` | `ruff check .` and `ruff format --check .` exit 0 |
| Sửa lỗi mypy trong Study Server | Resolve all reported app typing errors | `mypy app` exits 0 |
| Khôi phục xác thực PostgreSQL local cho Study Server | Align authorized local role credential and server `.env` | Read-only DB probe API returns success without exposing secrets |
| Chạy lại Study Server trên cổng 3003 | Replace the known prior Uvicorn process and launch current app | Health and DB probe return success on `127.0.0.1:3003` |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run -A scripts/select-worklogs.mjs --type fix --limit 3`; plain `node` is absent from PATH.
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md`
    - carry_forward: self-match only; no prior evidence counted.
  - path: `.agents/worklog/2026-12-07/study-screen-audit.md`
    - carry_forward: historical Study Server tests passed then, but production DB/runtime claims must be separately verified; unrelated Web changes remain out of scope.
  - path: `.agents/worklog/2026-12-06/push-study-fixes.md`
    - carry_forward: preserve unrelated commits/worktree work; pushing is not authorized by this task.
- shortage: `none` (21 available; 3 selected)

## EXPECTED_BEHAVIOR

- Requirement: Fix the reported Study Server quality-check errors and get its local API running with DB connectivity.
- Canonical contract/approved plan: Scope is all of `apps/study-server`; keep secrets out of output/logs; preserve the current local `.env` target; replace the listener on port 3003 and validate the DB-backed API after restart.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sửa Ruff và format trong Study Server | 0% → 100% | Ruff check and format check pass across `apps/study-server`. |
| Sửa lỗi mypy trong Study Server | 0% → 100% | Strict mypy passes across 561 app source files. |
| Khôi phục xác thực PostgreSQL local cho Study Server | 0% → 100% | Fresh app engine connects read-only to database `study2work` as `study2work_user`; `/api/v1/test/db` returns HTTP 200. |
| Chạy lại Study Server trên cổng 3003 | 60% → 100% | Stopped stale reloader PID 46143, started fresh reloader PID 60782, and verified one listener plus four HTTP 200 probes. |

## CURRENT_BEHAVIOR

- Source/config: Ruff and formatting now pass under `apps/study-server`; strict mypy passes. Narrow mypy overrides cover only untyped `xlsxwriter` and `reportlab` imports. Lockfile unchanged.
- Runnable checks: initial full suite reported 1,616 passes and one mapping test failure after narrowing a bare exception. Added the missing `KeyError` mapping case; focused review suite passed 22/22. Final full rerun passed 1,617/1,617 with one upstream warning in 146.34 seconds.
- Runtime: current ignored `.env` resolves to local database `study2work`, role `study2work_user`, schema `public`; a direct SQLAlchemy `SELECT current_database(), current_user` succeeded. The old Uvicorn tree (reloader PID 46143) kept a stale database name `study2workyê`, so `/api/v1/test/db` returned 500 and a second start failed with `EADDRINUSE`. Stopped that tree and started one fresh process tree after unsetting `VIRTUAL_ENV`; no mismatch warning. The new service stays on port 3003; `/health/live`, `/health/ready`, `/api/v1/test/db`, and `/api/v1/categories` all return HTTP 200.

## SOURCE_TRACE

```text
Old Uvicorn process -> cached settings loaded before the local `.env` was corrected -> nonexistent database `study2workyê` -> HTTP 500. Current `.env` / PostgreSQL target (`study2work`, role `study2work_user`) -> read-only SQLAlchemy query succeeds. Stopping the stale reloader and starting a single fresh process with `VIRTUAL_ENV` unset -> DB probe and categories return HTTP 200 with clean startup output.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Static quality gates | Ruff, Ruff format and strict mypy all pass. | `VERIFIED` | Study Server code quality gates are clean. |
| Local DB settings | Current ignored `.env` points to the existing local `study2work` DB and `study2work_user`; direct SELECT and the API DB probe succeed. | `VERIFIED` | DB connection is restored without a role/password/schema write. |
| Stale Uvicorn settings / occupied port | Old process used nonexistent `study2workyê` and occupied port 3003. | `RESOLVED` | Fresh process picked up current DB settings and owns the port. |
| `VIRTUAL_ENV` mismatch warning | Starting with `env -u VIRTUAL_ENV` suppresses the unrelated root-venv mismatch warning. | `RESOLVED` | Startup output is clean. |

## CHANGES

- Files changed in this task chain: formatted Study Server sources/tests and fixed Ruff/mypy issues across route, module, seed and test files; added narrow third-party mypy import overrides; updated Study database and test context. This continuation only replaced the stale server process and updated verified runtime context.
- CONTEXT_UPDATES: `.agents/server-study/database.md` and `.agents/server-study/tests.md` record the current local DB identity and successful post-restart probes.
- Context pages changed: `.agents/server-study/database.md`, `.agents/server-study/tests.md`.
- Assumptions: use the current local Study DB target from `.env`; no schema/data writes; do not reveal credentials.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `env -u VIRTUAL_ENV uv sync` | Locked environment resolved and checked. | `PASS` |
| `env -u VIRTUAL_ENV uv run ruff check .` | All checks passed. | `PASS` |
| `env -u VIRTUAL_ENV uv run ruff format --check .` | 673 files already formatted. | `PASS` |
| `env -u VIRTUAL_ENV uv run mypy app` | No issues in 561 source files. | `PASS` |
| `env -u VIRTUAL_ENV uv run pytest` | 1,617 passed, 0 failed, one upstream deprecation warning (146.34 seconds). | `PASS` |
| `env -u VIRTUAL_ENV uv sync` | Locked environment resolved and checked without the root-venv warning. | `PASS` |
| `env -u VIRTUAL_ENV uv run` SQLAlchemy read-only probe | `SELECT current_database(), current_user` returned `study2work` / `study2work_user`. | `PASS` |
| Fresh Uvicorn startup | No VIRTUAL_ENV warning or address-in-use error; reloader PID 60782 listening on `127.0.0.1:3003`. | `PASS` |
| `GET /health/live`, `GET /health/ready`, `GET /api/v1/test/db`, `GET /api/v1/categories` | All return HTTP 200. | `PASS` |
| `env -u VIRTUAL_ENV uv run ruff check .` | All checks passed. | `PASS` |
| `env -u VIRTUAL_ENV uv run ruff format --check .` | 673 files already formatted. | `PASS` |
| `env -u VIRTUAL_ENV uv run mypy app` | No issues in 561 source files. | `PASS` |
| `env -u VIRTUAL_ENV uv run pytest` | 1,617 passed, 0 failed, one upstream deprecation warning (146.34 seconds). | `PASS` |
| `deno run -A scripts/validate-agent-context.mjs` | Still `AGENT_CONTEXT_INVALID` with 89 repo-wide findings, including missing DB Admin inventory/pages, orphan DD resources, and legacy completed targets 18–21. | `BASELINE_FAIL` |

## HANDOFF

- Remaining blockers: none for the requested local Study Server checks. The separate repo-wide agent-context validator still has existing out-of-scope failures.
- Next owner/action: none. Study Server remains running at `127.0.0.1:3003` with current local DB settings.
