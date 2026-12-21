---
task_id: "2026-12-20-normalize-study-dd-publish"
date: "2026-12-20"
primary_task_type: "docs"
secondary_task_types: ["review"]
project_scopes: ["web-work/study", "server-study"]
cross_scope_dependencies: ["Study Web screen-to-API caller and Study Server route/schema contracts"]
status: "IN_PROGRESS"
---

# Worklog: Chuẩn hóa và phát hành Study Screen DD

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `git status --short --branch` | Current branch and changed paths | Preserve pre-existing and unrelated worktree changes | PLANNED |
| `AGENTS.md` | Study2Work router/read-set and safety rules | Recheck repository entry instructions for this execution | READ_FROM_CONTEXT |
| `.agents/AGENTS.md` | Load flow and evidence boundaries | Follow repository-specific workflow | READ_FROM_CONTEXT |
| `.agents/context-map.md` | Study Web and Study Server scope routes | Confirm ownership before source audit | READ_FROM_CONTEXT |
| `.agents/target.md` | Existing tracker rows and progress | Add a task row without changing unrelated targets | READ_FROM_CONTEXT |
| `.agents/worklog/README.md` | Worklog/read-set/target policy | Follow execution logging requirements | READ_FROM_CONTEXT |
| `.agents/worklog/TEMPLATE.md` | Required sections | Keep this worklog auditable | READ_FROM_CONTEXT |
| `scripts/select-worklogs.mjs` | Selector CLI behavior | Select up to three docs worklogs | READ_FROM_CONTEXT |
| `node scripts/select-worklogs.mjs --type docs --limit 3` | Exact selector output | Review same-type prior decisions before edits | PLANNED |
| `.agents/web-work/MAP.md` | Study Web route | Confirm screen ownership | READ_FROM_CONTEXT |
| `.agents/web-work/study/MAP.md` | DD/source screen route | Select exact Study Web sources and workflow | READ_FROM_CONTEXT |
| `.agents/web-work/study/INDEX.md` | Current Study route/source context and limitations | Cross-check stale screen inventory notes | READ_FROM_CONTEXT |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen package, evidence and runtime boundaries | Follow Study Web screen workflow for source reconciliation | PLANNED |
| `.agents/web-study/design.md` | Design/source evidence rules | Separate design prototypes from current implementation | PLANNED |
| `.agents/web-study/frontend-rules.md` | Frontend evidence and UI rules | Use source/UI conventions while normalizing element mapping | PLANNED |
| `apps/study-client/docs/list_screen.md` | Screen inventory requirements for active and tab screens | Check DD scope against current product inventory | PLANNED |
| `apps/study-client/docs/lists/list_api.md` | API catalog entries linked by candidate publish screens | Validate whether readiness claims rely on unresolved catalog mismatches | PLANNED |
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/00-overview.md` | Scope gates, owner decisions and current source status | Confirm whether SH-01 still has a publication blocker | PLANNED |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/00-overview.md` through `SH-07-ThongBao/00-overview.md` | Current status, source scope and historical contradictions | Decide publication readiness for the first six active screens from current source evidence | PLANNED |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/01-ui-elements.md` through `SH-07-ThongBao/01-ui-elements.md` | Marker IDs, labels, types and conditions | Cross-check mapped element records before replacing image/table content | PLANNED |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/00-overview.md` | Tab-screen status and source evidence | Resolve missing overview status metadata | PLANNED |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/00-overview.md` | Review tab status and source evidence | Resolve missing overview status metadata | PLANNED |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/00-overview.md` | Access policy and source state | Confirm whether unresolved scope remains | PLANNED |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/00-overview.md` | Access policy and source state | Confirm whether unresolved scope remains | PLANNED |
| `apps/study-client/docs/dd_screens/AD-19-DanhSachThongBaoQuanTri/00-overview.md` | Source status summary and decision references | Replace opaque source-status placeholder with evidence-backed status | PLANNED |
| `apps/study-client/docs/dd_screens/AD-25-XuatBaoCaoVaTheoDoiTienTrinh/00-overview.md` | Derived contract scope and open DB/storage claims | Confirm publication blocker classification | PLANNED |
| `.agents/server-study/MAP.md` | Study Server API route | Confirm API boundary scope | READ_FROM_CONTEXT |
| `apps/study-client/docs/dd_screens/` | All 83 package directories; files `00-overview.md` through `07-test-cases.md`, `images/README.md`, root `screen-index.md` and `PLAN.md` | Audit the full DD set, metadata, blockers, links and element mappings | CHECKED_BY_TOOL |
| `apps/study-client/docs/dd_screens/**/*.md` and current validator report | Broken-link targets grouped by repeated relative prefix; exact target resolution from each package | Repair systematic relative path errors and remove/retarget stale documentation links | PLANNED |
| `apps/study-server/docs/dd/*/02_Overview.md`, exact linked source modules, `infra/postgres/02_study_db.sql`, and `rg --files` path inventory | Existing replacement targets for stale API DD, source and schema links | Retarget each broken link only to a real source or contract artifact | PLANNED |
| `infra/postgres/study-server/study.sql` | Current checked-in Study Server schema source and table declarations | Replace references to the absent legacy `DB.sql` only after confirming the current schema target | PLANNED |
| `apps/study-client/src/app/` | Current routes, page templates/components, data-access/services/models, relevant specs; exact screen IDs selected from DD inventory | Ground each DD statement and element in current client source | PLANNED |
| `apps/study-server/app/` | Only route/service/schema/model code reached by a current Study Web caller | Verify API boundary details without broad server inventory | PLANNED |
| `apps/study-client/docs/screen_stitch/` | Canonical design prototype and marker-map paths referenced by each package | Preserve historical design source and verify duplicate HTML before removal | PLANNED |
| `.agents/skills/create_dd_screen/` | README, conventions, review checklist, and validator usage | Preserve the established eight-file DD contract and validate packages | READ_FROM_CONTEXT |
| `.agents/skills/create_dd_screen/03-TOOLS/validate_dd.py` | CLI flags and checks for DD package validation | Rerun documented link/structure validator after path normalization | PLANNED |
| `apps/study-client/package.json` | Existing scripts and Playwright version | Use the current browser/test tooling without changing app code | READ_FROM_CONTEXT |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Shared routes and screen page mappings | Verify active Shared route coverage | READ_FROM_CONTEXT |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Guest routes and screen page mappings | Verify active Guest route coverage | READ_FROM_CONTEXT |
| `apps/study-client/src/app/features/student/student.route.ts` | Current Student child routes and screen IDs | Verify active Student route coverage | READ |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Current Mentor child routes and screen IDs | Verify active Mentor route coverage | READ |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Current Admin child routes and screen IDs | Verify active Admin route coverage | READ |
| `apps/study-client/src/app/core/auth/admin-session.service.spec.ts` | Accepted login response fixture | Create isolated screenshot sessions without production data | READ |
| `apps/study-client/src/app/core/auth/student-session.service.spec.ts` | Accepted login response fixture | Create isolated screenshot sessions without production data | READ |
| `apps/study-client/src/app/core/auth/mentor-session.service.spec.ts` | Accepted login response fixture | Create isolated screenshot sessions without production data | READ |
| `apps/study-client/src/app/core/auth/*session.service.spec.ts` | Exact accepted login envelope keys and role profile shape | Build deterministic local-only auth fixtures for Firefox | READ |
| `apps/study-client/src/app/core/auth/study-session-token-store.ts` | Role-specific token storage key and restore semantics | Seed only a disposable local browser session for screenshots | PLANNED |
| `apps/study-client/src/app/core/auth/role-session.guard.ts` | Current authenticated route gate and redirect behavior | Open protected screens through the real client route guard | PLANNED |
| `apps/study-client/src/app/app.routes.ts` | Public and role-root route composition | Ensure browser targets correspond to current route tree | PLANNED |
| `apps/study-client/src/app/features/{student,mentor,admin}/**/*.html` | Active page templates for screen IDs | Compare DD elements to actual Angular UI during capture | PLANNED |
| `apps/study-client/src/app/core/` | Auth guards/interceptors, API base URL and dev proxy config | Keep capture traffic on loopback and avoid external services | PLANNED |
| `apps/study-client/src/app/features/{guest,student,mentor,admin,shared}/` | Screen-ID template selectors and current accessible UI elements | Map each DD element to the rendered source DOM | PLANNED |
| `apps/study-client/src/app/features/{guest,student,mentor,admin,shared}/` and `apps/study-server/app/` | Query for current route/component/service/DTO/schema identifiers tied to SH-02..SH-07 and APIs #01–#04, #08, #18, #63, #93 | Verify source wiring and unresolved contract gates for candidate publication | PLANNED |
| `apps/study-client/src/app/` | Exact source query `data-screen-id="SH-02"` through `SH-07` plus `SH02Page`, `SH03Page`, `SH04Page`, `SH05Page`, `SH06Page`, `SH07Page` | Locate current route owners, templates and API callers for publication candidates | PLANNED |
| `apps/study-server/app/` | Exact source query for auth registration/verify/login/me, course detail, operations/notification handlers corresponding to API #01–#04, #08, #18, #63, #93 | Confirm only currently called server contract behavior and known blockers | PLANNED |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts`, `SH03/data-access/sh03-registration.service.ts`, `SH04/data-access/sh04-registration-handoff.service.ts`, `SH05/data-access/sh05-error-context.service.ts`, `SH07/data-access/sh07-operation.service.ts` | API ids, request/result parsing, state and navigation handoff for current source | Verify candidate DD flows and open decisions before publish status | PLREAD
| `apps/study-server/app/api/v1.py` | Current route registration around auth APIs #01–#04 and operations API #18 | Confirm route/contract ownership and distinguish code status from live runtime | PLANNED |
| `apps/study-server/app/modules/guest/api_01_auth_register/`, `api_02_auth_verify_email_send/`, `api_03_auth_login/`, relevant module for API #18 | Endpoint request/response service behavior and source tests for only candidate calls | Confirm API-level decision gates and notification-only scope | PLANNED |
| `apps/study-server/docs/dd/01_auth_register/00_Cover.md`, `02_Overview.md`, `apps/study-server/docs/dd/02_auth_verify_email_send/00_Cover.md`, `02_Overview.md`, `apps/study-server/docs/dd/03_auth_login/00_Cover.md`, `02_Overview.md`, `apps/study-server/docs/dd/04_users_me/00_Cover.md`, `02_Overview.md`, `apps/study-server/docs/dd/18_operations/00_Cover.md`, `02_Overview.md` | Current API DD status and unresolved questions for SH-02..SH-07 calls | Classify real API/design gates separately from runtime verification | PLANNED |
| `apps/study-client/docs/dd_screens/*/01-ui-elements.md` | IDs, labels, type and interactions for all active DDs | Build exact element annotation mapping | PLANNED |
| `/tmp/capture-map-angular.cjs` and `/tmp/study-dd-angular/*-source-map.json` | Marker-to-DOM matching rules, per-marker selector/text/rect and status fields | Audit capture mapping accuracy before generating published images and Excel | PLANNED |
| `apps/study-client/docs/dd_screens/*/00-overview.md` | Per-screen blocker and source status statements | Derive publication status without erasing open decisions | PLANNED |
| `apps/study-client/docs/dd_screens/screen-index.md` | Full screen inventory and routes | Update publication and deprecation register | PLANNED |
| `apps/study-client/docs/dd_screens/PLAN.md` | Current release claims | Replace stale lifecycle guidance with release summary | PLANNED |
| `apps/study-client/docs/screen_stitch/*/code.html` | Canonical prototypes and link targets | Ensure removed package duplicates remain linked | PLANNED |
| `curl http://127.0.0.1:14200/` | Local Web availability | Confirm no existing local server before starting capture app | CHECKED_BY_TOOL |
| `curl http://127.0.0.1:3003/health/live` | Local Study API availability | Confirm capture will not touch production and API is not running locally | CHECKED_BY_TOOL |
| `apps/study-client/node_modules/.bin/playwright install firefox` | Playwright-managed Firefox build 162.0 v1586 | Enable actual Firefox capture; cache only | VERIFIED |
| `.agents/worklog/2026-12-20/export-study-dd-to-excel.md` | Output format, artifact-tool runtime, validation and worktree protections | Carry forward the immediately preceding workbook workflow | READ |
| `.agents/worklog/2026-12-20/normalize-study-dd-excel-history.md` | Workbook preservation and Excel history cleanup decisions | Carry forward related output constraints | READ |
| `/home/daovanhung/.codex/plugins/cache/openai-primary-runtime/spreadsheets/26.1123.11515/skills/spreadsheets/artifact_tool_docs/API_QUICK_START.md` | Workbook, images, styles, render and save | Use supported artifact-tool APIs for the 81-sheet deliverable | PLANNED |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Study Screen DD release set | Normalize all 83 packages against current source, publish eligible DDs, refresh 81 active screenshots, and export the 81-sheet workbook | All package metadata and statuses audited, two retired packages marked Deprecated, 81 active image pairs and workbook sheets verified, validators and visual checks recorded |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-20/export-study-dd-to-excel.md`
    - carry_forward: `Use the cached @oai/artifact-tool runtime for XLSX; keep output isolated; preserve existing docs/outputs/study/api worktree changes.`
  - path: `.agents/worklog/2026-12-20/normalize-study-dd-excel-history.md`
    - carry_forward: `Preserve source-backed status/history and leave the API report workbook unchanged.`
- shortage: `none; selector returned two prior logs and this current worklog`

## EXPECTED_BEHAVIOR

- Requirement: source-align every Study Screen DD; publish only DDs without unresolved design/API/business blockers; preserve blocked and runtime limitations separately.
- Canonical contract/approved DD: current Study client source and source-backed Study Server contracts reached by the current client.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Target 17: Study Screen DD release set | `0% → 60%` | 81 Firefox source-route captures at 1440×900; 2,805 original DD markers and 1,984 currently visible DOM elements captured; all 160 API calls intercepted and zero page errors |

## CURRENT_BEHAVIOR

- Source/config: current inventory has 83 packages/664 Markdown files; all eight canonical Markdown files exist in every package. The current source inspection found 80 page component IDs, GS-04 as a tab under GS-03, and ST-05/ST-06 retired. All 83 package `code.html` files are byte-identical to the linked `screen_stitch` prototypes.
- Git baseline: branch `develop`; preserve the pre-existing modified API workbooks in `docs/outputs/study/api/` and untracked `normalize-study-dd-excel-history.md`; this task adds only target row 17 to `.agents/target.md`.
- Runnable tests: not run; documentation/artifact task.
- Runtime wiring: Playwright-managed Firefox 162.0 is installed and used for all 81 active local Angular routes. The capture returned 2,805 DD-marker records and 1,984 visible source DOM records, with zero page errors. All 160 API calls were intercepted; API data requests received local 503 fixtures and role refresh received only deterministic local auth fixtures. This is not live API/runtime verification.

## SOURCE_TRACE

For each active screen, trace `route -> page/template -> data-access/service/model -> current API caller -> Study Server route/schema where called -> relevant source spec`; keep expected behavior separate from current behavior.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Publication readiness | Existing DD status fields mix package Draft with technical blockers | OPEN | Audit each package; do not blanket-publish |
| Retired screens | ST-05/ST-06 are absent from current source routes and page components | VERIFIED_FROM_INVENTORY | Keep Markdown Deprecated; omit Excel sheets |
| Firefox compatibility | Current system Firefox 140 fails through Playwright 1.66; matching managed browser is missing | CHECKED | Install/use Playwright-managed Firefox in cache; never fall back to Chromium |
| Capture state | All 81 active Angular routes rendered in Firefox at 1440×900; 160 API calls were intercepted to local fixtures and zero page errors were observed | LOCAL_SOURCE_CAPTURE_ONLY | Use source DOM records for annotations; label absent DD markers as not visible in the captured state and keep runtime not verified separate |
| Publication gates | Study API DDs #01–#04/#18 are Published and source-verified; SH-04 still records unresolved #02 dispatch owner/feature trigger, and SH-06 retains recommendation/support/footer decisions | SOURCE_REVIEWED | Publish only SH-02, SH-03, SH-05 and SH-07; keep 77 active screens Not published/Blocked and ST-05/ST-06 Deprecated |

## CHANGES

- Files changed: pending.
- CONTEXT_UPDATES: none planned.
- Context pages changed: none planned.
- Assumptions: remove document-authoring Draft/help boilerplate while preserving source-backed `DRAFT` business states and explicit blockers; use only local non-sensitive source/test fixtures for screenshots.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| | | |

## HANDOFF

- Remaining blockers: pending audit.
- Next owner/action: execute source audit, document edits, Firefox captures and workbook QA.
