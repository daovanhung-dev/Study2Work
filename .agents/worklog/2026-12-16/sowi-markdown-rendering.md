---
task_id: "2026-12-16-sowi-markdown-rendering"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Render Markdown trong chat Sowi

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Study2Work router provided in conversation | Follow repository worktree and task boundaries | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Router, read-set, worklog and evidence rules | Follow mandatory workflow | `READ` |
| `.agents/context-map.md` | Scope tree and Study Web route | Select web-work only | `READ` |
| `.agents/target.md` | Existing tracker and schema | Preserve unrelated targets; register one leaf target | `READ` |
| `.agents/worklog/README.md` | Read-set and target rules | Record task evidence correctly | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match canonical format | `READ` |
| `scripts/select-worklogs.mjs` | `--type fix --limit 3` | Select same-type worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md` | Relevant worktree-preservation and verification notes | Carry forward scoped fix workflow | `READ` |
| `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md` | Relevant target and source-evidence notes | Carry forward scoped fix workflow | `READ` |
| `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md` | Relevant context-validator baseline and preservation notes | Avoid changing unrelated context state | `READ` |
| `.agents/web-work/MAP.md` | Study Web scope route | Confirm owning app scope | `READ` |
| `.agents/web-work/study/MAP.md` | Shared component and implementation routes | Select exact Sowi source/context | `READ` |
| `.agents/web-work/study/INDEX.md` | Global Sowi assistant entry | Confirm source ownership and current chat behavior | `READ_RELEVANT` |
| `.agents/web-work/study/AGENTS.md` | Shared component source rules | Follow Study Web conventions | `READ_RELEVANT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Fix and focused verification sections | Follow routed fix workflow | `READ_RELEVANT` |
| `.agents/web-study/frontend-rules.md` | Sanitization and Angular rules | Keep rendered messages safe | `READ_RELEVANT` |
| `.agents/web-study/design.md` | Typography and content rules | Style formatted content using Study tokens | `READ_RELEVANT` |
| `.agents/web-work/study/shared-design.md` | Shared shell and responsive/accessibility review | Preserve compact widget behavior | `READ_RELEVANT` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Message rendering block | Replace literal interpolation with formatted output | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Message state and streaming append path | Preserve raw payload and live streaming | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | Message bubble typography and overflow | Style headings, lists, code, links and tables | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Chat rendering and streaming tests | Add message and stream regressions | `READ` |
| `apps/study-client/package.json` | Runtime dependencies and scripts | Add a Markdown parser dependency | `READ` |
| `apps/study-client/package-lock.json` | Lockfile dependency state | Keep npm dependency state consistent | `READ` |
| `apps/study-client/angular.json` | Study Web test target | Use the supported focused test command | `READ` |
| `scripts/generate-agent-context-map.mjs` | `--check` generated context maps | Ensure the Study Web leaf update does not stale routing maps | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | Repository context validation | Record existing validator baseline after context update | `CHECKED_BY_TOOL` |
| `.agents/context-manifest.json` | Tool input only | Check generated map consistency without editing routing | `CHECKED_BY_TOOL` |
| `https://marked.js.org/using_advanced` | Marked output-sanitization guidance | Avoid treating parser HTML as trusted | `READ` |
| `https://angular.dev/best-practices/security` | Angular HTML/URL binding sanitization | Use the framework sanitizer without bypass | `READ` |
| `/home/daovanhung/.codex/memories/MEMORY.md` | Study2Work map-first and narrow-read preference | Keep the implementation read-set scoped | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-markdown.pipe.ts` | Markdown parsing and lazy module loading | Render formatted content without increasing the initial bundle with the parser | `UPDATED` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-markdown.pipe.spec.ts` | Markdown syntax and empty input coverage | Verify parser output | `UPDATED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Render safe Markdown in both Sowi chat directions | Render raw Markdown as sanitized HTML without changing chat payloads or SSE | Unit/component tests cover formatting, uppercase, stream updates and hostile HTML; build and desktop/mobile browser checks pass |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-16/fix-admin-pending-course-visibility.md`: preserve unrelated worktree changes and state runtime evidence precisely.
  - `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`: use one independently verifiable target and source-backed fix scope.
  - `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md`: context validator has unrelated existing failures; do not claim it passes or repair unrelated entries.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: messages from both the user and Sowi render Markdown emphasis, heading sizes, lists, quotes, links, tables and code while preserving Unicode and uppercase as authored.
- Requirement: streaming remains incremental and the raw message content remains the value sent to the chat API.
- Canonical contract/approved DD: this is a Study Web presentation-only change; no API payload or server contract changes.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Render safe Markdown in both Sowi chat directions | `0% → 100%` | 17 focused tests pass; `npm run build` passes with Marked in a lazy chunk; mocked-SSE browser verification passed at 1440×900 and 390×844; Angular sanitization and raw request content verified. |

Completed target row 21 was removed from `.agents/target.md` after recording this evidence; unrelated rows were preserved.

## CURRENT_BEHAVIOR

- Source/config: `sowi-assistant.html` previously interpolated `message.content` inside a paragraph, so Markdown markers displayed literally. Both user and assistant content now pass through a pure Markdown pipe; the parser is lazy-loaded, and Angular sanitizes the resulting `[innerHTML]`. The message model and API payload continue to use raw `content`; `sendMessage()` still appends streamed chunks to that value.
- Runnable tests: Study Client uses the configured Angular/Vitest target; focused Sowi component tests are present.
- Runtime wiring: the shared widget is mounted by Study Web. Browser checks used an intercepted SSE response to verify rendering; live AI Server/Ollama runtime was not needed or claimed for this UI-only task.

## SOURCE_TRACE

```text
SowiAssistant.sendMessage -> append raw SSE chunks to SowiChatMessage.content -> template Markdown pipe -> Angular [innerHTML] sanitizer -> message bubble DOM
User textarea -> raw SowiChatMessage.content -> same display pipe -> existing chat payload unchanged
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Expected formatted chat vs current rendering | Current template interpolates text; screenshot displays `###`, `**` and `*` literally | `DISCREPANCY` | Add Markdown rendering at the UI boundary for both roles |

## CHANGES

- Files changed: added `sowi-markdown.pipe.ts` and its spec; updated Sowi component imports, message template, scoped Markdown styles, component tests, `package.json`, and `package-lock.json`.
- CONTEXT_UPDATES: updated the existing global Sowi row in Study Web INDEX to describe safe Markdown rendering.
- Context pages changed: `.agents/web-work/study/INDEX.md`.
- Assumptions: Markdown heading levels provide relative larger/smaller text; uppercase is preserved verbatim; arbitrary CSS styling is not introduced. `marked` output is treated as untrusted and no Angular sanitizer bypass is used.
- Target progress and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command / action | Result | Status |
|---|---|---|
| `env PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm test -- --include='src/app/shared/sowi-assistant/*.spec.ts'` (`apps/study-client`) | 4 files passed; 17 tests passed, including formatting, both message roles, stream updates and hostile HTML. | `PASS` |
| `env PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm run build -- --output-path=/tmp/study2work-sowi-markdown-final` (`apps/study-client`) | Build succeeded; Marked is a 58.79 kB lazy chunk. Existing initial-bundle and stylesheet budget warnings remain; Sowi CSS is 8.96 kB under its 9 kB error limit. | `PASS_WITH_WARNINGS` |
| Local Chrome with intercepted `POST /sowi-api/chat/stream`, desktop 1440x900 and mobile 390x844 | Both user and assistant Markdown rendered with headings (16.38px vs 14px body), bold, italic and preserved uppercase; panels stayed inside viewport; no page errors. Screenshots: `/tmp/sowi-markdown-desktop.png`, `/tmp/sowi-markdown-mobile-final.png`. | `PASS` |
| `env PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm audit --omit=dev --json` | 0 production dependency vulnerabilities. | `PASS` |
| `env PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm audit --json` | 6 vulnerabilities remain in development tooling (`@angular/build`, `@angular/cli`, `css-what`, `semver`, `vite`, `ws`); `marked` is not listed. | `EXISTING_DEV_DEPENDENCY_FINDING` |
| `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/generate-agent-context-map.mjs --check` | `CONTEXT_MAPS_OK (9 maps)`. | `PASS` |
| `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/validate-agent-context.mjs` | After removing this task's target, `AGENT_CONTEXT_INVALID` remains due existing non-sequential tracker IDs and unrelated `ORPHAN_SKILL_RESOURCE` entries. | `BASELINE_BLOCKED` |
| `git diff --check` | No whitespace errors. | `PASS` |

## HANDOFF

- Remaining blockers: none for the Sowi formatting change. Full context validation and development dependency audit still report unrelated repository findings recorded above.
- Next owner/action: none.
