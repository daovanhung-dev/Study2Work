---
task_id: "2026-12-12-test-fix-ad02-runtime"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test", "coding"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD02 -> Study Server API #68 list and approved API #105 create extension"]
status: "IN_PROGRESS"
---

# Worklog: Chạy demo, đối chiếu và kiểm thử AD-02

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied router in task context | Scope, read-set, worklog and safety rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry and task rules | Bootstrap context routing | `READ` |
| `.agents/context-map.md` | Study Web, Study Server, skill and workflow map | Route exact subcontexts | `READ` |
| `.agents/context-manifest.json` | `utc-screen`, Study Web, Study Server, workflow registrations | Verify canonical skill/workflow paths | `READ` |
| `.agents/project/agent-control.md` | Entire file | Target, worklog and communication rules | `READ` |
| `.agents/target.md` | Entire table | Preserve existing targets and add task leaf targets | `READ` |
| `.agents/worklog/README.md` | Entire file | Required preflight and worklog sequence | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required fields and table structures | Initialize this task worklog | `READ` |
| `scripts/select-worklogs.mjs` | Entire script | Select exact `fix` worklogs for preflight | `READ` |
| `.agents/project/INDEX.md` | Cross-scope dependency graph | Trace Study Web to Study Server API ownership | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope routing and rules | Confirm client scope ownership | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web entry | Confirm screen workflow and child pages | `READ` |
| `.agents/web-work/study/INDEX.md` | AD02 and workflow page graph | Select Study Web context | `READ` |
| `.agents/web-study/design.md` | Visual tokens and responsive/accessibility rules | Apply user-selected Study Web design system | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen structure and behavior rules | Validate screen implementation boundaries | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Demo, fixture, visual QA and cleanup steps | Execute AD02 screen workflow | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server routing and rules | Confirm backend scope ownership | `READ` |
| `.agents/server-study/INDEX.md` | API/runtime/test page graph | Select API #68/#105 context | `READ` |
| `.agents/server-study/core/runtime.md` | Local runtime entry and health semantics | Verify already-running local server | `READ` |
| `.agents/server-study/core/database-security.md` | Local DB safety and transaction boundary | Bound local fixture and cleanup | `READ` |
| `.agents/server-study/database.md` | Local config/schema and current account bootstrap | Confirm safe local DB target | `READ` |
| `.agents/server-study/tests.md` | Focused API test conventions | Choose backend verification commands | `READ` |
| `.agents/server-study/workflows/README.md` | Backend fix and verification sequence | Keep backend repair scoped | `READ` |
| `.agents/skills/utc-screen-skill/SKILL.md` | Entry instructions and scope | Consult test coverage rules; formal UTC workbook generation is outside this runtime-test request | `READ` |
| `apps/study-client/docs/list_screen.md` | AD-02 row/screen name/route/API mapping | Required Study Web screen preflight | `READ` |
| `apps/study-client/docs/` | Filename inventory only | Locate actual API catalog after the planned catalog path was absent | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/00-overview.md` | Status, route and scope | Expected screen and gates | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/01-ui-elements.md` | All mapped UI elements | Visual and interaction expectations | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/02-events.md` | Screen events | Event behavior and states | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/03-data-flow.md` | Data sources and state flow | Trace page/API effects | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/04-api-integration.md` | API integration | Verify #68 and approved #105 flow | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/05-business-rules.md` | Rules and blockers | Keep unresolved policies gated | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/06-navigation.md` | Navigation | Verify routes and query preservation | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/07-test-cases.md` | Test planning cases | Derive runtime acceptance scenarios | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/images/README.md` | Screenshot provenance | Confirm reference images | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/images/screen-clean.png` | Clean reference image | Compare intended design | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/images/screen-numbered.png` | Numbered reference image | Map the 38 markers | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/code.html` | Prototype HTML | Compare source design claims and structure | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/AD-02.md` | Screen Stitch design notes | Visual reference and provenance | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/AD-02_PLAN.md` | Source and implementation plan | Prototype constraints and anchors | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/AD-02_markers.json` | Marker map | Verify marker-to-element mapping | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/AD-02_markers.svg` | Marker visualization | Inspect marker placement | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/code.html` | Prototype source | Compare current implementation with reference | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/screen.png` | Clean Stitch image | Compare visual structure | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/screen_annotated.png` | Annotated Stitch image | Map visual anchors | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/00_Cover.md` | API DD status | Confirm contract maturity | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/01_Lich_su.md` | DD history | Confirm source changes | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/02_Overview.md` | Endpoint, auth, response and status | Expected API #68 behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/03_Request.md` | Query contract | Filter/page semantics | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/04_Response.md` | Page/UserProfile contract | Safe response shape | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/05_Data_Mapping.md` | Query/projection mapping | DB read and PII exclusions | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/06_Error.md` | HTTP/business error mapping | Runtime API failure triage | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/07_table.md` | Source table candidates | Distinguish schema candidate from live schema | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/OPEN_QUESTIONS.md` | Open decisions | Preserve explicit blockers | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/PLAN_RESULT.md` | Planned derivations | Distinguish local fallback from approved contract | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/68_admin_users_list/VERIFICATION_REPORT.md` | Prior verification scope | Do not overclaim runtime evidence | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-09/verify-study-server-db-api-connection.md` | Not selected by exact `fix` selector; no body read | Keep bootstrap candidate path available only if later dependency requires it | `SKIPPED` |
| `.agents/worklog/2026-11-23/2026-11-23-load-study-web-utc-screen.md` | Not selected by exact `fix` selector; no body read | Keep bootstrap candidate path available only if later dependency requires it | `SKIPPED` |
| `.agents/worklog/2026-11-23/utc-screen-ad01.md` | Not selected by exact `fix` selector; no body read | Keep bootstrap candidate path available only if later dependency requires it | `SKIPPED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-02 index row | Confirm exact screen package | `READ` |
| `apps/study-client/docs/dd_screens/AD-02-DanhSachNguoiDung/` | Filename inventory only | Verify the eight DD sections and image references | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/` | Filename inventory only | Verify the planned prototype/marker/image package | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/list_endpoint.md` | API #68/#105 rows | Confirm screen-to-API mappings and DD status | `READ` |
| `apps/study-client/docs/lists/list_api.md` | File path not present in docs filename inventory; no contents read | Earlier planned catalog path is absent; use the #105 row in `list_endpoint.md` and the screen approved extension | `SKIPPED` |
| `apps/study-server/docs/dd/68_admin_users_list/` | Filename inventory only | Verify the API DD package files | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD02/` | Scoped file inventory | Confirm four-folder screen structure | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/layouts/admin/` | Filename inventory and shell source/styles | Determine browser authentication path and shell visuals | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.ts` | Query, state, route, and create event handlers | Trace UI event/data flow | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.html` | Screen controls, state rendering and accessibility bindings | Compare current UI/events with DD | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.css` | Ocean tokens, responsive layout, table and state styling | Compare current UI/UX to selected design | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.spec.ts` | AD02 page, query and error regression cases | Run focused client coverage | `READ` |
| `apps/study-client/src/app/features/admin/AD02/data-access/ad02-api.service.ts` | API #68/#105 request methods | Trace page-to-transport behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD02/data-access/ad02-api-boundary.ts` | Response validation and error classification | Verify exact API response boundary | `READ` |
| `apps/study-client/src/app/features/admin/AD02/models/ad02-screen.model.ts` | Query parsing and display projection | Verify filter, pagination and row mapping | `READ` |
| `apps/study-client/src/app/features/admin/AD02/ui/ad02-screen.ui.ts` | Screen-local UI definitions | Verify labels/actions against DD | `READ` |
| `apps/study-client/src/app/features/admin/AD02/ui/ad02-create-user-dialog.ts` | Form state, validation and submit event | Verify approved #105 create flow | `READ` |
| `apps/study-client/src/app/features/admin/AD02/ui/ad02-create-user-dialog.html` | Form labels, roles and errors | Compare form interaction with approved source | `READ` |
| `apps/study-client/src/app/features/admin/AD02/ui/ad02-create-user-dialog.css` | Dialog sizing/focus/responsive behavior | Check user-selected design and accessibility | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Login/session event and error mapping | Trace browser authentication | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Login gate and authenticated shell | Determine visible browser route state | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Shared Admin shell styling | Check shell visual context | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Login/session contract | Trace Admin authentication used by browser demo | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #03/#68/#105 registration | Verify client API identifiers | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Request routing and token injection | Trace AD02 request boundary | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Admin Bearer request wrapper and 401 handling | Trace protected AD02 API requests | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Query state, loading/error and query-trigger logic | Trace page data-state caller/callee | `READ` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Page/Profile response validation | Trace response acceptance rules | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | User row mapping and action links | Trace displayed data and navigation | `READ` |
| `apps/study-client/src/app/features/admin/admin-query-params.ts` | API query parameter mapping | Trace URL-to-API filter conversion | `READ` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | User and Page model types | Verify current client API wire model | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-02 route wiring | Verify `/admin/users` runtime route | `READ` |
| `apps/study-client/angular.json` | Test builder and dev-server config | Run focused client tests and local web demo | `READ` |
| `apps/study-client/package.json` | Scripts/runtime requirements | Use installed client tooling | `READ` |
| `apps/study-client/proxy.conf.json` | Local API proxy target | Verify web-to-server runtime path | `READ` |
| `apps/study-client/src/styles.css` | Global tokens, Admin page width, AD02 table/empty/query state styles | Compare screen shell and global styles to design rules | `READ` |
| `apps/study-server/app/api/v1.py` | API #68/#105 route wiring | Trace endpoint caller to module handlers | `READ` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/` | View, validation, models and queries | Compare backend source with API #68 DD | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/` | View, validation, models and queries | Verify approved create extension | `READ` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/view.py` | Guard order, validation, queries, mapping and response | Trace API #68 behavior | `READ` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/validate.py` | Exact filter and page validation | Compare API request rules | `READ` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/models.py` | Query and response shapes | Compare API model contract | `READ` |
| `apps/study-server/app/modules/admin/api_68_admin_users_list/query.py` | Count/list SQL and order | Trace DB read and filters | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/view.py` | Auth, query, hash, transaction and response | Trace create side effects and errors | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/validate.py` | Request normalization/validation | Compare approved create extension | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/models.py` | Request/response shapes | Compare create API model | `READ` |
| `apps/study-server/app/modules/admin/api_105_admin_users_create/query.py` | Duplicate lookup/insert SQL | Trace create persistence | `READ` |
| `apps/study-server/tests/modules/admin/api_68_admin_users_list/test_admin_users_list.py` | Relevant route/query/error tests | Validate backend list behavior | `READ` |
| `apps/study-server/tests/modules/admin/api_105_admin_users_create/test_admin_users_create.py` | Relevant create/auth/error tests | Validate behavior and safety | `READ` |
| `apps/study-server/scripts/create_admin.py` | Explicit target validation and confirmation flow | Establish safe Admin test-account setup if needed | `SKIPPED` |
| `apps/study-server/tests/modules/admin/api_68_admin_users_list/test_admin_users_list.py` | HTTP route and query/error cases | Verify API #68 behavior | `READ` |
| `apps/study-server/tests/modules/admin/api_105_admin_users_create/test_admin_users_create.py` | HTTP create/auth/error cases | Verify API #105 behavior | `READ` |
| `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md` | Current worklog header and selector metadata | Selector includes the newly initialized current worklog; verify this candidate and exclude it from prior carry-forward | `READ` |
| `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md` | Runtime/config/DB evidence and prior fixes | Carry forward latest server-start and local DB findings | `READ` |
| `.agents/worklog/2026-12-07/study-screen-audit.md` | AD02 state guards, route smoke verification and Admin session limitation | Carry forward screen QA evidence relevant to AD02 | `READ` |
| `.agents/worklog/2026-12-06/push-study-fixes.md` | Targeted AD02/API search returned no matching references | Record absence without reading unrelated sections | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận demo Study Web và Study API local đang phản hồi | Probe existing local listeners and API health without restarting running services | Listener/PID and health evidence recorded; no duplicate service starts |
| Đối chiếu UI/UX AD-02 với design system ocean và DD | Compare authenticated AD02 at reference desktop/mobile viewports with canonical DD/design rules | Screenshots/AX evidence and discrepancy table recorded |
| Sửa các sai lệch UI/UX AD-02 đã xác minh | Apply only evidence-backed screen changes | Changed source matches selected design and focused UI checks pass |
| Đối chiếu API #68/#105 runtime với contract đã duyệt | Exercise API behavior and trace any API errors through server source/DD | Contract comparison and API error/root-cause evidence recorded |
| Sửa lỗi backend AD-02 có căn cứ trong DD | Patch only confirmed API #68 DD or approved #105 extension violations | Focused server regressions pass and runtime response matches contract |
| Chạy test Angular tập trung cho AD-02 | Execute the AD02 page/dialog test suite | Test command and pass/fail totals recorded |
| Chạy pytest tập trung cho API #68/#105 | Execute the two server module test files | Test command and pass/fail totals recorded |
| Kiểm thử luồng AD-02 trên trình duyệt local | Exercise list/filter/page/create flow with a permitted Admin session | Browser evidence shows working UI and same-query refresh |
| Thu hồi fixture AD-02 đã tạo cho demo | Delete only disposable rows created by this task and verify absence | Follow-up DB query shows fixture and its refresh token rows are absent |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`; it included this new task log, so a second `--limit 4` call selected three historical candidates
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md`
    - carry_forward: latest prior note says local `study2work/public` and server DB probes succeeded; recheck runtime now.
  - path: `.agents/worklog/2026-12-07/study-screen-audit.md`
    - carry_forward: AD-02 route/source tests existed; synthetic sessions mounted Admin routes, but real protected API data and Admin session were not verified.
  - path: `.agents/worklog/2026-12-06/push-study-fixes.md`
    - carry_forward: bounded search found no AD-02/API #68/#105 details to reuse.
- shortage: `none` (22 exact `fix` matches; three historical candidates reviewed after excluding the selector's current-worklog self-match)

## EXPECTED_BEHAVIOR

- Requirement: Run the existing local Study Web and Study Server if present; compare AD-02 UI, UX and logic with the screen/API documents; fix verified mismatches; test the screen.
- User-selected visual rule: use Study Web ocean palette and typography.
- User-selected filter rule: keep exact-string role/status fields until enum/mapping approval.
- Canonical contracts: AD-02 screen DD and Screen Stitch package; API #68 DD. API #105 has no dedicated API DD, so only the approved AD-02 extension/catalog behavior applies.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Existing local service check | `0% → 100%` | Web route and API health/DB probes succeeded; running services were left in place. |
| AD-02 design/source comparison and correction | `0% → 100%` | Reconciled the global width and hardcoded indigo accents with the user-selected Study Web design system; corrected the verified CSS mismatches. |
| API #68/#105 runtime contract check | `0% → 70%` | Source and 30 focused tests agree with the selected contracts; unauthenticated direct/proxy probes return the expected 401. Authenticated API payload behavior remains unverified. |
| Backend repair | `0% → 100%` | No API defect surfaced in runtime guards or focused tests, so no backend change was indicated. |
| Focused Angular AD-02 tests | `0% → 100%` | Post-CSS run passed 11/11 tests. |
| Authenticated browser and API flow | `0% → 0%` | Browser integration is unavailable and the persistent local DB has no Admin fixture; replaced the original broad targets with three blocked leaf targets 71–73. |
| Fixture cleanup | `0% → N/A` | No fixture was created and no DB rows were changed. |

Outstanding leaf targets retained in `.agents/target.md`:

| Target | Single operation | Current blocker |
|---:|---|---|
| 71 | Open AD-02 in a local browser with an Admin session and compare the rendered screen | CUA reports no browser surface available; current database has no Admin user |
| 72 | Verify authenticated API #68 returns a contract-shaped page | No Admin session is available for this local runtime |
| 73 | Create through API #105 in a disposable DB and verify same-query refresh in AD-02 | No browser surface or confirmed disposable DB is available |

## CURRENT_BEHAVIOR

- Source/config: `AD02Page` is wired at `/admin/users`; API #68 GET and approved API #105 POST are registered and routed. The #68 flow sends exact user-entered role/status text and preserves the URL query through pagination and create refresh.
- Runnable tests: AD-02 Angular suite passes 11/11; API #68/#105 pytest files pass 30/30. No backend source changed.
- Runtime wiring: Study Web `127.0.0.1:4200` and Study API `127.0.0.1:3003` remain running. Web `/admin/users` returns 200; health and DB probes return 200. Unauthenticated #68 GET and #105 POST return the expected `DESIGN_AUTHENTICATION_REQUIRED` 401 through direct/proxy routes.

## SOURCE_TRACE

```text
Admin layout login -> API #03 -> AdminSessionService token -> AD02 page -> AD02 API service -> API #68 route/view/query -> users
AD02 create dialog -> AD02 page submit -> API #105 route/view/query -> users -> validate safe profile -> refresh current API #68 query
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Runtime Admin login fixture | Local DB `study2work/public` has one STUDENT and zero ADMIN; it is persistent, and no isolated test DB or browser is available | `BLOCKED_PENDING_ACTION_CONFIRMATION` | Do not mutate the shared local database to create a privileged demo fixture |
| Desktop content width | Canonical Study Web guide caps content near 1120px with 32px desktop gutters; AD-02 inherited 1520px | `FIXED_IN_SOURCE` | AD-02 now follows the design-system content width while retaining tablet/mobile rules |
| AD-02 ocean palette | Table header and two icon/button foregrounds used hardcoded indigo/gray values | `FIXED_IN_SOURCE` | Replaced with existing ocean/text tokens |
| Browser visual comparison | CUA reports no browser/app available; local DB has no Admin account | `BLOCKED` | Source/DD comparison and automated coverage are available; authenticated runtime rendering is not |
| Visual design source conflict | User selected Study Web ocean design system | `RESOLVED` | Applied ocean tokens, typography already uses Inter, and canonical responsive sizing |
| Role/status option values | User selected exact-string fields until approved mappings exist | `RESOLVED` | Do not add guessed enum dropdown mappings |

## CHANGES

- `apps/study-client/src/styles.css`: constrain AD-02 desktop content to the Study Web guide's ~1120px width and 32px gutters; retain the existing 880px tablet cap and 16px mobile gutters. Replace AD-02 hardcoded indigo/gray table/icon/pagination colors with ocean/text tokens.
- CONTEXT_UPDATES: none yet.
- Context pages changed: none yet.
- Assumptions: local-only demo; do not expose existing user PII in evidence. The current DB is persistent, so no account or user fixture was added.
- Target progress updates and completion evidence: recorded above; only the three blocked authenticated runtime leaf targets remain.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `ss -ltnp` and process inspection | API and Web already listening on loopback ports 3003 and 4200 | `VERIFIED` |
| `GET http://127.0.0.1:4200/admin/users` | Web development server returned 200 HTML | `VERIFIED` |
| `GET /health/live`, `/health/ready`, `/api/v1/test/db` | Each returned HTTP 200 | `VERIFIED` |
| Direct/proxied `GET /api/v1/admin/users` and unauthenticated `POST /api/v1/admin/users` | Each returned HTTP 401 `DESIGN_AUTHENTICATION_REQUIRED`, as required before protected work | `VERIFIED` |
| Focused Angular AD-02 tests | One file, 11 tests passed after the CSS correction | `VERIFIED` |
| Focused API #68/#105 pytest | 30 passed, one upstream Starlette/httpx deprecation warning | `VERIFIED` |
| `git diff --check` | No whitespace errors | `VERIFIED` |
| Browser run | CUA has no available browser surface; attempted IAB and Chrome creation both returned unavailable | `BLOCKED` |

## HANDOFF

- Remaining blockers: authenticated browser QA requires a browser surface and an Admin account in an isolated disposable database. Current local DB is persistent and has no Admin user; no rows were created or changed.
- Next owner/action: rerun browser QA when those local prerequisites are available. No backend API error was observed; no server changes were indicated by the DD/source comparison.
