---
task_id: "2026-12-12-study-ad05-ui-test-fix"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD05 Study Web -> Study Server API #69 user detail response"]
status: "IN_PROGRESS"
---

# Worklog: AD05 UI, UX, logic test and fix

## READ_PLAN

| Path | Part to read | Reason |
|---|---|---|
| `.agents/AGENTS.md` | Scope routing and context workflow | Load required agent context | `READ` |
| `.agents/context-map.md` | Study Web and Study Server nodes, edges, workflows | Determine exact screen/API context | `READ` |
| `.agents/context-manifest.json` | Relevant skill/workflow/contract registry entries | Confirm canonical wired context | `READ` |
| `.agents/project/agent-control.md` | Worklog and leaf-target rules | Follow task tracking contract | `READ` |
| `.agents/target.md` | Existing target table | Preserve existing progress and add task leaves | `MODIFIED` |
| `.agents/worklog/README.md` | Worklog workflow | Follow required worklog lifecycle | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match canonical format | `READ` |
| `scripts/select-worklogs.mjs` | CLI usage and selection semantics | Run required fix preflight | `READ` |
| `.agents/project/INDEX.md` | Study Web to Study Server ownership and contracts | Resolve cross-scope boundary | `READ` |
| `.agents/project/workflows.md` | `fix` and `test` workflow sections | Follow registered task workflow | `READ` |
| `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md` | Relevant carry-forward facts, if any | Review latest related fix log | `READ` |
| `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md` | API #69/server runtime evidence | Review prior server fix evidence | `READ` |
| `.agents/worklog/2026-12-07/study-screen-audit.md` | Study Web screen QA conventions | Review prior screen audit evidence | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules for Study Web | Load scope-specific frontend requirements | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation rules | Load subcontext rules | `READ` |
| `.agents/web-work/study/INDEX.md` | AD screen page graph and source links | Route into exact AD05 context | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen implementation, demo, test, fixture cleanup | Follow canonical screen workflow | `READ` |
| `.agents/web-study/design.md` | Visual and accessibility standards | Evaluate AD05 UI/UX | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular layer and screen dependency rules | Constrain implementation changes | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server scope rules | Load API/backend boundaries | `READ` |
| `.agents/server-study/INDEX.md` | API #69 server page graph | Route into current API context | `READ` |
| `.agents/server-study/tests.md` | API #69 focused verification guidance | Confirm runnable backend tests | `READ` |
| `.agents/skills/INDEX.md` | Registered skill triggers/resources | Confirm whether any skill is required | `READ` |
| `/home/daovanhung/.codex/skills/frontend-design/SKILL.md` | Compact workflow, product/workspace, accessibility and responsive guidance | Apply relevant UI design guidance to AD05 | `READ` |
| `/home/daovanhung/.codex/skills/frontend-design/references/accessibility-checklist.md` | Form and destructive-action accessibility checks | Verify disabled risky controls and labels | `READ` |
| `apps/study-client/docs/list_screen.md` | AD05 screen ID/name/route/API mapping | Mandatory Study Web screen preflight | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #69 catalog mapping and contract status | Mandatory Study Web screen preflight | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD05 DD locator and status | Locate canonical screen package | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/` | Bounded file inventory only | Identify exact AD05 DD pages | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/00-overview.md` | Status, route, goal and constraints | Establish expected screen scope | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/01-ui-elements.md` | Mapped UI elements | Compare structure and content | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/02-events.md` | Events and disabled actions | Compare supported behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/03-data-flow.md` | Data/state flow | Trace page/API behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/04-api-integration.md` | API mapping and request/response | Confirm #69 caller boundary | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/05-business-rules.md` | Policy decisions and blockers | Keep unapproved behavior gated | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/06-navigation.md` | Route/back links | Verify navigation expectations | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/07-test-cases.md` | Planned scenarios and coverage | Align screen tests to DD | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/code.html` | Full static prototype | Compare exact display content and interactions | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/images/README.md` | Screenshot provenance | Confirm reference state | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/images/screen-clean.png` | Clean design reference | Visual comparison | `READ` |
| `apps/study-client/docs/dd_screens/AD-05-KhoaMoKhoaXoaTaiKhoan/images/screen-numbered.png` | Numbered design reference | Map UI elements to DD | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-05_khoa-mo-khoa-xoa-tai-khoan/AD-05.md` | Design notes and visual acceptance | Compare Stitch intent | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-05_khoa-mo-khoa-xoa-tai-khoan/AD-05_PLAN.md` | Design/provenance plan | Understand mockup source and boundaries | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-05_khoa-mo-khoa-xoa-tai-khoan/AD-05_markers.json` | Marker mapping | Map annotated screenshot evidence | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-05_khoa-mo-khoa-xoa-tai-khoan/AD-05_markers.svg` | Marker overlay | Verify design annotations | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-05_khoa-mo-khoa-xoa-tai-khoan/code.html` | Prototype HTML | Compare source design and content | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-05_khoa-mo-khoa-xoa-tai-khoan/screen.png` | Clean Stitch screenshot | Visual comparison | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-05_khoa-mo-khoa-xoa-tai-khoan/screen_annotated.png` | Annotated Stitch screenshot | Map visual anchors | `READ` |
| `apps/study-client/src/app/features/admin/AD05/` | Bounded file inventory only | Identify current AD05 source files | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.ts` | Route ID validation, GET orchestration and states | Trace current page behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.html` | Rendered information and controls | Compare structure and states | `MODIFIED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.css` | Page layout and responsive styles | Compare visual implementation | `MODIFIED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.spec.ts` | Existing screen regression tests | Verify current coverage and add required fixes | `MODIFIED` |
| `apps/study-client/src/app/features/admin/AD05/ui/ad05-screen.ui.ts` | Screen definition and safe copy | Check declared gate/copy | `MODIFIED` |
| `apps/study-client/src/app/features/admin/AD05/data-access/ad05-api.service.ts` | API #69 request service | Trace caller | `READ` |
| `apps/study-client/src/app/features/admin/AD05/data-access/ad05-api-boundary.ts` | #69 response validation | Verify response boundary | `READ` |
| `apps/study-client/src/app/features/admin/AD05/models/ad05-screen.model.ts` | AD05 profile/status display mapping | Verify source-backed display state | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD05 route registration | Verify runtime route wiring | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin session gate | Determine authenticated demo path | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin shell and router outlet | Verify page mount and shell | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Admin shell layout | Compare screen container context | `READ` |
| `apps/study-client/src/styles.css` | Admin page width, shared tokens and responsive shell | Compare layout constraints | `READ` |
| `apps/study-client/proxy.conf.json` | API proxy target | Verify web-to-server route | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Authenticated Admin GET transport | Trace #69 Bearer request | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin in-memory session behavior | Determine login/session boundary | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #69 method/path registry | Verify exact client descriptor | `READ` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | AdminUserProfile response predicate | Verify boundary validation | `READ` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | UserProfile client type | Verify displayed fields | `READ` |
| `apps/study-client/src/app/shared/ui/study-icon.ts` | Existing shared icon names | Reuse available icons in AD05 | `READ` |
| `apps/study-client/package.json` | Scripts and dependencies | Run canonical frontend checks | `READ` |
| `apps/study-server/docs/dd/` | Bounded file inventory for API #69/#71/#72 | Identify matching API DD packages | `CHECKED_BY_TOOL` |
| `apps/study-server/docs/dd/69_admin_user_detail/00_Cover.md` | Status and API identity | Establish API #69 DD state | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/02_Overview.md` | API goal and auth | Confirm expected behavior | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/03_Request.md` | Path/auth/request contract | Confirm endpoint boundary | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/04_Response.md` | Response and errors | Verify envelope/profile contract | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/05_Data_Mapping.md` | Query projection and exclusions | Verify privacy projection | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/06_Error.md` | Error mapping | Verify runtime errors | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/OPEN_QUESTIONS.md` | Open schema and policy decisions | Preserve unresolved state | `READ` |
| `apps/study-server/docs/dd/69_admin_user_detail/PLAN_RESULT.md` | Derived implementation notes | Separate derivation from approval | `READ` |
| `apps/study-server/docs/dd/71_admin_user_status/02_Overview.md` | #71 status action scope | Verify whether screen mutation is approved | `READ` |
| `apps/study-server/docs/dd/71_admin_user_status/03_Request.md` | #71 request details | Verify unresolved request contract | `READ` |
| `apps/study-server/docs/dd/71_admin_user_status/OPEN_QUESTIONS.md` | #71 policy/open decisions | Keep action gated | `READ` |
| `apps/study-server/docs/dd/71_admin_user_status/08_refresh_tokens_update.md` | Local refresh-token side effect | Avoid inaccurate session claims | `READ` |
| `apps/study-server/docs/dd/72_admin_user_delete/02_Overview.md` | #72 deletion semantics | Verify unresolved deletion scope | `READ` |
| `apps/study-server/docs/dd/72_admin_user_delete/03_Request.md` | #72 request details | Verify path/body boundary | `READ` |
| `apps/study-server/docs/dd/72_admin_user_delete/OPEN_QUESTIONS.md` | #72 policy/open decisions | Keep action gated | `READ` |
| `apps/study-server/app/api/v1.py` | Admin user route registration | Trace runtime API #69 path | `READ` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/view.py` | Auth order, query/mapping and envelope | Trace API #69 implementation | `READ` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/validate.py` | Auth and path validation | Trace API #69 error behavior | `READ` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/query.py` | SQL projection | Confirm selected fields and side effects | `READ` |
| `apps/study-server/app/modules/admin/api_69_admin_user_detail/models.py` | Response typing | Verify response model boundary | `READ` |
| `apps/study-server/tests/modules/admin/api_69_admin_user_detail/test_admin_user_detail.py` | Focused contract/auth/error/read-only tests | Run API #69 suite | `READ` |
| `apps/study-server/pyproject.toml` | Test/lint configuration | Run canonical server checks | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study Web local phục vụ route AD05 | Probe the current web listener and SPA shell | Route returns its expected shell status with no duplicate startup |
| Xác nhận Study Server local có health | Probe the already-running API health endpoint | Health status is recorded |
| Xác nhận DB local kết nối qua API | Probe the current API DB check | DB result is recorded without data writes |
| Đối chiếu AD05 theo Stitch và DD với source | Record source-backed visual and logic discrepancies | Worklog records each discrepancy with evidence paths |
| Đối chiếu API #69 với DD và source backend | Compare API DD, route, handler, projection and tests | Current behavior and any discrepancy are documented |
| Căn chỉnh bố cục responsive AD05 theo thiết kế | Apply minimum supported layout corrections | Layout behavior matches DD and design breakpoints |
| Giữ cổng #71/#72 và nội dung chính sách an toàn | Keep actions disabled and remove unsupported claims | No unsupported mutation promise or active mutation caller remains |
| Chạy test Angular tập trung AD05 | Execute the canonical focused test command | Test pass/fail output is recorded |
| Build Study Web | Execute the canonical build command | Build pass/fail output is recorded |
| Chạy pytest tập trung API #69 | Execute the focused server module suite | API #69 pass/fail output is recorded |
| Kiểm thử trực quan AD05 qua phiên Admin | Use a ready Admin session/test user or record the precise access/tool blocker | Browser evidence or blocked state is recorded |

## Preflight

- Initial Git status: `develop...origin/develop [ahead 1]`; `.agents/target.md` was already modified and `.agents/worklog/2026-12-12/` already existed. Preserve both pre-existing changes.
- This task worklog was created before reading context or feature-source files. Required AD05 source, DD, Stitch, API #69 and local runtime preflight have been reviewed; authenticated rendered-browser review remains blocked because no browser or Admin session is available.

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/test_fix_ad02_runtime.md`
    - carry_forward: this is an active parallel AD02 task; preserve its target rows and fixtures; its earlier runtime inspection required an existing Admin test session and did not authorize account creation.
  - path: `.agents/worklog/2026-12-09/fix-study-server-quality-and-startup.md`
    - carry_forward: Study Server was restarted successfully against local `study2work` as `study2work_user`; current service and DB must still be re-probed.
  - path: `.agents/worklog/2026-12-07/study-screen-audit.md`
    - carry_forward: earlier screen audit used synthetic Admin route sessions; real protected API access and an authenticated Admin browser session were not verified.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Test AD05, compare UI/UX/logic against the corresponding screen Stitch/DD, and fix confirmed deviations. If the live backend has an API error, inspect the matching API DD before changing it.
- Canonical contract/approved DD: AD05 DD is Draft/Blocked on #71/#72 status, deletion, permissions, sessions and audit policy. API #69 DD is Draft but defines GET path/auth/profile envelope and explicit current-source/schema limits. API #71/#72 behavior remains Draft/DERIVED; keep the screen mutation gate closed.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Rows 82–92 listed in `target.md` | `created → 0%` | Initial independent verification targets for AD05 task. |

## CURRENT_BEHAVIOR

- Source/config: `admin.routes.ts` routes `/admin/users/:userId/actions` into `AD05Page`; valid raw signed-int64 IDs call GET #69; missing/invalid IDs skip the API call. The page has `loading/loaded/error` states, safe UserProfile display, status labels, and disabled #71/#72/reason controls. The CSS caps content at 720px and forces the action grid into one column at all widths.
- Runnable tests: AD05 spec has 4 mocked client tests. API #69 suite uses fake DB/session and checks auth order, profile allowlist, path errors, rollback, read-only behavior and OpenAPI.
- Runtime wiring: local web PID 25600 listens on `127.0.0.1:4200`; Uvicorn PID 25601 listens on `127.0.0.1:3003`; PostgreSQL listens on `127.0.0.1:5432`. The AD05 SPA route, API health and DB probe return HTTP 200. Anonymous API #69 returns expected HTTP 401. CUA reports no browser; authenticated visual runtime remains blocked without an Admin session.

## SOURCE_TRACE

```text
AdminLayout in-memory login gate -> AD05 route/page -> signed-int64 raw route validation -> AD05ApiService -> AdminApiService obtains Bearer token -> StudyApiService sends WIRED GET #69 -> FastAPI /api/v1/admin/users/{user_id} -> shared ADMIN guard -> signed-int64 parse -> bound safe-profile SELECT -> UserProfile envelope -> page validates and renders
```

The page has no PATCH #71 or DELETE #72 caller. API #69 fake-session tests cover the contract; AD05 tests mock the Admin session and #69 response.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Desktop layout does not match the approved composition | Current AD05 styles restrict every main block to 720px and override the two-column action grid to one column unconditionally. Stitch shows a wider centered action panel, three context cards and a horizontal action selector. Study design sets a centered width up to 1120px with mobile/tablet/desktop breakpoints. | `DISCREPANCY` | Correct page width, context/action grouping and responsive breakpoints. |
| Static design includes unsupported security/audit claims | AD05 DD and API #71/#72 DD call RBAC, ISO, audit, session-wide revocation, and permanent delete claims unverified or unresolved. Current source already gates controls and uses cautious copy. | `VERIFIED` | Keep safe gate while aligning layout; avoid repeating mockup claims. |
| API #69 anonymous response | Local health and DB probe both return 200; anonymous #69 returns 401 `DESIGN_AUTHENTICATION_REQUIRED`, matching the DD. Current source calls shared ADMIN guard before lookup. | `VERIFIED` | No backend defect reproduced; no server/API mutation is justified. |
| Authenticated browser QA | CUA reports no available browser and no existing session has been supplied. Existing workflow evidence does not authorize creating an Admin user. | `BLOCKED` | Use scoped automated checks; do not claim visual runtime acceptance. |

## CHANGES

- Files changed: `ad05-page.html`, `ad05-page.css`, `ad05-page.spec.ts`, `ad05-screen.ui.ts`.
- Rebuilt the screen around the Stitch hierarchy: centered profile/action panel, three context values, impact notice, horizontal desktop action choices, reason field and bottom navigation.
- Aligned content width/gutters and mobile breakpoint to the Study Web design; raised small labels to readable sizes and retained wrapping, visible focus, reduced-motion neutrality and forced-colors borders.
- Kept all three account actions, reason entry and confirmation disabled; replaced unverified deletion/audit/security promises with pending-policy copy.
- Added AD05 checks for the profile context, disabled actions, accessible reason label and absent unsupported security/audit claims.
- Backend unchanged: API #69 matched its current Draft DD/source behavior; anonymous 401 is expected and the local health/DB probes succeeded.
- CONTEXT_UPDATES: None; task worklog and target tracker are the only `.agents` files touched.
- Context pages changed: None.
- Assumptions: Keep #71/#72 disabled while DD security/business policies remain unresolved.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm test -- --include=src/app/features/admin/AD05/pages/ad05-page.spec.ts` in `apps/study-client` (Node 22) | Pending | `PENDING` |
| `npm run build` in `apps/study-client` (Node 22) | Pending | `PENDING` |
| `env -u VIRTUAL_ENV uv run pytest tests/modules/admin/api_69_admin_user_detail/test_admin_user_detail.py -q` in `apps/study-server` | Pending | `PENDING` |
| Local web/API/DB health probes and anonymous #69 request | Pending | `PENDING` |
| `git diff --check` | Pending | `PENDING` |

## HANDOFF

- Remaining blockers: Authenticated rendered-browser review; CUA has no available browser surface and no Admin session is available. Browser-rendered approval cannot be claimed.
- Next owner/action: Review the local worktree diff and runtime evidence; preserve all unrelated in-progress worktree changes.
