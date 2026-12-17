---
task_id: "2026-12-17-ai-server-readme-startup"
date: "2026-12-17"
primary_task_type: "docs"
secondary_task_types: ["fix"]
project_scopes: ["server-ai", "web-work"]
cross_scope_dependencies: ["AI Server published address and Study Web /sowi-api proxy target"]
status: "VERIFIED"
---

# Worklog: Viết lại hướng dẫn build/chạy AI Server cho Study Web

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router supplied in conversation | Follow repository scope and preservation rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Router, read-set, worklog, target and validation rules | Follow mandatory workflow | `READ` |
| `.agents/context-map.md` | Scope tree and cross-scope boundary | Select AI Server and Study Web ownership | `READ` |
| `.agents/target.md` | Existing three-column target table | Preserve unrelated work and register one leaf target | `READ` |
| `.agents/worklog/README.md` | Preflight, target and evidence rules | Record exact scope and command evidence | `READ` |
| `.agents/worklog/TEMPLATE.md` | Canonical worklog structure | Keep this record consistent | `READ` |
| `scripts/select-worklogs.mjs` | `--type docs --limit 3` | Select same-type prior worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-16/full-context-work-study.md` | Task summary and relevant carry-forward | Review selected same-type prior worklog | `READ` |
| `.agents/worklog/2026-12-16/install-academic-prose.md` | Task summary and relevant carry-forward | Review selected same-type prior worklog | `READ` |
| `/home/daovanhung/.codex/memories/MEMORY.md` | Study2Work AI Server startup, port/proxy and local-only deployment notes | Carry forward relevant app-port decisions | `READ` |
| `.agents/server-ai/MAP.md` | AI runtime, deployment, configuration and README routes | Select exact AI Server leaves | `READ` |
| `.agents/web-work/MAP.md` | Study Web route | Confirm client boundary | `READ` |
| `.agents/web-work/study/MAP.md` | Proxy/client runtime route | Select Study Web proxy context | `READ` |
| `.agents/server-study/MAP.md` | Runtime route for the Study Server port | Check configured server port for collisions | `READ` |
| `.agents/server-work/MAP.md` | Runtime route for the Work Server port | Check configured server port for collisions | `READ` |
| `.agents/server-ai/architecture.md` | AI Server composition, startup and runtime claims | Confirm architecture facts for README | `READ` |
| `.agents/server-ai/core/copied-core.md` | Copied core settings and startup defaults | Confirm documented build/runtime configuration | `READ` |
| `.agents/server-ai/apis/chat.md` | Current chat endpoint and streaming contract | Document the route Study Web actually calls | `READ` |
| `.agents/server-study/core/runtime.md` | Study Server runtime port/config section | Cross-check configured service ports | `READ` |
| `.agents/server-work/architecture.md` | Work Server startup and port section | Cross-check configured service ports | `READ` |
| `.agents/server-work/core/runtime-http.md` | Work Server listener and HTTP configuration section | Cross-check configured service ports | `READ` |
| `.agents/web-work/study/INDEX.md` | Sowi and `/sowi-api` entries only | Confirm client proxy contract and start flow | `READ` |
| `apps/ai-server/README.md` | Current content and diff | Preserve existing user changes while rewriting guidance | `READ` |
| `apps/ai-server/docker-compose.yml` | AI service ports, build context, env and dependencies | Document actual Compose build/start command | `READ` |
| `apps/ai-server/Dockerfile` | Image build, bind command and exposed port | Verify container runtime behavior | `NOT_FOUND` |
| `apps/ai-server/scripts/start-local.sh` | Supported local AI-only startup command | Document optional non-Docker startup | `READ` |
| `apps/ai-server/scripts/ensure-local-config.py` | Generated local config behavior and secret handling | Describe full Judge0 startup precisely | `READ` |
| `apps/ai-server/.env.example` | Environment keys referenced by startup | Document required configuration accurately | `READ` |
| `apps/ai-server/app/main.py` | Router registration and API prefix | Confirm AI route target used by proxy | `READ` |
| `apps/ai-server/pyproject.toml` | Package metadata and runtime dependencies | Validate non-Docker build/run option | `READ` |
| `apps/ai-server/src/ai_server/__init__.py` | Declared console entrypoint target | Check whether the package build command is valid | `READ` |
| `apps/ai-server/judge0.conf.example` | Judge0 bind/network settings referenced by startup | Explain optional code runner dependency without overclaiming chat needs | `READ` |
| `apps/study-server/app/main.py` | Startup/default bind and server port references | Confirm Study Server port from source | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/config.py` | Server-port setting references only | Check for an app-level port override | `CHECKED_BY_TOOL` |
| `apps/study-server/.env.example` | Host/port variable declarations only | Check configured port convention | `CHECKED_BY_TOOL` |
| `apps/study-server/README.md` | Local API startup command and default port references | Corroborate Study API port for collision check | `READ` |
| `apps/study-server/Dockerfile` | Internal API bind and exposed port | Cross-check Study Server port allocation | `READ` |
| `apps/work-server/src/main.ts` | Listener startup | Confirm Work Server port from source | `READ` |
| `apps/work-server/src/core/config.ts` | PORT mapping/default | Confirm Work Server port source | `READ` |
| `apps/work-server/src/utils/constants.ts` | Listener port constant only | Confirm Work Server port source | `READ` |
| `apps/study-client/proxy.conf.json` | `/sowi-api` target and rewrite rules | Verify Study client can reach AI Server | `READ` |
| `apps/study-client/package.json` | Dev/build scripts used by README instructions | Give correct Study Client command | `READ` |
| `apps/study-client/angular.json` | `serve.options.proxyConfig` only | Confirm Angular loads the documented proxy | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Sowi URL, streaming request and parsing | Match README to the actual Study client request | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant.models.ts` | Request and response types | Confirm payload names for README | `READ` |
| `apps/ai-server/app/module/chat/model.py` | Chat request schema | Document the route's actual JSON contract | `READ` |
| `apps/ai-server/app/module/chat/view.py` | Chat and streaming response implementation | Document response framing accurately | `READ` |
| `apps/study-server/` | Filename inventory only; locate runtime config from routed page | Select exact Study Server port sources without broad content scan | `CHECKED_BY_TOOL` |
| `apps/work-server/` | Filename inventory only; locate runtime config from routed pages | Select exact Work Server port sources without broad content scan | `CHECKED_BY_TOOL` |
| `apps/ai-server/.env.local` | Git ignore rule for generated local configuration | Ensure documented local config is ignored | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Write a usable AI Server README and build command | Rewrite the AI Server README around the repository's actual build, port, environment and proxy configuration | Documented command builds/starts the real service, avoids configured server ports, and Study Web's proxy target matches the reachable AI endpoint |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `/home/daovanhung/.local/node/bin/node scripts/select-worklogs.mjs --type docs --limit 3` (plain `node` and Deno are not on PATH)
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-17/ai-server-readme-startup.md` (current task; exclude from prior review)
  - `.agents/worklog/2026-12-16/full-context-work-study.md`
  - `.agents/worklog/2026-12-16/install-academic-prose.md`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: README gives one copyable build/start command for AI Server on a port not occupied by the other configured servers, plus the correct Study Web startup/proxy flow.
- Canonical contract/approved DD: current FastAPI routes, the executable `uv` startup script and `apps/study-client/proxy.conf.json`; the Compose file is for Judge0 only.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Write a usable AI Server README and build command | `0% → removed` | README documents locked `uv` sync, chat-only startup on 3000, unique configured ports, Study proxy and stream route. `uv sync --locked` passed and a live SSE request through Study Web returned HTTP 200 with token and done events. |

## CURRENT_BEHAVIOR

- Source/config: AI Server binds `127.0.0.1:3000`; Work API uses `127.0.0.1:3002`; Study API binds `127.0.0.1:3003`; Study Web runs on port 4200 and loads `proxy.conf.json`. The proxy rewrites `/sowi-api/*` to AI `/api/v1/*`. AI Server has no Dockerfile; Compose defines Judge0 and its dependencies.
- Runnable tests: No test suite was run. `uv sync --locked` succeeded; a live chat stream through the running Study Web proxy returned HTTP 200 with `token` and terminal `done` SSE events.
- Runtime wiring: Study's Sowi service calls `/sowi-api/chat/stream`; Angular proxy passes it to `/api/v1/chat/stream`; FastAPI streams Ollama output. The expected Ollama model was available during verification.

## SOURCE_TRACE

```text
uv environment sync -> local startup script -> AI Server 127.0.0.1:3000 -> FastAPI /api/v1/chat/stream -> Angular /sowi-api proxy -> Study Web
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Previous README omitted Study's stream endpoint and did not distinguish AI API startup from Judge0 Compose | FastAPI route, Study client service and Compose source | `RESOLVED` | Documentation now uses the actual `uv` startup and Study proxy path |

## CHANGES

- Files changed: `apps/ai-server/README.md` and this worklog; task target row removed after completion evidence.
- CONTEXT_UPDATES: none; this change documents existing source wiring without altering context routing or app contracts.
- Context pages changed: none.
- Assumptions: host-local service only; do not change API routes or deployment exposure without evidence.
- Target progress and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command / action | Result | Status |
|---|---|---|
| `/home/daovanhung/.local/bin/uv sync --locked` (cwd `apps/ai-server`) | Resolved and checked 18 locked packages | `VERIFIED` |
| `PATH="/home/daovanhung/.local/bin:$PATH" ./scripts/start-local.sh --chat-only` (cwd `apps/ai-server`) | Ollama model check passed; Uvicorn started on `127.0.0.1:3000` | `VERIFIED` |
| `curl --max-time 90 -g -sS -N -w '\\nHTTP %{http_code}\\n' -H 'Accept: text/event-stream' -H 'Content-Type: application/json' --data '{"messages":[{"role":"user","content":"Trả lời ngắn gọn đúng 3 từ: Xin chào bạn."}]}' 'http://[::1]:4200/sowi-api/chat/stream'` | Through current Angular proxy: HTTP 200, multiple `token` events and terminal `done` event | `VERIFIED` |
| `git diff --check -- apps/ai-server/README.md .agents/target.md` | No whitespace errors | `VERIFIED` |

## HANDOFF

- Remaining blockers: none.
- Next owner/action: AI Server is running locally on port 3000 in chat-only mode; stop its terminal with `Ctrl+C` when no longer needed.
