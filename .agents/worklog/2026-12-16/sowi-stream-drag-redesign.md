---
task_id: "2026-12-16-sowi-stream-drag-redesign"
date: "2026-12-16"
primary_task_type: "coding"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-ai"]
cross_scope_dependencies: ["Study Web /sowi-api chat stream -> AI Server /api/v1/chat/stream"]
status: "VERIFIED"
---

# Worklog: Sowi streamed chat, draggable launcher, and mascot refresh

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Study2Work router supplied by the user | Follow repository workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | routing, read-set, worklog, evidence rules | Required router bootstrap | `READ` |
| `.agents/context-map.md` | scope tree and cross-scope boundary | Select web-work and server-ai | `READ` |
| `.agents/target.md` | existing tracker rows and three-column schema | Preserve concurrent targets and track leaf work | `READ` |
| `.agents/worklog/README.md` | preflight, target, evidence rules | Required worklog workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | canonical worklog structure | Required worklog workflow | `READ` |
| `scripts/select-worklogs.mjs` | `--type coding --limit 3` selector | Select same-type worklogs | `CHECKED_BY_TOOL` |
| `.agents/web-work/study/MAP.md` | Sowi shared component, visual and coding routes | Route Study Web source and tests | `READ` |
| `.agents/server-ai/MAP.md` | chat API/module/Ollama/test routes | Route AI Server source and tests | `READ` |
| `.agents/worklog/2026-12-16/add-me05-video-playback.md` | selected coding worklog | Carry forward relevant workflow/boundary | `READ` |
| `.agents/worklog/2026-12-16/sowi-assistant.md` | previous Sowi implementation/evidence | Extend existing uncommitted Sowi feature | `READ` |
| `.agents/worklog/2026-12-15/mentor-course-create-form.md` | selected coding worklog | Carry forward relevant workflow/boundary | `READ` |
| `.agents/web-work/study/INDEX.md` | exact global Sowi assistant entry | Confirm current component ownership and proxy context | `READ` |
| `.agents/web-work/study/AGENTS.md` | app-root/shared component rules | Apply Study Web source guidance | `READ` |
| `.agents/web-work/study/shared-design.md` | shared composition and accessibility review | Keep compact widget consistent | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | implementation plan and test/demo sections | Follow registered Study Web coding workflow | `READ` |
| `.agents/web-study/frontend-rules.md` | shared component/accessibility rules | Follow Angular conventions | `READ` |
| `.agents/server-ai/AGENTS.md` | chat/API/service source rules | Apply AI Server source guidance | `READ` |
| `.agents/server-ai/apis/chat.md` | current JSON chat contract | Preserve compatibility and document stream endpoint | `READ` |
| `.agents/server-ai/modules/chat.md` | Sowi prompt and chat view | Reuse system prompt and error mapping | `READ` |
| `.agents/server-ai/services/ollama.md` | Ollama transport and error behavior | Add upstream stream while preserving current transport | `READ` |
| `.agents/server-ai/tests.md` | AI route and adapter test guidance | Select focused test commands | `READ` |
| `apps/ai-server/app/api/v1.py` | chat route registration | Add `/chat/stream` compatibly | `READ` |
| `apps/ai-server/app/module/chat/model.py` | current chat request model | Reuse existing request contract | `READ` |
| `apps/ai-server/app/module/chat/view.py` | prompt composition, route view, errors | Implement SSE and safe failures | `READ` |
| `apps/ai-server/app/service/ai/ollama_service.py` | non-stream chat and HTTP client lifecycle | Implement Ollama NDJSON transport | `READ` |
| `apps/ai-server/tests/test_sowi.py` | current API contract tests | Extend backend route/transport coverage | `READ` |
| `apps/ai-server/pyproject.toml` | dependency and test project settings | Run documented unittest command | `READ` |
| `apps/study-client/proxy.conf.json` | `/sowi-api` rewrite and AI target | Verify stream route uses existing proxy | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | send state, events, error helper | Render chunks and implement drag/persistence | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | message, panel and launcher markup | Bind streamed message, position and asset | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | host, panel, launcher and responsive rules | Implement movable overlay and compact button | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | current Sowi API service | Add native Fetch/ReadableStream SSE consumer | `READ` |
| `apps/study-client/src/app/core/http/sowi-assistant.models.ts` | chat message types | Keep the existing message shape | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant-api.service.spec.ts` | HTTP and stream client tests | Verify chunk/event parsing and HTTP errors | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | role, chat and launcher component tests | Verify incremental text, drag, bounds and persistence | `READ` |
| `apps/study-client/package.json` | test/build scripts | Choose supported client verification | `READ` |
| `apps/study-client/angular.json` | test target and runner | Confirm Vitest setup | `READ` |
| `apps/study-client/public/sowi-bot/S2W Mascot Button UI Concept.png` | character/style reference | Create a small launcher mascot | `READ` |
| `apps/study-client/public/sowi-bot/S2W Robot_ From Study to Work.png` | character/style reference | Create a small launcher mascot | `READ` |
| `/home/daovanhung/.codex/skills/.system/imagegen/SKILL.md` | built-in generation, project save and output rules | Apply the requested imagegen skill | `READ` |
| `/home/daovanhung/.codex/skills/.system/imagegen/references/prompting.md` | style references and transparent output guidance | Shape the generation prompt | `READ` |
| `/home/daovanhung/.codex/generated_images/01a27f6d-1a36-7cd0-a524-39d5be5c4878/exec-5d5a94d1-67f9-45fe-94ff-2fad34da0427.png` | generated 1254px RGBA candidate | Inspect before copying/optimizing | `READ` |
| `apps/study-client/public/sowi-bot/sowi-float-button.png` | new 256px RGBA launcher asset | Wire and visually inspect at button scale | `READ` |
| `git diff -- apps/ai-server/app/api/v1.py apps/ai-server/app/module/chat/model.py apps/ai-server/app/module/chat/view.py apps/ai-server/app/service/ai/ollama_service.py` | exact pre-existing backend modifications | Preserve uncommitted chat/IDE/startup work | `READ` |
| `git diff -- .agents/target.md` | concurrent target changes | Preserve existing targets added by other work | `READ` |
| `/tmp/sowi-stream-browser-review.png` | local Chrome desktop widget screenshot | Inspect actual 64px launcher and open panel | `READ` |
| `/tmp/sowi-mobile-browser-review.png` | local Chrome 390x844 screenshot | Inspect actual 58px launcher and mobile panel | `READ` |
| `scripts/generate-agent-context-map.mjs` | `--check` route-map consistency | Check whether leaf updates affect generated maps | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | scoped context validation | Check context pages after updates | `CHECKED_BY_TOOL` |
| `.agents/context-manifest.json` | generator/validator route input only | Confirm generated map consistency | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Backend Sowi stream | Stream Ollama chat chunks through a new compatible route | Backend tests verify ordered token/done/error events, stream request options, and unchanged JSON routes; local Ollama/proxy stream returns HTTP 200 |
| Study Web stream and draggable launcher | Render chunks incrementally and provide a persistent pointer/touch launcher | Client tests and local Chrome verify progressive DOM updates, drag/clamping, keyboard button semantics, persisted restore, and mobile panel bounds |
| Compact Sowi launcher mascot | Generate and wire a transparent mascot from both references | New local RGBA PNG is used by the launcher and visually checked at 64px and 58px |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type coding --limit 3` (`node` is not on PATH)
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-16/add-me05-video-playback.md`: followed scoped test/demo and evidence reporting.
  - `.agents/worklog/2026-12-16/sowi-assistant.md`: reused the current global widget, proxy, model and source trace; preserved its existing changes.
  - `.agents/worklog/2026-12-15/mentor-course-create-form.md`: kept target tracking and existing worktree boundaries.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: chat text appears incrementally as Ollama emits it; the current JSON chat and legacy log endpoint remain compatible.
- Requirement: the launcher supports pointer/touch dragging, stays a keyboard-operable button, persists its position in localStorage, and clamps itself to the viewport.
- Requirement: the panel follows the launcher and adapts its height to available viewport space.
- Requirement: the launcher uses a transparent compact Sowi mascot generated from both references; the header keeps the full-body artwork.
- Canonical contract/approved DD: existing JSON chat payload is reused for additive `POST /api/v1/chat/stream`; existing `/api/v1/chat` and `/api/v1/chat_log_ai` remain available.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Backend Sowi stream | `0% → 100%` | AI Server suite passes (10 tests); direct Ollama and Study Web proxy requests returned HTTP 200 with ordered `token` events followed by `done`. |
| Study Web stream and draggable launcher | `0% → 100%` | Study client focused suite passes (14 tests); local Chrome observed progressive DOM updates during streaming, drag/clamp and localStorage restore after reload; mobile 390x844 panel remained in viewport. |
| Compact Sowi launcher mascot | `0% → 100%` | Generated transparent RGBA asset is wired to launcher, visually reviewed at desktop/mobile button sizes and loads at 256x256. |

Completed target rows 15–17 were removed from `.agents/target.md` after recording this evidence; unrelated rows were preserved.

## CURRENT_BEHAVIOR

- Source/config: client chat waits for JSON `POST /sowi-api/chat`; AI Server `/api/v1/chat` calls Ollama with `stream:false`; launcher and panel share a fixed bottom-right host.
- Runnable tests: earlier Sowi worklog records historical focused results; this change reruns current focused tests.
- Runtime wiring: `/sowi-api` rewrites to AI Server `/api/v1`; local runtime is verified only where explicitly listed below.

## SOURCE_TRACE

```text
SowiAssistant.sendMessage -> SowiAssistantApiService.chatStream -> POST /sowi-api/chat/stream
  -> proxy rewrite /api/v1/chat/stream -> sowi_chat_stream -> OllamaService.open_chat_stream(stream=True, think=False)
  -> SSE token/done/error -> append each token to one assistant message
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Incremental response expectation vs original implementation | Client awaited the full JSON body; Ollama request used `stream:false` | `DISCREPANCY_RESOLVED` | Added an additive SSE endpoint and streamed client path |

## CHANGES

- Files changed: AI Server Ollama transport, Sowi chat view and route; Study Sowi client/service/template/styles/tests; Sowi launcher PNG; server/web context leaf docs; this worklog and target tracker.
- CONTEXT_UPDATES: documented `/api/v1/chat/stream`, `open_chat_stream`, SSE failure semantics and draggable stored position in existing leaf pages; no manifest or route ownership changed.
- Context pages changed: `.agents/server-ai/apis/chat.md`, `.agents/server-ai/modules/chat.md`, `.agents/server-ai/services/ollama.md`, `.agents/server-ai/tests.md`, `.agents/web-work/study/INDEX.md`.
- Image generation: built-in `image_gen`, transparent 3D robot portrait based on both local references; generated at 1254x1254 then resampled with browser canvas to 256x256 RGBA for the 58/64px launcher. Original generated artifact remains under the skill's generated-images directory.
- Assumptions: SSE is additive; errors before response headers keep HTTP status mapping, later errors use an SSE error event; the panel follows the launcher and is kept within viewport; invalid stored position is clamped/defaulted.
- Target progress and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command / action | Result | Status |
|---|---|---|
| `cd apps/ai-server && /home/daovanhung/.local/bin/uv run python -m unittest discover -s tests -p 'test_*.py'` | 10 tests passed. | `PASS` |
| `cd apps/study-client && env PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm test -- --include='src/app/shared/sowi-assistant/*.spec.ts'` | 3 files, 14 tests passed. | `PASS` |
| `cd apps/study-client && env PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm run build -- --output-path=/tmp/study2work-sowi-stream-final` | Production build succeeded; initial bundle and component stylesheet budget warnings remain, including Sowi CSS 7.89 KB vs 4 KB. | `PASS_WITH_WARNINGS` |
| Local Ollama and Study Web proxy: `POST /api/v1/chat/stream`, `POST /sowi-api/chat/stream` | Both returned HTTP 200 with multiple `token` events and terminal `done`. | `PASS` |
| Local Chrome/Playwright at desktop and 390x844 mobile sizes | Live response text changed incrementally while stream was open; launcher drag and clamping worked, `{x:88,y:128}` restored after reload, mobile panel stayed inside viewport; no browser page errors. | `PASS` |
| `node scripts/generate-agent-context-map.mjs --check` | `CONTEXT_MAPS_OK (9 maps)`. | `PASS` |
| `node scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID` reports target STT gaps and many `ORPHAN_SKILL_RESOURCE` entries across unrelated skill files. No unrelated registry or target rows were changed. | `BASELINE_BLOCKED` |

## HANDOFF

- Remaining blockers: none for source, focused tests, local stream or desktop/mobile interaction. Context validator still reports existing tracker sequence and orphan-skill errors; generated map check passes. Deployment is not part of this task.
- Next owner/action: none.
