# Study2Work agent context router

`.agents/context-map.md` là tree map bắt buộc trước mọi lựa chọn scope. Agent
đọc map chung, chọn đúng scope, rồi đọc đúng map con và các trang lá được route.
Không nạp toàn bộ manifest, tất cả scope, hoặc index dài cho task cục bộ.

## Load flow

```text
AGENTS.md
→ .agents/AGENTS.md
→ .agents/context-map.md
→ classify task type and select project scope(s)
→ create worklog with READ_PLAN and LEAF_TARGET_PLAN
→ run worklog selector and review only selected same-type logs
→ read MAP.md for each selected scope
→ add only route-selected leaf pages to READ_PLAN, then read exact source/tests/contracts
```

- Task type (`coding`, `fix`, `docs`, `test`, `review`) determines the workflow;
  it does not determine project ownership.
- Select scope by changed path, feature owner, and the root map's `when` rules.
  Add a second scope only for a real API/event/shared-contract dependency.
- Read a scope `AGENTS.md`, `INDEX.md`, skill, workflow, or project page only
  when the selected map route calls for it. For large pages, search the exact
  screen/API/module identifier and read only its matching section.
- `.agents/context-manifest.json` is generator/validator input. Ordinary tasks
  use the generated maps and do not load the manifest into model context.
- For a general project-context handoff without a named feature, read the root
  map and relevant scope-map overviews; do not inspect app source without a
  concrete task dependency.

## Scope map registry

| Scope | Map |
|---|---|
| `server-study` | `server-study/MAP.md` |
| `server-work` | `server-work/MAP.md` |
| `server-ai` | `server-ai/MAP.md` |
| `web-work` | `web-work/MAP.md`, then `web-work/study/MAP.md` or `web-work/work-web/MAP.md` |
| `mobile-work` | `mobile-work/MAP.md` |
| `db-admin` | `db-admin/MAP.md` (`NOT_FOUND` in this checkout) |

Cross-scope/global ownership pages are routed through `.agents/project/INDEX.md`;
open them only when the selected task crosses a real boundary.

## Read-set and worklog

- Before opening or searching any file content, add its exact path, needed
  section/query, and task-specific reason to the worklog `READ_PLAN`.
- Bootstrap reads: `.agents/AGENTS.md`, `.agents/context-map.md`,
  `.agents/target.md`, worklog README/template, and the selector. Add the
  selected scope maps only after the root map chooses them. Do not read
  `.agents/project/INDEX.md` for a local task.
- Run `scripts/select-worklogs.mjs --type <primary_task_type> --limit 3`;
  record its exact paths before opening those worklogs. Match the primary type
  exactly and record any shortage.
- `.agents/target.md` is the only live target tracker and has exactly three
  columns. Worklog holds the leaf plan and evidence, not a second progress list.
- Keep communication quiet unless the user asks for a response, a blocker
  needs clarification, or a higher-level instruction requires a message.

## Evidence and safety

- Keep expected behavior separate from current behavior. Prefer current source,
  runnable tests, and executable configuration over documentation; record
  `DISCREPANCY`, `UNWIRED`, `NOT_FOUND`, or `DECLARED_NOT_RUNNABLE` explicitly.
- Do not invent APIs, fields, tables, validation, services, business codes, or
  HTTP behavior. Trace callers, side effects, responses, and relevant tests
  before changing runtime behavior. Preserve unrelated worktree changes.
- Reviews are read-only. Do not mix architecture or conventions across server
  scopes. Source presence alone does not prove runtime wiring or deployment.

## Context maintenance

- Update the manifest routes and canonical leaf pages when ownership, contracts,
  or source-backed context changes. Keep detailed facts in leaf pages, not in
  routing maps.
- Regenerate maps with
  `deno run --allow-read --allow-write scripts/generate-agent-context-map.mjs --write`.
- Check generated maps with
  `deno run --allow-read scripts/generate-agent-context-map.mjs --check` and run
  `scripts/validate-agent-context.mjs` (Node is canonical; Deno may be used when
  Node is unavailable).
