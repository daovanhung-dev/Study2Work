---
task_id: "2026-12-12-ad03-demo-ui-ux-logic-fix-test"
date: "2026-12-12"
primary_task_type: "test"
secondary_task_types: ["fix", "coding"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD03 -> Study Server API #69 GET /api/v1/admin/users/{user_id}; API #69 reads the legacy users profile projection."]
status: "PARTIAL"
---

# Worklog: Kiểm thử demo và sửa sai lệch AD03

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Task router and repository rules supplied in task context | Required scope, read-set, worklog, and target controls | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Router bootstrap instructions | Confirm required context loading sequence | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web/Study Server page graph | Resolve screen workflow and cross-scope dependency | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Study Web skills, workflows, source roots; Study Server registration | Verify wired context for AD03 and API #69 | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Target/worklog rules | Keep progress in the required target table and worklog | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Active target table and current diff | Preserve active work and add only AD03 leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog/read-set and preflight rules | Initialize this task worklog correctly | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Use the canonical task record | `READ` |
| `scripts/select-worklogs.mjs` | Selector metadata behavior | Select exact-type `test` history | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/ad03-demo-ui-ux-logic-fix-test.md` | Current task classification, READ_PLAN and existing findings | Selector included the current entry as newest exact-type match; verify the recorded preflight | `READ` |
| `.agents/worklog/2026-12-12/ad07-demo-test-fix.md` | Prior AD07 test/demo worklog | Carry forward relevant local test and fixture-safety conventions | `READ` |
| `.agents/worklog/2026-12-12/ad19_ui_ux_logic_test.md` | Prior AD19 UI/test worklog | Carry forward relevant browser QA and service handling constraints | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules | Apply the correct frontend conventions | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | Study Web source/context routes | Identify AD03 implementation context | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen package and demo/test workflow | Follow the registered AD03 implementation workflow | `READ_FROM_CONTEXT` |
| `.agents/web-study/design.md` | Tokens, typography, responsive rules | Set the visual baseline for comparison | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular structure and UI rules | Constrain frontend changes | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server rules | Apply server conventions if API #69 needs a fix | `READ_FROM_CONTEXT` |
| `.agents/server-study/INDEX.md` | Server API/data context map | Trace API #69 ownership | `READ_FROM_CONTEXT` |
| `.agents/server-study/core/runtime.md` | Runtime configuration and start command | Confirm current local service boundary | `READ_FROM_CONTEXT` |
| `.agents/server-study/core/database-security.md` | DB/query security conventions | Prevent unapproved data or schema changes | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_screen.md` | AD03 inventory row | Confirm screen purpose, API and adjacent screens | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_endpoint.md` | AD03 endpoint row | Confirm API ID and path | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD03 package locator | Resolve canonical screen package | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/00-overview.md` | Status, scope, acceptance blockers | Keep expected behavior separate from current behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/01-ui-elements.md` | Marker mapping and field constraints | Compare visible elements with the implementation | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/02-events.md` | AD03 event outcomes | Validate request, error and navigation behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/03-data-flow.md` | Profile data flow | Trace API values to rendered fields | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/04-api-integration.md` | #69 field mapping and constraints | Compare fields and PII handling to API response | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/05-business-rules.md` | Gates and open questions | Preserve unsupported permissions/audit claims | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/06-navigation.md` | Back/edit/status navigation | Verify route destinations and disabled actions | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/07-test-cases.md` | Existing test case references | Compare current tests to requested acceptance | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/images/README.md` | Screenshot provenance | Treat screenshots as design evidence only | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/images/screen-clean.png` | Full-size reference | Visual comparison baseline | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/images/screen-numbered.png` | Numbered marker map | Map visual elements to the DD | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-03-ChiTietNguoiDung/code.html` | Static prototype | Compare structure while preserving source/runtime boundaries | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/AD-03.md` | Screen plan, source status, blockers | Reconcile Stitch with the latest screen DD | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/AD-03_PLAN.md` | Design decisions and markers | Understand prototype intent and caveats | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/AD-03_markers.json` | Marker IDs and element map | Use only existing marker IDs | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/AD-03_markers.svg` | Annotated layout | Compare the marker placement | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/screen.png` | Original Stitch image | Compare visual hierarchy | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/screen_annotated.png` | Numbered Stitch image | Crosswalk elements with DD markers | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/code.html` | HTML prototype | Confirm prototype-only behavior and claims | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/reviews/AD-03-ChiTietNguoiDung/UI.md` | Prior UI findings | Carry forward unresolved PII and design findings | `READ` |
| `apps/study-client/docs/reviews/AD-03-ChiTietNguoiDung/events.md` | Prior event/API findings | Carry forward API wiring and permission boundaries | `READ` |
| `apps/study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio` | Diagram AC-31 only | Use business flow and actor precondition for AD03 | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/00_Cover.md` | API #69 status and endpoint | Establish contract maturity | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/69_admin_user_detail/02_Overview.md` | API purpose and auth | Compare AC-31 to current API policy | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/69_admin_user_detail/03_Request.md` | Request path/auth | Verify route ID and request shape | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/69_admin_user_detail/04_Response.md` | UserProfile success envelope | Verify response fields and business code | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/69_admin_user_detail/05_Data_Mapping.md` | DB projection and field mapping | Verify runtime schema and nullable fields | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/06_Error.md` | API #69 error set | Validate server/client error behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/69_admin_user_detail/OPEN_QUESTIONS.md` | Permission, PII, nullability, lifecycle, deployment | Keep unresolved behavior explicit | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/PLAN_RESULT.md` | Derived contract notes | Avoid treating local fallback as approved policy | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/VERIFICATION_REPORT.md` | Verification evidence and limits | Separate fake tests from live runtime | `READ` |
| `apps/study-server/README.md` | Local startup and Admin bootstrap instructions | Determine demo setup without creating accounts | `READ` |
| `apps/study-server/app/core/database.py` | Engine/session/query helpers | Verify read-only DB metadata probe | `READ` |
| `apps/study-server/app/core/config.py` | Settings source | Understand local DB configuration without exposing secrets | `READ` |
| `apps/study-server/app/api/v1.py` | API #69 route registration | Trace route to handler | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/view.py` | Auth, ID parsing, DB query, response | Trace backend request/effects | `READ` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/query.py` | Safe profile SQL projection | Verify fields selected and password excluded | `READ` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/models.py` | Response envelope model | Verify response shape | `READ` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/validate.py` | Auth and signed-int64 parsing | Verify request validation | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/student/api_04_users_me/models.py` | Shared UserProfile shape | Verify nullable/required fields | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/admin/api_69_admin_user_detail/test_admin_user_detail.py` | Focused API #69 tests | Verify backend regression coverage | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.ts` | Route ID, state, navigation, field mapping | Trace AD03 UI logic | `READ` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.html` | Visible content and accessible states | Compare runtime template behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.css` | Responsive layout and visual tokens | Compare styling to Study Web guidance | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.spec.ts` | Focused AD03 cases | Test screen states and user-visible fields | `READ` |
| `apps/study-client/src/app/features/admin/AD03/data-access/ad03-api.service.ts` | API #69 invocation | Trace client request | `READ` |
| `apps/study-client/src/app/features/admin/AD03/data-access/ad03-api-boundary.ts` | API descriptor boundary | Verify supported API wiring | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD03/models/ad03-screen.model.ts` | Screen definition composition | Verify metadata source | `READ` |
| `apps/study-client/src/app/features/admin/AD03/ui/ad03-screen.ui.ts` | Screen metadata and fields | Check metadata against rendered fields | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | User profile projection and ID rendering | Trace profile values to visible fields | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Route state and errors | Verify loading/error transitions | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Bearer token and API transport | Trace auth to API #69 | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Login/session behavior | Determine authenticated demo requirement | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD03 and adjacent routes | Verify navigation targets | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | Start/test scripts | Run focused frontend verification | `READ` |
| `apps/study-client/angular.json` | Test/dev-server target and proxy | Run tests and identify API proxy | `READ` |
| `apps/study-client/proxy.conf.json` | Local API target | Confirm web-to-server path | `READ_FROM_CONTEXT` |
| Current local `public.users` catalog | Column names/types/nullability only | Confirm query compatibility without reading user PII | `CHECKED_BY_TOOL` |
| Current local `public.users` profile-completeness aggregates | Total rows and null counts only for API #69 required fields; no IDs/contact values | Check for stored nulls that could make the required `UserProfile` mapping fail | `CHECKED_BY_TOOL` |
| Current local web/API process and HTTP health/route checks | Process cwd/listeners and GET responses | Preserve already-running services and verify runtime | `CHECKED_BY_TOOL` |
| Local browser binary inventory | `command -v` for Google Chrome/Chromium | Use an available isolated local browser path because CUA browser providers are unavailable | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study Web và Study API AD03 đang chạy từ workspace | Verify service cwd and health without restarting | Process cwd matches this checkout; health and frontend route GETs return 200 |
| Đối chiếu logic và field mapping AD03 với DD, AC-31 và API #69 | Crosswalk source events, fields, routes and contracts | Worklog records current behavior and all discrepancies |
| Mở route AD03 trên browser bằng phiên Admin local | Navigate to an authenticated local detail route | AD03 renders from the real local API or the exact blocker is recorded |
| So sánh bố cục AD03 trên viewport desktop với Stitch | Compare desktop runtime layout against the reference | Desktop screenshot and marker comparison recorded |
| So sánh bố cục AD03 trên viewport mobile với Study design | Inspect mobile wrapping, overflow and controls | Mobile screenshot and responsive results recorded |
| Sửa sai lệch UI/UX AD03 đã tái hiện | Correct a reproduced, source-backed UI discrepancy | UI tests pass and the rendered discrepancy is removed |
| Xác minh API #69 với phiên Admin và user_id demo | Call the real detail endpoint with local credentials | Success fields and error behavior match DD #69 |
| Sửa lỗi backend API #69 sau khi tái hiện | Apply a minimal backend correction only for a reproduced defect | API regression tests pass with unchanged DD contract |
| Chạy kiểm thử Angular tập trung AD03 | Run the focused AD03 spec | All focused Angular cases pass |
| Chạy pytest tập trung API #69 | Run the focused API #69 test module | All focused backend cases pass |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type test --limit 3` (available 14; selected 3; status READY)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad03-demo-ui-ux-logic-fix-test.md`
    - carry_forward: This selector result includes its own current task entry; retain it in the read-set and use it as the task record, not as prior evidence.
  - path: `.agents/worklog/2026-12-12/ad07-demo-test-fix.md`
    - carry_forward: Historical local PostgreSQL password failures are superseded by the current successful DB connection/schema probe; do not seed fixture data unless the database is confirmed disposable.
  - path: `.agents/worklog/2026-12-12/ad19_ui_ux_logic_test.md`
    - carry_forward: A prior Admin demo reached only the unauthenticated login gate; current CUA is unavailable, while Chrome is installed. Recheck current browser/runtime rather than relying on historical results.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Run or use the already-running Study Web and Study Server, compare AD03 UI/UX/logic and data with the screen documents, correct confirmed mismatches, and test AD03. If API #69 fails, use its DD before making a minimal backend correction.
- Business flow: AC-31 requires an authenticated Admin with user-management permission; selecting a user reads API #69. Update/status/delete are distinct downstream operations.
- Screen/API basis: API #69 GET returns a `UserProfile` with `id`, `full_name`, `email`, nullable `phone`/`avatar_url`, `role`, `status`, and timestamps. The AD03 DD is blocked on permission, PII, enum/lifecycle and audit policy; prototype 204/sync/audit/retention/RBAC claims are not supported by #69.
- Practical defaults authorized by the user: keep current source's full email/phone visibility for an Admin session; render raw role/status; keep unsupported audit/sync/retention claims absent and downstream actions disabled.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Xác nhận Study Web và Study API AD03 đang chạy từ workspace | `0% → 100% → REMOVED` | Process cwd paths match this checkout; health and route GET checks returned 200; completed row removed after recording evidence. |
| Đối chiếu logic và field mapping AD03 với DD, AC-31 và API #69 | `0% → 100% → REMOVED` | Screen package, Stitch, AC-31, API #69 DD, current page/mapping and tests were cross-checked; completed row removed after recording evidence. |
| Mở route AD03 trên browser bằng phiên Admin local | `0% → 0%` | Headless Chrome reached the Admin login gate at `/admin/users/17`; authenticated route remains blocked without a session/user ID. |
| So sánh bố cục AD03 trên viewport desktop với Stitch | `0% → 0%` | Screenshot is the login gate, not AD03; no authenticated visual comparison is claimed. |
| So sánh bố cục AD03 trên viewport mobile với Study design | `0% → 0%` | No authenticated mobile screen is available. |
| Sửa sai lệch UI/UX AD03 đã tái hiện | `0% → 0%` | No rendered AD03 mismatch was reproduced; current source already omits unsupported Stitch claims. |
| Xác minh API #69 với phiên Admin và user_id demo | `0% → 0%` | Unauthenticated probe returned expected 401; authenticated response remains unverified. |
| Sửa lỗi backend API #69 sau khi tái hiện | `0% → 0%` | No backend defect was reproduced; do not alter server or contract speculatively. |
| Chạy kiểm thử Angular tập trung AD03 | `0% → 100% → REMOVED` | Focused test run passed 5/5; completed row removed after recording evidence. |
| Chạy pytest tập trung API #69 | `0% → 100% → REMOVED` | Focused pytest passed 13/13; completed row removed after recording evidence. |

## CURRENT_BEHAVIOR

- Source: AD03 reads `userId`, calls GET #69 with Bearer auth, handles loading/error/success, routes 404 back to AD-02, renders profile fields and leaves AD-04/AD-05 disabled. It truthfully says no audit source. `AD03_UI.fields` omits phone, but the template does not consume `definition.fields`; the visible page obtains phone through the profile renderer.
- Backend: API #69 checks claim `ADMIN` before parsing/querying and selects an allowlisted profile from legacy `users`; it does not select `password_hash`. Live local schema columns match that projection, including nullable status/phone. A read-only aggregate over two local rows found no nulls in the required `id`, `full_name`, `email`, `role`, or `status` fields. API DD remains Draft — Needs Confirmation.
- Tests: Focused AD03 Angular test file passed 5/5; API #69 test module passed 13/13 with one upstream Starlette/httpx deprecation warning. Angular compilation also reported a CSS parse warning in pre-existing modified AD09 CSS; it was left untouched.
- Runtime: Study Web on `127.0.0.1:4200` and Study Server on `127.0.0.1:3003` are already running in this checkout. Health live/ready and frontend route GET return 200; unauthenticated API #69 returns expected 401. Isolated headless Chrome at `/admin/users/17` rendered the Admin login screen; authenticated AD03 itself remains unverified.

## SOURCE_TRACE

```text
AD03Page route userId -> AD03ApiService -> AdminApiService/StudyApiService Bearer GET API #69
-> validate ADMIN -> parse signed-int64 -> SELECT safe fields from public.users -> UserProfile envelope
-> AD03 state maps profile fields; 404 returns to AD-02; 401/403/500 show error state -> Angular/API focused tests
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Stitch health/sync/204/audit/retention/RBAC copy | Static prototype conflicts with API #69 and AC-31 does not provide these signals | `DISCREPANCY` | Do not reproduce unsupported claims; current source avoids them |
| Admin policy and PII | AC-31 says user-management permission; API #69 fallback checks `ADMIN`; PII visibility remains open in DD | `DERIVED / OPEN` | Preserve current flow and record practical task assumption; no new permission logic |
| Screen metadata phone field | `AD03_UI.fields` omits phone; template does not consume the metadata list; runtime mapper and page both include phone | `NOT_RUNTIME_WIRED` | No visible data mismatch; no metadata-only patch made |
| Live authenticated browser path | CUA providers unavailable; headless Chrome shows Admin login gate; no test credential/user ID supplied | `BLOCKED` | Cannot claim authenticated AD03 visual/runtime acceptance |

## CHANGES

- Files changed: `.agents/target.md` (added AD03 leaf targets and removed completed rows while preserving concurrent AD tasks) and this worklog; no application source changed.
- CONTEXT_UPDATES: None planned unless a contract/source mismatch makes existing context stale.
- Context pages changed: None.
- Assumptions: Use current services and do not restart/stop them; do not create DB fixtures because this database is not confirmed disposable; use AC-31 and API #69 as the behavior boundary.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test -- --include=src/app/features/admin/AD03/pages/ad03-page.spec.ts` | 5 passed; compilation warning from unrelated modified `AD09` CSS | `PASS_WITH_UNRELATED_WARNING` |
| `uv run --no-sync pytest -q tests/modules/admin/api_69_admin_user_detail/test_admin_user_detail.py` | 13 passed; one upstream Starlette/httpx deprecation warning | `PASS_WITH_WARNING` |
| `GET /health/live`, `GET /health/ready`, `GET /admin/users/17` | 200, 200, 200 HTML | `VERIFIED_LOCAL_RUNTIME` |
| `GET /api/v1/admin/users/1` without Authorization | 401 `DESIGN_AUTHENTICATION_REQUIRED` | `EXPECTED_AUTH_GATE` |
| Read-only `public.users` metadata query | All API #69 selected columns exist; no user rows/PII read | `VERIFIED_SCHEMA_COMPATIBILITY` |
| Read-only required-field null counts | 2 users; zero nulls for `id`, `full_name`, `email`, `role`, `status`; no identifiers or contact values read | `PASS_LOCAL_DATA_SHAPE` |
| Isolated Chrome headless route render | 1600×1456 screenshot and DOM show Admin login gate; AD03 not reached | `PARTIAL_AUTH_BLOCKED` |
| CUA browser creation | `Browser is not available: iab` and `chrome` | `BLOCKED` |

## HANDOFF

- Remaining blockers: An existing local Admin session and known target user ID are required for live API and AD03 visual verification. CUA browser providers remain unavailable; headless Chrome can only verify the unauthenticated login gate.
- Next owner/action: Provide/activate a local Admin session and target user ID for authenticated browser verification; do not seed or reset the current database.
