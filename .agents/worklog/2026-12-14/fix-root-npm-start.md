---
task_id: "2026-12-14-fix-root-npm-start"
date: "2026-12-14"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "IN_PROGRESS"
---

# Worklog: Fix root npm install/start failure

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied task context; do not reopen | Root router and read-set rules were supplied in the task context | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry and global rules | Required project entrypoint | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Load flow and scope graph | Required before selecting the affected scope | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Registered scope/workflow metadata | Confirm canonical workflow routing | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Target, read-set and execution safety rules | Required all-scope workflow | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Existing three-column active target table | Preserve existing targets and add task leaves | `CHECKED_BY_TOOL` |
| `.agents/worklog/README.md` | Read-set and preflight rules | Required worklog process | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Required worklog structure | Match canonical worklog fields | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Selector CLI and exact-type behavior | Required same-type fix-worklog preflight | `READ` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Full selected worklog | Carry forward npm/runtime findings relevant to root startup | `READ` |
| `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md` | Full selected worklog | Carry forward same-type failure/reproduction evidence | `READ` |
| `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md` | Full selected worklog | Carry forward same-type npm/runtime evidence | `READ` |
| `package.json` | Root workspace and `install`/`start` scripts | Determine what the user's commands execute | `NOT_FOUND` |
| `package-lock.json` | Root lockfile metadata and workspace links | Check dependency resolution and lock consistency | `GENERATED_BY_FAILED_ROOT_NPM_INSTALL` |
| `npm-shrinkwrap.json` | Existence only if present | Detect an alternate npm lockfile | `NOT_FOUND` |
| `.npmrc` | Relevant install configuration | Detect registry, workspace, or install flags affecting reproduction | `NOT_FOUND` |
| `README.md` | Quick-start commands and Study Web section | Check documented package manager and app working directory | `READ` |
| `.agents/project/architecture.md` | Client/server deployable boundaries | Confirm which app a root startup could refer to | `READ_FROM_CONTEXT` |
| `.agents/web-work/AGENTS.md` | Web scope routing and current app boundaries | Required Web scope entrypoint | `READ` |
| `.agents/web-work/INDEX.md` | Work Web versus Study Web page graph | Route the relevant client scope | `READ` |
| `.agents/web-work/dependencies.md` | Study Web client/API boundary | Identify runtime dependencies for startup | `READ` |
| `.agents/web-work/workflows/README.md` | Web workflow and verification order | Follow the current client startup verification workflow | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web startup and routing rules | Required Study Web subcontext | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web entrypoint and proxy map | Identify current startup config/source paths | `READ` |
| `apps/study-client/package.json` | Scripts, engine and dependencies | Verify the app-level install/start contract | `READ` |
| `apps/study-client/package-lock.json` | Dependency lock and root metadata | Verify lockfile consistency for the actual app | `READ` |
| `apps/study-client/README.md` | App-local setup commands only | Check whether npm commands are intended from the app root | `READ` |
| `apps/study-client/angular.json` | Serve target and development options | Verify the `npm start` runtime command | `READ_WRITE` |
| `apps/study-client/proxy.conf.json` | Local API proxy target | Verify frontend startup dependency routing | `READ` |
| `pnpm-workspace.yaml` | Workspace package globs | Verify the documented root install route | `PLANNED` |
| `apps/study-client/` | Filename inventory only | Identify current app entrypoints and config files | `READ` |
| `apps/study-client/vite.config.ts` | Existence only if present | Check whether README Vite route matches current source | `NOT_FOUND` |
| `apps/study-client/src/index.html` | Angular HTML entrypoint | Verify the app startup entrypoint | `READ` |
| `apps/study-client/**/*.{ts,html,css,scss,json}` | Conflict marker line inventory and app compilation source | Identify/resolve files that prevented `ng serve` from compiling | `READ_WRITE` |
| `apps/study-client/src/**/*.spec.ts` | Study Web unit test suite | Run regression checks for the reconciled Angular source and route metadata | `READ_BY_TEST_RUN` |
| `apps/study-client/src/app/app.routes.spec.ts` | SH-03 registration-flow assertions around the failing test | Determine whether the suite failure is related to the startup fix | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.ts` | Rendered state and action wiring | Compare current SH-03 behavior against its failing route test | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | Registration continuation markup | Identify why the route test cannot find its expected button | `READ` |
| `apps/study-client/angular.json` | `build.options.styles` conflict block | Resolve the startup configuration blocker while preserving required styles | `READ_WRITE` |
| `apps/study-client/src/app/features/student/student.route.ts` | Full route source and conflict blocks | Resolve Angular compilation blockers without losing route wiring | `READ_WRITE` |
| `apps/study-client/src/app/features/student/student.route.spec.ts` | Full route spec and conflict blocks | Keep route regression coverage valid and runnable | `READ_WRITE` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | Full component source and conflict blocks | Resolve Angular compilation blockers and preserve template dependencies | `READ_WRITE` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Conflict regions and surrounding template | Resolve template blockers while preserving current shell behavior | `READ_WRITE` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Shell, portal footer and workspace styling rules | Preserve style support for the reconciled route/layout modes | `READ` |
| `apps/study-client/src/student-workspace.css` | Workspace-specific global style selectors | Ensure the workspace template has its corresponding style bundle | `READ` |
| `apps/study-client/src/admin.css` | Existence and references only | Decide whether the old non-injected Admin style bundle is still needed | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Stylesheet injection method and cleanup | Preserve the dynamically loaded `admin.css` bundle referenced by Angular config | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | CSS blocks around lines 184 and 468 | Remove invalid conflict text while preserving active responsive styles | `READ_WRITE` |
| `apps/study-client/src/app/core/http/student-api-errors.ts` | Exported error-message helper | Preserve shared API error mapping used by Student login | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api-errors.ts` | Exported error-message helper only | Compare duplicate branch import and choose the current shared helper | `READ` |
| `git show` versions of the six listed conflict files at `HEAD`, `origin/tvduc-fix-st01-st13-dd`, and `origin/hxlong_fix_FE` | Compare only the referenced files/branches | Check whether the embedded conflict alternatives correspond to a complete known app revision | `PLANNED` |
| `.agents/project/INDEX.md` | Cross-scope project routing | Required if root package/workspace boundary spans apps | `READ` |
| `.agents/worklog/2026-12-14/fix-root-npm-start.md` | Current task plan and evidence | Maintain the predeclared read set and verification record | `READ` |
| `git status --short --branch` | Metadata only | Preserve current user changes before install/fix | `PLANNED` |
| `/home/daovanhung/.npm/_logs/2026-12-14T13_41_36_115Z-debug-0.log` | Tail of the failed npm install trace | Identify why root workspace resolution exited with an internal npm error | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác định bước npm đầu tiên bị lỗi | Reproduce the requested root install/start sequence | Exact failing command and error are captured |
| Sửa nguyên nhân khiến npm start thất bại | Make the smallest owning change | Root startup reaches its intended ready state without masking errors |
| Xác minh đầu ra khởi động sau sửa | Run the requested startup and scoped smoke check | Logs or HTTP response show the app is ready; limitations recorded |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md`
    - carry_forward: Study Web previously used Node 22 at `/home/daovanhung/.local/opt/node-v22.23.4/bin`; browser attach limitation is unrelated to npm startup.
  - path: `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md`
    - carry_forward: Current Study Web startup should be checked at that app's package root; inspect current source again.
  - path: `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md`
    - carry_forward: Prior focused Angular verification used app-scoped commands; its database conclusions are unrelated to this startup diagnosis.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: `npm install` followed by `npm start` from the project root should complete and produce a usable startup result; fix the actual failure and verify it.
- Canonical contract/approved DD: root `package.json` and routed scope startup workflow, to be identified from current source.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Xác định bước npm đầu tiên bị lỗi | new → 100% | Both root failures reproduced with exact ENOENT; app install/start traced to compile blockers |
| Sửa nguyên nhân khiến npm start thất bại | new → 100% | Root install/start forwarding scripts added; literal conflict markers reconciled in affected config and source files |
| Xác minh đầu ra khởi động sau sửa | new → 100% | Root install/start pass, server compiles and HTTP smoke is 200; production build passes; one unrelated test discrepancy is recorded |

## CURRENT_BEHAVIOR

- Source/config (before fix): repository root had no `package.json`; `npm install` and `npm start` both exited 254 with `ENOENT` opening the root package file. Study Web has an app-local npm manifest/lock and `start: ng serve`.
- Runnable checks: root `npm install` passes; root `npm start` compiles every lazy bundle and serves `http://localhost:4200/`; HTTP smoke returns 200. The Study Web suite passes 588/589 tests in 114/115 files; its one failure is the SH-03 source/test discrepancy recorded below.
- Runtime wiring: `apps/study-client/README.md` confirms the app-local npm flow. Root npm shortcuts forward to Study Web only; other deployables remain independent.
- Side effect: root `package-lock.json` now records the root package install; the Study Web dependency lock remains app-local.

## SOURCE_TRACE

```text
root npm command -> workspace/app script -> runtime entrypoint -> ready output/HTTP boundary
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Root npm commands had no package manifest to execute | Initial `npm install` and `npm start` both reported `ENOENT`; root scripts now forward install/start to Study Web | `FIXED` | Root commands now start Study Web only |
| Study Web compile contains literal branch merge markers | Marker inventory plus Angular compile output identifies `angular.json`, Student route/template/spec, and Admin layout CSS | `FIXED` | Removed marker tokens while retaining the routed workspace and established app styles |
| SH-03 route test expects a different current registration-success UI | Route test expects `button.verification-continue`; current SH-03 template renders a login link after account creation | `DISCREPANCY` | One full-suite test fails; unrelated to npm startup and outside this fix scope |

## CHANGES

- Files changed: root `package.json`, `README.md`, Study Web `angular.json`, Student route/layout source and route spec, Admin layout CSS; task worklog and temporary target rows.
- CONTEXT_UPDATES: root README now documents npm forwarding commands and Angular Study Web startup.
- Context pages changed: none; `.agents/web-work/study/INDEX.md` already identifies Study Web as Angular 22.
- Assumptions: since Study Web README explicitly documents the requested `npm install`/`npm start` sequence, root npm shortcuts target that workspace only.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm install` (repo root) | Exit 254; `ENOENT` opening root `package.json` | `VERIFIED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm start` (repo root) | Exit 254; `ENOENT` opening root `package.json` | `VERIFIED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm install` (`apps/study-client`) | Exit 0; 313 packages audited | `VERIFIED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm start` (`apps/study-client`) | Angular dev server starts, then bundle fails on many TS/CSS conflict markers; process stopped after capturing failure | `VERIFIED` |
| Initial root workspace `npm install` experiment | Exit 1 after ~41 seconds: npm Arborist `edgesOut` internal error; approach replaced with app-lockfile forwarding | `SUPERSEDED` |
| Root `npm install` after forwarding fix | Exit 0; app dependencies audited (313 packages); root lock updated | `PASS` |
| Root `npm start` after source fix | Angular dev server compiled all lazy chunks and reported `http://localhost:4200/` | `PASS` |
| `curl http://localhost:4200/` | HTTP 200 `text/html`, 554 bytes | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test` (`apps/study-client`) | 114/115 files pass; 588/589 tests pass; one SH-03 assertion fails because its expected verification button is absent from the current template | `PARTIAL` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run build` (`apps/study-client`) | Exit 0; production Angular bundles emitted under `dist/study-client`; bundle/style budget warnings only | `PASS_WITH_WARNINGS` |

## HANDOFF

- Remaining blockers: one SH-03 source/test discrepancy remains outside this startup fix; startup and production build checks pass.
- Next owner/action: run root install/start, smoke the HTTP endpoint, then report local evidence and limits.
