---
task_id: "2026-12-15-npm-start-fix"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "IN_PROGRESS"
---

# Worklog: Fix npm start startup failure

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied router context; do not reopen | Required task and read-set rules are supplied in the conversation | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry and global rules | Required project router | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Load flow and scope routing | Required before choosing the startup scope | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Registered scope/workflow metadata | Resolve startup workflow and wired scope | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Leaf targets and read-set rules | Required all-task workflow | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Relevant table tail around existing conflict markers | Assess whether this task's leaf progress can be added without discarding either side | `READ` |
| `.agents/worklog/README.md` | Read-set and exact-type preflight rules | Required worklog procedure | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Required worklog structure | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Selector behavior | Required same-type preflight | `READ_FROM_CONTEXT` |
| `package.json` | Root scripts and workspace declaration | Determine what `npm start` runs from the supplied repository cwd | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope rules and routing | Required parent scope entrypoint | `READ` |
| `.agents/web-work/INDEX.md` | Web context page graph | Route to Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web routing and startup rules | Required subcontext entrypoint | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web context graph | Select startup source and verification pages | `READ` |
| `apps/study-client/package.json` | Scripts and package manager | Confirm delegated `start` command and local dependencies | `READ` |
| `apps/study-client/angular.json` | Serve/build project configuration | Trace the Angular `start` target | `READ` |
| `apps/study-client/src/main.ts` | Angular bootstrap | Verify runtime entrypoint | `READ` |
| `apps/study-client/src/app/app.config.ts` | Runtime providers and router/HTTP setup | Verify app composition reached by `npm start` | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Root route table | Check whether startup routing can block app boot | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | Full component and conflict blocks | Angular startup compiler reports unresolved merge markers here; determine smallest correct resolution | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | Template around reported syntax error and any conflict blocks | Angular startup compiler reports malformed block from unresolved conflict state | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Existing shell modifier selectors | Verify which merge-side class behaviors must be preserved | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.spec.ts` | Public shell component setup and assertions | Confirm expected inputs, embedded shell, and footer rendering | `READ` |
| `apps/study-client/src/app/` | Exact search for literal Git conflict markers only | Check whether additional conflicted Study Web source files would block the startup build after this component is fixed | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.ts` | Component wrapper inputs | Trace the guest shell caller's required public-layout inputs | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | Public-layout bindings | Confirm footer variant and conditional chrome contract | `READ` |
| `apps/study-client/src/app/` | Exact symbol search for `PublicSiteLayout` imports/usages only | Trace the component caller and the active public routes without scanning unrelated project scopes | `READ` |
| `HEAD:apps/study-client/src/app/shared/ui/public-site-layout.ts` | Conflict-side content only | Compare the committed HEAD side with the literal markers in the broken source | `READ` |
| `origin/daovanhung-dev_update_UI_share:apps/study-client/src/app/shared/ui/public-site-layout.ts` | Conflict-side content only | Compare the named source side with the literal markers in the broken source | `READ` |
| `origin/daovanhung-dev_update_UI_share:apps/study-client/src/app/shared/ui/public-site-layout.html` | Full component template | Recover the shared-shell template structure from the named side while retaining the current Guest features | `READ` |
| `.agents/worklog/2026-12-15/npm-start-fix.md` | Selector metadata only; do not treat as prior evidence | Selector self-matched the active worklog | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/student-course-discovery-sync.md` | Full selected fix worklog | Carry-forward facts for the routed Study Web scope | `READ` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Full selected fix worklog | Carry-forward facts for the routed Study Web scope | `READ` |
| `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md` | Full top-up fix worklog after selector self-match | Carry-forward facts for the routed Study Web scope | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác định bước npm đầu tiên bị lỗi | Reproduce root `npm start` and identify the first app compiler error | Angular reports TS1185 merge markers in `PublicSiteLayout` and NG5002 in its template |
| Sửa nguyên nhân khiến npm start thất bại | Resolve `PublicSiteLayout` while preserving both live caller contracts | Shared and Guest callers retain their inputs and the template compiles |
| Xác minh đầu ra khởi động sau sửa | Confirm build completion and HTTP service response | Angular compilation completes; active Study Web server returns HTTP 200 on `/` and `/courses` |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type fix --limit 3`; top-up: same command with `--limit 4` after self-match
- prior_worklogs_reviewed:
  - self-match: `.agents/worklog/2026-12-15/npm-start-fix.md` was returned by metadata only and is not prior evidence.
  - `.agents/worklog/2026-12-15/student-course-discovery-sync.md`: recent Student discovery route aliases reuse Guest screens inside StudentLayout; source/test details must be rechecked, and the prior task had one unrelated `app.routes.spec.ts` failure plus blocked browser attachment.
  - `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md`: AD-07 fix changed route/navigation presentation and built successfully at that checkpoint; live browser acceptance was blocked, so do not reuse its runtime claims.
  - `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md`: an Admin course fix was still marked IN_PROGRESS; preserve its unresolved work and recheck current source before changing shared APIs.
- shortage: `none` (52 matching entries; selector self-matched current task)

## EXPECTED_BEHAVIOR

- Requirement: Fix the current `npm start` failure so the intended Study Web application starts.
- Canonical contract/approved DD: Current package script, routed scope workflow and runtime composition.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| 308 — Xác định bước npm đầu tiên bị lỗi | existing 100% → 100% | Tracker row already existed at 100%; Angular compiler output confirms the failing component |
| 309 — Sửa nguyên nhân khiến npm start thất bại | existing 100% → 100% | Tracker row already existed at 100%; both conflicting shell contracts are retained without markers |
| 310 — Xác minh đầu ra khởi động sau sửa | existing 100% → 100% | Tracker row already existed at 100%; Angular build completes and current server responds HTTP 200 |

## CURRENT_BEHAVIOR

- Source/config: root `npm start` delegates to `apps/study-client` (`npm start` -> `ng serve` -> Angular `study-client:serve` -> `src/main.ts`). `PublicSiteLayout` now retains `footerVariant`, `showChrome`, and `variant`, with conditional chrome and the shared CSS modifier.
- Runnable tests: none run; user requested startup repair.
- Runtime wiring: before the fix, Angular watch mode failed because `public-site-layout.ts` contained literal merge markers and `public-site-layout.html` had a malformed block. After the fix, the Angular build completes; the already-running package dev server serves `/` and `/courses` with HTTP 200 on `[::1]:4200`.

## SOURCE_TRACE

```text
pending: npm start -> package script -> runtime entrypoint/dependencies -> listening/ready state
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Startup failure | Root `npm start` reported TS1185 conflict markers in `public-site-layout.ts` and NG5002 in `public-site-layout.html`; after repair compilation completes and the active dev server responds HTTP 200 | `RESOLVED` | Study Web starts with the Guest and Shared shell behaviors preserved |
| Active target tracker conflict | `.agents/target.md` contains conflict markers after existing rows 308–310; those three task rows already show 100% | `PRESERVED` | Keep the unrelated conflict untouched; no new target rows are needed |

## CHANGES

- Files changed: `apps/study-client/src/app/shared/ui/public-site-layout.ts`, `apps/study-client/src/app/shared/ui/public-site-layout.html`.
- CONTEXT_UPDATES: none; source fix restores the two existing component contracts already in active callers.
- Context pages changed: none.
- Assumptions: run `npm start` from the repository cwd provided in task context.
- Target progress updates and completion evidence: `.agents/target.md` already contains the matching leaf targets 308–310 at 100%; no tracker content was changed, preserving the separate conflict after those rows.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/node-v24.21.0-linux-x64/bin:$PATH npm start` (before fix) | Angular watch mode began; compiler reported TS1185 and NG5002 in `PublicSiteLayout` | `FAILED_REPRODUCED` |
| Same root `npm start` watch after fix | Application bundle generation completed; this second launch could not bind port 4200 because the user's already-running Study Web server held it | `BUILD_PASS_PORT_OCCUPIED` |
| Active Study Web dev server `GET /` and `GET /courses` at `[::1]:4200` | Both returned HTTP 200 after source rebuild | `RUNTIME_VERIFIED` |
| `git diff --check` and scoped conflict-marker search in `apps/study-client/src` | No whitespace errors or remaining literal merge markers | `PASS` |

## HANDOFF

- Remaining blockers: none for the startup fix. The active dev server is already bound to `[::1]:4200`, so the additional verification launch exited after a successful build with a port-in-use message.
- Next owner/action: none. Existing tracker rows 308–310 remain at 100%; unrelated tracker conflict markers are preserved.
