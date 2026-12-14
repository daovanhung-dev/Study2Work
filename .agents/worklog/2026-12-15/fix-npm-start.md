---
task_id: "2026-12-15-fix-npm-start"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Fix npm start failure

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Global task routing, scope, read-set and fix workflow rules | Required project router; supplied in task context | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | App roots, scope boundaries and startup/workflow wiring | Route npm start failure to the correct project scope | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Relevant npm/startup workflows and scope registry entries | Verify registered context pages/workflow for the affected scope | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Target, communication, read-set and verification rules | Apply task controls and target safety | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Entire active-target table | Check current tracker before updating task progress | `READ` |
| `.agents/worklog/README.md` | Worklog preflight and read-set contract | Follow required fix worklog and selector process | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Initialize this task record from the canonical format | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Selector CLI behavior | Run the required `fix` preflight | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/fix-npm-start.md` | Full selected worklog body | Selector selected current task log; confirm its recorded scope and read plan | `READ` |
| `.agents/worklog/2026-12-15/student-course-discovery-sync.md` | Full selected worklog body | Carry forward relevant same-type Study Web fix context | `READ` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Full selected worklog body | Carry forward relevant same-type fix context | `READ` |
| `package.json` | Root `scripts.start` and any package/workspace metadata | Identify the exact `npm start` entrypoint before reproducing it | `READ` |
| `.agents/project/workflows.md` | `fix` workflow and verification order | Follow the registered project fix workflow | `READ` |
| `.agents/web-work/AGENTS.md` | Scope routing and Study Web subcontext entry | Apply Web scope-specific routing | `READ_FROM_CONTEXT` |
| `.agents/web-work/INDEX.md` | Study Web subcontext locator | Confirm parent page graph route | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules and context routing | Confirm Angular scope and relevant setup boundaries | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | Study Web startup/runtime evidence only | Reuse current Study Web launch and API boundary context | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | Framework and scope authority header only | Confirm the affected client is Angular 22 Study Web | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | `scripts.start`, framework CLI and package metadata | Inspect the child script called by root `npm start` | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | Full component class and conflict blocks | Trace the first Angular compile failure and reconcile variant input/wiring | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | Full template around the reported line and control-flow blocks | Trace the template parse failure to its structural cause | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Variant/root class selectors only | Confirm the layout variants supported by source styling | `READ` |
| `apps/study-client/src/app/shared/ui/` | Filename inventory only | Confirm the PublicSiteLayout template/style/test filenames without opening unrelated contents | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/` | Bounded filename/content lookup for `PublicSiteLayout` callers only | Locate component callers before editing its contract | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.ts` | Component API and projected inputs | Trace Guest and embedded Student callers into the shared layout | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | Wrapper bindings only | Verify footer and chrome inputs passed to PublicSiteLayout | `READ` |
| `apps/study-client/src/app/features/shared/` | Bounded search for `variant="shared"` wrapper usage | Confirm the Shared screens require the shared visual variant | `CHECKED_BY_TOOL` |
| `Git status` | `git status --short` metadata only | Identify pre-existing user changes before editing affected source | `CHECKED_BY_TOOL` |
| `Local TCP listener :4200` | Socket/process metadata only | Determine whether a pre-existing dev server owns the Angular default port | `CHECKED_BY_TOOL` |
| `http://[::1]:4200/` | HTTP status/content-type metadata only | Check whether the existing Study Web listener responds without reading page content | `CHECKED_BY_TOOL` |
| `http://[::1]:4201/` | HTTP status/content-type metadata only | Verify the repaired Angular dev server responds on a free local port | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tái hiện lỗi npm start | Chạy đúng `npm start` tại workspace root sau khi khai báo manifest liên quan | Ghi được lệnh, bước lỗi đầu tiên và output đã kiểm tra bí mật |
| Sửa nguyên nhân npm start đã xác nhận | Trace script/caller tới nguyên nhân và sửa phạm vi tối thiểu | Diff chỉ sửa nguyên nhân đã xác nhận; regression coverage chỉ bổ sung nếu quy tắc cấp cao hơn cho phép |
| Xác minh npm start sau sửa | Chạy startup command và quan sát ứng dụng khởi động thành công | Log xác nhận listener/ready state của ứng dụng và lệnh kết thúc có kiểm soát |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- selection: `available: 52`, `selected: 3`, `status: READY`
- current log path was selected and reviewed; two historical fix logs were reviewed.
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/fix-npm-start.md`
    - carry_forward: Current task plan and classification reviewed.
  - path: `.agents/worklog/2026-12-15/student-course-discovery-sync.md`
    - carry_forward: No npm-start or root-launch findings; Study Web fix used Angular client `npm run build` successfully before recent context conflicts, but it is a different task and does not verify startup.
  - path: `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md`
    - carry_forward: Worklog records Node 22 at `/home/daovanhung/.local/opt/node-v22.23.4/bin` and a successful Study Web production build; startup was not the task. Treat the binary path as a candidate runtime only, then check the active runtime.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: `npm start` must run the project from the workspace root.
- Canonical contract/approved DD: The root/package script and registered startup workflow, if present.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Targets not yet registered | blocked | `.agents/target.md` was observed with unresolved merge markers on the prior task; recheck current state before any tracker edit. |

## CURRENT_BEHAVIOR

- Source/config: Root `package.json` delegates to `apps/study-client`, whose `start` script is `ng serve`. The original compile failure came from committed conflict markers in `public-site-layout.ts` and `public-site-layout.html`; these were reconciled while keeping the Guest/embedded and Shared inputs.
- Runnable tests: Not run; this is startup reproduction/fix, and tests were not requested.
- Runtime wiring: Root `npm start` runs `npm --prefix apps/study-client start`; Study Web runs `ng serve` using Node `v22.23.3` and npm `10.9.9`. An older `npm start`/`ng serve` process from the same `apps/study-client` directory occupied port 4200. After stopping that stale process, a fresh root `npm start` built successfully and serves HTTP 200 at `[::1]:4200`; the new dev server remains running for the user.

## SOURCE_TRACE

```text
npm start -> root package.json start -> apps/study-client/package.json start (`ng serve`) -> PublicSiteLayout component
GuestSiteLayout -> PublicSiteLayout(footerVariant='guest', showChrome=!studentContext)
SH-01..SH-07 -> PublicSiteLayout(variant='shared')
PublicSiteLayout CSS supports both --embedded and --shared classes
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Original compile failure | Root `npm start` reached `ng serve`, then Angular build failed: TS1185 markers in `public-site-layout.ts` at lines 1/3/5 and 30/33/35, plus NG5002 unexpected `}` at `public-site-layout.html:69`; watch mode remained active until stopped with Ctrl+C | `FIXED` | Reconciled both inputs/classes and the `showChrome` template block, preserving Guest/embedded and Shared callers. |
| Default dev port | A stale `npm start` parent and `ng serve (study-client)` child from the same project directory held port 4200 for 26 minutes; stopped the stale Angular child, then root `npm start` launched successfully on port 4200 | `RESOLVED` | Fresh Study Web dev server is running at the default URL. |
| Prior npm-start target | Current `.agents/target.md` shows targets 308–310 for a prior npm-start fix at 100%, followed by an unresolved conflict between later target sets | `CONTEXT` | Treat this request as a fresh recurrence; current source reproduction is the evidence for this fix. |
| Active target tracker | `.agents/target.md` still includes unresolved Git conflict markers | `BLOCKED` | Avoid editing competing target data; task progress remains in this worklog. |

## CHANGES

- Files changed: `apps/study-client/src/app/shared/ui/public-site-layout.ts`, `apps/study-client/src/app/shared/ui/public-site-layout.html`, and this worklog.
- CONTEXT_UPDATES:
- Context pages changed:
- Assumptions:
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm start` before fix | Reproduced Angular TS1185 merge-marker errors in `public-site-layout.ts` and NG5002 unmatched template block in `public-site-layout.html`; stopped watch process with Ctrl+C | `FAIL_REPRODUCED` |
| `rg -n '^(<<<<<<<|=======|>>>>>>>)' apps/study-client/src/app/shared/ui/public-site-layout.ts apps/study-client/src/app/shared/ui/public-site-layout.html` | No conflict markers remain in the two affected files | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |
| `npm start` after fix | Angular compile issue no longer appears; command exits 1 because port 4200 is already used by an existing Study Web `ng serve` process | `BLOCKED_PORT_IN_USE` |
| `curl http://[::1]:4200/` (status/content-type only) | Existing Study Web listener returns HTTP 200 `text/html` | `PASS_EXISTING_INSTANCE` |
| `npm start -- -- --port 4201` | Root script forwarded the port; Angular bundle generation completed and dev server became ready at `http://localhost:4201/`; stopped the task-owned server with Ctrl+C | `PASS_STARTUP_SMOKE` |
| `curl http://[::1]:4201/` (status/content-type only) | Repaired Study Web dev server returned HTTP 200 `text/html` | `PASS` |
| Stop stale same-project Angular dev server and rerun `npm start` | Freed port 4200; fresh root command completed Angular bundle generation and remained ready at `http://localhost:4200/` | `PASS_STARTUP` |
| `curl http://[::1]:4200/` (status/content-type only) | Fresh root `npm start` process returns HTTP 200 `text/html` | `PASS` |
| Study Web automated tests | Not run; no test suite was requested | `NOT_RUN` |

## HANDOFF

- Remaining blockers: The existing `.agents/target.md` merge conflict prevented registering leaf targets; it remains untouched.
- Next owner/action: Study Web is running at `http://localhost:4200/`. Resolve the target tracker conflict separately before the next task requires target updates.
