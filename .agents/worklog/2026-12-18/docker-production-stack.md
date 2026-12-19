---
task_id: "2026-12-18-docker-production-stack"
date: "2026-12-18"
primary_task_type: "coding"
secondary_task_types: ["docs", "test"]
project_scopes: ["server-study", "server-ai", "web-work"]
cross_scope_dependencies: ["Study health dashboard -> AI readiness endpoint", "Study Web /sowi-api -> AI Server", "AI Server -> Judge0 internal network"]
status: "IN_PROGRESS"
---

# Worklog: Production Docker stack for Study and AI

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Routing and read-set instructions | Required context bootstrap | `READ` |
| `.agents/context-map.md` | Scope tree and shared contract routing | Select owning scopes | `READ` |
| `.agents/target.md` | Existing targets | Preserve tracker and add only this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog preflight rules | Required bootstrap | `READ` |
| `.agents/worklog/TEMPLATE.md` | Worklog structure | Required bootstrap | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Required prior-worklog selection | `READ` |
| `.agents/server-study/MAP.md` | Runtime, database and Study AI adapter routes | Select exact Study Server context | `READ` |
| `.agents/server-ai/MAP.md` | Composition/runtime and code-runner routes | Select exact AI Server context | `READ` |
| `.agents/web-work/MAP.md` | Study Web ownership route | Select client/edge configuration context | `READ` |
| `.agents/web-work/study/MAP.md` | Study Web runtime/proxy route | Select exact Study client context | `READ` |
| `.agents/project/INDEX.md` | Shared deployment/runtime and DB routes only | This task crosses Study API, AI API, client proxy and PostgreSQL | `CHECKED_BY_TOOL` |
| `.agents/project/workflows.md` | Coding workflow section | Follow scoped implementation workflow | `READ` |
| `.agents/server-ai/AGENTS.md` | Composition/runtime source edit rule only | Follow AI infrastructure ownership rules | `READ` |
| `.agents/server-ai/architecture.md` | Current AI runtime path and packaging status | Confirm API, Judge0 and Ollama dependencies | `READ` |
| `.agents/server-ai/database.md` | Runtime DB status only | Avoid wiring an unused AI database | `READ` |
| `.agents/server-ai/apis/code-runner.md` | Judge0 runtime config | Preserve the existing runner contract | `READ` |
| `.agents/server-study/architecture.md` | Compose/package and ports | Confirm Study deployment topology | `READ` |
| `.agents/server-study/database.md` | Fresh bootstrap vs migration status | Protect existing DB data and choose fresh-volume flow | `READ` |
| `.agents/server-study/services/ai.md` | AI health adapter configuration | Verify Study-to-AI health boundary | `READ` |
| `.agents/web-work/study/INDEX.md` | `/sowi-api` caller/config section only | Verify browser-facing AI path | `CHECKED_BY_TOOL` |
| `node scripts/select-worklogs.mjs --type coding --limit 4` | Skip active worklog and select 3 prior coding logs | Review same-type prior work only | `READ` |
| `.agents/worklog/2026-12-17/agent-browser-skill-install.md` | Full worklog | Review selected same-type browser workflow history | `READ` |
| `.agents/worklog/2026-12-17/course-image-gallery.md` | Full worklog | Review selected same-type Study feature history | `READ` |
| `.agents/worklog/2026-12-17/sowi-header-avatar.md` | Full worklog | Review selected same-type Sowi/Study client history | `READ` |
| `infra/docker/study-server/compose.yaml` | Services, networks, health checks, secrets, volumes | Extend the canonical Study deployment stack | `READ` |
| `infra/docker/study-server/.env.example` | Existing production variables and secret paths | Add production AI/runtime configuration | `READ` |
| `infra/docker/study-server/README.md` | Build, bootstrap, deploy and verify procedures | Keep package instructions aligned with Compose | `READ` |
| `apps/study-server/Dockerfile` | Build/runtime user and secret entrypoint | Verify API image contract | `READ` |
| `apps/study-server/.dockerignore` | Build-context exclusions | Verify the Study image excludes local secrets | `READ` |
| `apps/study-server/docker-entrypoint.sh` | Existing secret-file loading pattern | Reuse the established secret pattern | `READ` |
| `infra/postgres/study-server/Dockerfile` | PostgreSQL image bootstrap | Verify fresh-volume initialization | `READ` |
| `infra/postgres/study-server/init/00-create-app-role.sh` | DB role creation | Preserve app DB credentials contract | `READ` |
| `infra/postgres/study-server/init/30-grant-app-role.sh` | DB grants | Preserve app role permissions | `READ` |
| `infra/postgres/study-server/migrations/20261212_learning_extensions.sql` | Existing migration inventory | Ensure fresh DB setup includes current migrations | `READ` |
| `infra/docker/study-server/nginx-study-web.conf` | Current host proxy routes | Route same-origin Sowi streaming requests | `READ` |
| `scripts/package_study_images.sh` | Image build/save and package contents | Add the AI image to the server package | `READ` |
| `scripts/package_study_web_image.sh` | Compose artifact generation | Ensure Web package ships the canonical Compose file | `READ` |
| `scripts/package_study_production.sh` | Entire new production package orchestration | Produce one deployable bundle from both lower-level package steps | `READ` |
| `apps/ai-server/docker-compose.yml` | Judge0 service and networks | Add the fixed private AI-to-Judge0 network | `READ` |
| `apps/ai-server/.dockerignore` | Entire new build-context exclusion file | Prevent local env, test and cache files entering the AI image | `READ` |
| `apps/ai-server/Dockerfile` | Entire new image recipe | Add a reproducible production AI image | `READ` |
| `apps/ai-server/docker-entrypoint.sh` | Entire new secret loader | Load the Judge0 auth token from a Compose secret | `READ` |
| `apps/ai-server/pyproject.toml` | Runtime dependencies | Choose an image build matching the app lockfile | `READ` |
| `apps/ai-server/uv.lock` | Locked runtime dependencies | Build reproducibly | `READ` |
| `apps/ai-server/app/main.py` | `/health/ready` route only | Verify AI readiness endpoint | `READ` |
| `apps/ai-server/app/api/v1.py` | Existing chat and code execution routes | Verify the container smoke request matches the current API contract | `READ` |
| `apps/ai-server/app/module/chat/model.py` | Existing Sowi chat request schema | Construct a safe chat smoke request | `READ` |
| `apps/ai-server/app/module/chat/view.py` | Stream response format only | Verify streaming response behavior through the AI image | `READ` |
| `apps/ai-server/app/service/code/judge0_service.py` | Judge0 URL/token env names | Preserve existing runner configuration | `READ` |
| `apps/ai-server/app/service/ai/ollama_service.py` | Ollama URL/model health and chat behavior | Verify external Ollama container reachability requirement | `READ` |
| `apps/ai-server/judge0.conf.example` | Judge0 auth token contract | Document shared token without exposing secrets | `READ` |
| `apps/ai-server/scripts/ensure-local-config.py` | Local Judge0 secret generation | Keep the existing runner setup compatible | `READ` |
| `apps/ai-server/README.md` | Current local API and Judge0 run path | Document production container relationship | `READ` |
| `apps/study-client/Dockerfile` | Build/runtime stages | Keep the production Web image contract | `READ` |
| `apps/study-client/docker/runtime-config.sh` | Runtime environment validation and config output | Start the Web image with a safe smoke URL | `READ` |
| `apps/study-client/nginx.conf` | SPA routes and proxy behavior | Confirm host reverse proxy is the intended AI boundary | `READ` |
| `apps/study-client/proxy.conf.json` | `/sowi-api` development proxy | Compare dev and production routes | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Sowi base path and stream calls | Ensure host proxy preserves client behavior | `READ` |
| `.agents/project/architecture.md` | Study/API/Web and AI service topology sections only | Cross-scope deployment context | `CHECKED_BY_TOOL` |
| `.agents/project/database.md` | Study Postgres bootstrap/migration section only | Preserve the existing fresh-volume contract | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/config.py` | AI health URL setting only | Confirm config source for AI probe | `SKIPPED` (the health view reads the optional URL directly from `os.environ`) |
| `apps/study-server/.env.example` | AI health endpoint configuration | Verify existing dashboard env name | `READ` |
| `apps/study-server/app/modules/admin/api_122_admin_system_health/view.py` | AI health probe behavior | Verify internal readiness integration | `READ` |
| `apps/ai-server/.env.example` | Ollama/Judge0 variables | Verify runtime env names | `READ` |
| `/home/daovanhung/.codex/skills/agent-browser/SKILL.md` | Full installed skill instructions | Use the user-requested browser workflow for smoke checks | `READ` |
| `agent-browser skills get core` | Current CLI browser workflow | Follow the installed agent-browser usage instructions | `READ` |
| `agent-browser --help` and `agent-browser skills get core --ref commands` | Firefox launch and inspection commands | Use the requested browser workflow for local UI smoke coverage | `READ` |
| `https://product-details.mozilla.org/1.0/firefox_versions.json` | `LATEST_FIREFOX_VERSION` | Select a browser meeting agent-browser's minimum supported Firefox version | `READ` |
| `https://support.mozilla.org/en-US/kb/manually-install-firefox-linux` | Official Linux tarball installation procedure | Use an isolated temporary browser without replacing the installed ESR | `READ` |
| `docs/reviews/17-12-2026.md` | Existing UX/runtime review and append-only Docker findings | Record observed package/runtime issues for the user's requested review file | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Build and package the AI Server container | Add a locked, non-root AI image and include its archive in the existing server package | Image builds; archive and package manifest contain the AI image |
| Wire the production Study/AI/PostgreSQL stack | Extend Compose, private Judge0 network, Study health URL and same-origin Sowi proxy | Quiet Compose validation succeeds; DB remains private and new project volume is distinct |
| Validate the isolated stack and user-facing AI path | Start the new project after explicit secret config and verify readiness, streaming and code-run routing | Health endpoints and safe smoke requests pass; any UX/runtime failures are recorded in the review file |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3` (self-matched active log; rerun with `--limit 4` and skip active)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-17/agent-browser-skill-install.md`
    - carry_forward: Firefox/agent-browser skill is installed; preserve the user's requested browser and report only observed runtime evidence.
  - path: `.agents/worklog/2026-12-17/course-image-gallery.md`
    - carry_forward: Preserve unrelated dirty files and don't edit the user-owned bootstrap SQL; keep local/deployment validation boundaries explicit.
  - path: `.agents/worklog/2026-12-17/sowi-header-avatar.md`
    - carry_forward: Preserve existing tracker rows and remove only verified completed task rows.
- shortage: `none` (3 historical logs after skipping active log)

## EXPECTED_BEHAVIOR

- Requirement: Production package runs Study API, Study Web, AI API and PostgreSQL 17 with existing secrets/storage conventions; AI uses existing Ollama and Judge0; new PostgreSQL volume does not reuse existing data.
- Canonical contract/approved DD: current Compose and runtime configuration; no AI database behavior is introduced.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Build and package the AI Server container | `0% → 100%` | Five images and the combined package were built; 10 manifest checksums verified |
| Wire the production Study/AI/PostgreSQL stack | `0% → 100%` | Both Compose files validate; isolated PostgreSQL and Study API smoke passed; test volume was removed |
| Validate the isolated stack and user-facing AI path | `0% → 80%` | AI readiness/SSE and Firefox Web shell passed; Judge0 bridge/code-run and Web catalog API flow remain unverified |

## CURRENT_BEHAVIOR

- Source/config: production package now contains Study API, PostgreSQL 17, AI API and Angular Web images; host Nginx sample routes `/sowi-api/` to the loopback AI port with SSE buffering disabled.
- Runtime wiring: Study Compose keeps DB private, uses project `study-production-v2` for a distinct volume, and configures dashboard health at `http://study-ai-server:3000/health/ready`. Judge0 is attached to fixed internal network `study-ai-runner`; AI receives its shared token from a Docker secret file.
- Local runtime: PostgreSQL + Study API smoke passed using a disposable project; AI readiness and streaming passed in a separate host-network smoke against loopback Ollama. Web image loaded in Firefox, but its standalone container had no Study API and showed unavailable data notices.

## SOURCE_TRACE

```text
Study Web /sowi-api/* -> host Nginx -> AI Server /api/v1/* -> Ollama
AI Server /api/v1/code/run -> Judge0 internal Compose network
Study Server dashboard -> AI Server /health/ready
Study Server -> PostgreSQL 17 private Compose network
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Production Sowi route | Host Nginx now proxies `/sowi-api/` to loopback AI and preserves SSE | `VERIFIED` (config/build) | Production TLS host must install the route and AI image |
| AI container image | Locked dependency image built, non-root, included in combined package | `VERIFIED` (image/package) | Runtime still depends on external Ollama and Judge0 |
| AI-to-Judge0 connectivity | Compose declares shared internal network and `http://server:2358`; no Judge0 service currently runs | `DECLARED_NOT_RUNNABLE` | Code-run, token match and internal DNS remain unverified |
| Ollama bridge reachability | Existing host Ollama binds only to `127.0.0.1`; bridge AI container cannot reach it via host-gateway | `DISCREPANCY` | Deployment must provide a private Docker-reachable Ollama address |
| AI database | AI runtime has no DB usage | `VERIFIED` | Do not connect AI to Study PostgreSQL |

## CHANGES

- Files changed: `apps/ai-server/Dockerfile`, `.dockerignore`, `docker-entrypoint.sh`, `docker-compose.yml`, `README.md`; `infra/docker/study-server/compose.yaml`, `.env.example`, `README.md`, `nginx-study-web.conf`; `scripts/package_study_images.sh`, `package_study_web_image.sh`, new `package_study_production.sh`; `docs/reviews/17-12-2026.md`; `.agents/target.md` and this worklog.
- CONTEXT_UPDATES: none planned unless routing ownership changes
- Context pages changed: none planned
- Assumptions: local Ollama remains externally managed; Judge0 remains separately managed; production values and secrets come from the deployment host.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `docker compose -f apps/ai-server/docker-compose.yml config --quiet` | Compose model valid | `PASS` |
| `docker compose -p study-production-v2-smoke -f infra/docker/study-server/compose.yaml --env-file <test-only-env> config --quiet` | Compose model valid; no production secret read | `PASS` |
| `./scripts/package_study_production.sh` | Built five image archives and packaged Compose/docs under `artifacts/study-production-package/` | `PASS` |
| Package manifest verifier + packaged Compose `config --quiet` | All 10 SHA256 entries matched; copied Compose model valid | `PASS` |
| Isolated Compose PostgreSQL + Study API smoke | `/health/ready` and `/api/v1/test/db` returned HTTP 200; exact new test volume was removed after shutdown | `PASS` |
| AI image host-network smoke against existing Ollama | `/health/ready` returned 200; `/api/v1/chat/stream` emitted `token` and `done` | `PASS` (not production bridge) |
| agent-browser with Firefox 162 on Study Web image | Home title and shell loaded; category/course requests showed unavailable notices because no API was attached | `PARTIAL` |
| `bash -n` and scoped `git diff --check` | Passed | `PASS` |
| Judge0 code-run through production bridge and token | Judge0 absent; external network not created | `NOT_RUN` |

## HANDOFF

- Remaining blockers: Judge0 is absent and its current Compose service is privileged; host Ollama is loopback-only; no production TLS/S3/credentials were available. Full production stack, Judge0 code-run, and Web catalog-backed browser flow remain unverified.
- Next owner/action: configure a private Docker-reachable Ollama URL, start the approved Judge0 service/network on the deployment host, prepare production secrets/TLS/Object Storage, then run the full Compose/browser flow without reusing the old DB volume.
