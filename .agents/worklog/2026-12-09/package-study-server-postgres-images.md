---
task_id: "2026-12-09-package-study-server-postgres-images"
date: "2026-12-09"
primary_task_type: "coding"
secondary_task_types: [docs, test]
project_scopes: [server-study]
cross_scope_dependencies:
  - "Study API container connects to the PostgreSQL image through Compose."
status: "PARTIAL"
---

# Worklog: Package Study Server and PostgreSQL Images

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Follow the repository router and silent worklog rules. | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Router, target, and worklog rules | Route scope and apply safeguards. | `READ` |
| `.agents/context-map.md` | Scope/page graph | Identify server-study and project boundary context. | `READ` |
| `.agents/context-manifest.json` | Worklog, server-study and source registry | Verify registered page/source paths and add package paths. | `READ` |
| `.agents/project/agent-control.md` | Target/worklog rules | Track only leaf targets and evidence. | `READ` |
| `.agents/target.md` | Active target table | Preserve existing work and register packaging leaves. | `READ` |
| `.agents/worklog/README.md` | Read-set and task order | Apply required preflight and evidence handling. | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections/statuses | Keep the task record conformant. | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Run exact-type coding preflight. | `READ` |
| `scripts/validate-agent-context.mjs` | Validator behavior | Capture baseline and final context validation. | `READ` |
| `.agents/worklog/2026-12-09/package-study-server-postgres-images.md` | This worklog | Maintain the read-set and task evidence. | `READ` |
| `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md` | Full selected worklog | Carry forward Study API/schema constraints. | `READ` |
| `.agents/worklog/2026-12-09/local-postgres-study-bootstrap.md` | Full selected worklog | Carry forward local PostgreSQL and bootstrap boundaries. | `READ` |
| `.agents/project/INDEX.md` | Database/deployment page links | Check project boundary ownership. | `READ` |
| `.agents/project/workflows.md` | Coding and verification workflow | Follow repository workflow. | `READ` |
| `.agents/project/architecture.md` | Runtime/deployment map | Correct the stale root Compose claim. | `READ` |
| `.agents/project/database.md` | Database ownership map | Document the new package boundary. | `READ` |
| `.agents/server-study/AGENTS.md` | Scope rules and source priority | Follow Study Server conventions. | `READ` |
| `.agents/server-study/INDEX.md` | Page graph | Route runtime, database, auth, and tests. | `READ` |
| `.agents/server-study/workflows/README.md` | Coding and focused verification | Apply Study Server implementation order. | `READ` |
| `.agents/server-study/core/runtime.md` | Startup, health, and runtime env | Configure container launch and health checks. | `READ` |
| `.agents/server-study/core/database-security.md` | DB/token/password boundaries | Configure credentials and auth safely. | `READ` |
| `.agents/server-study/database.md` | Schema/bootstrap evidence | Select the canonical Study DDL and document scope. | `READ` |
| `.agents/server-study/modules/README.md` | Account/module ownership | Identify the current Admin provisioning path. | `READ` |
| `.agents/server-study/modules/register-account.md` | Account/email/password rules | Check account validation constraints. | `READ` |
| `.agents/server-study/tests.md` | Runnable tests and limits | Choose focused checks. | `READ` |
| `apps/study-server/Dockerfile` | Full file | Repair and package the locked app runtime. | `READ` |
| `apps/study-server/pyproject.toml` | Dependency/runtime declarations | Match the application execution environment. | `READ` |
| `apps/study-server/uv.lock` | Lock metadata | Build from pinned dependencies. | `READ` |
| `apps/study-server/.env.example` | Config field names only | Align image env without reading local secrets. | `READ` |
| `apps/study-server/app/core/config.py` | Settings loader and `get_settings()` | Add process-only runtime fields while retaining DB `.env` behavior. | `READ` |
| `apps/study-server/app/core/constants.py` | JWT/runtime defaults | Avoid development signing defaults in the image. | `READ` |
| `apps/study-server/app/core/database.py` | Engine/session setup | Confirm connection and schema behavior. | `READ` |
| `apps/study-server/app/utils/auth.py` | Token issue/validation | Confirm env-driven signing config. | `READ` |
| `apps/study-server/app/main.py` | App startup and health routes | Select container command and liveness check. | `READ` |
| `apps/study-server/app/core/security/password.py` | Password hash/verify | Reuse Argon2 application behavior. | `READ` |
| `apps/study-server/app/core/security/access_token.py` | Access-token algorithm selection | Configure HS256 only through explicit image settings. | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/view.py` | Register flow | Trace password persistence. | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/query.py` | User insert SQL | Identify user columns. | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/validate.py` | Email validation | Check accepted Admin email syntax. | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login flow | Verify seeded account can authenticate. | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | Login projection | Confirm required account fields. | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/view.py` | Admin creation rules | Match ADMIN and password behavior. | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/query.py` | Admin insert SQL | Confirm schema columns. | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/validate.py` | Role/status constraints | Confirm ADMIN representation. | `READ` |
| `apps/study-server/scripts/create_admin.py` | Preparation/hash helpers | Reuse validation and Argon2 hash behavior. | `READ` |
| `apps/study-server/scripts/` | Bounded filename inventory | Locate current admin script package initializer. | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/` | Bounded test filename inventory | Locate auth/config bootstrap tests. | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/core/test_config.py` | Environment behavior tests | Cover container process env loading. | `READ` |
| `apps/study-server/tests/core/test_database.py` | Database configuration tests | Confirm runtime DB URL assembly. | `READ` |
| `apps/study-server/tests/scripts/test_create_admin.py` | Admin preparation tests | Preserve current password validation behavior. | `READ` |
| `apps/study-server/tests/modules/guest/api_01_auth_register/test_register.py` | Registration fixture/assertions | Check account schema assumptions. | `READ` |
| `apps/study-server/tests/modules/guest/api_03_auth_login/test_auth_login.py` | Login fake DB assertions | Check response/auth behavior. | `READ` |
| `apps/study-server/README.md` | PostgreSQL/config sections | Add a package entry point without changing local DB instructions. | `READ` |
| `apps/study-server/` | Bounded Docker/startup filename inventory | Check existing build context/startup files. | `CHECKED_BY_TOOL` |
| `apps/study-server/.dockerignore` | Full new file | Exclude local secrets and unrelated files. | `READ` |
| `apps/study-server/docker-entrypoint.sh` | Full new file | Load image runtime settings and exec the API. | `READ` |
| `apps/study-server/scripts/generate_admin_seed_sql.py` | Full new file | Generate idempotent seed SQL from BuildKit secret. | `READ` |
| `apps/study-server/tests/scripts/test_admin_seed_sql.py` | Full new test | Verify password hashing and plaintext omission. | `READ` |
| `infra/postgres/study-server/study.sql` | Schema declarations and transaction | Use the Study-only bootstrap source. | `READ` |
| `infra/postgres/study-server/README.md` | Presence check | Verify whether a package-specific bootstrap guide already exists. | `CHECKED_BY_TOOL` |
| `infra/postgres/study-server/` | Bounded init/Docker filename inventory | Locate canonical DDL and available init artifacts. | `CHECKED_BY_TOOL` |
| `infra/postgres/README.md` | Study-vs-pilot ownership | Avoid a different database bootstrap. | `READ` |
| `infra/README.md` | Current infrastructure claim | Correct the absent root Compose reference. | `READ` |
| `infra/` | Bounded Docker/Compose filename inventory | Check for an existing deployment package. | `CHECKED_BY_TOOL` |
| `.gitignore` | Generated output rules | Confirm image archives remain untracked. | `READ` |
| `infra/postgres/study-server/Dockerfile` | Full new file | Build PostgreSQL 17 from the canonical DDL and seed. | `READ` |
| `infra/postgres/study-server/.dockerignore` | Full new file | Bound DB image build context. | `READ` |
| `infra/postgres/study-server/init/00-create-app-role.sh` | Full new file | Create the application role on first volume init. | `READ` |
| `infra/postgres/study-server/init/30-grant-app-role.sh` | Full new file | Grant app role table/sequence access. | `READ` |
| `infra/docker/study-server/compose.yaml` | Full new file | Connect services, health gates, port, and volume. | `READ` |
| `infra/docker/study-server/README.md` | Full new file | Document package build/load/start and volume semantics. | `READ` |
| `scripts/package_study_images.sh` | Full new file | Build/export both images without exposing password input. | `READ` |

The ignored `apps/study-server/.env` was deliberately not opened or copied.

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Đóng gói Study Server theo dependency lockfile | Build the app image from `uv.lock`. | Image build and container startup succeed. |
| Khởi tạo PostgreSQL 17 với schema Study | Initialize the canonical DDL in a new named volume. | PostgreSQL is healthy and schema queries succeed. |
| Khởi tạo tài khoản admin Study trong database mới | Seed an ADMIN account with the existing Argon2 helper. | Login succeeds and one active ADMIN row exists. |
| Liên kết hai image bằng Compose | Start API and DB with readiness ordering and a named volume. | Both services become healthy. |
| Xuất hai image archive kèm hướng dẫn chạy server | Export two images and package Compose/readme/manifest. | Temporary verification package contains both archives and support files. |
| Xác minh stack image kết nối PostgreSQL và phục vụ API | Check API DB probe, login, and restart persistence. | Smoke checks pass against an isolated disposable stack. |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3` (Node unavailable); `deno run --allow-read scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md`
    - carry_forward: APIs #99/#100/#102/#103 are source-wired; fake tests do not prove live DB/deployment.
  - path: `.agents/worklog/2026-12-09/local-postgres-study-bootstrap.md`
    - carry_forward: canonical Study bootstrap is `study.sql`; 36 tables loaded twice on disposable PostgreSQL 17; the native local DB must remain separate.
  - path: `.agents/worklog/2026-12-09/package-study-server-postgres-images.md`
    - carry_forward: active worklog read-set and leaf targets.
- shortage: `none` (three selected, including this active worklog)

## EXPECTED_BEHAVIOR

- Requirement: Package two images, Compose and transferable archives; initialize the Study schema plus a seeded Admin login; store runtime DB state in a named volume; do not snapshot or modify the existing local DB.
- Canonical contract: approved implementation plan in this conversation. Admin login ID is `admin@study2work.example`; password must be supplied through an unreadable prompt or a protected file and must not be written to source/worklog.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Đóng gói Study Server theo dependency lockfile | `created → 0%` | Initial leaf target; final proof is locked image build and startup. |
| Khởi tạo PostgreSQL 17 với schema Study | `created → 0%` | Initial leaf target; final proof is a new-volume schema init. |
| Khởi tạo tài khoản admin Study trong database mới | `created → 0%` | Initial leaf target; exact approved credential is required for final archive. |
| Liên kết hai image bằng Compose | `created → 0%` | Initial leaf target; final proof is healthy isolated services. |
| Xuất hai image archive kèm hướng dẫn chạy server | `created → 0%` | Initial leaf target; final output must use the approved Admin password. |
| Xác minh stack image kết nối PostgreSQL và phục vụ API | `created → 0%` | Initial leaf target; final proof is API query/login after restart. |
| Đóng gói Study Server theo dependency lockfile | `0% → 100%` | `uv.lock` image build succeeded and isolated container passed API/DB/login smoke checks. |
| Khởi tạo PostgreSQL 17 với schema Study | `0% → 100%` | Disposable fresh volume initialized the canonical DDL; DB query succeeded. |
| Liên kết hai image bằng Compose | `0% → 100%` | `compose up --wait` reported PostgreSQL and API healthy. |
| Xác minh stack image kết nối PostgreSQL và phục vụ API | `0% → 100%` | Fresh DB probe/login succeeded; Admin row count stayed 1 and login succeeded after restart. |
| Khởi tạo tài khoản admin Study trong database mới | `0% → 90%` | Generator/hash/login tested with a synthetic test password; approved password is unavailable in current model context, so final seed cannot be built yet. |
| Xuất hai image archive kèm hướng dẫn chạy server | `0% → 90%` | Temporary package produced two archives, Compose, README and checksums; final package omitted to avoid using a substitute password. |

Completed leaf rows were removed from `.agents/target.md` after recording the evidence above. The Admin seed and final-archive rows remain active pending the protected credential.

## CURRENT_BEHAVIOR

- Source/config: The app reads DB fields from its fixed local `.env` with process-env precedence; other app/JWT settings are process-env only. The package supplies its own DB/JWT runtime file. Schema source is `infra/postgres/study-server/study.sql`; init scripts create the app role, load schema, insert Admin, and grant access on a new volume only.
- Runnable tests: focused config/admin seed/create tests pass; 26 tests passed with one upstream Starlette/httpx deprecation warning.
- Runtime wiring: isolated Compose stack with synthetic test credentials became healthy; API DB probe and login succeeded, and login continued after service restart. Native PostgreSQL and its data were not used or modified.

## SOURCE_TRACE

```text
package script -> BuildKit-mounted admin password -> prepare_admin_account -> Argon2 hash -> idempotent init SQL
Postgres entrypoint -> app role -> study.sql -> admin seed -> role grants -> named volume
Study entrypoint -> image runtime env -> Uvicorn -> Compose postgres service -> DB query/login response
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| `infra/README.md` and project architecture claimed a root `docker-compose.yml`; no such file exists in the current checkout. | Bounded infra inventory and direct path check. | `DISCREPANCY`, documentation corrected to standalone Compose. | Study package lives at `infra/docker/study-server/compose.yaml`. |
| Original app Dockerfile copied a missing `alembic/` directory and did not install from the lockfile. | Build context and `uv.lock` inspection; first image build failed. | Fixed and build verified. | App image now uses locked production dependencies and no Alembic copy. |
| Admin email `admin@study2work.local` fails current email normalization. | Current validator/helper check. | Replaced with accepted `admin@study2work.example`. | Package README identifies the accepted login ID. |
| First DB image build failed because uv used a non-writable cache path; second failed because executing the script path hid the `scripts` package. | BuildKit log evidence. | Fixed with `/tmp/uv-cache` and module invocation. | DB seed stage builds. |
| First smoke run found entrypoint not executable in the image. | OCI runtime error. | Fixed by image chmod and verified startup. | API container can start as UID 10001. |
| The approved Admin password from earlier conversation is absent from current context after compaction. | No credential value/file path is present in current worktree or active context; ignored `.env` was not read. | `BLOCKER_FOR_FINAL_ARCHIVE`. | Code and synthetic-password package are verified, but final archives are not generated with the approved password. |

## CHANGES

- Files changed: app settings/tests, app/PostgreSQL Dockerfiles and build contexts, entrypoint, Admin seed generator/test, PostgreSQL init scripts, Compose/README, package/export script, infrastructure and Study context pages/manifest, and this worklog.
- CONTEXT_UPDATES: Added package/deployment path and separated fresh image-volume initialization from the existing local DB; corrected obsolete root Compose claim.
- Context pages changed: `.agents/project/architecture.md`, `.agents/project/database.md`, `.agents/server-study/core/runtime.md`, `.agents/server-study/database.md`.
- Assumptions: Use PostgreSQL 17; do not publish to a registry; keep DB data in a named volume; never read/copy `.env`; use the already accepted `.example` email; do not substitute an unapproved password.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `uv run ruff check app/core/config.py tests/core/test_config.py scripts/generate_admin_seed_sql.py tests/scripts/test_admin_seed_sql.py tests/scripts/test_create_admin.py` | All checks passed. | `VERIFIED` |
| `uv run ruff format --check app/core/config.py tests/core/test_config.py scripts/generate_admin_seed_sql.py tests/scripts/test_admin_seed_sql.py` | Four files already formatted. | `VERIFIED` |
| `uv run pytest -q tests/core/test_config.py tests/scripts/test_admin_seed_sql.py tests/scripts/test_create_admin.py` | 26 passed; one upstream Starlette/httpx deprecation warning. | `VERIFIED` |
| `uv run mypy app` | Success; 561 source files. | `VERIFIED` |
| `docker compose -f infra/docker/study-server/compose.yaml config -q` | Resolved successfully. | `VERIFIED` |
| `bash -n scripts/package_study_images.sh infra/postgres/study-server/init/00-create-app-role.sh infra/postgres/study-server/init/30-grant-app-role.sh` | No shell syntax errors. | `VERIFIED` |
| Temporary package build + `docker compose ... up -d --wait` | Both images built; both services healthy; two tars plus Compose, README and manifest/checksums were created in a disposable directory. Synthetic credential only; all temporary images and files were removed after smoke. | `VERIFIED_WITH_SYNTHETIC_CREDENTIALS` |
| Disposable Compose API/DB/Admin/restart smoke | Liveness, `/api/v1/test/db`, Admin login, one ADMIN row and post-restart login passed on host port 13003. Stack and named volume removed after check. | `VERIFIED_WITH_SYNTHETIC_CREDENTIALS` |
| `git diff --check` | No whitespace errors. | `VERIFIED` |
| `deno run --allow-read --allow-env --allow-run scripts/validate-agent-context.mjs` | Still `AGENT_CONTEXT_INVALID` after target/doc cleanup; same unrelated missing DB Admin pages/source, stale pre-existing targets 16–21, orphan `create_dd_screen` resources and broad source-context drift as baseline. New Study package paths are registered. | `BASELINE_INVALID` |

## HANDOFF

- Remaining blocker: need the approved Admin password again, preferably as a protected file path (`STUDY_ADMIN_PASSWORD_FILE`); the value is intentionally not retained in source or worklog. Without it, final archives and credential-specific image tags are withheld.
- Next owner/action: user supplies the protected password-file path; rerun `STUDY_ADMIN_PASSWORD_FILE=<path> ./scripts/package_study_images.sh` to create `dist/study-server-package/` with the final archives.
