---
task_id: "2026-12-12-fix-study-web-build-local"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web /api/v1 proxy -> Study Server at 127.0.0.1:3003; read-only API #5 check"]
status: "VERIFIED"
---

# Worklog: Fix Study Web build and run local

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router instructions | Classify task and honor read-set, worklog, target and communication rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry and status conventions | Confirm Study Web plus conditional Study Server scope | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web and Study Server page graph | Resolve scope wiring and local API proxy boundary | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | `study-web-screen-coding`, `web-work`, `server-study` entries | Confirm workflow and scope registry wiring | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Sections 1–4 | Maintain leaf targets and preserve dirty user work | `READ` |
| `.agents/target.md` | Active table and tail | Preserve existing targets and add only task leaf targets | `READ` |
| `.agents/worklog/README.md` | Read-set and mandatory preflight | Follow worklog sequencing and evidence rules | `READ` |
| `.agents/worklog/TEMPLATE.md` | Full template | Initialize this task worklog | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior and metadata | Select three `fix` worklogs | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Runtime/API and auth carry-forward | Reuse only relevant local startup facts | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Local service and fixture boundary | Avoid interfering with prior demo services/data | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Runtime/auth boundary | Avoid assuming an Admin session is available | `READ_FROM_CONTEXT` |
| `.agents/web-work/AGENTS.md` | Study Web routing and rules | Confirm web scope requirements | `READ_FROM_CONTEXT` |
| `.agents/web-work/INDEX.md` | Study Web routing | Confirm canonical subcontext | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/AGENTS.md` | Mandatory preflight and screen rules | Apply Study Web conventions | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | AD-23/AD-25 and API references | Resolve screen and API scope | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | Template, component and test rules | Keep UI changes local and tested | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Full registered workflow | Follow DD-backed screen repair/demo steps | `READ_FROM_CONTEXT` |
| `.agents/server-study/AGENTS.md` | Startup/runtime and API boundaries | Reuse current Study Server safely | `READ_FROM_CONTEXT` |
| `.agents/server-study/INDEX.md` | Runtime/database page routing | Resolve only necessary server context | `READ_FROM_CONTEXT` |
| `.agents/server-study/modules/README.md` | Guest API #05 routing and layer rules | Load only the source needed to validate the categories response shape | `READ` |
| `.agents/server-study/core/runtime.md` | Startup and health routes | Confirm server command, port and health meaning | `READ_FROM_CONTEXT` |
| `.agents/server-study/database.md` | Local status and schema boundary | Understand the read-only API #5 probe | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | Scripts and Node package versions | Use the actual build/test/start commands | `READ_FROM_CONTEXT` |
| `apps/study-client/angular.json` | Build/serve/test targets | Verify dev server proxy and focused test options | `READ_FROM_CONTEXT` |
| `apps/study-client/proxy.conf.json` | `/api/v1` target | Confirm local proxy destination | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/app.routes.ts` | Root routing | Confirm local web smoke route | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Root page mapping | Confirm `/` resolves to SH-01 | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-23/AD-25 route entries | Trace each screen route to its page | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.ts` | Component state and actions | Implement a template matching current bindings | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.css` | Existing selectors and responsive rules | Reuse existing page styles | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.spec.ts` | Current assertions | Preserve expected loaded/error/action-lock behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD23/data-access/ad23-api.service.ts` | #98/#99/#100 callers | Keep template repair from enabling unsupported writes | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD23/ui/ad23-screen.ui.ts` | Current action labels | Resolve action count and text source | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD23/data-access/ad23-api-boundary.ts` | Screen API boundary | Avoid inventing report fields | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | `renderDiscussionFields` and comments | Check exact loaded-view values rendered by the new template | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | `AdminDiscussion` projections | Use only current response fields | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen.model.ts` | Screen definition/view-state types | Confirm template-facing state types | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.ts` | Segment selection and export request | Fix narrowing at request construction | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.html` | Segment controls | Preserve current `all`/specific selection behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.spec.ts` | Existing test expectations | Align focused regression tests with current component | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD25/data-access/ad25-api.service.ts` | Request filter serialization | Verify filters are serialized without schema changes | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD25/models/ad25-export.models.ts` | Segment/filter types | Keep API type boundary unchanged | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/00-overview.md` | Current gate and source status | Keep UI claims within supported projection | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/01-ui-elements.md` | All markers and states | Map screen elements without copying unsupported prototype behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/02-events.md` | Current event behavior | Preserve read-only/disabled interaction boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/03-data-flow.md` | Read flow and states | Confirm #98-only data mapping | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/04-api-integration.md` | Caller and API limits | Avoid unsupported API/UI assumptions | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/05-business-rules.md` | Actions and unresolved gates | Keep actions locked | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/06-navigation.md` | Route and back link | Preserve registered return route | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/07-test-cases.md` | Acceptance status | Retain blocked/full-flow boundaries | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/images/README.md` | Provenance | Distinguish static design evidence from runtime | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/images/screen-clean.png` | Visual design | Compare screen shape before restoring template | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/images/screen-numbered.png` | Marker overlay | Check marker/UI mapping | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-23-DieuTraKiemDuyetThaoLuan/code.html` | Full static prototype | Compare design copy and disabled controls | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/AD-23_PLAN.md` | Scope and known blockers | Follow source plan boundaries | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/AD-23_markers.json` | Marker map | Cross-check numbered assets | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/AD-23.md` | Source DD acceptance and behavior | Keep expected/current behavior separate | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-23_dieu-tra-kiem-duyet-thao-luan/code.html` | Source HTML prototype | Check prototype provenance and behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/README.md` | Local run and health commands | Reuse current server or start only if needed | `READ_FROM_CONTEXT` |
| `apps/study-server/app/main.py` | Health route semantics | Distinguish liveness from DB access | `READ_FROM_CONTEXT` |
| `apps/study-server/app/api/v1.py` | API #5 route | Verify safe read-only proxy check | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/guest/api_05_categories/models.py` | API #5 response/query model | Validate the read-only response shape without exposing category data | `READ` |
| `apps/study-server/app/modules/guest/api_05_categories/view.py` | API #5 response construction | Confirm runtime envelope and data shape | `READ` |
| `apps/study-server/pyproject.toml` | Runtime dependencies | Confirm local server launch tooling | `READ_FROM_CONTEXT` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Khôi phục template AD-23 đúng source hiện tại | Add the missing component HTML matching current page bindings | AD-23 spec and Angular template compilation pass | 
| Thu hẹp kiểu segment filter AD-25 | Keep `all` omitted and pass only `AD25Segment` values | TypeScript accepts the filter request construction | 
| Cập nhật test AD-25 theo filter hiện tại | Replace obsolete component assertions with current segment/export assertions | Test covers `all`, `learning`, and `community` | 
| Chạy test tập trung AD-23 và AD-25 | Run only the two screen specs | Both focused specs pass | 
| Build Study Web thành công | Run production build | `npm run build` exits zero | 
| Xác nhận API Study Server local trả dữ liệu | Reuse current loopback server and make read-only health/API checks | `/health/live` and API #5 return HTTP 200 | 
| Mở Study Web local và xác nhận proxy API | Start Web and request API #5 through port 4200 | Root page and proxied categories request return HTTP 200 | 

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: local Study API/Web may already be running; inspect the current listener and reuse a verified Study Server instead of launching a duplicate.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: prior demo used isolated ports/schema; do not reuse or alter its synthetic data, and recheck current ports before local work.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: fix the two supplied build failures and make Study Web accessible locally with the local Study Server reachable through the configured API proxy.
- Canonical contract/approved DD: AD-23 renders the current #98 discussion/direct-comment projection with loading/error/loaded states; mutation controls remain locked. AD-25 treats `all` as absence of a segment filter and specific selections as `AD25Segment`. No public API or DB change is needed.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Khôi phục template AD-23 đúng source hiện tại | `0% → 100%` | Angular test build compiled the restored template and AD-23 state/action assertions passed. |
| Thu hẹp kiểu segment filter AD-25 | `0% → 100%` | Angular test build compiled the request with `AD25ExportFilters`; AD-25 tests pass. |
| Cập nhật test AD-25 theo filter hiện tại | `0% → 100%` | Regression spec covers `all`, `learning`, and `community` filter values. |
| Chạy test tập trung AD-23 và AD-25 | `0% → 100%` | Both selected specs passed: 4 tests total. |
| Build Study Web thành công | `0% → 100%` | `npm run build` exits 0 and generates the production bundle; Angular reports stylesheet budget warnings, including the existing AD-23 stylesheet. |
| Xác nhận API Study Server local trả dữ liệu | `0% → 100%` | Existing loopback Study Server returned HTTP 200 for `/health/live` and API #5 categories; GET requests were read-only. |
| Mở Study Web local và xác nhận proxy API | `0% → 100%` | Angular dev server runs at `127.0.0.1:4200`; root returns HTTP 200 and proxied API #5 returns the expected success envelope with items/pagination. |

## CURRENT_BEHAVIOR

- Source/config: user-provided build output reports missing AD-23 HTML and AD-25 segment narrowing. Previous read-only source inspection found the template absent, AD-25 `all` selection, `AD25ExportFilters.segment?: AD25Segment`, and `/api/v1` proxy to port 3003.
- Runnable tests: AD-23 spec covers success, oversized ID and 404 with moderation disabled. AD-25 spec still reflects an older component API and needs focused alignment before use.
- Runtime wiring: Reused Study Server on `127.0.0.1:3003`; `/health/live` and direct API #5 categories returned HTTP 200. Angular dev server is running on `127.0.0.1:4200`; `/` returned HTTP 200 and API #5 through the configured proxy returned HTTP 200 with the source-backed success/category-page shape. The CUA inventory found no browser and the in-app browser is unavailable, so browser visual inspection was not possible; no authenticated Admin or fixture flow was part of the selected acceptance scope.

## SOURCE_TRACE

```text
root route -> SH-01; Angular dev server -> /api/v1 proxy -> Study Server API #5 categories -> read-only database query -> success envelope
AD-23 route -> AD23Page -> AD23ApiService GET #98 -> render Discussion/direct comments or shared error state -> AD23Page spec
AD-25 controls -> AD25Page.submitExport -> AD25ApiService.requestExport(filters, format) -> JSON filters query -> API #103
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| AD-23 HTML prototype/DD describes four static disabled options, while current component/test expose three moderation actions and current returned-data states | DD marker/package, `AD23Page.moderationActions`, existing spec | `DISCREPANCY` | Follow current component/spec, keep all actions disabled, and do not invent report fields or enable mutation handlers. |
| AD-23 screen DD says #99/#100 lack local routes, while current Study Server context/source says they are wired | Current screen DD versus current server scope/source status | `DISCREPANCY` | Outside this fix; no moderation/delete request is made or enabled. |
| AD-25 page spec references obsolete `selectedScopes`/lowercase format while current page uses segment filters/uppercase formats | Current page and spec | `DISCREPANCY` | Align only the focused spec with current page request-filter behavior. |
| `/health/ready` reports configured dependencies but does not probe the DB | Current Study Server runtime source/context | `VERIFIED` | Use API #5 categories response as the DB-backed read check. |

## CHANGES

- Files changed: `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.html`, `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.ts`, `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.spec.ts`.
- CONTEXT_UPDATES: none; this fix adds the missing current template and preserves the existing API/type boundary.
- Context pages changed:
- Assumptions: Reuse the healthy API process already on port 3003; do not create Admin accounts or DB fixtures. Keep Web/API local processes running for the requested local use.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Focused AD-23/AD-25 specs using Angular `--include` | 2 files passed; 4 tests passed | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run build` from `apps/study-client` | Exit 0; production bundle generated. Existing CSS budget warnings remain, including AD-23 page CSS. | `PASS_WITH_WARNINGS` |
| `curl` direct to Study Server `/health/live` and API #5 categories | Both endpoints returned HTTP 200; API #5 success envelope and category-page structure matched source | `PASS` |
| `npm run start -- --host 127.0.0.1` from `apps/study-client` | Dev server started on `127.0.0.1:4200` and remains running in session 31963 | `PASS` |
| `curl` Study Web `/` and proxied API #5 categories | Root returned HTTP 200; proxy returned HTTP 200 with `success`, `DESIGN_RESOURCE_RETRIEVED`, `data.items[]`, and `data.pagination` | `PASS` |
| CUA browser availability | No browser app/tab available; `iab` browser could not be created | `NOT_AVAILABLE` |
| `git diff --check` | No whitespace errors | `PASS` |
| Initial API #5 envelope-shape probe | First probe assumed `data` was an array; current source defines `CategoryPage`. Corrected direct and proxy checks passed against `data.items` and `data.pagination`. | `RESOLVED_ASSUMPTION` |

## HANDOFF

- Remaining blockers: None for the selected build/local proxy acceptance. Authenticated AD-23/AD-25 flows and visual browser review were not verified.
- Next owner/action: Study Web is available at `http://127.0.0.1:4200/`; the reused Study Server remains at `http://127.0.0.1:3003/`.
