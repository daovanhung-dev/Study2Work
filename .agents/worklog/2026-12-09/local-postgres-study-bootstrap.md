---
task_id: "2026-12-09-local-postgres-study-bootstrap"
date: "2026-12-09"
primary_task_type: "coding"
secondary_task_types: ["docs", "test"]
project_scopes: ["server-study"]
cross_scope_dependencies: []
status: "COMPLETED"
---

# Worklog: Study Server local PostgreSQL configuration and bootstrap schema

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` (supplied context) | Router and scope-routing instructions | Classify Study-only task and required workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Sections 1-4, read-set, target and context-maintenance rules | Follow repository-wide task controls | `READ` |
| `.agents/context-map.md` | Canonical load flow and Study Server route | Follow required context graph before source | `READ` |
| `.agents/context-manifest.json` | `server-study`, `coding`, `worklog`, related workflow registry entries | Verify scope and workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Sections 1-4 | Preserve worktree and satisfy worklog/target policy | `READ` |
| `.agents/target.md` | Existing active target table | Preserve existing targets while adding task leaves | `READ` |
| `.agents/worklog/README.md` | Read-set, preflight and required task sequence | Initialize and maintain this worklog correctly | `READ` |
| `.agents/worklog/TEMPLATE.md` | Frontmatter and required sections | Use canonical worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | CLI options and metadata selection behavior | Run same-type worklog preflight | `READ` |
| `.agents/server-study/AGENTS.md` | Scope rules and routing | Apply Study Server-specific boundaries | `READ` |
| `.agents/server-study/INDEX.md` | Page graph for database/config scope | Find authoritative Study Server context | `READ` |
| `.agents/project/workflows.md` | Coding workflow section | Follow registered implementation workflow | `READ` |
| `.agents/server-study/database.md` | Current database table/schema evidence | Build bootstrap from verified Study scope | `READ` |
| `.agents/worklog/2026-12-09/local-postgres-study-bootstrap.md` | Selected worklog metadata/plan | Complete mandatory selector preflight and carry-forward review | `READ` |
| `.agents/worklog/2026-11-27/standardize-study-ui.md` | Selected coding worklog | Review recent Study implementation conventions | `READ` |
| `.agents/worklog/2026-11-26/load-project-web-context.md` | Selected coding worklog | Review project context-loading decisions relevant to Study scope | `READ` |
| `.agents/server-study/core/runtime.md` | Runtime config and startup behavior | Trace environment loading and DB initialization | `READ` |
| `.agents/server-study/core/database-security.md` | DB connection/security rules | Preserve safe connection and schema behavior | `READ` |
| `.agents/server-study/tests.md` | Relevant database/config test inventory | Select focused acceptance checks | `READ` |
| `.gitignore` | `.env` ignore rules | Ensure local credential file remains untracked | `CHECKED_BY_TOOL` |
| `apps/study-server/README.md` | Database and environment setup sections | Update user-facing local setup instructions | `READ` |
| `apps/study-server/.env.example` | DB variable names/defaults | Align example with local PostgreSQL configuration | `READ` |
| `apps/study-server/.env` | Local database fields created for this task | Verify ignored runtime config and matching keys | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/constants.py` | Settings and DSN construction | Remove Neon source and define local config behavior | `READ` |
| `apps/study-server/app/core/config.py` | Settings loading/defaults/validators | Implement `.env` loading while preserving validation | `READ` |
| `apps/study-server/app/core/database.py` | Engine/session initialization | Verify connection and search-path behavior | `READ` |
| `apps/study-server/app/main.py` | App factory and engine creation | Confirm runtime entry points use updated settings | `READ` |
| `apps/study-server/pyproject.toml` | Runtime dependencies and commands | Ensure dotenv loader is a direct dependency if needed | `READ` |
| `apps/study-server/uv.lock` | Lockfile entry for dotenv dependency | Keep dependency lock consistent if changed | `READ` |
| `apps/study-server/tests/core/test_config.py` | Settings and environment tests | Verify `.env` and process-environment precedence | `READ` |
| `apps/study-server/tests/core/test_database.py` | URL/engine tests | Replace obsolete Neon-specific expectations | `READ` |
| `apps/study-server/app/modules/**/query.py` | SQL relation/column references | Derive schema coverage from current API query source | `CHECKED_BY_TOOL` |
| `apps/study-server/app/**/*.py` | `URL_DATABASE`, `database_url`, and DB setting consumers | Ensure config change covers every Study Server connection consumer | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/**/*.py` | `URL_DATABASE`, `database_url`, and DB setting consumers | Find tests coupled to removed Neon defaults | `CHECKED_BY_TOOL` |
| `apps/study-server/docs/dd/99_admin_discussions_moderate/07_table.md` | Table/update/audit mapping | Design support for future API #99 from its DD | `READ` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/07_table.md` | Soft-delete and audit mapping | Design support for future API #100 from its DD | `READ` |
| `apps/study-server/docs/dd/102_admin_reports_community_impact/07_table.md` | Read-table mapping | Confirm report metrics use existing relations | `READ` |
| `apps/study-server/docs/dd/103_admin_reports_community_impact_export/07_table.md` | Operation and artifact mapping | Design future export persistence from its DD | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #99-#103 descriptors | Confirm planned API IDs and route metadata | `READ` |
| `apps/study-server/app/api/v1.py` | DB wiring and API #18/63 registration | Check operation UUID conventions and preserve API scope | `READ` |
| `apps/study-server/app/modules/shared/api_18_operations/models.py` | Operation response schema | Match export operation storage to current UUID shape | `READ` |
| `apps/study-server/app/modules/shared/api_18_operations/query.py` | Notification-backed operation query | Preserve existing API #18 behavior | `READ` |
| `apps/study-server/app/modules/shared/api_18_operations/view.py` | API #18 DB/read response path | Trace existing operation lookup behavior | `READ` |
| `infra/postgres/study-server/study.sql` | Full newly created bootstrap | Review table coverage, constraints and non-destructive behavior | `VERIFIED` |
| `infra/postgres/study-server/DB.sql` (HEAD only) | Legacy base DDL | Recover table definitions without restoring user-deleted file | `READ` |
| `infra/postgres/study-server/migrations/002_refresh_tokens.sql` through `020_resource_visibility_storage.sql` (HEAD only) | Existing Study migration DDL | Consolidate existing relations while preserving worktree deletions | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Study Server nạp cấu hình PostgreSQL local | Make the server load DB settings from the Study `.env` path with process environment precedence and no Neon fallback | Focused configuration tests show local URL and override behavior |
| Tạo `.env` local cho Study Server | Create ignored local settings using verified host/port/database/user/schema values | `.env` exists, is ignored, contains no guessed secret, and matches `.env.example` keys |
| Tạo bootstrap SQL đầy đủ cho Study | Add a non-destructive Study-only SQL bootstrap covering current API relations and approved future API structures | SQL relation inventory matches source/DD and static review finds no DROP or cross-app objects |
| Cập nhật hướng dẫn cấu hình Study local | Document local PostgreSQL prerequisites and SQL bootstrap usage | README instructions match runtime configuration and SQL behavior |
| Cập nhật context database Study | Record the current local DB/config/schema evidence in the Study context page | Context page reports source-backed status and explicit unverified runtime limits |
| Xác minh thay đổi Study database | Run focused configuration/SQL/context checks authorized by the approved plan | Commands and results are recorded accurately in this worklog |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type coding --limit 3` (`available=168`, `selected=3`, `status=READY`)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-09/local-postgres-study-bootstrap.md`
    - carry_forward: Approved Study-only local PostgreSQL work; keep API routes out of scope and preserve local DB secret boundary.
  - path: `.agents/worklog/2026-11-27/standardize-study-ui.md`
    - carry_forward: Study API/database runtime, export storage and live deployment were not established by the UI work; rely on current server source for this task.
  - path: `.agents/worklog/2026-11-26/load-project-web-context.md`
    - carry_forward: Keep Study and Work boundaries distinct; no cross-scope dependency is needed for this DB task.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Study Server uses local PostgreSQL only, has a local `.env`, and receives a complete Study database bootstrap, including practical persistence structures for APIs #99, #100, #102 and #103 that are not yet routed.
- Canonical contract/approved DD: latest user-approved implementation plan; APIs #99-#103 DD table maps and current Study API source. No API routes are added by this task.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Study Server nạp cấu hình PostgreSQL local | `0% → 100%` | Local URL composition and `.env` precedence implemented; focused tests, Ruff and mypy pass |
| Tạo `.env` local cho Study Server | `0% → 100%` | Ignored file exists with matching DB fields and a blank, unguessed password |
| Tạo bootstrap SQL đầy đủ cho Study | `0% → 100%` | 36 tables including future persistence applied twice to disposable PostgreSQL 17 |
| Cập nhật hướng dẫn cấu hình Study local | `0% → 100%` | README matches runtime and empty-database bootstrap constraints |
| Cập nhật context database Study | `0% → 100%` | Current status, limits and SQL manifest updated; validator findings recorded |
| Xác minh thay đổi Study database | `0% → 100%` | Focused tests, Ruff, mypy and isolated SQL load pass; context-validator baseline findings are recorded |

## CURRENT_BEHAVIOR

- Source/config before change: `app.core.config.Settings` is a `BaseModel`; `get_settings()` returned `Settings()` without reading env. `database_url` came from the old `constants.URL_DATABASE`; DB component fields were not used by `build_database_url()`. Root `.gitignore` ignores `apps/study-server/.env`; the new file is now created and verified ignored.
- Source/config before change: `.env.example` targeted port 5433 and contained a sample password. Listener check reports 127.0.0.1:5432 accepts TCP and 5433 does not respond; runtime DB role/database/password remain unverified.
- Runnable tests before change: `test_config.py` asserted explicit `Settings()` ignores process environment; `test_database.py` had Neon URL/query-option expectations. `python-dotenv` was only transitively locked through `uvicorn[standard]`.
- Runtime wiring: current route mounts APIs #01–#98, #101, #104 and #105; #99, #100, #102 and #103 are absent. API #18 uses UUID IDs but queries notification/outbox rows only. Current readiness does not probe the database.
- Schema evidence: current API query source references 32 Study relations. The deleted `DB.sql` at HEAD has the legacy base DDL; migrations 002–020 add candidate columns/tables. Migrations 015–020 hardcode `nguyen_anh_duc`; these will be normalized only in the new Study bootstrap, while all existing working-tree deletions remain intact.

## SOURCE_TRACE

```text
Study app settings -> database URL/engine -> Study API query modules -> PostgreSQL relations -> API response
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Current Neon configuration versus requested local PostgreSQL | Previous `constants.URL_DATABASE` used Neon; new runtime uses local DB fields and selectively reads `.env` | `RESOLVED_IN_SOURCE` | No Neon fallback; explicit test/app-factory URL injection remains supported |
| Local DB credentials and role availability | Local listener accepts on 5432; no role/password/database login has been verified | `SOURCE_REQUIRED` | Keep password empty in ignored `.env`; report local connection as unverified |
| Future API physical structures | DD #99/#100/#102/#103 are Draft; user approved a practical schema design | `DECISION_RECORDED` | #99/#100 use moderation state plus action audit; #102 reads existing data; #103 stores UUID operation and export metadata; no API routes added |
| Existing SQL worktree state | Legacy base DDL, migrations 002–020 and seeds are already deleted in the working tree | `USER_CHANGE_PRESERVED` | Read HEAD copies only as reference; add the requested standalone SQL without restoring deletions |

## CHANGES

- Files changed: `apps/study-server/app/core/constants.py`, `app/core/config.py`, `app/core/database.py`, `.env.example`, ignored `.env`, `pyproject.toml`, `uv.lock`, config/database tests, README, `infra/postgres/study-server/study.sql`, `.agents/server-study/{AGENTS.md,database.md,core/database-security.md}`, `.agents/context-manifest.json`.
- Context updates: Study context points to the new local SQL, removes deleted SQL files from required-source inventory, and records that live local authentication/schema remain unverified.
- Context pages changed: `.agents/server-study/AGENTS.md`, `.agents/server-study/database.md`, `.agents/server-study/core/database-security.md`, `.agents/context-manifest.json`.
- Implementation: `get_settings()` reads the DB/pool allowlist from the Study `.env`; process environment takes precedence; explicit `Settings(...)`/database URL injection remains available. Local defaults use port 5432, `study2work_study`, `study2work`, and `public`; password remains blank rather than guessed. `python-dotenv` is now direct and lockfile metadata is updated.
- SQL decisions: the consolidated bootstrap contains the current 32 query relations plus legacy `payments`; future #99/#100 action/state and #103 UUID operation/export metadata structures; #102 reads existing relations. It normalizes to `public`, creates neither DB/role nor seed data, contains no `DROP`, and is for an empty database only.
- Assumptions: Study-only; no endpoints, roles, database creation, seed data, Work or AI schema changes.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `uv lock --offline` (initial attempt) | Could not resolve packages missing from the local cache; no lock changes from this attempt | `BLOCKED_BY_CACHE` |
| `uv lock` | Resolved 63 packages; adds direct `python-dotenv` metadata to `uv.lock` | `PASS` |
| `uv run pytest -q tests/core/test_config.py tests/core/test_database.py` | 13 passed; one third-party Starlette deprecation warning | `PASS` |
| `uv run ruff check app/core/config.py app/core/constants.py app/core/database.py tests/core/test_config.py tests/core/test_database.py`; `uv run ruff format --check` with the same paths | Passed after import ordering/format fixes | `PASS` |
| `uv run mypy app/core/config.py app/core/database.py` | Success: no issues found in 2 source files | `PASS` |
| Disposable PostgreSQL 17 cluster: apply `infra/postgres/study-server/study.sql` twice, query catalog | 36 public tables, 73 total indexes, and all 3 future API tables; second application succeeds | `PASS` |
| `.env` ignore/key check | File exists, is Git-ignored, contains DB/pool keys and blank DB_PASSWORD | `PASS` |
| Local PostgreSQL authentication check at 127.0.0.1:5432 | TCP responds, but role/password login was rejected because no password is configured | `UNVERIFIED_RUNTIME` |
| `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/validate-agent-context.mjs` | Exit 1, `AGENT_CONTEXT_INVALID`, 89 findings. Baseline already reported missing db-admin context/source, orphan create_dd_screen resources, stale cross-scope context and deleted Study SQL paths. Final run still reports those global/stale-context findings; `study.sql` is registered and no missing-required-source finding names the new file. | `KNOWN_BASELINE_CONTEXT_FINDINGS` |
| `git diff --check` | No whitespace errors | `PASS` |

## HANDOFF

- Remaining external setup: provide the local PostgreSQL role password in ignored `apps/study-server/.env`, ensure the configured role/database exists, then apply the bootstrap to that empty Study database. Runtime authentication/schema were not verified here.
- Next owner/action: use the documented `psql` command after local credentials/database are ready; future APIs #99/#100/#102/#103 remain unwired in source.
