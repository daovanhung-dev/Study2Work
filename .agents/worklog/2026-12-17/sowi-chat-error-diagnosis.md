---
task_id: "2026-12-17-sowi-chat-error-diagnosis"
date: "2026-12-17"
primary_task_type: "test"
secondary_task_types: []
project_scopes: ["web-work", "server-ai"]
cross_scope_dependencies: ["Study Web /sowi-api proxy -> AI Server chat -> Ollama"]
status: "VERIFIED"
---

# Worklog: Xác định lỗi chat Sowi trên Study Web

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Instructions supplied in conversation | Follow project routing and preservation rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope selection, read-set, target and evidence rules | Use required project workflow | `READ` |
| `.agents/context-map.md` | Scope tree and cross-scope routes | Choose Study Web and AI Server | `READ` |
| `.agents/target.md` | Current target table | Preserve active targets and add one diagnostic target | `READ` |
| `.agents/worklog/README.md` | Selector and evidence workflow | Record only required same-type history and runtime evidence | `READ` |
| `.agents/worklog/TEMPLATE.md` | Worklog structure | Follow project audit format | `READ` |
| `scripts/select-worklogs.mjs` | `--type test --limit 3` | Select same-type prior worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/run-study-utr.md` | Task summary and runtime-verification carry-forward | Review selected same-type prior worklog | `READ` |
| `.agents/worklog/2026-12-15/test-course-create-lesson-publish.md` | Task summary and relevant verification decisions | Review selected same-type prior worklog | `READ` |
| `/home/daovanhung/.codex/memories/MEMORY.md` | Sowi chat error and startup diagnosis notes | Carry forward relevant failure evidence and recheck current runtime | `READ` |
| `.agents/server-ai/MAP.md` | Chat API and Ollama/runtime routes | Select exact AI source paths | `READ` |
| `.agents/web-work/MAP.md` | Study Web route | Select client boundary | `READ` |
| `.agents/web-work/study/MAP.md` | Global Sowi component/proxy route | Select exact client context | `READ` |
| `.agents/server-ai/apis/chat.md` | Chat and streaming endpoint contract | Confirm actual endpoint and error mapping | `READ` |
| `.agents/server-ai/architecture.md` | Local bind port and startup order only | Check runtime expectation | `READ` |
| `.agents/web-work/study/INDEX.md` | Global Sowi assistant row only | Confirm current route and proxy ownership | `READ` |
| `apps/study-client/proxy.conf.json` | `/sowi-api` target and rewrite | Verify target address from current source | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Stream request and network error conversion | Identify how proxy failures reach the UI | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Chat error handling only | Map request failure to visible message | `CHECKED_BY_TOOL` |
| `apps/ai-server/app/api/v1.py` | Chat route registration | Confirm called server path | `READ` |
| `apps/ai-server/app/module/chat/view.py` | Chat stream error mapping | Confirm upstream failure behavior | `CHECKED_BY_TOOL` |
| `apps/ai-server/app/service/ai/ollama_service.py` | Ollama URL, model and transport error mapping | Distinguish server-down from Ollama-down | `CHECKED_BY_TOOL` |
| `apps/ai-server/scripts/start-local.sh` | Chat-only dependency check and bind command | Confirm documented service startup behavior | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sowi chat failure diagnosis | Trace the displayed error through client, proxy, AI Server and Ollama | Identify the failing hop with current runtime evidence and exact status/error |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `/home/daovanhung/.local/node/bin/node scripts/select-worklogs.mjs --type test --limit 3`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-17/sowi-chat-error-diagnosis.md` (current log; excluded from prior review)
  - `.agents/worklog/2026-12-15/run-study-utr.md`
  - `.agents/worklog/2026-12-15/test-course-create-lesson-publish.md`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Identify why the displayed Sowi chat request fails; this task is diagnosis only.
- Canonical contract/approved DD: Current Study Web `/sowi-api` proxy and AI Server `/api/v1/chat/stream` route.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sowi chat failure diagnosis | `0% → removed` | POST through the screenshot's `localhost:36881` returned 502; AI API port 3000 has no listener and direct connect is refused. Ollama is listening and reports the configured model. |

## CURRENT_BEHAVIOR

- Source/config: Study proxy targets `http://127.0.0.1:3000` and rewrites `/sowi-api` to `/api/v1`; the AI Server exposes `POST /api/v1/chat/stream`. The client maps HTTP 502 to the generic Sowi fallback shown in the screenshot.
- Runtime wiring: Study Web's dev server is listening on `[::1]:36881`; AI Server has no listener on port 3000; Ollama is listening on 11434 and reports `qwen3.5:2b-q4_K_M`.
- Tests: No test suite was run. Bounded runtime checks reproduced the user's exact proxy path and established the failing hop.

## SOURCE_TRACE

```text
Study Web chatStream -> /sowi-api/chat/stream -> proxy to 127.0.0.1:3000 (no listener; HTTP 502) -> AI Server route not reached -> Ollama not reached by this request
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Screenshot's generic Sowi error vs actual failing hop | Proxy POST returned HTTP 502; direct AI API connection refused; Ollama tags endpoint is available | `RESOLVED` | Root cause is the stopped/missing AI Server listener on port 3000, before the request reaches Ollama |

## CHANGES

- Files changed: `.agents/worklog/2026-12-17/sowi-chat-error-diagnosis.md` and `.agents/target.md` only; no source code changed.
- CONTEXT_UPDATES: none planned.
- Context pages changed: none planned.
- Assumptions: preserve source/worktree; diagnose only unless asked to fix.
- Target progress and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command / action | Result | Status |
|---|---|---|
| `ss -ltnp 2>/dev/null | rg ':(3000|11434|4200|36881)\b'` | Ollama 11434 and Study Web 36881/4200 listen; no AI Server listener on 3000 | `VERIFIED` |
| `curl --max-time 10 -g -sS -i -H 'Accept: text/event-stream' -H 'Content-Type: application/json' --data '{"messages":[{"role":"user","content":"Xin chào."}]}' 'http://localhost:36881/sowi-api/chat/stream'` | Reproduced `HTTP/1.1 502 Bad Gateway` from the Study Web proxy | `VERIFIED` |
| `curl --max-time 5 -sS -i http://127.0.0.1:3000/` | Connection refused; AI API is not running on its configured port | `VERIFIED` |
| `curl --max-time 5 -fsS http://127.0.0.1:11434/api/tags` | Ollama responds; configured `qwen3.5:2b-q4_K_M` model is listed | `VERIFIED` |

## HANDOFF

- Remaining blockers: none for diagnosis; the AI Server remains stopped.
- Next owner/action: Start chat-only AI Server with `cd apps/ai-server && ./scripts/start-local.sh --chat-only`; then retry the Study Web chat.
