---
task_id: "2026-12-11-study-web-docker-image-deploy"
date: "2026-12-11"
primary_task_type: "coding"
secondary_task_types:
  - docs
  - test
project_scopes:
  - web-work
  - server-study
cross_scope_dependencies:
  - "Study Web runtime API base URL -> Study Server CORS origin"
status: "COMPLETED"
---

# Worklog: Study Web Docker image and deployment

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Root router and exact user constraints | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Bootstrap and worklog rules | Required context routing | `READ` |
| `.agents/context-map.md` | Scope graph and web/server-study entries | Required scope/page routing | `READ` |
| `.agents/context-manifest.json` | `web-work`, `server-study`, relevant workflows/skills | Verify registered scope contexts | `READ` |
| `.agents/project/agent-control.md` | Target, read-set, verification rules | Required all-scope task controls | `READ` |
| `.agents/target.md` | Active target table | Preserve and add leaf targets | `READ` |
| `.agents/worklog/README.md` | Read-set and preflight contract | Required worklog workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Full | Required worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Full | Select prior coding worklogs | `READ` |
| `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md` | Frontmatter, implementation/result summary | Carry forward relevant scope or blockers | `READ` |
| `.agents/worklog/2026-12-09/local-postgres-study-bootstrap.md` | Frontmatter, Compose/database boundary summary | Preserve existing DB setup | `READ` |
| `.agents/worklog/2026-12-09/package-study-server-postgres-images.md` | Package/deploy summary, verification and blocker | Extend the existing two-image package | `READ` |
| `.agents/project/INDEX.md` | Deployment boundaries and project page graph | Required cross-scope context | `READ` |
| `.agents/project/workflows.md` | Coding and deployment verification order | Follow registered coding workflow | `READ` |
| `.agents/project/architecture.md` | Deployable and scope ownership | Confirm the FE/API deployment boundary | `READ` |
| `.agents/project/dependencies.md` | Study Web to Study Server dependency | Confirm runtime API dependency | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web source and coding requirements | Required web-work entry | `READ` |
| `.agents/web-work/INDEX.md` | Study Web page graph | Select exact web subcontext | `READ` |
| `.agents/web-work/architecture.md` | Web deployable boundary | Confirm Angular app packaging boundary | `READ` |
| `.agents/web-work/workflows/README.md` | Web implementation workflow relevant to build config | Follow web-work conventions | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation routing | Required Study Web subcontext | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web implementation context graph | Select exact frontend context | `READ` |
| `.agents/web-study/frontend-rules.md` | Build/dependency and layer rules | Preserve Angular runtime configuration conventions | `READ` |
| `.agents/server-study/AGENTS.md` | Runtime/deployment configuration requirements | Required server-study entry | `READ` |
| `.agents/server-study/INDEX.md` | Study Server page graph | Select CORS/runtime pages | `READ` |
| `.agents/server-study/core/runtime.md` | Settings, middleware, process configuration | Trace current CORS runtime wiring | `READ` |
| `.agents/server-study/tests.md` | CORS/default-factory test coverage entry | Keep runtime verification context accurate | `READ` |
| `.agents/server-study/workflows/README.md` | Deployment/package workflow, if registered | Follow server packaging convention | `READ` |
| `apps/study-client/` | Filename-only inventory | Find Angular build/runtime config paths | `READ` |
| `infra/docker/study-server/` | Filename-only inventory | Find current Compose and package docs | `READ` |
| `scripts/package_study_images.sh` | Full package flow | Extend image packaging without rebuilding DB/API | `READ` |
| `apps/study-client/package.json` | Build scripts and runtime versions | Configure reproducible Angular production build | `READ` |
| `apps/study-client/Dockerfile` | New multi-stage build | Verify production image build path | `READ` |
| `apps/study-client/.dockerignore` | New build context exclusions | Keep secrets/dependencies/docs out of image context | `READ` |
| `apps/study-client/nginx.conf` | New static-serving config | Verify SPA, health and cache behavior | `READ` |
| `apps/study-client/docker/runtime-config.sh` | New runtime API config writer | Verify safe URL injection before Nginx startup | `READ` |
| `apps/study-client/public/runtime-config.js` | New dev default runtime config | Avoid missing script during local serve | `READ` |
| `apps/study-client/package-lock.json` | Lockfile package/runtime requirements | Use locked dependencies in Docker build | `READ` |
| `apps/study-client/angular.json` | Production builder/output path | Configure static serving from actual build output | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API base constant | Trace endpoint configuration source | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Base URL consumption | Trace generic API caller | `READ` |
| `apps/study-client/src/app/core/http/student-api.service.ts` | Base URL consumption | Confirm protected API transport uses same base | `READ` |
| `apps/study-client/src/app/core/http/mentor-api.service.ts` | Base URL consumption | Confirm mentor API transport uses same base | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Base URL consumption | Confirm admin API transport uses same base | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.spec.ts` | Base URL test expectations | Preserve current transport tests | `READ` |
| `apps/study-client/src/app/` | Exact-symbol search for `STUDY_API_BASE_PATH` | Find all consumers before changing base config | `READ` |
| `apps/study-client/tsconfig.app.json` | TypeScript global declarations | Verify runtime config typing | `READ` |
| `apps/study-client/src/app/app.config.ts` | Bootstrap providers | Determine safe runtime config load point | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Route fallback behavior | Verify SPA history fallback requirement | `READ` |
| `apps/study-client/src/index.html` | Script and base URL loading | Wire runtime configuration before app bootstrap | `READ` |
| `apps/study-client/proxy.conf.json` | Dev proxy target | Keep dev-only proxy out of production config | `READ` |
| `infra/docker/study-server/compose.yaml` | Current services, networks, env, volumes | Add FE while preserving live DB/API composition | `READ` |
| `infra/docker/study-server/README.md` | Package and deployment instructions | Document third image and route | `READ` |
| `infra/docker/study-server/nginx-study-web.conf` | New deployable host Nginx config | Keep remote virtual host config reproducible | `READ` |
| `scripts/package_study_web_image.sh` | FE/API update archive flow | Build/save FE plus runtime CORS patch image | `READ` |
| `infra/docker/study-server/Dockerfile.cors-patch` | Derived API patch image | Apply the verified runtime CORS source while preserving base runtime config | `READ` |
| `apps/study-server/app/core/constants.py` | CORS defaults | Confirm supported CORS setting | `READ` |
| `apps/study-server/app/core/config.py` | Settings env mapping | Confirm how `CORS_ORIGINS` reaches runtime | `READ` |
| `apps/study-server/app/core/database.py` | `get_db` settings and engine creation | Ensure default app settings do not eagerly connect to DB | `READ` |
| `apps/study-server/app/main.py` | Middleware creation | Confirm exact CORS behavior | `READ` |
| `apps/study-server/Dockerfile` | Runtime command and environment defaults | Trace actual application factory used in production | `READ` |
| `apps/study-server/tests/` | Filename-only test inventory | Locate app factory/CORS regression coverage | `READ` |
| `apps/study-server/tests/` | Exact-symbol search for `create_app`, `CORSMiddleware`, CORS | Trace runtime/test coverage before changing CORS behavior | `READ` |
| `apps/study-server/tests/core/test_config.py` | CORS config tests | Verify env-origin behavior | `READ` |
| `apps/study-server/tests/conftest.py` | App factory fixture | Follow current HTTP test setup | `READ` |
| `apps/study-server/tests/core/test_exceptions.py` | Default app factory test pattern | Add focused runtime CORS regression coverage | `READ` |
| `apps/study-server/docker-entrypoint.sh` | Runtime environment loading | Confirm image settings reach `get_settings()` | `READ` |
| `/home/dev3/deploy/study-server-package/manifest.txt` | Image/checksum entries | Verify remote package baseline | `READ` |
| `/home/dev3/deploy/study-server-package/compose.yaml` | Deployed Compose package | Verify remote package baseline | `READ` |
| `/etc/nginx/sites-enabled/study2work` on server | Active API vhost | Preserve API hostname routing | `READ` |
| `/etc/nginx/sites-enabled/default` on server | Default host vhost | Add FE hostname route without altering API route | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Cấu hình Docker image để phục vụ bản build production của Study Web | Configure and build an image serving the Angular production build | Image build and static/SPA HTTP smoke check |
| Cấu hình API endpoint Study Web và CORS tương ứng | Set API base URL and matching Study Server CORS origin | Runtime config inspection and CORS preflight check |
| Thêm image archive Study Web và manifest vào gói triển khai | Archive FE image and update package manifest/docs | Tar checksum and manifest match |
| Triển khai Study Web tại `study.s2w.click` | Upload package delta and configure remote route/container | Remote container, Nginx route, and HTTP checks |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `deno run --allow-read=.agents/worklog scripts/select-worklogs.mjs --type coding --limit 3` (Node unavailable)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md`
    - carry_forward: implementation of #99/#100/#102/#103 is complete; unrelated to FE container behavior.
  - path: `.agents/worklog/2026-12-09/local-postgres-study-bootstrap.md`
    - carry_forward: preserve local DB initialization boundaries; do not alter DB state in FE deployment.
  - path: `.agents/worklog/2026-12-09/package-study-server-postgres-images.md`
    - carry_forward: existing package uses `infra/docker/study-server/compose.yaml` and `scripts/package_study_images.sh`; earlier synthetic smoke passed, while current remote inspection found both image archives and two healthy containers. Extend only with the FE image and do not rebuild/reseed DB/API.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: deploy Angular 22 FE at `http://study.s2w.click`, calling API at `http://serverstudy.s2w.click`; produce an FE image tar, transfer it and make the service available over HTTP temporarily.
- Contract/default: use the existing Study Web API base-path configuration and Study Server CORS settings; do not alter database contents or credentials.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Cấu hình Docker image để phục vụ bản build production của Study Web | `0% → 100%` | Docker image built; Nginx container health and remote HTTP routes returned 200. |
| Cấu hình API endpoint Study Web và CORS tương ứng | `0% → 100%` | Runtime config points to API host; local and remote CORS preflights returned 200 with the FE origin. |
| Thêm image archive Study Web và manifest vào gói triển khai | `0% → 100%` | FE/API archives and six checksum entries verified locally and on the remote package directory. |
| Triển khai Study Web tại `study.s2w.click` | `0% → 100%` | Remote containers healthy; Nginx route installed/reloaded; FE, deep route, API health, DB probe and CORS verified over HTTP. |

## CURRENT_BEHAVIOR

- Source/config: Angular 22 production build is the default using `@angular/build:application`; the lockfile requires Node `^22.22.3 || ^24.15.0 || >=26`. No FE Dockerfile or `.dockerignore` exists. `STUDY_API_BASE_PATH` is hard-coded to `/api/v1`; `StudyApiService` composes requests from that value and Student/Mentor/Admin services delegate through it. `index.html` has no runtime config script. The development proxy targets `127.0.0.1:3003`; Angular uses history routes and a wildcard fallback.
- Server config: `Settings.CORS_ORIGINS` accepts a comma-separated env setting; defaults are loopback origins. `create_app()` now applies credentialed CORS from injected settings or cached runtime settings, while creating the DB engine only for explicit injected settings. The deployed API image uses `CORS_ORIGINS=http://study.s2w.click` and passes remote preflight.
- Local package: Compose includes PostgreSQL, Study API and Study Web. PostgreSQL uses the existing named volume and has no published host port. `package_study_images.sh` remains for full DB/API packaging; `package_study_web_image.sh` builds the FE and a CORS-only API delta without rebuilding PostgreSQL or using the Admin password.
- Remote runtime: Study API and PostgreSQL were already running. The API was updated from the delta image; Study Web now runs healthy on `127.0.0.1:8081`, routed by the installed Nginx vhost at `study.s2w.click`. PostgreSQL remained healthy on `study-server-package_study_postgres_data`. Port 443 is unavailable; user selected temporary HTTP.

## SOURCE_TRACE

```text
index runtime-config.js -> STUDY_API_BASE_URL -> StudyApiService -> Study Server CORS middleware -> API response
Nginx `study.s2w.click:80` -> loopback `127.0.0.1:8081` -> Study Web container
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| HTTPS is unavailable and user selected temporary HTTP | Port 443 refused; user specified HTTP for now | `EXPECTED_TEMPORARY_HTTP` | Credentials/data remain unencrypted until TLS is enabled |
| Historical package worklog says archives were not generated | Current remote package contains both image archives and both containers run healthy | `CURRENT_STATE_SUPERSEDES_HISTORY` | Extend the live package without rebuilding/reseeding API or DB |
| Compose CORS setting alone would not enable browser access | Production Uvicorn uses module-level `app = create_app()`; default factory previously did not load settings for CORS | `RESOLVED_AND_DEPLOYED` | Default factory now loads runtime CORS settings; regression and remote preflight pass |

## CHANGES

- Files changed: `.agents/target.md`, `.agents/context-manifest.json`, `.agents/project/architecture.md`, `.agents/server-study/core/runtime.md`, `.agents/server-study/tests.md`, `.agents/web-work/study/INDEX.md`, Study Web runtime API configuration, Study Server default CORS configuration and regression test, Compose, Nginx, package script/docs, image build files, and this worklog.
- CONTEXT_UPDATES: completed.
- Context pages changed: `.agents/project/architecture.md`, `.agents/server-study/core/runtime.md`, `.agents/server-study/tests.md`, `.agents/web-work/study/INDEX.md`.
- Assumptions: preserve deployed API/PostgreSQL and DB volume; add FE as a third image; use exact HTTP hosts supplied by user.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `docker compose -f infra/docker/study-server/compose.yaml config -q` | Valid Compose configuration | `VERIFIED` |
| `bash -n scripts/package_study_web_image.sh && sh -n apps/study-client/docker/runtime-config.sh` | Shell syntax valid | `VERIFIED` |
| `uv run ruff check app/main.py tests/core/test_exceptions.py && uv run ruff format --check app/main.py tests/core/test_exceptions.py` | All checks passed; two files formatted | `VERIFIED` |
| `uv run pytest -q tests/core/test_exceptions.py` | 5 passed; one upstream Starlette/httpx deprecation warning | `VERIFIED` |
| `./scripts/package_study_web_image.sh` | API `sha256:924740aa4ffb8f9555aecbf9c2a29d046e1cea0e7ba559f9db27c27f0ea5200e`; FE `sha256:0e5ff60886e258571bca4e49d8f975c53efe0293ab0906d86f6281907d999ded`; saved 183 MB and 26 MB archives with config | `VERIFIED` |
| `docker run ... study-server:local` preflight on loopback | HTTP 200; `Access-Control-Allow-Origin: http://study.s2w.click` | `VERIFIED` |
| Remote Docker inspect | API and FE image IDs match the package and both are healthy; PostgreSQL remains healthy on `study-server-package_study_postgres_data:/var/lib/postgresql/data` | `VERIFIED` |
| Remote `sha256sum -c` against `manifest.txt` | All six image/config file checksums passed | `VERIFIED` |
| `sudo nginx -t && sudo systemctl reload nginx` | Syntax successful; Nginx reloaded | `VERIFIED` |
| Public HTTP GET `/`, SPA deep route, `/runtime-config.js`, API `/health/live`, API `/api/v1/test/db`, and CORS `OPTIONS` | FE routes 200; runtime API URL correct; DB probe 200; preflight 200 allows FE origin | `VERIFIED` |
| `deno run --allow-read --allow-env --allow-run scripts/validate-agent-context.mjs` | Still reports the pre-existing `AGENT_CONTEXT_INVALID`; final output is exactly identical to the 2,014-line pre-task baseline | `BASELINE_INVALID` |
| `git diff --check` | No whitespace errors | `VERIFIED` |

## HANDOFF

- Remaining limitations: HTTPS is not configured; user selected temporary HTTP. Enable TLS before transmitting credentials or sensitive data.
- Next owner/action: open `http://study.s2w.click`; FE/API/DB smoke checks are complete.
