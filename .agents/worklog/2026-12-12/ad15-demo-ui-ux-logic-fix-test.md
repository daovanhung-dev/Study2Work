---
task_id: "2026-12-12-ad15-demo-ui-ux-logic-fix-test"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD15 -> Study Server API #87"]
status: "IN_PROGRESS"
---

# Worklog: AD15 demo, UI/UX/logic fix and test

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/worklog/2026-12-12/ad15-demo-ui-ux-logic-fix-test.md` | Own task log for progress/evidence updates | Keep the required artifact current while executing | READ_FROM_CONTEXT |
| `AGENTS.md` | Supplied router instructions | Classify task, enforce scope and read-set rules | READ_FROM_CONTEXT |
| `.agents/AGENTS.md` | Scope registry, read flow, global rules | Route web-study and server-study context | READ |
| `.agents/context-map.md` | Canonical load flow, scope and workflow graph | Locate exact pages, workflow and dependencies | READ |
| `.agents/context-manifest.json` | `utc-screen`, workflow, `web-work/study-web`, `server-study`, API #87 source/test entries | Confirm registered resources and exact task scope | READ |
| `.agents/project/agent-control.md` | Full file | Track leaf targets and protect existing work | READ |
| `.agents/target.md` | Table tail and active target rows | Preserve existing targets and add AD15 leaf targets | CHECKED_BY_TOOL |
| `.agents/worklog/README.md` | Worklog creation and preflight rules | Follow mandatory task workflow | READ |
| `.agents/worklog/TEMPLATE.md` | Required fields and sections | Initialize this evidence log | READ |
| `scripts/select-worklogs.mjs` | Full selector | Select matching prior fix worklogs | READ |
| `.agents/project/INDEX.md` | Boundary/dependency routing | Confirm cross-scope ownership | READ |
| `.agents/project/contracts.md` | Study API contract status and boundaries | Resolve frontend/backend dependency without inventing API behavior | READ |
| `.agents/project/database.md` | Local DB safety/status | Choose isolated demo DB only | READ |
| `.agents/project/workflows.md` | Fix/test verification order | Follow registered workflow | READ |
| `.agents/web-work/AGENTS.md` | Scope rules | Load Study Web scope | READ |
| `.agents/web-work/INDEX.md` | Scope page graph | Locate Study Web context | READ |
| `.agents/web-work/study/AGENTS.md` | Study Web-specific rules | Apply screen implementation rules | READ |
| `.agents/web-work/study/INDEX.md` | Screen workflow/context graph | Route AD15 task pages | READ |
| `.agents/web-work/study/workflows/screen-implementation.md` | Full workflow | Run documented DD, implementation, test and demo process | READ |
| `.agents/web-study/design.md` | Visual, responsive and accessibility rules | Compare AD15 with canonical Study design | READ |
| `.agents/web-study/frontend-rules.md` | Screen layers and dependency rules | Keep fix in the correct frontend layers | READ |
| `.agents/skills/INDEX.md` | UTC skill boundary and resource wiring | Confirm whether UTC generation applies to this task | READ_FROM_CONTEXT |
| `.agents/skills/utc-screen-skill/SKILL.md` | Activation scope and validation guidance | Apply only if registered screen-test workflow requires it | SKIPPED |
| `.agents/server-study/AGENTS.md` | Scope rules | Load Study Server scope if API #87 needs a fix | READ |
| `.agents/server-study/INDEX.md` | API/module/test page graph | Route API #87 backend evidence | READ |
| `.agents/server-study/modules/README.md` | API module routing | Locate API #87 module context | READ |
| `.agents/server-study/tests.md` | Test commands and conventions | Run focused API #87 regression coverage | READ |
| `.agents/server-study/database.md` | DB configuration and safety | Verify isolated database bootstrap constraints | READ |
| `.agents/server-study/workflows/README.md` | Server verification order | Follow backend workflow if defect reproduces | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/00-overview.md` | Full | Canonical screen status, scope and source notes | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/01-ui-elements.md` | Full | Verify screen controls and design evidence | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/02-events.md` | Full | Verify interaction and event rules | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/03-data-flow.md` | Full | Trace screen data flow | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/04-api-integration.md` | Full | Verify API #87 mapping and unresolved fields | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/05-business-rules.md` | Full | Verify screen business rules | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/06-navigation.md` | Full | Verify available navigation/actions | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/07-test-cases.md` | Full | Derive browser and regression scenarios | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/images/README.md` | Full | Establish screenshot evidence and marker usage | READ |
| `apps/study-client/docs/screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/AD-15.md` | Full | Read assigned Stitch screen reference | READ |
| `apps/study-client/docs/list_screen.md` | AD15 row | Complete required screen inventory preflight | READ |
| `apps/study-client/docs/list_endpoint.md` | API #87 row | Confirm endpoint mapping for the selected screen | READ |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD15 entry | Locate canonical screen DD and related artifacts | READ |
| `apps/study-client/docs/screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra` | Filename-only inventory | Locate HTML/plan/marker assets referenced by DD | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/images/screen-clean.png` | Visual inspection | Compare clean design reference to runtime | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/images/screen-numbered.png` | Visual inspection | Map numbered UI markers to DD elements | READ |
| `apps/study-client/docs/dd_screens/AD-15-DanhSachBaiKiemTra/code.html` | Screen-specific design markup | Cross-check DD display structure and controls | PLANNED |
| `apps/study-client/docs/screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/AD-15_markers.json` | Marker map | Map annotated design markers to UI elements | READ |
| `apps/study-client/docs/screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/AD-15_PLAN.md` | Implementation intent and unresolved items | Distinguish intended behavior from static HTML | READ |
| `apps/study-client/docs/screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/code.html` | Relevant controls and layout | Inspect rendered design structure and control states | READ_RELEVANT_SECTIONS |
| `apps/study-client/docs/screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/screen.png` | Visual inspection | Compare Stitch clean screen reference | READ |
| `apps/study-client/docs/screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/screen_annotated.png` | Visual inspection | Compare Stitch marker overlay | READ |
| `apps/study-client/src/app/features/admin` | Filename-only inventory | Find exact AD15 route/page/test files before declaring source reads | PLANNED |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD15 route and shell wiring | Confirm current route and child entry | PLANNED |
| `apps/study-client/src/app/features/admin/AD15/ui/ad15-screen.ui.ts` | Full | Inspect screen UI definition | READ |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.ts` | Full | Trace screen state/events and API caller | READ |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.html` | Full | Inspect current DOM, controls and accessibility semantics | READ |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.css` | Full | Inspect screen styles and responsive behavior | READ |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.spec.ts` | Full | Verify current behavior tests and add regression coverage | READ |
| `apps/study-client/src/app/features/admin/AD15/data-access/ad15-api-boundary.ts` | Full | Verify frontend response contract guard | READ |
| `apps/study-client/src/app/features/admin/AD15/data-access/ad15-api.service.ts` | Full | Trace API #87 request and parameters | READ |
| `apps/study-client/src/app/features/admin/AD15/models/ad15-screen.model.ts` | Full | Verify row/query model and data conversion | READ |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Admin GET state factory used by AD15 | Trace loading/loaded/error request lifecycle | READ |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Quiz page and count/list validators used by AD15 | Trace response validation and recovery states | READ |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Quiz row projection used by AD15 | Trace metadata and safe navigation link mapping | READ |
| `apps/study-client/src/app/features/admin/admin-query-params.ts` | Exact query serialization | Verify blank filters and server query names | READ |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Admin quiz/page response types | Verify current client shape | READ |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Session guard and content outlet | Verify authenticated route behavior | READ |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Shell navigation and session state | Compare actual Admin shell to screen reference | READ |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Shared Admin shell layout styles | Verify effective viewport/container constraints | READ |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Bearer and transport behavior | Trace API #87 request auth handling | READ |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Login/session lifecycle | Determine browser auth requirements | READ |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #87 descriptor | Verify method/path and registry status | READ |
| `apps/study-client/src/app/features/admin/admin.routes.spec.ts` | AD15 route case | Verify current route test evidence | READ |
| `apps/study-client/src/app/shared/ui/study-icon.ts` | Existing icon names used by current screen | Avoid introducing unsupported icon components | READ |
| `apps/study-client/src/styles.css` | Existing diff plus relevant tokens/rules | Preserve pre-existing user changes and inspect global styling | READ |
| `apps/study-client/package.json` | Scripts and toolchain versions | Start Web and run focused test/build | READ |
| `apps/study-client/angular.json` | Serve/test/build targets and global styles | Verify actual runnable targets | READ |
| `apps/study-client/proxy.conf.json` | API proxy target | Confirm local frontend/backend wiring | READ |
| `apps/study-server/README.md` | Local startup/bootstrap section | Start server without modifying configured DB | PLANNED |
| `apps/study-server/.env` | Key names and non-secret DB target only; never print secrets | Confirm configured target before selecting isolated DB | PLANNED |
| `apps/study-server/app/api/v1.py` | API #87 route registration and endpoint args | Confirm backend route wiring | READ |
| `apps/study-server/app/core/config.py` | DB keys and settings defaults; avoid secret values | Configure isolated local DB without reading credentials | PLANNED |
| `apps/study-server/app/core/database.py` | Engine and transaction setup | Confirm schema override and connection behavior | PLANNED |
| `apps/study-server/pyproject.toml` | Test and run dependencies/scripts | Select focused server test invocation | PLANNED |
| `apps/study-server/app/modules/admin/api_87_admin_quizzes_list/__init__.py` | Full | Verify module composition | READ |
| `apps/study-server/app/modules/admin/api_87_admin_quizzes_list/models.py` | Full | Verify response model and field mapping | READ |
| `apps/study-server/app/modules/admin/api_87_admin_quizzes_list/query.py` | Full | Trace persistence/query behavior | READ |
| `apps/study-server/app/modules/admin/api_87_admin_quizzes_list/validate.py` | Full | Verify request validation and errors | READ |
| `apps/study-server/app/modules/admin/api_87_admin_quizzes_list/view.py` | Full | Trace caller, auth, response and side effects | READ |
| `apps/study-server/tests/modules/admin/api_87_admin_quizzes_list/test_admin_quizzes_list.py` | Full test module in bounded sections | Reproduce/fix only source-backed API issues | READ |
| `apps/study-server/docs/dd` | Filename-only inventory, then exact API #87 files | Read assigned API DD before any backend change | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/00_Cover.md` | Status/contract classification | Verify API DD maturity | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/02_Overview.md` | Purpose/auth/flow | Verify endpoint role and scope | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/03_Request.md` | Request fields and validation | Verify query contract and open gaps | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/04_Response.md` | Response shape/data/error | Verify expected payload and current discrepancy | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/05_Data_Mapping.md` | Source-to-response mapping | Verify supported fields | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/06_Error.md` | Error cases and HTTP mapping | Compare API errors to DD | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/07_table.md` | Table mapping | Verify candidate schema references | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/OPEN_QUESTIONS.md` | All open API decisions | Avoid inferring unresolved behavior | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/PLAN_RESULT.md` | Derived local implementation decisions | Distinguish accepted behavior from draft choices | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/VERIFICATION_REPORT.md` | Prior verification claims and limits | Recheck current test/runtime boundary | READ |
| `apps/study-server/docs/dd/87_admin_quizzes_list/01_Lich_su.md` | Dated API DD changes | Identify stale/current decisions | READ |
| `infra/docker/study-server/compose.yaml` | Service, DB volume and Admin bootstrap wiring | Determine whether an isolated demo runtime is available without the configured DB | PLANNED |
| `infra/docker/study-server/README.md` | Isolated DB and Admin login behavior | Verify demo account scope and cleanup boundary | PLANNED |
| `infra/postgres/study-server/study.sql` | Bootstrap DDL only | Initialize a fresh isolated demo database if authorized and feasible | PLANNED |
| `apps/study-client/src/app/core` | Filename-only targeted search for Admin API/session boundaries | Trace AD15 API caller and authentication boundary | PLANNED |
| `apps/study-client/src/app/features/admin` | Exact AD15 page/route/model/test files after inventory | Compare current frontend behavior and implement minimal fix | PLANNED |
| `apps/study-server/.env.example` | DB keys and startup defaults, no secrets | Configure isolated test DB process if supported | PLANNED |
| `apps/study-server/database` | Filename-only bootstrap inventory, then exact bootstrap files | Prepare isolated local PostgreSQL schema if permitted | PLANNED |
| `.agents/worklog/2026-12-12` | Selector output paths only, then selected log bodies | Read up to three same-type prior fix worklogs | PLANNED |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Prior auth and local DB safety notes | Reuse relevant runtime boundaries; recheck current state | READ |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Prior isolated fixture authorization | Ensure its permission does not transfer to AD15 | READ |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Prior auth and demo runtime notes | Reuse safe browser test constraints; recheck current state | READ |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Khởi tạo DB biệt lập cho demo AD15 | Tạo môi trường DB test cô lập theo bootstrap hiện hành | Connection identity confirms isolated DB; no writes to `.env` target |
| Khởi động Study Server AD15 | Start or confirm server and API health | Health succeeds from this workspace/configuration |
| Khởi động Study Web AD15 | Start or confirm Web and open AD15 route | Route loads in browser without startup/proxy failure |
| Đối chiếu UI/UX/logic AD15 | Execute documented browser scenarios against DD/Stitch/current source | Evidence for each discrepancy and accepted behavior is logged |
| Sửa sai lệch frontend AD15 | Apply the smallest source-backed frontend correction | Focused component tests and browser behavior pass |
| Sửa lỗi API #87 nếu tái hiện | Apply a DD/source-backed backend correction only when needed | Focused server regression test passes; no unsupported contract expansion |
| Xác minh AD15 sau sửa | Run focused frontend/backend verification and browser checks | Tests and browser acceptance recorded with results |
| Dọn môi trường demo AD15 | Stop only services started by this task and remove isolated fixtures/DB | DB target and process list show cleanup complete |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: fix
- selector_command: `/home/daovanhung/.local/opt/node-v22.23.4/bin/node scripts/select-worklogs.mjs --type fix --limit 3` → `READY`, 36 available, 3 selected
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Prior runtime work found no Admin test identity and required user approval before creating one; historical local DB `study2work/public` was probed read-only. Do not seed or reuse without current validation/authorization.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: An isolated schema and synthetic fixtures were explicitly authorized for AD06 only; that approval does not transfer to AD15.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Prior AD10 browser test used an unauthenticated route and did not create account/content data; recheck live processes and DB before relying on any historical state.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Run Study Web and Study Server when not already running, compare AD15 UI/UX/logic with its assigned DD and Stitch docs, correct mismatches, and test the screen. If an API error occurs, inspect the API DD before backend changes.
- Canonical contract/approved DD: API #87 DD is Draft with open questions. Use only fields and behavior confirmed by current source/usable DD evidence; do not invent unsupported API fields or semantics.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| All AD15 targets | `0% → 0%` | Initial leaf targets from the approved AD15 execution plan. |

## CURRENT_BEHAVIOR

- Source/config: AD15 calls GET API #87 with exact `course`, `status`, `page` query keys; backend validates ADMIN before query and returns read-only `Page<Quiz>` metadata. The list projection contains quiz ID, title, course ID, duration, passing score and an empty `questions` array. It does not provide status, question count, course title, or keyword search.
- Runnable tests: Existing AD15 tests asserted an active Create link and Delete action, which conflicted with the DD. The focused test is pending after source edits.
- Runtime wiring: Study API was already running on `127.0.0.1:3003` and returned health 200; unauthenticated API #87 returned the expected 401 without entering the DB path. Study Web was already serving the AD15 URL on port 4200 (HTTP check previously returned 200). Browser automation surface is unavailable in this session, and no authenticated request was sent to the `.env` DB target.

## SOURCE_TRACE

```text
AD15 route/page -> Admin API service -> GET API #87 -> auth/validation/query -> quizzes metadata projection -> response envelope -> AD15 page/tests
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #87 draft cardinality/filters/authorization | Draft DD retains open questions; current source uses the locally implemented Page projection and ADMIN auth. Runtime only confirmed the unauthenticated 401 gate. | DOCUMENTED LIMITATION | No authenticated runtime or API-contract changes without a test identity and approved contract resolution. |
| AD15 Create/Delete controls | DD/Stitch indicate Create is disabled and no Delete action is rendered; source previously exposed both as active links. | FIXED IN FRONTEND | Create is disabled; Delete link removed; safe-ID Statistics navigation remains. |
| Stitch status, question-count and course-name columns | Design screenshot includes values that API #87 does not supply; response has only metadata fields. | DOCUMENTED DISCREPANCY | Keep accurate source-backed ID/duration/pass-score columns; do not fabricate missing values. |
| Stitch keyword search | Screenshot includes search field while API #87 has no search parameter. | FIXED AS DISABLED CONTROL | Search control is visibly disabled and is not wired to query state. |

## CHANGES

- Files changed: `apps/study-client/src/app/features/admin/AD15/ui/ad15-screen.ui.ts`, `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.ts`, `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.html`, `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.css`, `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.spec.ts`.
- Change summary: match the AD15 title and breadcrumb; use Study ocean tokens and 1120px responsive content; disable unsupported keyword search and creation; remove Delete action; retain supported exact filters and safe-ID statistics route; make empty pagination show disabled `0 / 0`; replace API/source jargon with concise user-facing guidance and retry states.
- CONTEXT_UPDATES: Pending; update only pages whose factual context changes.
- Context pages changed: None yet.
- Assumptions: Use an isolated local DB; preserve current `.env` DB; no unsupported API/schema expansion.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `curl http://127.0.0.1:3003/health/live` | HTTP 200 | PASS |
| `curl http://127.0.0.1:3003/api/v1/admin/quizzes` (no Authorization header) | HTTP 401; source confirms auth check runs before DB query | PASS |
| Focused AD15 Angular test | Pending | NOT_RUN |
| Angular build | Pending | NOT_RUN |
| Authenticated browser visual/interaction demo | Browser tool unavailable; no Admin test identity confirmed; `.env` DB not used for login | BLOCKED |

## HANDOFF

- Remaining blockers: Authenticated browser visual QA requires an available browser surface and a confirmed disposable Admin test identity. Current server process uses the existing `.env` target, so no login was attempted. No isolated DB fixture was created.
- Next owner/action: Run focused frontend test and build, then record final target progress and cleanup evidence.
