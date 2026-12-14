task_id: "2026-12-12-ad21-demo-ui-ux-logic-fix"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD21 -> Study API #96 status response"]
status: "PARTIAL"

# Worklog: Kiểm thử và tối ưu UI AD21

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` (user supplied) | Scope router and task rules | Root instructions supplied in task context | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Router rules relevant to Study context | Required project bootstrap | `READ` |
| `.agents/context-map.md` | AD21 page graph and scope wiring | Required context routing | `READ` |
| `.agents/context-manifest.json` | Study Web/Server workflows and contract registry | Confirm canonical workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Target and worklog requirements | Follow progress/control conventions | `READ` |
| `.agents/project/INDEX.md` | Global page graph | Confirm cross-scope context load order | `CHECKED_BY_TOOL` |
| `.agents/project/dependencies.md` | Study Web to Study Server dependency | Trace the API boundary if runtime mismatch requires repair | `CHECKED_BY_TOOL` |
| `.agents/project/contracts.md` | API producer/consumer and status contracts | Confirm boundary and status handling | `CHECKED_BY_TOOL` |
| `.agents/project/workflows.md` | Fix/test order | Apply project-level repair workflow | `READ` |
| `.agents/skills/INDEX.md` | Skill and workflow registry | Confirm canonical screen implementation workflow | `READ` |
| `.agents/target.md` | Existing rows and append location | Preserve unrelated active targets and add AD21 leaf targets | `READ` |
| `.agents/worklog/README.md` | Mandatory preflight and read-set rules | Follow worklog process | `READ` |
| `.agents/worklog/TEMPLATE.md` | Worklog sections | Initialize task record | `READ` |
| `scripts/select-worklogs.mjs` | Selector invocation/metadata behavior | Find prior fix worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Entire selected entry | Carry forward relevant API/UI evidence | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Entire selected entry | Carry forward relevant UI test workflow | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Entire selected entry | Carry forward recent design and runtime context | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web scope rules | UI implementation scope | `READ` |
| `.agents/web-work/INDEX.md` | Study Web context routes | Load exact Study Web module guidance | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web scope task instructions | Apply mandatory screen implementation path | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web page graph | Select the exact screen and design context | `READ` |
| `.agents/web-study/design.md` | Tokens, layout and component rules | Align AD21 to Study design system | `READ` |
| `.agents/web-study/frontend-rules.md` | Page/component/data access rules | Keep UI changes within frontend conventions | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | AD21 screen workflow | Required screen implementation and visual QA process | `READ` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/00-overview.md` | Overview and status | Canonical AD21 intent and implementation boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/01-ui-elements.md` | UI element inventory | Compare expected layout and data availability | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/02-events.md` | Events and state transitions | Preserve validated route and supported interactions | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/03-data-flow.md` | Screen data flow | Use only source-backed API data | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/04-api-integration.md` | #96 and unsupported operations | Confirm API contract boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/05-business-rules.md` | Existing gates | Do not infer edit/cancel rules | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/06-navigation.md` | Return/navigation behavior | Preserve screen navigation rules | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/07-test-cases.md` | Acceptance scenarios | Derive focused regression verification | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/images/README.md` | Source image/hash notes | Confirm design asset provenance | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/images/screen-clean.png` | Screen visual | Compare target hierarchy and spacing | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-21-SuaKiemSoatDoTrangThaiThongBao/images/screen-numbered.png` | Marked screen | Map elements to DD inventory | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-21_sua-kiem-soat-do-trang-thai-thong-bao/AD-21.md` | Markers, source map, blockers | Understand Stitch target and verified implementation boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-21_sua-kiem-soat-do-trang-thai-thong-bao/AD-21_PLAN.md` | Layout/marker plan | Follow source-pixel design guidance | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-21_sua-kiem-soat-do-trang-thai-thong-bao/AD-21_markers.json` | Marker coordinates and labels | Validate visual element mapping | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-21_sua-kiem-soat-do-trang-thai-thong-bao/code.html` | Static prototype structure | Compare visual intent while avoiding placeholder behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_screen.md` | AD21 inventory row | Complete mandatory screen inventory preflight | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/list_endpoint.md` | API #96 inventory row | Complete mandatory endpoint inventory preflight | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD21 package locator | Confirm canonical package route/status | `READ` |
| `apps/study-client/src/app/features/admin/` | Filename-only inventory for layout/shell owners | Confirm page group does not define a separate shell | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/layouts/admin/` | Filename-only inventory for shell files | Locate the parent shell that supplies Stitch header/footer elements | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Shell composition | Trace AD21 shell, session gate and shared regions | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Shared shell template | Compare shell navigation/footer with Stitch reference | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Shared shell styles | Check page/shell sizing and responsive behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.ts` | Full page logic | Recheck current AD21 runtime behavior before edits | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.html` | Full template | Recheck current structure and interactions before edits | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.css` | Full styles | Recheck tokens, responsive layout and visual gaps | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.spec.ts` | All AD21 tests | Verify existing coverage and add needed regression cases | `READ` |
| `apps/study-client/src/app/features/admin/AD21/ui/ad21-screen.ui.ts` | UI state helpers | Trace state and rendered labels | `READ` |
| `apps/study-client/src/app/features/admin/AD21/data-access/ad21-api.service.ts` | API calls | Confirm read-only caller and error mapping | `READ` |
| `apps/study-client/src/app/features/admin/AD21/data-access/ad21-api-boundary.ts` | Request/response guards | Preserve source-boundary validation | `READ` |
| `apps/study-client/src/app/features/admin/AD21/models/ad21-notification.models.ts` | Notification response types | Confirm API #96 fields/status values | `READ` |
| `apps/study-client/src/app/features/admin/AD21/models/ad21-screen.model.ts` | Page view model | Confirm UI state and action gates | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | `adminRouteState` and `adminDataError` | Trace loading/error/request lifecycle | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | `renderNotificationStatusFields` only | Trace projection/date/status rendering | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | GET transport/error path | Confirm auth and API routing behavior | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #96 descriptor | Confirm exact path/method and source status | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD21 route entry | Verify route remains registered | `READ` |
| `apps/study-client/package.json` | scripts section | Confirm focused Angular test/build commands | `READ` |
| `apps/study-client/angular.json` | test/build target configuration | Verify runner, global stylesheet and CSS registration | `READ` |
| `apps/study-server/docs/dd/96_admin_notifications_status/00_Cover.md` | API status and authority | Read API DD before interpreting runtime errors | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/96_admin_notifications_status/02_Overview.md` | API intent/source status | Bound backend changes to supported contract | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/96_admin_notifications_status/03_Request.md` | Request path/auth | Verify #96 request expectations | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/96_admin_notifications_status/04_Response.md` | Response fields | Verify screen projection | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/96_admin_notifications_status/05_Data_Mapping.md` | Source/projection mapping | Avoid invented fields and meanings | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/96_admin_notifications_status/06_Error.md` | Error codes | Interpret observed 401 and future runtime failures | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/96_admin_notifications_status/OPEN_QUESTIONS.md` | Unresolved rules | Preserve blocked behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/96_admin_notifications_status/AC-36_MACRO_REVIEW.md` | Cross-API blockers | Confirm no inferred mutation/poller behavior | `READ_FROM_CONTEXT` |
| `.agents/server-study/AGENTS.md` | Server scope requirements | Bound any conditional BE repair | `READ_FROM_CONTEXT` |
| `.agents/server-study/INDEX.md` | Server context routes | Locate relevant runtime/test pages | `READ_FROM_CONTEXT` |
| `.agents/server-study/core/runtime.md` | #96 runtime trace | Understand query/auth effects if API behavior needs repair | `READ_FROM_CONTEXT` |
| `.agents/server-study/tests.md` | Current test evidence | Select appropriate regression tests | `READ_FROM_CONTEXT` |
| `apps/study-server/app/api/v1.py` | #96 route registration | Verify backend route wiring | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_96_admin_notifications_status/` | API #96 view/validation/query/models | Inspect current backend only if an authenticated mismatch occurs | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/admin/api_96_admin_notifications_status/test_admin_notification_status.py` | Focused #96 tests | Check backend contract regression coverage | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/shared/api_18_operations/test_operations.py` | #18 regression context | Confirm SH-07 blocker if needed | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/admin/api_94_admin_notifications_update/test_admin_notifications_update.py` | #94 regression context | Preserve unsupported edit behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/admin/api_95_admin_notifications_delete/test_admin_notifications_delete.py` | #95 regression context | Preserve unsupported delete/cancel behavior | `READ_FROM_CONTEXT` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study Web và Study API local đang phản hồi | Confirm both local services are running | HTTP response from Web, health/ready and DB probe from API |
| Đối chiếu UI/UX AD21 với DD và Stitch | Compare current page against the full screen package and design rules | Worklog discrepancy list with source-backed decisions |
| Sửa UI/UX AD21 theo dữ liệu và contract hiện có | Update the page to match documented hierarchy and current data contract | Focused Angular tests pass and page uses only supported #96 fields |
| Chạy kiểm thử Angular tập trung cho AD21 | Run focused AD21 and Admin route tests after edits | Test command exits 0 |
| Xác minh API #96 trả đúng auth gate và regression hiện có | Verify unauthenticated auth gate and focused backend regression behavior | 401 matches DD; focused #18/#94/#95/#96 tests pass |
| Kiểm thử trực quan AD21 trên browser local có phiên Admin | Inspect desktop and mobile rendering with a valid test Admin session | Browser observations or explicit tooling/session blocker |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: An authenticated local Admin identity was not available; preserve write gates and do not create accounts or modify user rows without task-specific authorization.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: Its isolated fixture schema approval applied only to AD06; no fixture authorization was carried into AD21.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: An unauthenticated 401 is an expected gate; do not bypass auth or seed content to obtain a screenshot.
- shortage: `none` (32 fix worklogs available; 3 selected)

## EXPECTED_BEHAVIOR

- Requirement: Implement the agreed AD21 read-only UI alignment and test plan, preserve unsupported operations as gated, and repair backend only if a real #96 contract failure is observed.
- Canonical contract/approved DD: AD21 screen package and API #96 DD; values absent from #96 must not be invented.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Xác nhận Study Web và Study API local đang phản hồi | `0% → 100% → removed` | Web route, API health/ready and DB probe returned 200; completed target removed after evidence was recorded. |
| Đối chiếu UI/UX AD21 với DD và Stitch | `0% → 100% → removed` | Reviewed all eight screen DD sections, image assets, 47 markers, Stitch plan/HTML, shared Admin shell and current AD21 source; completed target removed. |
| Sửa UI/UX AD21 theo dữ liệu và contract hiện có | `0% → 100% → removed` | Updated source-backed channel chips/status cards, read-only guidance and user-facing labels; no invented metrics or API behavior; completed target removed. |
| Chạy kiểm thử Angular tập trung cho AD21 | `0% → 80%` | 8 focused tests passed before final copy-only adjustment; the latest rerun stopped during Angular compilation on unrelated AD10 template errors before AD21 tests started. |
| Xác minh API #96 trả đúng auth gate và regression hiện có | `0% → 100% → removed` | Live no-token GET returned expected `401 DESIGN_AUTHENTICATION_REQUIRED`; focused #18/#94/#95/#96 backend suite passed 67; completed target removed. |
| Kiểm thử trực quan AD21 trên browser local có phiên Admin | `0% → 0%` | Created leaf target; current environment exposes no CUA browser or authenticated Admin session. |

## CURRENT_BEHAVIOR

- Source/config: AD21 remains source-wired to a read-only GET #96 flow. The page now renders exact supported channels as chips and channel rows marked unavailable, and keeps #94/#95/SH-07 disabled.
- Runnable tests: 8 focused Angular tests passed after the main UI/test changes. The latest run stopped before spec execution because Angular compilation reported `TS2532` in AD10 templates. Focused backend API #18/#94/#95/#96 tests passed 67.
- Runtime wiring: Web route, health/ready and DB probe returned 200. Unauthenticated #96 GET returned expected `401 DESIGN_AUTHENTICATION_REQUIRED`. No local browser surface or authenticated Admin session is available; no DB fixture was created.

## SOURCE_TRACE

```text
AdminLayout/Admin session -> `/admin/notifications/:notificationId` -> `adminRouteState` validates raw positive int64 -> AD21 API service and response boundary -> Admin API service sends GET #96 with Bearer token -> read-only status query -> exact Notification projection is validated -> renderer formats source fields -> AD21 UI; 401/403/404/500 map to existing error states; no mutation request exists.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Screen Stitch contains placeholder metrics/actions while #96 only exposes a safe Notification projection | AD21 DD, Stitch source map and #96 DD | `VERIFIED` | UI must preserve truthful unavailable states and keep unsupported controls gated |
| Channel progress heading and channel placeholders do not match available source data | Stitch markers #28–#38; #96 returns channels and aggregate status only | `FIXED` | Replaced plain channel text with source-backed chips/rows and explicit unavailable per-channel status/metrics; no fabricated progress |
| Disabled update action lacked a user-facing reason and the screen used English/API-specific labels | Current template compared with Study Web design guide and screen DD | `FIXED` | Uses Vietnamese screen copy, visible update reason and `aria-describedby` |
| Browser based visual validation is unavailable in current CUA surface | `cua.getState()` returned no apps/browsers; Chrome CUA creation returned browser unavailable | `BLOCKED` | Cannot claim live visual QA without a browser and valid Admin session |
| Unauthenticated #96 read returns 401 | Local GET to #96 returned `DESIGN_AUTHENTICATION_REQUIRED` | `EXPECTED` | Not a backend defect; authenticated response remains unverified |
| Latest Angular rerun cannot build all routes | Angular CLI reports `TS2532` in `AD10/pages/ad10-page.html` at `definition.filters[0/1]`; AD21 specs were not reached | `BLOCKED` | Do not change AD10 within AD21 scope; latest copy-only AD21 update lacks a fresh successful test run |

## CHANGES

- Files changed: `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.html`, `ad21-page.css`, `ad21-page.ts`, `ad21-page.spec.ts`, `apps/study-client/src/app/features/admin/AD21/ui/ad21-screen.ui.ts`.
- CONTEXT_UPDATES: none planned unless source or contract behavior changes
- Context pages changed: none
- Assumptions: Keep AD21 read-only because the screen/API package marks edit, delete/cancel and SH-07 blockers unresolved. No BD was identified as a linked approved rule source; no business rule changes are planned.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Local GET `4200/admin/notifications/901`, `/health/live`, `/health/ready`, `/api/v1/test/db` | HTTP 200 | `VERIFIED` |
| Local unauthenticated GET `/api/v1/admin/notifications/901/status` | HTTP 401 `DESIGN_AUTHENTICATION_REQUIRED`, as documented | `VERIFIED` |
| Focused Angular AD21/admin route suite | 8 tests passed after main UI changes | `VERIFIED` |
| Latest focused Angular rerun after copy refinement | Angular compile stopped on AD10 `TS2532` before AD21 specs | `BLOCKED` |
| `npm run build` | Passed; CSS budget warnings reported in other screens, none for AD21 | `VERIFIED` |
| Focused `uv run pytest` for #18/#94/#95/#96 | 67 passed; one upstream Starlette/httpx deprecation warning | `VERIFIED` |
| `git diff --check` | Passed before the final copy refinement | `VERIFIED` |
| Authenticated browser AD21 QA | No browser surface or Admin session available | `BLOCKED` |

## HANDOFF

- Remaining blockers: Visual browser QA and a fresh successful Angular run require a working browser/session and resolution of the existing AD10 template compile failure; authenticated #96 response remains unverified.
- Next owner/action: Rerun focused Angular tests after the AD10 compile issue is resolved, then inspect AD21 at desktop/mobile with an approved local Admin session. No backend change is indicated by current evidence.
