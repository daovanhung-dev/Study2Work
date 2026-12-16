---
task_id: "2026-12-16-study-client-angular-cache-permission"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED_LOCAL"
---

# Worklog: Study Client Angular cache permission error

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Required router and read-set rules | Follow repository task workflow | `READ` |
| `.agents/context-map.md` | Scope triggers and ownership map | Select the Study Web scope before inspecting app-specific context | `READ` |
| `.agents/target.md` | Existing tracker rows | Preserve other targets and track this fix | `READ` |
| `.agents/worklog/README.md` | Worklog/read-plan requirements | Use the repository worklog workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Follow the current worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Selector CLI for fix worklogs | Run required prior-worklog selection | `CHECKED_BY_TOOL` |
| `apps/study-client/.angular/cache/22.2.6/study-client/vite/deps/@angular_common.js` | Owner, group, mode and containing-directory permissions | Trace the reported `EACCES unlink` to file or parent-directory permissions | `READ` |
| `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md` | Findings relevant to local Study Client startup | Carry forward only matching fix workflow facts | `READ` |
| `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md` | Findings relevant to web-client local runtime | Carry forward only matching local runtime facts | `READ` |
| `.agents/web-work/MAP.md` | Web scope routing and Study Web map dependency | Select the narrow Study Web leaf route | `READ` |
| `.agents/web-work/study/MAP.md` | Local Angular tooling/cache/startup triggers and required workflow | Identify relevant source/config and verification steps | `READ` |
| `apps/study-client/package.json` | Scripts, Angular CLI version and package manager setup | Reproduce the reported npm start and select safe local fix | `READ` |
| `apps/study-client/.angular/cache/22.2.6/study-client/vite/deps` | Bounded owner/mode inventory of generated files | Determine whether additional root-owned cache entries block Vite cleanup | `READ` |
| `apps/study-client/angular.json` | Workspace serve/build configuration | Confirm the current local app uses Angular's dev server | `READ` |
| `.gitignore` | Angular cache ignore rule | Confirm the affected directory is generated build cache and untracked | `READ` |
| `apps/study-client/.gitignore` | App-level Angular cache ignore rule | Confirm cache is ignored at app level | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sửa lỗi quyền ghi Angular cache khi chạy Study Client | Make the dev server regenerate its blocked Vite dependency cache as the workspace user | `npm start` completes Angular build, owns new `vite/deps` as `daovanhung`, and `http://localhost:4200/` returns HTTP 200 |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/study-client-angular-cache-permission.md`
    - carry_forward: current task read-set and cache ownership evidence.
  - path: `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md`
    - carry_forward: Study Client start/runtime and browser-verification constraints.
  - path: `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md`
    - carry_forward: current local Study Web startup context.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: `npm start` in `apps/study-client` should rebuild and serve the Angular app without a permissions failure in generated cache files.
- Canonical contract/approved DD: Current `apps/study-client/package.json` defines `start` as `ng serve`; Angular cache is ignored generated output.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sửa lỗi quyền ghi Angular cache khi chạy Study Client | `0% → 100%` | Moved the root-owned ignored Vite `deps` cache aside, restarted `npm start`, observed successful Angular build and confirmed HTTP 200 on localhost:4200. |

## CURRENT_BEHAVIOR

- Source/config: `npm start` is `ng serve`; Angular cache is ignored by Git. The failing `vite/deps` directory and entries were owned by `root:root`, mode `755/644`, so the workspace user could not unlink them.
- Runnable tests: Not run; this fix only changes ignored generated cache state.
- Runtime wiring: Restarted Angular dev server successfully and verified `http://localhost:4200/` returns HTTP 200. The verification server was stopped to release port 4200; a separate terminal `npm start` process is still present but has not opened an HTTP listener.

## SOURCE_TRACE

```text
ng serve -> Vite optimize-deps cache cleanup -> unlink @angular_common.js -> EACCES
root-owned ignored vite/deps was quarantined -> npm start regenerated vite/deps as daovanhung -> build completed -> localhost:4200 returned HTTP 200
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Existing generated cache ownership | Root-owned `deps` directory/files were unreadable for unlink by `daovanhung`; sibling `vite` directory is user-owned and writable | `RESOLVED_FOR_STARTUP` | New cache is user-owned; old root-owned directory is preserved as an ignored backup. |

## CHANGES

- Files changed: No tracked source files. Renamed ignored generated cache directory to `apps/study-client/.angular/cache/22.2.6/study-client/vite/deps.root-owned-backup-20261216`; Angular regenerated the active `vite/deps` directory as the workspace user.
- CONTEXT_UPDATES: None.
- Context pages changed: None.
- Assumptions: The old dependency prebundle cache is disposable generated output; the backup is kept for recovery and remains ignored by Git.
- Target progress updates and completion evidence: recorded above; remove the completed target row from `.agents/target.md`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH="/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH" /home/daovanhung/.local/opt/node-v22.23.4/bin/npm start` (workdir `apps/study-client`) | Angular bundle generation completed; watch mode started and served at `http://localhost:4200/`. | `PASS` |
| `curl -sS -o /dev/null -w 'http://localhost:4200/ HTTP %{http_code}\\n' http://localhost:4200/` | HTTP 200 | `PASS` |
| `stat` on new `vite/deps` | Directory owner/mode: `daovanhung:daovanhung 775`. | `PASS` |
| `git check-ignore -v apps/study-client/.angular/cache/22.2.6/study-client/vite/deps/@angular_common.js` | Confirmed cache is ignored by `.gitignore`. | `PASS` |

## HANDOFF

- Remaining blockers: None for local dev-server startup. The old root-owned cache backup is ignored and preserved; removing it would require elevated filesystem permission.
- Next owner/action: In the existing terminal, stop the current `ng serve` process that is not listening on port 4200 with Ctrl+C, then rerun `npm start` from `apps/study-client`; the cache is now writable and regenerated.
