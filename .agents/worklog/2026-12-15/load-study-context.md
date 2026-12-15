---
task_id: "2026-12-15-load-study-context"
date: "2026-12-15"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web relative /api/v1 and local dev proxy to Study Server at 127.0.0.1:3003; Study OpenAPI placeholder; Study-to-Work event schemas without a consumer"]
status: "PARTIAL"
---

# Worklog: Load Study project context

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Global index, context map rule, task/read-set rules | Required project router for context loading | `READ` |
| `.agents/context-map.md` | Study server and Study Web scope trees; cross-scope notes | Identify registered Study pages and scope boundaries | `READ` |
| `.agents/context-manifest.json` | Study Web and Study Server registry entries only | Verify exact entries/pages/workflows before loading them | `CHECKED_BY_TOOL` |
| `.agents/project/agent-control.md` | Sections 1–4 | Apply worklog, target and read-set rules | `READ` |
| `.agents/target.md` | Entire three-column target table | Check active target state before updating progress | `READ` |
| `.agents/worklog/README.md` | Entire worklog contract | Follow preflight and path/status conventions | `READ` |
| `.agents/worklog/TEMPLATE.md` | Entire template | Initialize this task worklog with required sections | `READ` |
| `scripts/select-worklogs.mjs` | Selector CLI behavior | Run docs preflight and identify same-type prior logs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/load-study-context.md` | Full selected worklog body | Selector selected current task log; confirm its recorded classification/read plan | `READ` |
| `.agents/worklog/2026-12-14/load-study-project-context.md` | Full selected worklog body | Carry forward relevant Study project context from the latest same-type prior task | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-load-project-context.md` | Full selected worklog body | Carry forward relevant Study project context from the second latest same-type prior task | `READ` |
| `.agents/project/INDEX.md` | Study cross-scope entry only | Route from project context to ownership/contracts/dependencies | `READ` |
| `.agents/project/architecture.md` | Study Web/Server deployable ownership boundary | Understand the two Study app boundaries | `READ` |
| `.agents/project/contracts.md` | Study Web/Server and Study-to-Work contract entries | Capture cross-scope contract status | `READ` |
| `.agents/project/dependencies.md` | Study Web/Server and Study external dependencies | Capture registered dependency edges | `READ` |
| `.agents/project/source-status.md` | Study status/discrepancy entries | Check project-level freshness notes before relying on scope pages | `READ` |
| `.agents/server-study/AGENTS.md` | Scope rules and required context | Load Study Server scope | `READ` |
| `.agents/server-study/INDEX.md` | Page graph and current overview | Route to Study Server pages | `READ` |
| `.agents/server-study/architecture.md` | Architecture summary and status | Load server architecture context | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Route registration/status summary | Load route context and note known route-page discrepancies | `READ` |
| `.agents/server-study/core/runtime.md` | Runtime composition, wiring and transaction context | Load current server runtime boundary | `READ` |
| `.agents/server-study/core/database-security.md` | Shared DB/security primitives | Load server persistence/security boundaries | `READ` |
| `.agents/server-study/database.md` | Database/bootstrap/migration status | Load local versus production DB evidence | `READ` |
| `.agents/server-study/modules/README.md` | Module map | Load server module ownership | `READ` |
| `.agents/server-study/modules/register-account.md` | Account registration flow summary | Load registered server module context | `READ` |
| `.agents/server-study/services/ai.md` | AI service integration and caller status | Load Study AI service boundary | `READ` |
| `.agents/server-study/tests.md` | Test evidence/status | Load verified server test context without running tests | `READ` |
| `.agents/server-study/workflows/README.md` | Workflow registry | Load server workflow entrypoint | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules and Study routing | Load parent web scope needed by Study Web | `READ` |
| `.agents/web-work/INDEX.md` | Study Web parent page graph references | Route to Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study-specific rules and mandatory pages | Load Study Web subcontext | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web route, wiring and current status summary | Load current Study Web overview | `READ` |
| `.agents/web-study/design.md` | Study Web visual/interaction guidance and freshness notes | Load product-facing Study Web design context | `READ` |
| `.agents/web-work/study/shared-design.md` | Shared SH-01–SH-07 design guidance | Load Shared screen context registered for Study Web | `READ` |
| `DESIGN.md` | Shared/Admin palette and component authority sections only | Shared guide points to the repository design map as its visual authority | `READ` |
| `.agents/web-study/frontend-rules.md` | Study Web screen groups, routing and layer rules | Load Study Web implementation boundaries | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Registered Study screen workflow summary | Know the workflow selected for future Study screen work | `READ` |
| `apps/study-client/gui/architech.md` | Study Angular scaffold architecture summary only | Parent Web router directs Study Web architecture tasks to this page | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Đọc worklog docs liên quan đến Study | Chạy selector và đọc tối đa ba worklog docs được chọn | Selector output, exact selected paths in read plan, carry-forward facts or shortage recorded |
| Nạp context Study Web đã đăng ký | Đọc entry/index và các page Study Web bắt buộc được manifest wire | Study Web boundaries, current status and registered workflow captured in worklog |
| Nạp context Study Server đã đăng ký | Đọc entry/index và các page Study Server bắt buộc được manifest wire | Study Server boundaries, current status and registered workflow captured in worklog |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- selection: `available: 309`, `selected: 3`, `status: READY`
- current log path was among selected paths and reviewed; two historical logs were reviewed.
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/load-study-context.md`
    - carry_forward: Selector included the active worklog itself; its classification, scope and read-plan entries were reviewed.
  - path: `.agents/worklog/2026-12-14/load-study-project-context.md`
    - carry_forward: A prior comprehensive Study load covered Study Web under `web-work/study` and Study Server under `server-study`; it recorded Web status `VERIFIED_WITH_UNWIRED_COMPONENTS`, Server status `SOURCE_BACKED`, and the API boundary through shared catalog/transport and local `/api/v1` proxy. It recorded Web 115 spec files / 579 tests and Server 1,674 tests from page evidence only, plus stale route/design/deployment claims. These are dated context, not rerun evidence.
  - path: `.agents/worklog/2026-12-12/2026-12-12-load-project-context.md`
    - carry_forward: Earlier full-project load recorded Study-to-Work event schemas as declared without a Work consumer and OpenAPI as `NOT_FOUND`; it also documented older disagreements in Study route counts and stale high-level pages. Prefer the newer 2026-12-14 record for orientation and current registered pages for this load.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Load the registered project context for Study.
- Canonical contract/approved DD: Not applicable to a context-loading request; use the context registry to select canonical pages.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Đọc worklog docs liên quan đến Study | `not created → blocked` | `.agents/target.md` contains unresolved conflict markers and competing rows; avoid overwriting existing progress data. |
| Nạp context Study Web đã đăng ký | `not created → blocked` | `.agents/target.md` contains unresolved conflict markers and competing rows; avoid overwriting existing progress data. |
| Nạp context Study Server đã đăng ký | `not created → blocked` | `.agents/target.md` contains unresolved conflict markers and competing rows; avoid overwriting existing progress data. |

## CURRENT_BEHAVIOR

- Source/config: No application source was inspected; this is context-only. The registry maps Study Web to `apps/study-client/` under `web-work/study` (`VERIFIED_WITH_UNWIRED_COMPONENTS`) and Study Server to `apps/study-server/` (`SOURCE_BACKED`). Study Web is Angular 22; Study Server is FastAPI with synchronous SQLAlchemy. The Web client uses a relative `/api/v1` boundary and local proxy to Study Server on `127.0.0.1:3003`; deployment API routing and TLS are not verified by the current Web context.
- Runnable tests: Not run. Current pages report Study Web 115 spec files / 579 tests and a passing production build; the 2026-12-15 Shared slice reports 13 files / 61 tests. Study Server `tests.md` reports 1,674 passed on 2026-12-14 with one upstream deprecation warning. These are page-recorded results, not task verification.
- Runtime wiring: Context pages describe actor-scoped API modules, a thin Study Server router, and caller-specific Study Web wiring. Study Web screens are grouped as Shared, Guest, Student, Mentor and Admin; the required frontend structure separates page, UI, data-access and models, and the registered `study-web-screen-coding` workflow applies to a named screen task. Server DB query helpers do not commit; the calling view/use case owns transactions. The local database page reports migration `20261214_03` applied to local `study2work.public`; production schema/migrations remain unverified. Study OpenAPI is a placeholder (`NOT_FOUND`); Study→Work event schemas are declared without a Work consumer (`DECLARED_NOT_RUNNABLE`); the Study Ollama adapter has no verified runtime caller.

## SOURCE_TRACE

```text
Not applicable to context loading.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Active target tracker | `.agents/target.md` includes unresolved `<<<<<<< HEAD`, `=======`, and `>>>>>>>` markers | `BLOCKED` | Cannot safely add or modify target rows without resolving competing existing progress data. |
| Study Server route inventory | `server-study/architecture.md` says #01–#98 and no #99–#103; `server-study/AGENTS.md` and `apis/declared-routes.md` say #01–#106; `core/runtime.md` says #01–#117 and includes #112–#117 | `DISCREPANCY` | Treat route-range summaries as conflicting context. Recheck current router/source for any API task; this context-only task did not inspect source. |
| Study Server local DB status | `server-study/AGENTS.md` describes only an unapplied local bootstrap and unverified local schema; `database.md` reports local `study2work.public` at Alembic `20261214_03` with API #03/#04 HTTP smoke | `DISCREPANCY` | Latest database page has more specific dated local evidence; production remains unverified. Do not infer live production state. |
| Study Web visual authority | `.agents/web-study/design.md` and root `DESIGN.md` contain unresolved merge markers and competing visual-authority text; `shared-design.md` and the 2026-12-15 Study Web index separately agree Shared SH-01–SH-07 use the Admin palette in a compact public shell | `DISCREPANCY` | The two conflicted design pages are not reliable single authorities until resolved. |
| Study Web scaffold overview | `apps/study-client/gui/architech.md` says SH-04 does not call API #02 and GS-07 does not consume route ID/call #12; the newer Study Web index/AGENTS describe different Shared and GS-07 wiring | `DISCREPANCY` | Treat scaffold overview as stale for screen behavior; check current source and screen-specific index before feature work. |
| Study Web verification snapshot | The 2026-12-14/15 top sections of `web-work/study/INDEX.md` report 115 spec files / 579 tests and passing production build; its older `Current source status` section reports 105 files / 380 tests and a production-build CSS budget failure | `DISCREPANCY` | Use the newer dated section for orientation, but verify current runnable results on a concrete task. |
| Project/deployment snapshots | Project architecture/source-status and earlier worklog notes contain older HTTP/deployment/runtime totals than the 2026-12-14/15 Study scope pages | `CONTEXT_STALE` | Use recent scoped page evidence for orientation and verify source/runtime for concrete work. |

## CHANGES

- Files changed: `.agents/worklog/2026-12-15/load-study-context.md` only.
- CONTEXT_UPDATES: None; context pages are being read, not edited.
- Context pages changed: None.
- Assumptions: “Study project” includes both registered Study Web and Study Server contexts.
- Target progress updates and completion evidence: target tracker blocker recorded above.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type docs --limit 3` | `available: 309`, `selected: 3`, `READY`; selected current worklog plus the 2026-12-14 and 2026-12-12 records, all reviewed after adding exact paths to `READ_PLAN` | `VERIFIED` |
| Read registered Study project, Web and Server context pages | Confirmed two Study scopes, their registry statuses/workflows and Web→Server boundary; recorded current-page evidence and conflicting/stale context above | `VERIFIED_STATIC` |
| Study Web / Study Server test suites | Not run; context-loading request | `NOT_RUN` |
| Update `.agents/target.md` | Not performed because the file has unresolved merge conflict markers and competing progress rows | `BLOCKED` |

## HANDOFF

- Remaining blockers: `.agents/target.md` and `.agents/web-study/design.md` contain unresolved merge conflicts; several Study Server and Web architecture pages disagree on current routes/wiring.
- Next owner/action: Resolve context conflicts. For any concrete feature task, route from the scope index and inspect exact current source/contract/tests rather than relying on disputed snapshots.
