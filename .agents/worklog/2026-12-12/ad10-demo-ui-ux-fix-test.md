---
task_id: "2026-12-12-ad10-demo-ui-ux-fix-test"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD-10 route and UI -> Study API #78 GET /api/v1/admin/content/pending"]
status: "IN_PROGRESS"
---

# Worklog: AD-10 demo, UI/UX alignment, API verification

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Record router requirements without reopening the supplied file | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Global context, read-set, status and maintenance rules | Route all context loading and evidence | `READ` |
| `.agents/context-map.md` | Canonical flow and Study Web/Study Server graphs | Resolve scope and workflow dependencies | `READ` |
| `.agents/context-manifest.json` | Scope, workflow, skill and contract registry entries for AD-10 | Confirm wired Study Web workflow and API context | `READ` |
| `.agents/project/agent-control.md` | Sections 1–4 | Track leaf targets, read set, and evidence | `READ` |
| `.agents/target.md` | Active target table | Preserve existing tasks and add this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Read-set and mandatory preflight | Follow worklog workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections and fields | Initialize this task log | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Run exact-type fix preflight | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | AD-06 demo/fix/test carry-forward | Review same-type prior evidence relevant to demo workflow | `READ` |
| `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md` | Runtime/API/UI test carry-forward | Review same-type local runtime and fixture practices | `READ` |
| `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md` | Study Server startup and environment carry-forward | Review same-type server verification evidence | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules | Apply Web scope source and test rules | `READ` |
| `.agents/web-work/INDEX.md` | Web context graph | Find Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web scope rules | Apply screen implementation workflow | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web context graph | Identify required screen/API pages | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Full workflow | Apply mandatory AD screen preflight and review | `READ` |
| `.agents/web-study/design.md` | UI/UX rules relevant to admin screens | Compare AD-10 against the Study Web visual system | `READ` |
| `.agents/web-study/frontend-rules.md` | Layer and dependency rules | Keep any UI fix within the existing frontend architecture | `READ` |
| `.agents/skills/INDEX.md` | Study screen workflow skill/resource wiring | Confirm the canonical screen workflow resources | `READ` |
| `.agents/server-study/AGENTS.md` | Server scope rules | Apply server-side source and API fix rules if needed | `READ` |
| `.agents/server-study/INDEX.md` | Study Server context graph | Locate API #78 contract/source page | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-10_hang-doi-kiem-duyet-noi-dung/AD-10.md` | Screen design and annotations | Establish design intent and supported UI states | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-10_hang-doi-kiem-duyet-noi-dung/AD-10_PLAN.md` | Plan history and verified limits | Distinguish prototype claims from current contract | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-10_hang-doi-kiem-duyet-noi-dung/screen.png` | Full reference image | Visual comparison at desktop dimensions | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-10_hang-doi-kiem-duyet-noi-dung/code.html` | Prototype layout/interaction labels | Compare design structure with rendered source | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-10_hang-doi-kiem-duyet-noi-dung` | Filename-only inventory | Locate all annotated references and marker assets | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/00-overview.md` | Screen purpose/status | Establish expected behavior and design maturity | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/01-screen-flow.md` | Expected path was guessed before inventory | No such path exists; use verified package filenames below | `SKIPPED` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/02-layout.md` | Expected path was guessed before inventory | No such path exists; use verified package filenames below | `SKIPPED` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/03-interactions.md` | Expected path was guessed before inventory | No such path exists; use verified package filenames below | `SKIPPED` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/04-data-contract.md` | Expected path was guessed before inventory | No such path exists; use verified package filenames below | `SKIPPED` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/05-states.md` | Expected path was guessed before inventory | No such path exists; use verified package filenames below | `SKIPPED` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/07-test-cases.md` | AD-10 test scenarios | Check scope coverage and unresolved blockers | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/01-ui-elements.md` | UI element and marker mapping | Crosswalk all visible elements before comparison | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/02-events.md` | Event behavior | Check filter, refresh, page and row actions | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/03-data-flow.md` | Screen data flow | Trace response projection and query state | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/04-api-integration.md` | API integration | Confirm API #78 parameters, response and blocker | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/05-business-rules.md` | Business rules | Preserve unresolved moderation behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.ts` | AD-10 component state and event handlers | Trace current route-to-screen behavior before any edit | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.html` | AD-10 template | Inspect rendered controls and states | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.css` | AD-10 responsive styling | Verify visual hierarchy and breakpoints | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.spec.ts` | Focused screen tests | Re-run and extend only for verified gaps | `READ` |
| `apps/study-client/src/app/features/admin/AD10/data-access/ad10-api.service.ts` | API call and query param mapping | Trace exact #78 request shape | `READ` |
| `apps/study-client/src/app/features/admin/AD10/data-access/ad10-api-boundary.ts` | Screen/API allowlist | Verify supported filters/data contract | `READ` |
| `apps/study-client/src/app/features/admin/AD10/models/ad10-screen.model.ts` | Row mapping and response guards | Verify safe ID and page mismatch handling | `READ` |
| `apps/study-client/src/app/features/admin/AD10/ui/ad10-screen.ui.ts` | Screen-local UI component | Verify reusable UI boundary and events | `READ` |
| `apps/study-client/docs/list_screen.md` | AD-10 inventory row | Required screen preflight; verify name/route | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #78 catalog row | Required screen preflight; verify API mapping | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-10 locator row | Locate exact screen package and recorded status | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/06-navigation.md` | Navigation and route behavior | Required complete-package review | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/images/README.md` | Screenshot provenance | Confirm clean/numbered references and origin | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/images/screen-clean.png` | Clean reference | Visual comparison | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/images/screen-numbered.png` | Numbered reference | Map numbered controls to DD | `READ` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung/code.html` | Screen prototype | Compare current markup and copy to DD | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-10_hang-doi-kiem-duyet-noi-dung/AD-10_markers.json` | Marker mapping | Crosswalk visual markers with DD elements | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-10_hang-doi-kiem-duyet-noi-dung/screen_annotated.png` | Annotated reference | Confirm marker-to-element mapping visually | `READ` |
| `apps/study-client/src/app/features/admin/AD10` | Filename-only inventory | Locate API service/boundary files before opening them | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/AD-10-HangDoiKiemDuyetNoiDung` | Filename-only inventory | Confirm all eight DD sections and referenced image files | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/app.routes.ts` | Admin route/guard registration | Trace requested URL to AD-10 route and auth gate | `CHECKED_BY_TOOL` |
| `apps/study-client/proxy.conf.json` | API proxy target | Confirm local browser requests reach the Study Server | `PLANNED` |
| `apps/study-server/docs/dd/78_admin_content_pending/00_Cover.md` | Contract status | Verify DD maturity and API ownership | `READ` |
| `apps/study-server/docs/dd/78_admin_content_pending/02_Overview.md` | API purpose and auth | Establish expected endpoint behavior | `READ` |
| `apps/study-server/docs/dd/78_admin_content_pending/03_Request.md` | Request/query contract | Verify supported filters and validation | `READ` |
| `apps/study-server/docs/dd/78_admin_content_pending/04_Response.md` | Response contract | Resolve response shape and error codes from evidence | `READ` |
| `apps/study-server/docs/dd/78_admin_content_pending/05_Data_Mapping.md` | Response-to-database mapping | Check fields and query semantics | `READ` |
| `apps/study-server/docs/dd/78_admin_content_pending/06_Error.md` | Error contract | Compare runtime API errors to documented outcomes | `READ` |
| `apps/study-server/app/modules/admin/api_78_admin_content_pending` | Filename-only inventory | Locate current handler/schema before opening exact files | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/admin/api_78_admin_content_pending` | Filename-only inventory | Locate focused API tests before opening exact files | `CHECKED_BY_TOOL` |
| `apps/study-server/pyproject.toml` | Declared DB driver dependency | Diagnose local API runtime dependency state | `PLANNED` |

| `apps/study-client/package.json` | Test scripts and runtime dependencies | Verify the executable Angular test command | `READ` |
| `apps/study-client/angular.json` | Test builder and target | Confirm the screen spec is runnable | `READ` |
| `apps/study-client/src/styles.css` | Global stylesheet imports loaded by the Angular test builder | Identify the unresolved stylesheet that blocks the focused AD-10 test build; preserve the unrelated pre-existing edit | `PLANNED` |
| `.agents/server-study/database.md` | Current local DB boundaries and verification | Confirm a DB-backed screen request can use only the intended local target | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/admin/api_78_admin_content_pending/view.py` | Auth, query, response assembly | Trace API #78 caller/callee and side effects | `READ` |
| `apps/study-server/app/modules/admin/api_78_admin_content_pending/validate.py` | Query validation | Verify exact query bounds and contract | `READ` |
| `apps/study-server/app/modules/admin/api_78_admin_content_pending/models.py` | API response types | Verify current response shape | `READ` |
| `apps/study-server/app/modules/admin/api_78_admin_content_pending/query.py` | Count/list SQL and filters | Verify read-only DB behavior and data projection | `READ` |
| `apps/study-server/tests/modules/admin/api_78_admin_content_pending/test_admin_content_pending.py` | Focused tests | Verify auth, query, error and response behavior | `CHECKED_BY_TOOL` |

| `.agents/server-study/modules/README.md` | Admin module layer context | Load API module boundary only if a backend fix is needed | `CHECKED_BY_TOOL` |
| `.agents/server-study/tests.md` | Current server test conventions/status | Select and interpret focused API test evidence | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin` | Filename-only route inventory after app.routes.ts import trace | Locate the Admin group route without broad app search | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API #78 route registration and dependency | Trace API caller to module handler | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #78 descriptor | Verify the exact API registry entry used by AD10ApiService | `PLANNED` |

| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route definitions | Trace URL to AD10Page and route auth structure | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin session gate and child route shell | Verify authenticated route behavior without bypass | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin shell template | Confirm the login gate renders outside routed page | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin session and login calls | Verify token/session source for local browser test | `PLANNED` |
| `apps/study-server/docs/dd/78_admin_content_pending` | Filename-only inventory | Confirm exact DD/open-question/verification filenames before reading them | `CHECKED_BY_TOOL` |
| `apps/study-server/docs/dd/78_admin_content_pending/OPEN_QUESTIONS.md` | Contract open questions | Preserve unresolved Content/Page and query decisions | `READ` |
| `apps/study-server/docs/dd/78_admin_content_pending/VERIFICATION_REPORT.md` | Existing API verification boundary | Avoid claiming runtime/schema evidence from static tests | `READ` |


| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Shared Content row display projection | Trace status text mapping before a screen-local correction | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Shared Admin Content and Page types | Check exact response field types used by AD-10 | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study Web và Study API local khởi động | Verify both local demo services respond at their configured ports | HTTP response from web route and health endpoints; recorded runtime output |
| Đối chiếu AD-10 với DD và Stitch | Compare screen source and rendered behavior with the screen/API docs | Worklog evidence identifies each supported mismatch or confirms alignment |
| Sửa sai lệch UI/UX AD-10 đã xác minh | Apply the smallest source change for an evidenced mismatch | Focused screen tests and browser rendering show the corrected behavior |
| Xác minh API #78 theo DD và source | Verify endpoint behavior and only fix a confirmed backend defect | Focused API tests and runtime response evidence; no guessed contract fields |
| Chạy kiểm thử tập trung cho AD-10 và API #78 | Execute the focused frontend and backend tests | Both command results recorded with pass/fail and any baseline warning |
| Kiểm thử route AD-10 trên trình duyệt local | Inspect authenticated AD-10 flow and supported states | Browser evidence covers empty/populated state or records the exact auth blocker |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/opt/node-v22.23.4/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: its separate AD-06 task permitted isolated PostgreSQL synthetic fixtures; that permission does not carry to AD-10, which will not seed DB data.
  - path: `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md`
    - carry_forward: AD-02 browser auth had no existing Admin and no user-approved fixture; do not bypass auth or create an account for this task.
  - path: `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md`
    - carry_forward: server `uv sync` and direct SQLAlchemy DB probe had passed previously; stale process/config can recur, so verify current process and DB-backed route before claiming runtime success.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: AD-10 queue moderation screen must provide correct UI, UX, logic and behavior; compare it against the matching Stitch/DD assets and repair evidenced mismatches. If runtime API errors occur, use DD #78 before making a backend fix. `Study FE scope: screens=AD-10; APIs=#78`. `Study FE scope: screens=AD-10; APIs=#78`.
- Canonical contract/approved DD: API #78 DD is Draft/Needs Confirmation and contains unresolved response/pagination/type questions; do not invent fields. Use the latest screen requirement and current source/tests, recording any contract discrepancy instead of silently reconciling it.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Xác nhận Study Web và Study API local khởi động | `0% → 0%` | Initial target; acceptance requires current process/HTTP checks recorded below. |
| Đối chiếu AD-10 với DD và Stitch | `0% → 0%` | Initial target; acceptance requires current source and matching assets reviewed. |
| Sửa sai lệch UI/UX AD-10 đã xác minh | `0% → 0%` | Initial target; changes must be evidence-backed and minimal. |
| Xác minh API #78 theo DD và source | `0% → 0%` | Initial target; do not treat unauthenticated 401 as API defect. |
| Chạy kiểm thử tập trung cho AD-10 và API #78 | `0% → 0%` | Initial target; run focused frontend and backend commands. |
| Kiểm thử route AD-10 trên trình duyệt local | `0% → 0%` | Initial target; authenticated browser access may require a local Admin session. |

## CURRENT_BEHAVIOR

- Source/config: Prior discovery found AD-10 at `/admin/content/pending`, wired to API #78; re-check before changes. Local Study Web and Study API were started in the prior turn.
- Runnable tests: Prior discovery found 5 focused frontend tests and 23 API tests passing; re-run after source review.
- Runtime wiring: Prior discovery found local DB queue empty and browser route redirects to Admin login. Unauthenticated API returns `401 DESIGN_AUTHENTICATION_REQUIRED`, an expected gate. Re-check relevant runtime evidence.

## SOURCE_TRACE

```text
admin route -> AD-10 component -> AD10ApiService -> GET API #78 -> Study Server handler -> read-only pending-content query -> Page<Content> response -> AD-10 state/template/tests
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Prototype includes title/lecturer search, course display name, submit time and 30-second polling not present in the screen/API source contract | Prior discovery of Stitch, current UI boundary and API #78 DD; re-check exact sources | `DISCREPANCY` | Do not fabricate fields or claim unsupported behavior; preserve API-supported filters until approved contract changes exist. |
| API catalog response `Content` conflicts with local handler and frontend expecting `Page<Content>` | Prior discovery of API #78 DD, handler and frontend tests; re-check | `DISCREPANCY` | Keep local current behavior unless the live response proves a defect; DD remains draft/open. |

## CHANGES

- Files changed:
- CONTEXT_UPDATES:
- Context pages changed:
- Assumptions: No local DB seeding or writes; use supported API contract and fixture-backed screen behavior when populated state is needed.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| | | |

## HANDOFF

- Remaining blockers: Authenticated browser inspection requires a usable local Admin session; do not bypass the auth guard or create account/content data.
- Next owner/action: Continue exact-type worklog preflight, context load, source comparison, minimal repair if needed, focused verification, then close targets with evidence.
