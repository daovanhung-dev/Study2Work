---
task_id: "2026-12-12-fix-ad09-demo-and-ui"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD09 -> Study Server API #74 detail response"]
status: "PARTIAL"
---

# Worklog: Kiểm thử demo và chỉnh UI/UX AD09

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Root router supplied by user; classify and follow task boundaries without reopening | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Router/bootstrap rules | Required scope and read-set routing | `READ` |
| `.agents/context-map.md` | Canonical load flow and Study Web/server boundaries | Route screen and API-specific context | `READ` |
| `.agents/context-manifest.json` | Web Study scope, screen workflow and registered skill/workflow references | Confirm canonical context wiring before selecting pages | `READ` |
| `.agents/project/agent-control.md` | Target, silent communication, read-set, verification rules | Track leaf targets and preserve existing worktree changes | `READ` |
| `.agents/target.md` | Existing active target table | Add only this task's leaf rows without altering existing entries | `READ` |
| `.agents/worklog/README.md` | Worklog/read-set/preflight requirements | Create compliant task evidence log | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Follow canonical worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Exact-type selector behavior | Select three prior `fix` logs for mandatory preflight | `READ` |
| `.agents/worklog/2026-12-12/fix-ad09-demo-and-ui.md` | Whole new task log | Record exact selected paths before opening their contents | `READ` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Previous Study screen demo and UI fix evidence relevant to current local server setup | Reuse verified safe startup, fixtures and cleanup practices | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Previous Admin screen demo, visual comparison and runtime test evidence | Reuse Study Web browser/demo workflow facts | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Previous Admin screen demo and API error handling | Reuse scoped Study Server/UI verification evidence | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules and context routing | Apply Study Web conventions | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web architecture and screen rules | Implement only within the supported screen workflow | `READ` |
| `.agents/web-work/study/INDEX.md` | Page graph for Study Web screen context | Select the exact design, coding and demo pages | `READ` |
| `.agents/web-study/design.md` | Tokens, layout, responsive and accessibility guidance | Compare UI visual behavior against the Study Web design system | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular feature and data-access conventions | Preserve existing page layering and API ownership | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen preflight, demo, tests and fixture cleanup | Follow the registered AD09 implementation/demo sequence | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server scope rules | Apply only if #74 runtime defect is reproduced | `READ` |
| `.agents/server-study/INDEX.md` | Server context page graph | Route to #74 implementation and test guidance | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Route registration and API ownership sections | Verify #74 and auth route wiring | `READ` |
| `.agents/server-study/tests.md` | Focused API test conventions | Select relevant #74 verification | `READ` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/00-overview.md` | Status, source boundary and runtime assumptions | Establish expected/current screen behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/01-ui-elements.md` | UI marker inventory | Compare rendered UI elements and copy | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/02-events.md` | Events and permitted interaction | Verify event-level behavior without inventing writes | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/03-data-flow.md` | Screen data flow | Trace GET #74 and loaded/error state | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/04-api-integration.md` | API mappings and failure behavior | Verify current API contract boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/05-business-rules.md` | Business constraints and unresolved rules | Keep status/delete actions blocked where policy is open | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/06-navigation.md` | Route and back-navigation behavior | Verify navigation targets | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/07-test-cases.md` | Screen acceptance cases | Derive focused demo and regression scenarios | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/images/README.md` | Screenshot provenance | Use only canonical screen reference assets | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/images/screen-clean.png` | Unannotated visual reference | Compare final page layout and visual hierarchy | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-09-ThayDoiTrangThaiXoaKhoa/images/screen-numbered.png` | Annotated visual reference | Map visible elements to DD markers | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD09 inventory row | Resolve Page/Dialog classification against route and mockup evidence | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-09_thay-doi-trang-thai-xoa-khoa/AD-09_PLAN.md` | Current plan and blockers | Respect the screen's documented state and mismatch notes | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-09_thay-doi-trang-thai-xoa-khoa/AD-09.md` | User-facing design description | Compare supported UX and visible copy | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-09_thay-doi-trang-thai-xoa-khoa/code.html` | Prototype DOM and responsive styles | Compare intended visual elements and prototype behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-09_thay-doi-trang-thai-xoa-khoa/screen.png` | Original Stitch screenshot | Direct visual comparison against running screen | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.ts` | State and load handlers | Verify current runtime and fix screen-state issues | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.html` | Rendered states and controls | Align actual DOM with supported DD | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.css` | Layout, breakpoints and accessibility styles | Fix verified visual/responsive mismatches | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.spec.ts` | Existing screen test cases | Extend focused regression coverage when needed | `READ` |
| `apps/study-client/src/app/features/admin/AD09/data-access/ad09-api.service.ts` | #74 caller | Trace route ID to API request | `READ` |
| `apps/study-client/src/app/features/admin/AD09/data-access/ad09-api-boundary.ts` | Contract gating | Preserve unresolved write-contract boundary | `READ` |
| `apps/study-client/src/app/features/admin/AD09/models/ad09-screen.model.ts` | UI/API state model | Verify page state contract before edits | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/ui/ad09-screen.ui.ts` | Screen labels and interaction affordances | Correct source-backed copy only | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD09 route and guards | Verify browser entry and route behavior | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin shell loading/session behavior | Confirm route shell and login redirects | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Shared Admin shell DOM | Compare the page chrome around AD09 to the reference | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Shared Admin shell layout rules | Determine rendered content width and responsive behavior | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Top-level route and auth guard | Verify how the authenticated AD09 route is entered | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin login and token storage | Use the supported login flow for an isolated test Admin | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Bearer token propagation and API error conversion | Trace the #74 browser request | `READ` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | `isAdminCourseDetailPage` runtime guard | Verify response projection validation used by AD09 | `READ` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | signed-int64 and safe error helpers | Verify route/error handling before any state change | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #74 descriptor | Verify registered endpoint and wire identity | `READ` |
| `apps/study-client/proxy.conf.json` | API proxy target | Run web against local Study Server | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | Run/test scripts | Choose focused Angular verification commands | `READ_FROM_CONTEXT` |
| `apps/study-client/src/styles.css` | AD09-adjacent global Admin layout selectors and tokens | Check whether concurrent shared styling changes affect AD09; preserve unrelated changes | `READ` |
| `apps/study-server/docs/dd/74_admin_course_detail/00_Cover.md` | API identity/status | Confirm canonical #74 DD package | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/74_admin_course_detail/02_Overview.md` | API contract summary | Compare runtime #74 behavior to documented semantics | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/74_admin_course_detail/03_Request.md` | Path/auth inputs | Verify route ID and authorization behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/74_admin_course_detail/04_Response.md` | Response envelope and data mapping | Validate browser data shape | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/74_admin_course_detail/05_Data_Mapping.md` | Query and mapping | Trace DB projection for observed API errors | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/74_admin_course_detail/06_Error.md` | Error/status mapping | Classify real API failures | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/74_admin_course_detail/OPEN_QUESTIONS.md` | Open contract boundaries | Avoid unsupported backend assumptions | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/models.py` | #74 response model | Verify server output contract | `READ` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/validate.py` | Path validation | Trace malformed ID behavior | `READ` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/query.py` | SQL projection | Trace DB failure/data mapping | `READ` |
| `apps/study-server/app/modules/admin/api_74_admin_course_detail/view.py` | Auth, query, response and rollback | Identify smallest source-backed backend fix if reproduced | `READ` |
| `apps/study-server/app/api/v1.py` | #74 route registration | Verify runtime routing | `READ` |
| `apps/study-server/tests/modules/admin/api_74_admin_course_detail/test_admin_course_detail.py` | Focused #74 HTTP tests | Verify API behavior and regression fixes | `READ` |
| `apps/study-server/README.md` | Local run and DB configuration | Start server with explicit isolated DB settings | `READ_FROM_CONTEXT` |
| `infra/docker/study-server/README.md` | Container package and initialization behavior | Choose isolated PostgreSQL startup method | `READ_FROM_CONTEXT` |
| `infra/docker/study-server/compose.yaml` | Service/volume/port definitions | Avoid changing a running user's DB/web/API stack | `READ_FROM_CONTEXT` |
| `infra/postgres/study-server/study.sql` | Bootstrap schema definitions | Seed only disposable demo database | `CHECKED_BY_TOOL` |
| `apps/study-server/scripts/create_admin.py` | Explicit Admin bootstrap safety | Create a temporary test account if browser auth requires it | `READ_FROM_CONTEXT` |
| `apps/study-server/app/core/config.py` | Settings environment precedence and safe DB identity | Confirm which database the already-running API uses without printing secrets | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/database.py` | Engine construction and connection lifecycle | Read-only verify the existing API DB has no course/Admin test fixture | `CHECKED_BY_TOOL` |
| `apps/study-server/.env` | Safe non-secret target fields only (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_SCHEMA`) | Identify the already-running local DB without disclosing credentials | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | Worklog/target consistency validation | Validate the new worklog and target table after the task update | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study API và Web đang chạy cho demo AD09 | Reuse the pre-existing local services and smoke-test health/route | API live/ready and AD09 route return HTTP 200; no process restarted |
| Sửa sai lệch UI/UX AD09 đã xác minh | Wire the page stylesheet and align copy/layout with supported DD | Angular DOM receives the component styles; focused test and build pass |
| Kiểm tra API #74 với fixture AD09 | Exercise authenticated #74 using isolated Admin/course data | Live course detail response matches #74 DD; blocked because only non-disposable DB is available |
| Chạy test Angular tập trung AD09 | Run the focused AD09 spec after changes | All six focused Angular tests pass |
| Chạy pytest tập trung API #74 | Run the #74 test module after changes | All 15 focused API tests pass |
| Chụp và đối chiếu AD09 trên browser desktop/mobile | Open the authenticated screen at desktop/mobile sizes | Browser renders loaded AD09 data and matches the reference; blocked because browser provider is unavailable |
| Dọn môi trường và fixture demo AD09 | Remove task-owned temporary output and preserve existing services/DB | Curl output removed; no task-owned process, fixture, or DB was created |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/opt/node-v22.23.4/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: AD-04 used current #69 and kept #70 writes gated; previous port checks found no API/Web process and PostgreSQL on 5432. A later worktree/database inspection is required.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: AD-06 used isolated synthetic PostgreSQL fixtures; that task's authorization does not transfer, but this task's accepted plan expressly uses its own disposable DB. Do not reuse its schema or fixtures.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: AD-10 did not create Admin/content fixtures or bypass auth; for this task, create a temporary Admin only inside the accepted isolated DB if needed.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Run the Study Web and Server demo if not already running; compare AD09 UI, UX, data and logic to its screen documents; fix verified mismatches; when a backend API error appears, read the matching API DD before changing the backend; test AD09.
- Canonical contract/approved DD: AD09 uses GET API #74 for course detail. API #76/#77 remain Draft with unresolved write policy, so their UI actions stay disabled until approved. The detail response has no enrollment counters; unsupported prototype security/audit/permanent-delete claims are not runtime behavior.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Xác nhận Study API và Web đang chạy cho demo AD09 | `0% → 100%` | Existing API live/ready checks and the AD09 route returned HTTP 200; services were already running and left untouched. |
| Sửa sai lệch UI/UX AD09 đã xác minh | `0% → 100%` | Added the missing `styleUrl`, corrected Angular-scoped CSS, and aligned copy/actions with supported DD; focused DOM test and production build pass. |
| Kiểm tra API #74 với fixture AD09 | `0% → 0%` | Blocked: running DB is not disposable and has no course/Admin; unauthenticated request returned the expected 401. |
| Chạy test Angular tập trung AD09 | `0% → 100%` | Focused AD09 suite: six tests passed. |
| Chạy pytest tập trung API #74 | `0% → 100%` | Focused API #74 suite: 15 tests passed. |
| Chụp và đối chiếu AD09 trên browser desktop/mobile | `0% → 0%` | CUA reported no enabled browser/app surface; interactive visual comparison could not be performed. |
| Dọn môi trường và fixture demo AD09 | `0% → 100%` | Removed task-owned `/tmp/ad09-*` curl outputs; no server, DB, or fixture was created by this task. |

## CURRENT_BEHAVIOR

- Source/config: At implementation time the Study API (uvicorn PID 25601 on 127.0.0.1:3003) and Angular dev server (PID 25600 on 127.0.0.1:4200) were already running; neither was restarted. PostgreSQL is on 127.0.0.1:5432. Read-only inspection found zero courses and zero Admins, and the database is not confirmed disposable. The screen calls only GET #74; status/delete controls remain disabled because #76/#77 write policies are unresolved.
- Runnable tests: Focused Angular coverage now has six tests and passed; API #74 focused module passed all 15 tests.
- Runtime wiring: API liveness/readiness and the AD09 route returned HTTP 200. The unauthenticated #74 call returned 401 `DESIGN_AUTHENTICATION_REQUIRED`, as expected. No authenticated browser or loaded-state screenshot was available.

## SOURCE_TRACE

```text
admin route -> AD09Page -> AD09ApiService -> AdminApiService GET #74 -> API #74 route/view/query -> courses + users projection -> ApiEnvelope<Page<Course>> -> AD09 loading/loaded/error state -> focused Angular/API tests
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Authenticated AD09 runtime state | Existing API/Web health and route are verified, but #74 received no bearer token; current DB has no course/Admin fixture and is not confirmed disposable | `BLOCKED` | Cannot verify the loaded course state or a live successful #74 response safely |
| Browser visual comparison | CUA inventory had no available browser/app; attempts to create IAB/Chrome/Edge returned unavailable | `BLOCKED` | Cannot compare actual desktop/mobile rendering to Stitch in this environment |
| Mutation APIs | Screen DD and API #76/#77 DDs are Draft with unresolved policies; current UI does not call them | `WRITE FLOW BLOCKED` | Do not activate status/delete actions or infer a backend fix |
| UI classification | Screen index labels Dialog while source route and screenshot are full-page | `DISCREPANCY` | Compare current page to full-page reference; do not re-route without source-backed need |

## CHANGES

- Files changed: `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.ts`, `ad09-page.html`, `ad09-page.css`, `ad09-page.spec.ts`, and `apps/study-client/src/app/features/admin/AD09/ui/ad09-screen.ui.ts`.
- Implementation: Connected the previously unused component stylesheet with `styleUrl`; corrected host/encapsulation selectors so the authored styles apply. Centered the page content, constrained card width, stacked the actions and reason section, and retained the responsive/mobile rules. Replaced internal API/SQL/policy jargon and unsupported claims with user-facing copy; status/delete/reason remain disabled per the unresolved write contract. Added regression coverage for applied CSS, invalid route IDs, 404 state and disabled writes.
- Backend: No changes. No API defect was observed: live #74 was deliberately checked without credentials and returned the expected authentication error; focused API tests pass.
- CONTEXT_UPDATES: None.
- Context pages changed: None.
- Assumptions: Preserve the current DB, running processes, user edits and unrelated targets; implement only DD-supported AD09 behavior.
- Target progress updates and completion evidence: see `TARGET_UPDATES`; completed leaf targets are removed from the active target table, while blocked API fixture and browser comparison targets remain open.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Previous baseline Angular AD09 test | 4 tests passed (from prior read-only preparation) | `READ_FROM_CONTEXT; rerun required` |
| Previous baseline API #74 pytest | 15 tests passed (from prior read-only preparation) | `READ_FROM_CONTEXT; rerun required` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run test -- --include=src/app/features/admin/AD09/pages/ad09-page.spec.ts` | 1 file, 6 tests passed | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run build` | Build succeeded; existing component-style warnings remain, and AD09 CSS is 7.60 kB (4.00 kB warning threshold, below 8.00 kB error threshold) | `PASS_WITH_BUDGET_WARNING` |
| `env -u VIRTUAL_ENV uv run --no-sync pytest tests/modules/admin/api_74_admin_course_detail/test_admin_course_detail.py` | 15 passed; one Starlette/httpx deprecation warning | `PASS_WITH_DEPRECATION_WARNING` |
| Local HTTP smoke checks | `/health/live`, `/health/ready`, and `/admin/courses/1/actions` returned HTTP 200; unauthenticated API #74 returned expected 401 `DESIGN_AUTHENTICATION_REQUIRED` | `PASS; authenticated data state blocked` |
| Read-only DB count and process inspection | Zero courses and zero Admins; pre-existing API/Web processes reused and preserved | `CHECKED; no fixture writes` |
| `git diff --check` | No whitespace errors | `PASS` |
| `/home/daovanhung/.local/opt/node-v22.23.4/bin/node scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID`, exit 1 with 300 issue lines. Findings include missing db-admin context/source pages, stale Study Web verified-source entries, and target-table ordering/progress/duplicate-name errors elsewhere in the shared repository. No finding matched the AD09 worklog or the two AD09 active target rows; unrelated context and targets were preserved. | `FAIL; repository-wide baseline issues` |

## HANDOFF

- Remaining blockers: The CUA runtime has no browser surface, and no isolated disposable DB with an Admin/course fixture is available. This prevents authenticated visual QA and successful live #74 data comparison. No backend fix is indicated by the observed expected 401 or focused API tests.
- Next owner/action: Re-run the authenticated AD09 desktop/mobile comparison and #74 loaded-state check in an environment with an available browser and disposable Study DB, then update this worklog and the two blocked target rows.
