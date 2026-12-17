---
task_id: "2026-12-16-sowi-assistant"
date: "2026-12-16"
primary_task_type: "coding"
secondary_task_types: []
project_scopes: [web-work, server-ai]
cross_scope_dependencies: [Study Web -> AI Server local proxy, AI Server -> sandboxed code runner]
status: "IN_PROGRESS"
---

# Worklog: Sowi Assistant cho Study Web

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Root instructions supplied in the user message | Follow Study2Work task workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Load flow, read-set, worklog and evidence rules | Required router bootstrap | `READ` |
| `.agents/context-map.md` | Scope tree and cross-scope contract tree | Confirm selected Study Web and AI Server scopes | `READ` |
| `.agents/target.md` | Full current target table and diff | Preserve concurrent tracker edits before adding task rows | `READ` |
| `.agents/worklog/README.md` | Read-set, preflight, target rules | Follow worklog and tracker workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections | Follow canonical worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | CLI and selection behavior | Run same-type coding worklog preflight | `READ` |
| `.agents/web-work/MAP.md` | Web scope overview | Confirm Study Web child route | `READ` |
| `.agents/web-work/study/MAP.md` | Study Web routes | Select exact UI context and rules | `READ` |
| `.agents/server-ai/MAP.md` | AI Server routes | Select Ollama/chat/runner context | `READ` |
| `.agents/worklog/2026-12-16/add-me05-video-playback.md` | Selected coding history | Carry forward applicable Study Web patterns or boundaries | `READ` |
| `.agents/worklog/2026-12-15/mentor-course-create-form.md` | Selected coding history | Carry forward applicable Study Web patterns or boundaries | `READ` |
| `.agents/web-work/study/AGENTS.md` | Shared component and source-layer rules | Follow scoped rules for app-root/shared UI edits | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Coding workflow sections | Follow implementation and local verification sequence | `READ` |
| `.agents/web-work/study/INDEX.md` | Shared shell/app-root/component entries | Confirm current source ownership and routed guidance | `READ` |
| `.agents/web-study/design.md` | Shared UI, accessibility and responsive rules | Match Study design constraints | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular shared UI and client data flow rules | Match Study source conventions | `READ` |
| `.agents/web-work/study/shared-design.md` | Shared web visual tokens | Reuse existing Study visual language | `READ` |
| `.agents/server-ai/AGENTS.md` | API/service source edit rules | Apply exact AI Server layer conventions | `READ` |
| `.agents/server-ai/apis/chat.md` | Existing prompt/chat endpoint | Preserve compatibility and add multi-turn call based on source | `READ` |
| `.agents/server-ai/modules/chat.md` | Existing chat business logic | Trace multi-turn Ollama call and errors | `READ` |
| `.agents/server-ai/services/ollama.md` | Ollama transport contract/defaults | Configure requested model and verify chat transport | `READ` |
| `.agents/server-ai/architecture.md` | Runtime composition and local service wiring | Place local execution integration without copied-core changes | `READ` |
| `.agents/project/workflows.md` | Coding workflow only | Follow cross-scope implementation rules | `READ` |
| `apps/study-client/src/app/app.ts`, `app.html`, `app.css`, `app.routes.ts`, `app.config.ts`, `app.routes.spec.ts` | Root composition, providers, route graph and route tests | Mount one shared role-aware assistant without changing routes | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts`, `student/student.route.ts`, `mentor/mentor.route.ts`, `admin/admin.routes.ts` | Role route paths, login and error routes | Define accurate widget availability by current URL | `READ` |
| `apps/study-client/src/app/layouts/guest/guest-layout.ts`, `student/student-layout.ts`, `mentor/mentor-layout.ts`, `admin/admin-layout.ts`, `shared/shared-layout.ts`, `system/system-layout.ts` | Content, login, auth and error shell states | Confirm route-based visibility and no shell-specific injection needed | `READ` |
| `apps/study-client/src/app/layouts/guest/guest-layout.html`, `student/student-layout.html`, `mentor/mentor-layout.html`, `admin/admin-layout.html`, `shared/shared-layout.html`, `system/system-layout.html` | Authenticated content, login form and error templates | Confirm where each route shows content versus login/error | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts`, `student-public-frame.ts`, `admin-screen-surface.ts` | Current shared UI integration patterns | Check reuse/overlap before adding a global widget | `READ` |
| `apps/study-client/src/app/core/auth/student-session.service.ts`, `mentor-session.service.ts`, `admin-session.service.ts` | `isAuthenticated` signal definitions | Use existing role sessions to hide the widget on login shells | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Existing Angular HTTP client pattern | Keep Sowi API isolated from Study API descriptors/auth semantics | `READ` |
| `apps/study-client/src/study-design-system.css`, `styles.css` | Canonical tokens and global style imports | Use existing semantic tokens for widget styling | `READ` |
| `apps/study-client/package.json`, `angular.json`, `proxy.conf.json` | Dependencies, public assets, local proxy | Add editor deps and AI proxy prefix | `READ` |
| `apps/study-client/src/app/layouts/guest/guest-layout.html`, `student/student-layout.html`, `mentor/mentor-layout.html`, `admin/admin-layout.html`, `shared/shared-layout.html`, `system/system-layout.html` | Exact query: `@if`, login forms, and routed outlets | Confirm role shell content versus login and system states | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app` and `apps/ai-server/app` | Exact query: `Sowi|sowi-bot|CodeMirror|Judge0|Piston` | Reconfirm there is no existing assistant/editor/runner implementation | `CHECKED_BY_TOOL` |
| `apps/ai-server/.env.local`, `.env.local.example`, and `judge0.conf.example` | `git check-ignore -v` only | Keep generated credentials ignored and use a trackable config example | `CHECKED_BY_TOOL` |
| `apps/ai-server/app/main.py`, `app/api/v1.py`, `app/module/chat/model.py`, `chat.py`, `view.py`, `app/service/ai/ollama_service.py` | Router, request/response and transport source | Trace and implement compatible chat plus execution proxy | `READ` |
| `apps/ai-server/.env.example`, `README.md`, `pyproject.toml` | Local configuration and startup | Set qwen model and document integrated local services | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.models.spec.ts`, `sowi-assistant-api.service.spec.ts` | New role-resolution and HTTP client tests | Verify role restrictions and local proxy request shapes | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | New component role and mode visibility test | Verify Guest chat and authenticated role affordances render correctly | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts`, `sowi-assistant.models.ts` | Cross-role AI transport and wire types | Keep non-Study API client outside presentation-only `shared/` | `READ` |
| `apps/ai-server/tests/test_sowi.py` | New AI API contract tests | Verify Sowi chat, safe failure mapping, runner proxy and old endpoint compatibility | `READ` |
| `apps/ai-server/docker-compose.yml`, `judge0.conf.example`, `scripts/ensure-local-config.py`, `scripts/start-local.sh` | New local runner stack and bootstrap files | Validate Compose configuration and run integrated local AI/Judge0 runner flow | `CHECKED_BY_TOOL` |
| `apps/ai-server/.env.local` | Generated ignored config; inspect metadata only, never print secret values | Start authenticated local Judge0 and inject its token into AI Server | `CHECKED_BY_TOOL` |
| `/tmp/study2work-judge0-pull.log` | Prior detached pull output | Previous quiet pull was canceled before producing diagnostics | `SKIPPED` |
| `/tmp/sowi-judge0-docker-pull.log` | Recent Judge0 image pull status only | Monitor local image download without printing generated credentials | `CHECKED_BY_TOOL` |
| `.agents/server-ai/INDEX.md` | API/runtime source map entries | Register the new code-runner endpoint in AI Server context | `READ` |
| `.agents/server-ai/architecture.md`, `.agents/server-ai/apis/chat.md`, `.agents/server-ai/MAP.md` | Existing local runtime and chat route descriptions | Keep canonical AI Server pages aligned with the new chat and Judge0 paths | `READ` |
| `.agents/server-ai/apis/code-runner.md` | New `POST /api/v1/code/run` request, response, errors and local runner | Document the new sandbox contract in the routed context | `READ` |
| `.agents/context-manifest.json` | Only the `server-ai` routes and page registrations | Register the code-runner leaf without loading unrelated scopes | `READ` |
| `.agents/server-ai/AGENTS.md`, `.agents/server-ai/modules/chat.md`, `.agents/server-ai/services/ollama.md`, `.agents/server-ai/tests.md` | Runtime/test status, Sowi orchestration, model defaults and test command | Keep AI Server source maps accurate after implementation | `READ` |
| `.agents/web-work/study/INDEX.md` | App-root/shared UI source map entry | Record the new global assistant component and local proxy wiring | `READ` |
| `apps/study-client/gui/architech.md` | Root source tree and app-root/shared/core ownership sections | Document the global Sowi integration at the current source architecture boundary | `READ` |
| `apps/ai-server/` top-level Docker/Compose filename inventory | `rg --files` names only | Confirm no existing AI Server compose file conflicts with the proposed local runner compose | `CHECKED_BY_TOOL` |
| `apps/ai-server/docker-compose.yml` | Proposed new local Judge0 composition; no current file exists | Add isolated local runner and required dependencies | `NOT_FOUND` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sowi floating assistant | Add one shared role-aware floating assistant UI | Chat visible on Guest/Student/Mentor/Admin content routes; IDE visible on Student/Mentor only |
| AI chat integration | Configure local Ollama model and connect Study Web to AI Server chat | Multi-turn local Qwen response through the Study Web proxy; old chat endpoint remains compatible |
| Sowi IDE | Add C/C++/Python editor and sandboxed execution endpoint/service | Each language returns stdout/errors through the AI Server without host-process execution |
| Local handoff | Document local start/configuration and verify integrated flow | App, AI API, Ollama and runner connectivity recorded with actual results |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/sowi-assistant.md` (current task log; initial preflight reviewed)
    - carry_forward: Approved role scope, local-only runtime and sandbox decisions recorded above.
  - path: `.agents/worklog/2026-12-16/add-me05-video-playback.md`
    - carry_forward: Reuse shared Study tokens and keep browser/runtime verification separate from build evidence.
  - path: `.agents/worklog/2026-12-15/mentor-course-create-form.md`
    - carry_forward: Preserve Study form/layout conventions and existing API payload behavior; focused tests are allowed only because the approved plan includes verification.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Shared floating Chat for all role content routes; Student/Mentor additionally receive IDE for C, C++ and Python; local AI uses `qwen3.5:2b-q4_K_M`.
- Approved defaults: local dev only; Chat opens first for all roles; hide login/error routes; Student and Mentor share the same languages; no chat/project persistence or course-data retrieval; code reaches Sowi only on explicit user action.
- Runner: self-hosted sandbox through Docker, using Judge0 as the v1 runner.

## IMPLEMENTATION_PLAN

- Study FE scope: shared app-root assistant; no existing screen ID or DD. New local AI calls are `POST /api/v1/chat` and `POST /api/v1/code/run`; `POST /api/v1/chat_log_ai` stays supported.
- Guest routes `/courses/**` and `/resources/**` get Chat when no authenticated role session exists. Student, Mentor and Admin get Chat only when the matching current session is authenticated; Student/Mentor also get IDE. Shared auth/system routes stay hidden.
- Keep the widget in one global app-root component under `src/app/shared/sowi-assistant/`; put its cross-role API client and models in `src/app/core/http/`. Do not alter role layouts or route graph. Use the provided Sowi assets from `public/sowi-bot/`.
- Add CodeMirror 6 with C/C++ and Python language support. Editor and chat state stay in memory. The current code buffer is sent to Chat only after the user activates the explicit “Gửi mã này cho Sowi” action.
- AI Server prepends a fixed Sowi system prompt, calls existing Ollama chat transport, and maps unavailable/timeout/upstream errors to safe HTTP errors. Configure exact model `qwen3.5:2b-q4_K_M` as the default and in the local example.
- AI Server code-run proxy accepts only `c`, `cpp`, `python`; it resolves their IDs from the local Judge0 language list and submits synchronously to Judge0. The Docker runner binds to loopback, requires a generated token, disables user network access and callbacks, and applies small fixed CPU, wall-time, memory, process, queue, and output limits.
- Add a local bootstrap script that creates ignored random secrets when missing, starts the isolated Judge0 Compose stack, verifies Ollama/model and Judge0 readiness, then runs AI Server on `127.0.0.1:3000`. Study Web's dev proxy maps `/sowi-api/*` to AI Server `/api/v1/*`.
- Verification: focused Angular component/API tests, AI API tests with mocked Ollama/Judge0 where runnable, production Angular build, local AI chat and C/C++/Python smoke submissions through the actual Compose runner, and role route browser checks where the local browser is available. No deploy or production changes.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sowi float button theo vai trò Study Web | `0% → 100%` | App-root mount, route/session role resolver and focused Angular role/mode tests pass (9 total). |
| Kết nối chat Sowi với Ollama Qwen local | `0% → 100%` | Requested local model exists; a real Qwen response returned HTTP 200 through `/sowi-api/chat`; existing `chat_log_ai` compatibility is covered by six passing AI tests. |
| IDE C/C++/Python với runner sandbox local | `0% → 85%` | Editor, request validation and Judge0 service/Compose are source-wired; Compose config passes. Runtime submissions are blocked by insufficient local disk for the pinned image. |
| Xác minh luồng Sowi local end-to-end | `0% → 60%` | Model, AI API, Study dev proxy and static Sowi asset are verified. Runner startup/submissions and browser visual review remain pending. |

## CURRENT_BEHAVIOR

- Source/config: The current source now includes the shared Sowi assistant, CodeMirror IDE, AI chat route, code-run proxy and local Judge0 Compose/bootstrap.
- Runtime: Ollama reports the requested model and returned a real response through the Study Web proxy. Judge0's image is not installed; the pinned image manifest is 3,297,236,526 compressed bytes and only 3.7 GB remained free, so its pull was stopped before the root filesystem filled.
- Tests: Six AI Server tests and nine focused Study Web tests pass; production Angular build succeeds with configured bundle/style budget warnings.

## SOURCE_TRACE

```text
Study Web app root -> shared Sowi component -> local proxy -> AI Server chat -> Ollama
Study Web IDE -> local proxy -> AI Server execution endpoint -> isolated Judge0 runner
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| AI env example | Prior source read showed base URL without an `http://` scheme; service fallback includes one. | `DISCREPANCY` | Correct example and keep service default valid. |
| Project dependency snapshot | Prior project page says Mentor routes are absent, while current app source has a Mentor route group. | `CONTEXT_STALE` | Use current router/layout source. |
| Existing worktree | Tracker, worklogs, Sowi assets and reports already have local changes/untracked state. | `PRESERVED` | Do not overwrite or stage unrelated work. |
| Judge0 runtime | `docker compose config` passes, but the pinned image is 3.30 GB compressed and unpacking needs more than the current 3.7 GB free disk. The pull was stopped before the filesystem filled. | `ENVIRONMENT_BLOCKED` | IDE source and local startup are configured, but actual C/C++/Python execution is not runtime-verified in this environment. |

## CHANGES

- Files changed: app-root mount; role-aware Sowi UI, editor and API transport; AI Server chat and code-run APIs; Ollama default/configuration; Judge0 local Compose/bootstrap; Sowi tests; local setup docs.
- CONTEXT_UPDATES: Registered the Judge0 endpoint leaf in `context-manifest.json` and regenerated maps.
- Context pages changed: server-ai API/runtime/model/test pages, Study Web source index and GUI architecture page.
- Assumptions: Current untracked Sowi images are user assets; preserve their bytes and reference them in the UI.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `ng test --include=src/app/shared/sowi-assistant/*.spec.ts --watch=false` | 3 files, 9 tests passed | `PASS` |
| `ng build --output-path=/tmp/study2work-sowi-build` | Production build emitted; initial bundle 711.46 kB with configured budget warnings | `PASS_WITH_WARNINGS` |
| `uv run python -m unittest discover -s tests -p 'test_*.py'` | 6 AI Server tests passed | `PASS` |
| `docker compose -f apps/ai-server/docker-compose.yml config -q` | Compose configuration valid | `PASS` |
| `curl ... http://127.0.0.1:4200/sowi-api/chat` | Real Qwen response via Study dev proxy, HTTP 200 in 16.55 s | `PASS` |
| Ollama `/api/tags` | `qwen3.5:2b-q4_K_M` present | `PASS` |
| `docker manifest inspect judge0/judge0:1.13.1` | Pinned image layers total 3,297,236,526 compressed bytes; local pull stopped with 3.7 GB disk free to avoid filling the root filesystem | `BLOCKED_ENVIRONMENT` |
| `scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID`; existing orphan skill-resource entries and source drift include modified AI Server paths; no code-runner leaf error | `BASELINE_FINDINGS` |
| Browser visual check | CUA environment has no available browser; no visual claim | `UNVERIFIED` |

## HANDOFF

- Remaining blockers: Judge0 needs more local disk before its image can be pulled and unpacked; browser visual review is unavailable in this session.
- Next owner/action: After freeing several GB, run `cd apps/ai-server && ./scripts/start-local.sh`, then smoke-test C, C++ and Python. Sowi Chat and role-aware widget targets are complete and removed from `.agents/target.md`; IDE/runtime targets remain tracked below 100%.
