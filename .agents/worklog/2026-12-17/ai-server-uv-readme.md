---
task_id: "2026-12-17-ai-server-uv-readme"
date: "2026-12-17"
primary_task_type: "docs"
secondary_task_types: ["fix"]
project_scopes: ["server-ai"]
cross_scope_dependencies: ["web-work"]
status: "VERIFIED"
---

# Worklog: Chạy AI Server bằng UV và cập nhật README

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router and constraints supplied in conversation | Follow project scope and preservation rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Workflow and read-set rules | Follow mandatory repo process | `READ` |
| `.agents/context-map.md` | Scope tree | Select AI Server and client dependency | `READ` |
| `.agents/target.md` | Existing target table | Track the single documentation operation | `READ` |
| `.agents/worklog/README.md` | Preflight and evidence rules | Structure the audit log | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections | Keep worklog consistent | `READ` |
| `scripts/select-worklogs.mjs` | `--type docs --limit 3` | Select prior docs worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-17/ai-server-readme-startup.md` | Relevant startup/README findings | Carry forward prior verification and recheck current runtime | `READ` |
| `.agents/worklog/2026-12-17/export-official-ttnn-study2work.md` | Task summary | Review selected same-type log | `READ` |
| `.agents/worklog/2026-12-16/full-context-work-study.md` | Task summary | Review selected same-type log | `READ` |
| `.agents/server-ai/MAP.md` | Composition/startup route | Select AI Server context | `READ` |
| `.agents/server-ai/architecture.md` | App entry point and local bind | Confirm the executable ASGI target | `READ` |
| `.agents/server-ai/core/copied-core.md` | Current startup wiring | Avoid relying on unused copied configuration | `READ` |
| `.agents/web-work/MAP.md`, `.agents/web-work/study/MAP.md` | Study Web proxy route | Confirm the client dependency boundary | `READ` |
| `.agents/server-ai/apis/chat.md` | Chat stream path and payload | Verify the actual Sowi route | `READ` |
| `apps/ai-server/README.md` and `git diff -- apps/ai-server/README.md` | Current contents and existing diff | Preserve prior documentation edits while changing the primary command | `READ` |
| `apps/ai-server/README.md` | Startup section follow-up: current working directory and handling an occupied port | Explain the user's pasted shell output and make the documented command safe to reuse | `READ` |
| AI Server terminal session 44561 | Send Ctrl+C only to the Uvicorn process started for the previous turn | Release port 3000 so the user can start it from their own terminal | `CHECKED_BY_TOOL` |
| `ss -ltnp 'sport = :3000'` and `ps -p 30452` | Confirm the listener is stopped and port is available | Verify the user's startup attempt will not collide with this agent's process | `CHECKED_BY_TOOL` |
| `apps/ai-server/pyproject.toml`, `apps/ai-server/scripts/start-local.sh` | UV dependency and supported local startup | Confirm direct command and optional helper behavior | `READ` |
| `apps/ai-server/app/main.py` | FastAPI root and router registration | Confirm the server entry point | `READ` |
| `apps/ai-server/app/api/v1.py`, `apps/ai-server/app/module/chat/view.py`, `apps/ai-server/app/module/chat/model.py` | `/chat/stream` route, payload and SSE response | Build a source-backed live smoke request | `READ` |
| `apps/ai-server/app/service/ai/ollama_service.py` | Ollama URL/model/timeout defaults | Document configuration accurately | `READ` |
| `apps/study-client/proxy.conf.json` | `/sowi-api` target and rewrite | Match the documented AI port to Study Web | `READ` |
| `/home/daovanhung/.codex/memories/MEMORY.md` | Sowi runtime recheck guidance, lines 17–27 | Carry forward the prior unresolved chat diagnosis without trusting historical runtime | `READ` |
| `git status --short` | Existing dirty worktree | Preserve unrelated and prior user changes | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| AI Server UV README | Document a direct UV command that starts the real ASGI app on the Study proxy port | README command matches current entry point and proxy; UV starts and a live streamed chat returns HTTP 200 |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `bash -lc 'node scripts/select-worklogs.mjs --type docs --limit 3'`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-17/ai-server-readme-startup.md` — prior README/port verification is historical; current listener was checked again.
  - `.agents/worklog/2026-12-17/export-official-ttnn-study2work.md` — no AI Server constraints apply.
  - `.agents/worklog/2026-12-16/full-context-work-study.md` — retain the AI Server as a separate scope; no source inference from project context.
- shortage: `none` (`available: 317`, `selected: 3`)

## EXPECTED_BEHAVIOR

- Requirement: A copyable UV command runs AI Server as a long-lived foreground service on a port that Study Web's proxy reaches.
- Canonical contract: `app.main:app`, current AI API routes, `uv.lock`, and `apps/study-client/proxy.conf.json`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| AI Server UV README | `0% → removed` | README documents locked dependency sync and direct Uvicorn startup on 127.0.0.1:3000; root and live SSE chat returned HTTP 200. |

## CURRENT_BEHAVIOR

- Before startup, AI Server port 3000 had no listener. Study proxy targets `127.0.0.1:3000` and rewrites `/sowi-api` to `/api/v1`; Ollama was listening with the configured model available.
- `apps/ai-server/scripts/start-local.sh --chat-only` also starts Uvicorn through `uv`, after checking Ollama/model. Direct startup does not load `.env.local`; the app reads `OLLAMA_*` from process environment and has defaults in source.
- The AI Server was started from `apps/ai-server` in foreground session 44561 using the README command. Study Web at screenshot port 36881 was not running during this check, so its browser UI path was not revalidated.
- Follow-up runtime check confirms port 3000 belongs to the already-running AI Server process (PID 30452); its root endpoint returns HTTP 200. The user's second Uvicorn invocation failed because it tried to bind the same port again. Their `cd apps/ai-server` also ran from inside that directory, where that relative nested path does not exist.
- To let the user start their own process, sent Ctrl+C to this session's Uvicorn PID 30452 and recorded its graceful shutdown. `ss` confirmed port 3000 is free and `ps -p 30452` found no running process.
- Tests were not run. UV sync and live HTTP requests were used to verify the requested service operation.

## SOURCE_TRACE

```text
uv run uvicorn app.main:app -> FastAPI router /api/v1/chat/stream -> Ollama at 127.0.0.1:11434
Study Web /sowi-api/chat/stream -> proxy rewrite /api/v1/chat/stream -> AI Server 127.0.0.1:3000
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Prior README's primary startup used a helper script instead of showing the direct UV server command | `uv run uvicorn app.main:app --host 127.0.0.1 --port 3000` starts the current app; helper remains documented as an optional Ollama preflight | `RESOLVED` | User can run the AI Server directly with UV; helper remains available |
| Study Web dev server at `127.0.0.1:36881` was not running | `curl` to the screenshot origin failed to connect; proxy configuration itself points to the active AI Server port | `NOT_VERIFIED` | Browser UI path was not checked; direct AI chat stream was verified |

## CHANGES

- Files changed: `apps/ai-server/README.md`; this worklog. `.agents/target.md` received temporary target 12 and that row was removed after verification.
- README now makes `uv sync --locked` plus `uv run uvicorn app.main:app --host 127.0.0.1 --port 3000` the main startup flow, explains foreground lifetime and environment overrides, and retains the optional preflight/full Judge0 scripts.
- Follow-up: README now says to omit `cd apps/ai-server` when already in that folder and explains that HTTP 200 means the server is running; an occupied port requires reusing or stopping the existing process.
- No app source, endpoint, proxy, or runtime behavior was changed.

## VERIFICATION

| Command / action | Result | Status |
|---|---|---|
| `uv sync --locked` (cwd `apps/ai-server`) | Resolved and checked 18 locked packages | `VERIFIED` |
| `uv run uvicorn app.main:app --host 127.0.0.1 --port 3000` (cwd `apps/ai-server`) | Uvicorn startup complete, listening on `127.0.0.1:3000`; kept alive in session 44561 | `VERIFIED` |
| `curl --max-time 5 -sS -i http://127.0.0.1:3000/` | HTTP 200 and FastAPI root JSON | `VERIFIED` |
| `curl --max-time 120 -sS -N -w '\nHTTP %{http_code}\n' -H 'Accept: text/event-stream' -H 'Content-Type: application/json' --data '{"messages":[{"role":"user","content":"Trả lời ngắn gọn: Xin chào."}]}' http://127.0.0.1:3000/api/v1/chat/stream` | HTTP 200, streamed multiple `token` events and terminal `done` with current Ollama model | `VERIFIED` |
| `curl --max-time 3 ... http://127.0.0.1:36881/` | Connection refused; Study Web client is not currently running on screenshot port | `NOT_VERIFIED` |
| `ss -ltnp 'sport = :3000'` | Existing listener is Uvicorn PID 30452 on `127.0.0.1:3000` | `VERIFIED` |
| `curl --max-time 3 -sS -i http://127.0.0.1:3000/` | Existing AI Server responds HTTP 200 | `VERIFIED` |
| `Ctrl+C` in Uvicorn session 44561 | PID 30452 shut down gracefully, freeing port 3000 for the user | `VERIFIED` |
| `ss -ltnp 'sport = :3000'` and `ps -p 30452` | No listener and no process remain | `VERIFIED` |
| `git diff --check -- apps/ai-server/README.md .agents/target.md` | No whitespace errors | `VERIFIED` |

## HANDOFF

- Remaining limitation: Study Web's dev server was stopped, so the browser proxy path was not checked in this run. Its current config matches port 3000.
- Next action: Start AI Server from the user's terminal. When already in `apps/ai-server`, run `uv sync --locked` and then the documented `uv run uvicorn ...` command without another `cd`.
