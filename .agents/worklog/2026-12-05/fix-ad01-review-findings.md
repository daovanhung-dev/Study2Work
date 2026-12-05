---
task_id: "2026-12-05-fix-ad01-review-findings"
date: "2026-12-05"
primary_task_type: "fix"
secondary_task_types: ["coding", "docs", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD-01 -> Study API #101 GET /api/v1/admin/reports/summary"]
status: "VERIFIED"
---

# Worklog: Fix AD-01 review findings

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied root router context | Apply routing and task rules without reopening the supplied file | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope/read-set/status/target rules | Confirm the registered scope graph and source-evidence rules | `READ` |
| `.agents/context-map.md` | Study Web, Study Server, API contract and workflow graph | Route this cross-scope fix | `READ` |
| `.agents/context-manifest.json` | `web-work/study-web`, `server-study`, relevant workflow/contract entries | Confirm machine-readable context wiring | `READ` |
| `.agents/project/INDEX.md` | Project cross-scope load order | Locate relevant global boundary pages | `READ` |
| `.agents/project/agent-control.md` | Target, read-set, worklog and communication rules | Track leaf targets and evidence | `READ` |
| `.agents/project/dependencies.md` | Study Web/API dependency section | Update only the relevant stale cross-scope dependency note | `READ` |
| `.agents/project/contracts.md` | Study OpenAPI status | Preserve the formal Study contract status | `READ` |
| `.agents/target.md` | Active target table | Add and close this task's leaf targets without changing existing rows | `READ` |
| `.agents/worklog/README.md` | Worklog/read-set/preflight contract | Follow canonical worklog process | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Required worklog structure | Match required worklog fields | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Exact-type selector invocation | Complete mandatory fix-worklog preflight | `READ` |
| `scripts/validate-agent-context.mjs` | Baseline and final invocation | Compare context findings before/after targeted context updates | `CHECKED_BY_TOOL` |
| `/tmp/study2work-context-baseline.log` | Output captured from pre-edit context validator run | Compare final validator findings against the existing repository baseline | `CHECKED_BY_TOOL` |
| `/tmp/study2work-context-final.log` | Output captured from final context validator run | Compare validator findings with the pre-edit baseline without treating existing repository debt as task regression | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-05/fix-ad01-review-findings.md` | Current worklog; selector self-match | Exclude the active record from prior-worklog carry-forward | `SKIPPED` |
| `.agents/worklog/2026-11-22/enable-admin-course-creation.md` | Selected fix worklog | Carry forward cross-scope AD-01/API #101 limits and preserve unrelated changes | `READ` |
| `.agents/worklog/2026-11-22/fix-admin-user-create.md` | Selected fix worklog | Carry forward API #101 contract/runtime boundaries | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web routing and boundaries | Confirm parent scope rules | `READ` |
| `.agents/web-work/INDEX.md` | Study Web parent page graph | Route to Study Web context | `READ` |
| `.agents/web-work/study/AGENTS.md` | AD-01 and API #101 current-source statements | Correct stale Study Web context assertions | `READ` |
| `.agents/web-work/study/INDEX.md` | AD-01/API #101 status and tests | Preserve current screen/API evidence | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD/source/verification rules | Follow Study screen fix workflow | `READ` |
| `.agents/web-study/frontend-rules.md` | Study Angular layers and source/contract rule | Ensure no unsupported UI behavior is inferred | `READ` |
| `.agents/server-study/AGENTS.md` | API #101 status and no-invention rules | Confirm server scope guidance | `READ` |
| `.agents/server-study/INDEX.md` | API route/module/test page graph | Locate relevant server context | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #101 current route/status entry | Update unsupported “approved KPI” wording | `READ` |
| `.agents/server-study/modules/README.md` | API #101 module status row | Remove unsupported metric approval claim | `READ` |
| `.agents/server-study/tests.md` | API #101 focused test status | Record existing verification evidence | `READ` |
| `.agents/server-study/workflows/README.md` | Fix/verification sequence | Follow server fix workflow | `READ` |
| `apps/study-client/docs/reviews/AD-01-DashboardQuanTri/UI.md` | Findings #1–#2 | Keep review findings as input and distinguish unresolved product decisions | `READ` |
| `apps/study-client/docs/reviews/AD-01-DashboardQuanTri/events.md` | Findings #1–#2 and trace links | Identify requested source-note/DD corrections | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-api-boundary.ts` | `sourceNote` | Correct the false “approved metrics” claim | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin primary navigation and report link | Verify the current menu route noted in the review | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-01/02/06/10/24 route declarations | Verify current navigation destinations noted in the review | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-shortcuts.ts` | Three AD-01 shortcut destinations | Verify current shortcut routes noted in the review | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-report.service.ts` | API #101 caller | Confirm current request wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD01/models/ad01-report.model.ts` | Metric keys, labels and date range | Confirm locally implemented values without approving policy | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.ts` | Load/period/refresh behavior | Confirm current client event behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.html` | Period/refresh controls and current state | Confirm current UI wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-metrics.html` | Card labels and loading/ready/error display | Confirm current card behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.spec.ts` | Existing AD-01 regression cases | Run the focused Angular verification selected by the user | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/00-overview.md` | Current behavior and unresolved KPI/date status | Preserve accurate overview while syncing adjacent DD pages | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/01-ui-elements.md` | Current-source note and rows #11–#16 | Update current state while preserving screenshot expectation | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/02-events.md` | Current-source note and EV-01–EV-04/EV-06 | Correct stale current event descriptions | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/03-data-flow.md` | Current-source note/state mapping | Correct stale runtime/data-flow claims | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/04-api-integration.md` | Current source summary and unresolved policy | Cross-check source facts and preserve open questions | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/05-business-rules.md` | Gate/status and current-source blocker list | Replace “not implemented” claims while preserving unapproved rules | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/06-navigation.md` | Current route/source status for quick links and reports | Correct stale route-wiring claims | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/07-test-cases.md` | Current-source note and blocker summary | Record existing tests/source status without claiming runtime verification | `READ` |
| `apps/study-server/app/api/v1.py` | API #101 route around lines 3935–3985 | Verify current route contract/wiring | `READ` |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/validate.py` | Auth/date normalization | Confirm current role/date behavior | `READ` |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/models.py` | Response model | Confirm current envelope fields | `READ` |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/query.py` | Four count queries | Confirm exact local aggregate sources and inclusive bounds | `READ` |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/view.py` | Metric mapping/error handling | Confirm current local response behavior | `READ` |
| `apps/study-server/tests/modules/admin/api_101_admin_reports_summary/test_admin_reports_summary.py` | Focused API #101 tests | Run the focused server verification selected by the user | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/02_Overview.md` | Runtime state, auth conflict and security note | Correct current source claims while keeping contract Draft | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/00_Cover.md` | Runtime-status summary | Align the API DD cover with current local route source while retaining Draft status | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/01_Lich_su.md` | Historical change entries | Preserve prior decisions and avoid rewriting historical state | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/03_Request.md` | Header/date rules and current behavior | Separate local behavior from approved request policy | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/04_Response.md` | Expected response contract | Preserve the Draft response contract and note source discrepancy only if needed | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/05_Data_Mapping.md` | Auth, query/metric mapping and request matrix | Correct “not implemented” claims; keep formulas DERIVED | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/06_Error.md` | Current error behavior and envelope | Record local 422/runtime mapping and catalog discrepancy | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/07_table.md` | Expected metric mapping | Keep expected metrics distinct from locally returned counts | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/OPEN_QUESTIONS.md` | Q-101-01–09 and dated macro-review | Preserve open product decisions; update stale evidence | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/PLAN_RESULT.md` | Runtime/verification result | Update status from current source and test evidence | `READ` |
| `apps/study-server/docs/dd/101_admin_reports_summary/VERIFICATION_REPORT.md` | Original source-validation finding | Add a current-status pointer without rewriting historical results | `READ` |
| `apps/study-client/package.json` | Test scripts | Confirm exact focused Angular test command | `READ` |
| `apps/study-client/.nvmrc` | Required Node runtime | Use the Study Web test runtime; file absent | `CHECKED_BY_TOOL` |
| `apps/study-client/package-lock.json` | Locked JavaScript dependencies | Check for reproducible dependency install; file absent | `CHECKED_BY_TOOL` |
| `/home/daovh/.npm/_logs/2026-12-05T04_25_50_304Z-debug-0.log` | Tail of npm install diagnostic | Diagnose why the focused Angular test runner is unavailable | `READ` |
| `apps/study-client/docs/list_screen.md` | AD-01 screen inventory entry | Complete the registered Study Web screen preflight | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #101 inventory entry | Complete the registered Study Web endpoint preflight | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-01 package locator entry | Confirm package name and current DD status | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/images/README.md` | Image provenance/status | Interpret clean and annotated references | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/images/screen-clean.png` | Original screenshot visual | Verify design context for findings #13–#16 | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/images/screen-numbered.png` | Marked screenshot visual | Verify markers #11–#16 mapping | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01.md` | Source screen design contract | Preserve expected behavior and KPI design claims | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01_PLAN.md` | Source screen plan/acceptance | Keep unresolved approval gates intact | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01_markers.json` | Marker identities for #11–#16 | Verify design elements without changing expected labels | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-01_dashboard-quan-tri/code.html` | Prototype interactions for AD-01 | Distinguish historical prototype events from Angular source | `READ` |
| `apps/study-server/pyproject.toml` | Test/tool configuration | Confirm exact focused server test command | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sửa ghi chú source API #101 trong AD-01 | Replace the false approval claim with local-wiring/DERIVED status | `sourceNote` no longer claims KPI/date policy approval |
| Đồng bộ hiện trạng trong DD màn AD-01 | Update current-source descriptions for metric, date, API, refresh and navigation wiring | DD distinguishes current source from expected screenshot and keeps KPI/date policy open |
| Đồng bộ DD API #101 theo source hiện tại | Update API runtime/auth/date/query/error facts and dated verification pointer | DD records source/test facts without changing Draft contract or unresolved decisions |
| Cập nhật context Study liên quan AD-01 | Correct only the registered Study Web/Server/project dependency statements found stale | Context pages match local route wiring and retain formal contract/policy gaps |
| Xác minh các thay đổi AD-01 | Run focused Angular/server tests and documentation/context checks | Commands/results recorded; no new validator or diff errors; target rows removed after evidence |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-11-22/enable-admin-course-creation.md`
    - carry_forward: API #104 work is separate from AD-01; preserve its source/context changes. Its recorded prior AD-01 evidence warns that fake-DB tests do not prove live schema or deployment.
  - path: `.agents/worklog/2026-11-22/fix-admin-user-create.md`
    - carry_forward: This log concerns AD-02/API #105; preserve the user-approved flow and avoid conflating it with AD-01. It contains no direct API #101 evidence.
- Selector self-matched the active worklog; it was skipped as prior evidence.
- shortage: `none` (16 available; two historical selected worklogs reviewed)

## EXPECTED_BEHAVIOR

- Requirement: Correct the AD-01 findings the user approved for implementation.
- User decisions: Keep existing record-count KPIs and active date presets as locally implemented `DERIVED` behavior; do not align metrics to Stitch, change date policy, or mark either policy approved. Run focused Angular and Study Server checks.
- Canonical boundary: API #101 remains `Draft — Needs Confirmation`; the formal Study OpenAPI contract remains `NOT_FOUND`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sửa ghi chú source API #101 trong AD-01 | `new → 0%` | Leaf target added; verify the constant no longer claims policy approval. |
| Đồng bộ hiện trạng trong DD màn AD-01 | `new → 0%` | Leaf target added; update current state only, preserve expected screenshot and open decisions. |
| Đồng bộ DD API #101 theo source hiện tại | `new → 0%` | Leaf target added; update local source facts without closing Draft/open questions. |
| Cập nhật context Study liên quan AD-01 | `new → 0%` | Leaf target added; correct relevant registered pages only. |
| Xác minh các thay đổi AD-01 | `new → 0%` | Leaf target added; run selected focused checks and required context/diff verification. |

### Final completion evidence — 2026-12-05

| Target | From → to | Evidence |
|---|---:|---|
| Sửa ghi chú source API #101 trong AD-01 | `0% → 100%` | Source note now describes local wiring and DERIVED/unapproved policy; focused tests pass. |
| Đồng bộ hiện trạng trong DD màn AD-01 | `0% → 100%` | DD separates local caller/preset/route behavior from screenshot expectations and open policy; client tests pass 6/6. |
| Đồng bộ DD API #101 theo source hiện tại | `0% → 100%` | API DD records route/auth/date/query/error facts and 9/9 focused tests while remaining Draft. |
| Cập nhật context Study liên quan AD-01 | `0% → 100%` | Study Web/Server/project contexts and screen/API inventories now match local source and unresolved decisions. |
| Xác minh các thay đổi AD-01 | `0% → 100%` | Focused tests pass; `git diff --check` passes; validator output matches baseline exactly. |

## CURRENT_BEHAVIOR

- Source/config: `AD01Page`/`AD01ReportService` send inclusive selected bounds to the locally routed API #101; a shared `ADMIN` guard precedes date normalization and four read-only created-record counts. Admin shortcuts and report navigation are routed. These values and date rules remain `DERIVED`.
- Runnable tests: `npm test -- --include='src/app/features/admin/AD01/pages/ad01-page.spec.ts'` passed 6/6; `uv run pytest -q tests/modules/admin/api_101_admin_reports_summary/test_admin_reports_summary.py` passed 9/9 with one upstream deprecation warning.
- Runtime wiring: Local source and fake-session/client tests are verified; live browser, PostgreSQL schema and deployment are not verified.

## SOURCE_TRACE

```text
AD01Page -> AD01ReportService -> AdminApiService -> API #101 route
  -> ADMIN guard/date normalization -> four independent COUNT queries
  -> Report summary envelope -> AD-01 metric cards
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| KPI keys/formulas/card mapping | Review + API #101 DD say keys/formulas and matching to Stitch cards are not approved; current source returns four created-record counts | `DERIVED` | Preserve counts and keep visual/semantic mismatch open |
| Date range policy | Review/API #101 DD say policy unapproved; current code has inclusive Vietnam-calendar presets and API fallback | `DERIVED` | Preserve current controls and document behavior without approval claim |
| AD-01/API #101 current wiring | Current client/page/service and API route/module/query/model/validator/view are source-wired; focused Angular 6/6 and server 9/9 tests passed | `VERIFIED` | Correct source status only; local tests do not verify live deployment |
| Study OpenAPI contract | Context registry says contract placeholder only | `NOT_FOUND` | Do not claim generated or canonical API contract coverage |

## CHANGES

- Files changed: AD-01 source note; AD-01 screen DD pages 01/02/03/05/06/07; API #101 DD pages 00/02/03/05/06 plus OPEN_QUESTIONS, PLAN_RESULT and VERIFICATION_REPORT; API #101 source comments; Study Web inventory/context, Study Server route/module/test context and project dependencies.
- CONTEXT_UPDATES: Study Web now states AD-01/#101 is locally wired while policy and live runtime remain open; Study Server/project pages no longer imply approved KPI/date policy; focused test evidence is dated 2026-12-05.
- Context pages changed: `.agents/web-work/study/AGENTS.md`, `.agents/web-work/study/INDEX.md`, `.agents/server-study/apis/declared-routes.md`, `.agents/server-study/modules/README.md`, `.agents/server-study/tests.md`, `.agents/project/dependencies.md`, `apps/study-client/docs/list_screen.md`, `apps/study-client/docs/list_endpoint.md`.
- Assumptions: preserve pre-existing unrelated dirty state; no API/schema/migration changes; retain review artifacts as historical evidence.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type fix --limit 3` | 16 available; three selected including the active worklog self-match; two historical fix worklogs reviewed. | `VERIFIED` |
| `npm install --legacy-peer-deps --no-package-lock --no-audit --no-fund` from `apps/study-client/` | Installed 312 packages; no lockfile or package manifest was written. The default install first failed in npm Arborist with a null `edgesOut` error. | `VERIFIED_SETUP` |
| `npm test -- --include='src/app/features/admin/AD01/pages/ad01-page.spec.ts'` from `apps/study-client/` | 1 test file passed; 6 tests passed. | `VERIFIED` |
| `uv run pytest -q tests/modules/admin/api_101_admin_reports_summary/test_admin_reports_summary.py` from `apps/study-server/` | 9 passed; one upstream Starlette/httpx `TestClient` deprecation warning. | `VERIFIED` |
| `node scripts/validate-agent-context.mjs` (baseline) | Exit 1; pre-existing missing `db-admin` scope/source and contract paths, broken db-admin links, and stale groups including server-study/web-work/study-web. | `VERIFIED_BASELINE` |
| `rg` stale-current-state assertion scan | Only historical pre-route assertions remain in `VERIFICATION_REPORT.md`, explicitly labeled as a historical snapshot. | `VERIFIED` |
| `git diff --check` | No whitespace errors. | `VERIFIED` |
| `node scripts/validate-agent-context.mjs` (final) | Exit 1; 1,896 output lines exactly match baseline, with zero new or resolved findings. Existing validator debt remains outside this task. | `VERIFIED_BASELINE` |

## HANDOFF

- Remaining blockers: None anticipated for source-note/current-state documentation corrections; KPI/date policy remains open by user decision.
- Next owner/action: None after focused checks and context validation; future KPI policy change requires approved definitions.
