---
task_id: "2026-12-14-load-study-project-context"
date: "2026-12-14"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["server-study", "web-work"]
cross_scope_dependencies: ["Study client and server API/context boundary, as listed in the project context map"]
status: "VERIFIED"
---

# Worklog: Load Study project context

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Global context index, scope registry, required flow | Required router bootstrap | `READ` |
| `.agents/context-map.md` | Canonical flow, Study server and Study Web trees | Route to the registered Study context pages | `READ` |
| `.agents/context-manifest.json` | Study server and Study web-work subcontext registry entries | Verify registered pages and workflows | `CHECKED_BY_TOOL` |
| `.agents/project/agent-control.md` | Target, read-set, worklog and communication rules | Required all-scope process rules | `READ` |
| `.agents/target.md` | Current three-column target table | Required target tracking | `READ` |
| `.agents/worklog/README.md` | Worklog contract and preflight | Required worklog format and selector workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Required worklog format | `READ` |
| `scripts/select-worklogs.mjs` | Selector operation only | Select prior worklogs matching `docs` | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-14/load-study-project-context.md` | This task's plan and evidence | Maintain task record | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-load-project-context.md` | Relevant carry-forward context | Required docs-type preflight | `READ` |
| `.agents/worklog/2026-12-09/load-study-context.md` | Relevant carry-forward context | Required docs-type preflight | `READ` |
| `.agents/worklog/2026-12-07/load-study-context.md` | Relevant carry-forward context | Required docs-type preflight | `READ` |
| `.agents/project/INDEX.md` | Cross-scope context entry | Navigate Study client/server shared boundaries | `READ` |
| `.agents/project/architecture.md` | App ownership/deployable boundaries | Understand Study project shape | `READ` |
| `.agents/project/contracts.md` | Study contract entries only | Understand client/server boundary if registered | `READ` |
| `.agents/project/dependencies.md` | Study-related dependencies only | Understand scope connections | `READ` |
| `.agents/project/source-status.md` | Study discrepancy/status entries only | Check current project-level discrepancy notes | `READ` |
| `.agents/server-study/AGENTS.md` | Scope rules and required entry | Load Study server scope | `READ` |
| `.agents/server-study/INDEX.md` | Page graph | Select server overview pages | `READ` |
| `.agents/server-study/architecture.md` | Current server architecture summary | Load server context | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Route status and source links | Load route-level server context | `READ` |
| `.agents/server-study/core/runtime.md` | Runtime/wiring summary | Load server runtime context | `READ` |
| `.agents/server-study/core/database-security.md` | Database/security primitive boundaries | Load core DB/security context | `READ` |
| `.agents/server-study/database.md` | Database summary and status | Load server persistence context | `READ` |
| `.agents/server-study/modules/README.md` | Module map | Load server module map | `READ` |
| `.agents/server-study/services/ai.md` | Service boundary and wiring | Load Study AI service boundary | `READ` |
| `.agents/server-study/tests.md` | Verified test status | Load server verification context | `READ` |
| `.agents/server-study/workflows/README.md` | Workflow registry | Load server workflow context | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules and required entry | Load Study client scope | `READ` |
| `.agents/web-work/INDEX.md` | Parent scope page graph | Locate Study web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study subcontext rules and required pages | Load Study Web scope | `READ` |
| `.agents/web-work/study/INDEX.md` | Overview and current source status sections | Load Study Web context and current status | `READ` |
| `.agents/web-study/design.md` | Design and interaction guidance | Load Study Web product context | `READ` |
| `.agents/web-study/frontend-rules.md` | Study Web layer and route rules | Load Study Web implementation context | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Workflow summary | Load Study Web implementation workflow | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Nạp context Study Web và server | Đọc các context page đã đăng ký cho hai scope Study | Worklog records page graph, current statuses, scope boundary, and useful carry-forward facts |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/2026-12-12-load-project-context.md`
    - carry_forward: Newest context-load record; includes source checks dated 2026-12-12 and documents Study Web -> Study Server via relative `/api/v1` and local proxy. It reports current Study server routes #99–#105 and multiple older context pages as stale; context validation was already invalid at baseline.
  - path: `.agents/worklog/2026-12-09/load-study-context.md`
    - carry_forward: Earlier source check reported Study server routes #01–#98, #101, #104 and #105, with #99/#100/#102/#103 absent; this conflicts with the newer 2026-12-12 source check and is superseded for current route status.
  - path: `.agents/worklog/2026-12-07/load-study-context.md`
    - carry_forward: Study spans Web and server; prior notes mark OpenAPI `NOT_FOUND`, Study-to-Work events `DECLARED_NOT_RUNNABLE`, and live browser/API/DB/deployment behavior unverified. These are dated context, not fresh runtime evidence.
- shortage: `none; 308 available, 3 selected`

## EXPECTED_BEHAVIOR

- Requirement: Load the registered Study project context for future collaboration.
- Canonical contract/approved DD: Not applicable to this context-loading request; follow the registered context map and manifest.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Nạp context Study Web và server | `0% → 0%` | Initial target; registered scope pages and cross-scope map selected |
| Nạp context Study Web và server | `0% → removed` | Read registered project, Web Study and Study Server context pages; recorded statuses, boundary and page discrepancies below. Removed the completed target row. |

## CURRENT_BEHAVIOR

- Loaded scope: Study Web is `apps/study-client/` under `web-work/study`; Study Server is `apps/study-server/` under `server-study`. Manifest status is `VERIFIED_WITH_UNWIRED_COMPONENTS` for Study Web and `SOURCE_BACKED` for Study Server.
- Study Web: Angular 22 standalone SPA with Shared, Guest, Student, Mentor and Admin route groups. Screen-level callers/gates vary. The shared API catalog/transport and `/api/v1` dev proxy form the Web-to-Server boundary; local server target is `127.0.0.1:3003`. Production API origin/routing and authenticated browser behavior need task-specific recheck. Design guidance is an intended target; Admin follows root `DESIGN.md`. Approved 2026-12-13 visual exception covers ST01–ST13 only.
- Study Server: FastAPI composition with synchronous SQLAlchemy sessions, actor-scoped API modules and shared auth/response helpers. DB query helper does not commit; the caller owns transaction boundaries. Local PostgreSQL is configured from `DB_*`; transaction-local schema search path is set for PostgreSQL. `study.sql` is a local bootstrap artifact, not evidence it was applied.
- Database status: `database.md` records local `study2work` migration state through `20261214_02` and disposable PostgreSQL migration checks on 2026-12-14. This is local-only evidence; production schema/migration state is not verified.
- Verification recorded in pages: Study Web 115 spec files / 579 tests and production build passed; Study Server 1,674 passed on 2026-12-14 with one upstream warning. These results were read from context pages, not run in this task. Authenticated browser, production API routing and object storage remain unverified.
- Cross-scope contract: Study OpenAPI remains a placeholder (`NOT_FOUND`). Study→Work event schemas exist but Work consumer is absent (`DECLARED_NOT_RUNNABLE`). Ollama adapter exists, but no verified Study runtime caller is recorded.
- Future routing: For Study screen coding/fix/test/demo, follow `study-web-screen-coding` and read the exact screen package/source/API; for API DD, use `createDD-markdown` with Study's Markdown-folder/no-ZIP deliverable rule. For named screen UTC or explicit source review, use registered `utc-screen` or `reviewcode-screen` plus its required workflow/skill.
- Runnable tests: Not run; current recorded counts above are dated context evidence only.
- Runtime wiring: Context pages describe current callers but explicitly require checking current source and contracts before feature claims.

## SOURCE_TRACE

```text
user request -> .agents/context-map.md + context-manifest.json
             -> project ownership/contracts/dependencies
             -> web-work -> study-web subcontext and design/frontend/workflow pages
             -> server-study entry/index -> architecture/routes/runtime/DB/modules/tests/workflow pages
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Study Server route inventory differs by page | `architecture.md` stops at #98; `AGENTS.md` and `declared-routes.md` say #01–#106; newer `core/runtime.md` says #01–#117, and `tests.md` records the 2026-12-14 1,674-test suite. | `DISCREPANCY` | Use current source for any API task; do not rely on the stale route-range summaries. |
| Study Web design overview has older runtime claims | `web-study/design.md` retains older route/session gaps; `web-work/study/AGENTS.md` and `INDEX.md` contain newer source-backed route/caller updates, including 2026-12-14 Admin QA. | `DISCREPANCY` | Treat design as intended visual guidance and route behavior as screen-specific; check exact current source before changes. |
| Deployment evidence is time/scenario-bound | Project architecture and 2026-12-11 notes report HTTP deployment checks; the 2026-12-14 Web index says current image smoke did not verify API-origin routing, TLS or authenticated browser QA. | `UNVERIFIED` | Do not infer current production routing or authenticated behavior from older HTTP smoke notes. |
| Project source-status page predates current Study pages | It identifies an October 2026 snapshot and older route/test totals; newer Study pages record 2026-12-14 test and migration results. | `CONTEXT_STALE` | Prefer the newest scope evidence for orientation, then inspect source for concrete implementation work. |

## CHANGES

- Files changed: `.agents/worklog/2026-12-14/load-study-project-context.md` and `.agents/target.md` (temporary target row added and removed at completion).
- CONTEXT_UPDATES: None; no context pages or registry changed.
- Context pages changed: None.
- Assumptions: “Study project” means registered Study Web plus Study server context.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type docs --limit 3` | 3 matching worklogs selected from 308 available | `VERIFIED` |
| Read registered Study project/Web/server pages and manifest entries | Confirmed the page graph, registered statuses/workflows, Web↔Server boundary, test/database notes and stale-page discrepancies above | `VERIFIED_STATIC` |
| Check `.agents/target.md` after completion | Current target table keeps its required three columns and no longer has task target 311 | `VERIFIED` |
| Study Web and Study Server test suites | Not run; context-loading request did not ask for tests | `NOT_RUN` |

## HANDOFF

- Remaining blockers: Scope overview is loaded; specific screen/API work still needs exact current source and relevant DD/contract. Registered context pages disagree on current server API range and retain older deployment/status claims.
- Next owner/action: On a concrete Study task, route to its screen/API using the registered index, then verify exact source, contract and focused tests.
