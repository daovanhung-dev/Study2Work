---
task_id: "2026-12-16-fix-sowi-chat-startup"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: []
project_scopes: [server-ai, web-work]
cross_scope_dependencies: [Study Web /sowi-api proxy -> AI Server]
status: "VERIFIED"
---

# Worklog: Tách startup Sowi Chat khỏi Judge0

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Root instructions supplied with the request | Follow Study2Work workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Load flow, read-set and evidence rules | Required router | `READ` |
| `.agents/context-map.md` | Scope tree and cross-scope routes | Select Study Web and AI Server scopes | `READ` |
| `.agents/target.md` | Current rows and diff | Preserve active Sowi/IDE targets and add one temporary target | `READ` |
| `.agents/worklog/README.md` | Worklog, read-set, target rules | Create required fix audit | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections | Follow worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Run fix-type preflight | `READ` |
| `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md` | Selected same-type fix history | Carry forward scoped fix workflow | `READ` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Selected same-type fix history | Carry forward scoped fix workflow | `READ` |
| `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md` | Selected same-type fix history | Carry forward scoped fix workflow | `READ` |
| `.agents/worklog/2026-12-16/sowi-assistant.md` | Existing Sowi plan, code/tests/runtime evidence and active targets | Preserve the current in-progress Sowi implementation | `READ` |
| `.agents/server-ai/MAP.md` | Chat API, Ollama and runtime routes | Route the AI Server fix | `READ` |
| `.agents/server-ai/AGENTS.md` | API/service/source editing rules | Follow scoped conventions | `READ` |
| `.agents/server-ai/apis/chat.md` | Chat contract and errors | Preserve API behavior | `READ` |
| `.agents/server-ai/architecture.md` | Runtime composition and local startup | Confirm the startup dependency path | `READ` |
| `.agents/server-ai/services/ollama.md` | Ollama defaults and model configuration | Preserve current model settings | `READ` |
| `.agents/web-work/study/MAP.md` | Study Web shared API route | Confirm client boundary | `READ` |
| `.agents/web-work/study/INDEX.md` | Sowi assistant and `/sowi-api` entry | Confirm widget/proxy ownership | `READ` |
| `.agents/web-work/study/AGENTS.md` | Shared component/client rules | Avoid unnecessary Study Web changes | `READ` |
| `.agents/web-study/frontend-rules.md` | Core HTTP boundary rules | Keep Sowi transport separate from Study APIs | `READ` |
| `.agents/project/workflows.md` | Fix workflow | Reproduce, trace, smallest fix, regression evidence | `READ` |
| `apps/ai-server/scripts/start-local.sh` | Current local full-stack bootstrap | Add chat-only startup without changing default flow | `READ` |
| `apps/ai-server/README.md` | Local Sowi setup section | Document chat-only and full IDE startup | `READ` |
| `apps/ai-server/.env.example` | Ollama defaults only | Keep documented defaults aligned | `READ` |
| `apps/ai-server/judge0.conf.example` | Ollama and Judge0 keys only | Determine safe existing local config source | `READ` |
| `apps/ai-server/app/main.py` | FastAPI router composition | Ensure chat-only can start without runner | `READ` |
| `apps/ai-server/app/module/code/view.py` | Runner service call path | Confirm Judge0 is used only on code-run requests | `READ` |
| `apps/ai-server/app/service/code/judge0_service.py` | Runner defaults and import behavior | Ensure missing Judge0 does not block app import | `READ` |
| `apps/ai-server/app/service/ai/ollama_service.py` | OLLAMA env/default values | Match chat-only environment to existing service | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Chat path and request shape | Verify proxy smoke uses the actual frontend contract | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Chat success/error handling | Explain screenshot fallback behavior | `READ` |
| `apps/study-client/proxy.conf.json` | `/sowi-api` rewrite/target | Verify local chat path | `READ` |
| `apps/study-client/angular.json` | Dev-server proxy config | Confirm active proxy registration | `READ` |
| `apps/ai-server/tests/test_sowi.py` | Existing chat and runner route expectations | Preserve current API behavior | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sowi Chat-only startup | Add an AI-only mode and document it without changing full-stack behavior | Chat-only starts with Ollama but no Docker/Judge0 and the Study proxy returns a non-empty HTTP 200 answer |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3` (`node` is unavailable)
- selection: `available: 67`, `selected: 3`, `status: READY`, no shortage.
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md`
    - carry_forward: Preserve unrelated targets and worktree edits; keep fix scope bounded to reproduced behavior.
  - path: `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`
    - carry_forward: Distinguish source wiring from the actual local runtime and use a focused endpoint check.
  - path: `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md`
    - carry_forward: Trace the current call path and preserve existing API behavior.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Sowi Chat works locally when Ollama and the configured model are available, without requiring the unrelated Judge0 runner.
- Canonical contract/approved DD: Existing `POST /api/v1/chat` contract remains `{messages:[{role,content}]}` -> `{response}`; Study Web calls it through `/sowi-api/chat`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sowi Chat-only startup | `0% → removed` | Chat-only startup bypassed Docker/Judge0, started Uvicorn on `127.0.0.1:3000`, and the Study Web proxy returned HTTP 200 with a non-empty answer. |

## CURRENT_BEHAVIOR

- Source/config: The frontend sends `POST /sowi-api/chat`; Angular dev proxy rewrites to AI Server `/api/v1/chat`. The default startup remains full-stack; `--chat-only` checks the configured Ollama model and runs Uvicorn without starting Judge0 or generating `.env.local`.
- Runtime reproduction and result: Before the fix, no listener was present on port 3000 and the same request through the Study Web proxy at `[::1]:4200` returned HTTP 502. Ollama reported `qwen3.5:2b-q4_K_M`. After starting with `--chat-only`, the exact proxy request returned HTTP 200 with a non-empty Sowi answer.
- UI behavior: `SowiAssistant.errorMessage()` maps statuses other than 0, 503 and 504 to the generic “Sowi chưa thể trả lời lúc này” message shown in the screenshot.
- Runnable tests: Existing route tests cover the chat contract; no tests run for this task yet.
- Runtime wiring: Chat itself calls Ollama; Judge0 is only called by `/api/v1/code/run`. Importing the runner service uses defaults and does not require a running container.

## SOURCE_TRACE

```text
Study Web SowiAssistant
 -> POST /sowi-api/chat
 -> Angular dev proxy rewrites /api/v1/chat to 127.0.0.1:3000
 -> no AI Server listener => proxy HTTP 502
 -> component displays generic chat fallback

Current full startup:
start-local.sh -> Docker/Judge0 ready check -> uvicorn AI Server
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Chat startup depends on Judge0 | Default startup still waits for Judge0; chat-only mode now skips that dependency and was verified through the Study Web proxy | `RESOLVED_FOR_CHAT_ONLY` | Use `--chat-only` for chat; use the default mode for IDE execution |
| Browser inspection | Chrome attachment failed with a local network-policy error; endpoint reproduction is available through the dev proxy | `UNVERIFIED` | Use HTTP proxy smoke as runtime evidence; do not claim fresh browser visual verification |

## CHANGES

- Files changed: `apps/ai-server/scripts/start-local.sh`, `apps/ai-server/README.md`, this worklog, and a temporary row in `.agents/target.md`.
- CONTEXT_UPDATES: None; route and API contracts did not change.
- Context pages changed: None.
- Assumptions: Full-stack default remains the intended startup for IDE use; chat-only is local development only.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `curl --silent --show-error --max-time 10 -g -i -H 'Content-Type: application/json' --data '{"messages":[{"role":"user","content":"xin chào"}]}' 'http://[::1]:4200/sowi-api/chat'` | HTTP 502 before the fix; AI Server port 3000 had no listener | `REPRODUCED` |
| `curl --silent --show-error --fail --max-time 3 http://127.0.0.1:11434/api/tags | python3 -c 'import json,sys; data=json.load(sys.stdin); expected="qwen3.5:2b-q4_K_M"; print("expected model present" if any(m.get("name")==expected for m in data.get("models", [])) else "expected model missing")'` | Expected model present | `VERIFIED` |
| `bash -n apps/ai-server/scripts/start-local.sh` | Passed | `VERIFIED` |
| `./scripts/start-local.sh --chat-only` | Ollama model check passed; Uvicorn started at `http://127.0.0.1:3000` without a Judge0 readiness check | `VERIFIED` |
| `curl --noproxy '*' --silent --show-error --max-time 180 -w '\nHTTP_STATUS:%{http_code}\n' -H 'Content-Type: application/json' --data '{"messages":[{"role":"user","content":"xin chào"}]}' 'http://[::1]:4200/sowi-api/chat'` | HTTP 200; response contained a non-empty assistant answer | `VERIFIED` |
| `git diff --check` | Passed | `VERIFIED` |

## HANDOFF

- Remaining blockers: Browser attachment remains unavailable in this environment; HTTP smoke passed through the same local proxy used by the widget.
- Next owner/action: Continue using `./scripts/start-local.sh --chat-only` for Chat. Use default startup only when the Judge0 IDE runner is available.
