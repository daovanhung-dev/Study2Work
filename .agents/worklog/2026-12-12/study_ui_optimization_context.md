---
task_id: "2026-12-12-study-ui-optimization-context"
date: "2026-12-12"
primary_task_type: "coding"
secondary_task_types: ["docs"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Nạp Study Web context để chuẩn bị tối ưu UI

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Root router supplied in task context | Classify task, scope and bootstrap requirements | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, task/read-set/worklog rules | Route to the Study Web subcontext and apply global requirements | `READ` |
| `.agents/context-map.md` | Canonical load flow and Study Web page graph | Select only the Study Web context needed for UI preparation | `READ` |
| `.agents/context-manifest.json` | Registry entries for Study Web, its workflow and applicable skills | Verify registered context paths before loading them | `READ` |
| `.agents/project/agent-control.md` | Target, quiet execution, read-set and worklog rules | Apply task tracking and evidence requirements | `READ` |
| `.agents/target.md` | Existing three-column active target table | Preserve existing targets and add this task's leaf target | `READ` |
| `.agents/worklog/README.md` | Worklog contract and preflight requirements | Create this audit trail and follow same-type selection | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Initialize this task's worklog correctly | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior and exact-type matching | Run mandatory coding-worklog preflight | `READ` |
| `.agents/worklog/2026-12-12/study_ui_optimization_context.md` | This task's routing and initial task framing | Record selector-returned path and confirm the active task context | `READ` |
| `.agents/worklog/2026-12-11/study-web-docker-image-deploy.md` | Relevant carried context and prior coding task findings | Reuse directly relevant Study Web/runtime facts without assuming they are current | `READ` |
| `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md` | Relevant Study client architecture/context findings | Identify any carried UI architecture constraints that still need source recheck | `READ` |
| `.agents/web-work/AGENTS.md` | Scope routing and mandatory web-work pages | Route the task into Study Web | `READ` |
| `.agents/web-work/INDEX.md` | Web-work page graph | Identify the exact Study subcontext entry | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation rules | Apply current Study Web coding workflow and boundaries | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web context graph, initial 240 lines | Select mandatory design/layer/workflow pages and carry-forward status | `READ` |
| `.agents/context-manifest.json` | Exact `web-work/study-web` status, registered screen workflow and skill refs | Verify task route and registered resources for this checkout | `READ` |
| `.agents/web-study/design.md` | Study Web visual, interaction and accessibility guidance | Prepare optimization criteria from the canonical Study Web design rules | `READ` |
| `.agents/web-study/frontend-rules.md` | Study Web screen groups, routes, layers and folder rules | Prepare implementation boundaries for future UI optimization | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen selection, DD analysis, source trace and test/demo workflow sections | Preserve the registered workflow for the later screen-specific task | `READ` |
| `apps/study-client/gui/architech.md` | Current route claims at lines 1–45 and app layers/routes at lines 130–142 | Confirm intended structure and flag claims that conflict with current route source | `READ` |
| `apps/study-client/docs/list_screen.md` | Inventory intro and current-screen notes, lines 1–70 | Establish available screen scope without choosing one prematurely | `READ` |
| `apps/study-client/docs/list_endpoint.md` | Inventory/runtime disclaimer, lines 1–8 | Record API scope as none and avoid treating descriptors as wired UI behavior | `READ` |
| `apps/study-client/src/app/` | Filename-only route/layout/shared UI/feature directory inventory | Map current UI implementation without opening unrelated screen bodies | `CHECKED_BY_TOOL` |
| `apps/study-client/package.json` | Angular version and scripts | Identify current front-end commands and framework version | `READ` |
| `apps/study-client/angular.json` | Application style registration, unit-test builder and style budgets | Identify global CSS, test runner and current styling constraints | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Root route composition | Verify currently mounted route groups and fallbacks | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Shared/Auth route declarations | Verify current shared routes | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Guest route declarations | Verify current guest routes | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student route declarations | Verify current student routes | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Mentor route declarations | Verify current mentor routes | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route declarations | Verify current admin routes | `READ` |
| `apps/study-client/src/app/features/system/system.routes.ts` | System routes and mount state | Verify whether the readiness/system feature is active | `READ` |
| `apps/study-client/src/app/app.ts`, `app.html`, `app.css` | Root component/template/style | Verify current app shell without entering a specific screen | `READ` |
| `apps/study-client/src/styles.css` | Global styling and design tokens | Check current global visual baseline | `READ` |
| `apps/study-client/src/app/shared/ui/study-icon.ts`, `study-icon.html` | Shared icon component inputs and rendering | Record an existing shared UI primitive for a later reuse check | `READ` |
| `apps/study-client/src/app/shared/ui/student-public-frame.ts`, `student-public-frame.html` | Shared Student public frame inputs and composition | Record an existing shared shell primitive for later screen reuse checks | `READ` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.ts`, `admin-screen-surface.html` | Shared Admin surface inputs and rendering | Identify existing shared Admin UI without assuming routed screens use it | `READ` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.css` | Globally registered shared Admin surface styling | Check scope and styling constraints for future Admin UI work | `READ` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Globally registered Admin detail-page styling | Check global style scope relevant to Admin visual work | `READ` |
| `scripts/validate-agent-context.mjs` | Registered context/worklog/target validation operation | Validate the task's new worklog and target tracker before handoff | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Nạp context Study Web để chuẩn bị tối ưu UI | Load the registered Study Web rules, workflow and relevant source/design inventory | Worklog records current routes, UI layers, design rules, source state and unresolved scope needed for the next UI optimization task |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/study_ui_optimization_context.md`
    - carry_forward: This task is a context handoff; no specific screen or change is approved.
  - path: `.agents/worklog/2026-12-11/study-web-docker-image-deploy.md`
    - carry_forward: Prior task packaged/deployed Study Web and verified an older HTTP runtime; its status is historical and does not establish current runtime for this task. Recheck current source/runtime only if needed.
  - path: `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md`
    - carry_forward: The selected task was backend/API-focused and documented that API descriptors and frontend caller wiring are distinct; validate current screen wiring against source when a screen is selected.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Load the Study portion of the project and prepare grounded context for a future UI optimization. No screen or specific visual issue was named; do not invent one.
- Canonical contract/approved DD: `.agents/web-study/design.md` and `.agents/web-study/frontend-rules.md` define Study Web visual/accessibility and architecture targets. No screen-specific DD is selected until the user identifies a screen or concrete UI target.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Nạp context Study Web để chuẩn bị tối ưu UI | `0% → 0%` | Initial leaf target; acceptance evidence is the source-backed Study Web context recorded in this worklog. |
| Nạp context Study Web để chuẩn bị tối ưu UI | `0% → 90%` | Loaded the registered Study Web rules/workflow, screen/API inventories, current route tree, global styles, Angular config and shared UI inventory; task worklog and tracker still need final validation and completion record. |
| Nạp context Study Web để chuẩn bị tối ưu UI | `90% → 100%` | Recorded current route/style/test context, unresolved documentation discrepancies, no-screen/API scope and next-step handoff; validator findings are recorded, and the task target was removed from the live tracker. |

## CURRENT_BEHAVIOR

- Source/config: `Study FE scope: screens=none; APIs=none.` Current app is Angular 22 with `RouterOutlet` root and route groups for Shared/Auth, Guest, Student, Mentor and Admin; `system.routes.ts` exists but is not mounted. Shared route maps `/forbidden`, `/not-found`, `/operations/:operationId`; Guest route maps `/courses`, `/courses/search`, `/courses/:courseId` and root `/resources/:resourceId`; Student/Mentor/Admin group routes expose their screen pages. The source inventory lists 83 Study UI surfaces across Guest, Student, Mentor and Admin plus shared/auth/system screens, but no single screen was selected.
- Visual baseline: `.agents/web-study/design.md` is Study Web-only and light-first. It specifies ocean tokens, a 4px spacing rhythm, around 1120px content width, 16/24/32px responsive gutters, breakpoints at 768px/1024px, 44px controls, WCAG AA contrast, visible keyboard focus and reduced-motion support. `src/styles.css` defines the token set, global focus/reduced-motion behavior and Admin container widths of 1520px/1540px; `angular.json` also registers Admin-specific CSS globally with host-scoped selectors. This creates a screen-specific design check for a future Admin width/style task.
- Reuse inventory: `src/app/shared/ui/` contains `StudyIcon`, `StudentPublicFrame` and `AdminScreenSurface`; `StudentPublicFrame` owns session-aware navigation, while `AdminScreenSurface` is an Admin-specific renderer. A later screen task must check its actual shell and reuse candidates before changing layout or creating components.
- Runnable tests/build: `npm test` is `ng test --watch=false`, configured with Angular's unit-test builder and Vitest. Production style budgets are 4kB warning / 8kB error per component stylesheet, with initial bundle budgets 500kB warning / 1MB error. No test, build, browser, API or deployment check was run in this context-only task.
- Runtime wiring: Route declarations are verified from current source; mounted browser behavior, live API/DB and deployment are unverified here.

## SOURCE_TRACE

```text
Not applicable: no behavior change requested.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Specific screen / UI issue | No screen or observed issue was supplied | `NOT_SPECIFIED` | Prepare general Study Web context; defer screen-specific DD and source tracing until a target is named. |
| Architecture route claims | `gui/architech.md` says `/forbidden` has no route and `/resources/:resourceId` is only a non-consuming gate; current route files map `/forbidden` to SH-05 and `/resources/:resourceId` to GS-07. The page/API caller was not inspected. | `DISCREPANCY` | Treat current source as route evidence; verify the selected page source before changing its behavior. |
| Admin content width | Design guide says around 1120px; current global Admin container uses 1520px (AD-01 1540px). | `DISCREPANCY` | Confirm expected width with the chosen screen/DD before treating the current width as an optimization defect. |

## CHANGES

- Files changed: This worklog and `.agents/target.md` only.
- CONTEXT_UPDATES: None planned; this task loads existing context only.
- Context pages changed: None.
- Assumptions: “Study” plus “UI optimization” routes to Study Web (`apps/study-client/`).
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type coding --limit 3` | READY; selected this task, the 2026-12-11 Study Web deployment log and 2026-12-09 Study API implementation log; no shortage | `VERIFIED` |
| `git status --short --branch` | Branch `develop` is one commit ahead of `origin/develop`; the only visible changes are this task's `.agents/target.md` update and new worklog | `VERIFIED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/validate-agent-context.mjs` | Exit 1, `AGENT_CONTEXT_INVALID`. Findings include missing db-admin context/source, pre-existing 100% entries in target lines 18–23, orphan create_dd_screen resources and Study source-context drift. No finding named this task worklog or its target row; no pre-change validator baseline was captured. | `BASELINE_FINDINGS` |
| Study Web tests/build | Not requested and not run | `NOT_RUN` |

## HANDOFF

- Remaining blockers: The exact screen and UI optimization goal are not specified. `gui/architech.md` contains route claims that conflict with current route files; verify the selected page source to resolve caller behavior.
- Next owner/action: Provide a screen ID/route and the visual problem or desired outcome. Then read that screen's complete DD/image package and current page, shell, shared UI and relevant styles before proposing a concrete optimization.
