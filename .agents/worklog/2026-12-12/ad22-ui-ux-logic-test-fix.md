---
task_id: "2026-12-12-ad22-ui-ux-logic-test-fix"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD-22 Angular page ↔ Study Server API #97 GET /api/v1/admin/discussions/reported"]
status: "IN_PROGRESS"
---

# Worklog: AD-22 UI/UX/logic runtime test and fix

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | supplied task router | Classify task and record applicable scope/read rules; not reopened | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | full router | Bootstrap context and mandatory workflow | `READ` |
| `.agents/context-map.md` | full map | Page graph, scope boundaries, skills/contracts | `READ` |
| `.agents/context-manifest.json` | skill/scope/workflow registry entries | Verify registered screen workflow and relevant contracts | `CHECKED_BY_TOOL` |
| `.agents/project/agent-control.md` | target, read-set, worklog and verification rules | Apply target/worklog protocol | `READ` |
| `.agents/target.md` | full table | Preserve existing targets and register task leaf targets | `READ` |
| `.agents/worklog/README.md` | mandatory preflight and recording sections | Follow exact worklog and preflight rules | `READ` |
| `.agents/worklog/TEMPLATE.md` | full template | Match required worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | selector usage | Select prior worklogs of primary type `fix` | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | runtime, DB, fixture and handoff evidence | Carry forward nearby Study demo facts | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | runtime, isolated schema and cleanup evidence | Carry forward safe local demo setup | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | design and API discrepancy findings | Carry forward source-grounded UI behavior | `READ` |
| `.agents/project/INDEX.md` | Study Web/Study Server boundary | Confirm cross-scope ownership and shared DB constraints | `READ` |
| `.agents/project/database.md` | local Study database section | Verify local DB safety and schema setup guidance | `READ` |
| `.agents/project/workflows.md` | fix/test workflow | Follow reproduce-trace-fix-regression order | `READ` |
| `.agents/server-study/core/database-security.md` | schema and transaction safety | Use an isolated local schema and bounded fixture cleanup | `READ` |
| `.agents/skills/INDEX.md` | Study Web screen testing skill wiring | Verify `utc-screen` applicability | `READ` |
| `.agents/web-work/AGENTS.md` | scope rules | Apply Study Web ownership and testing constraints | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules | Apply screen implementation workflow | `READ` |
| `.agents/web-work/study/INDEX.md` | AD-22 route/source map | Locate exact frontend page and contracts | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | full workflow | Follow DD-to-browser comparison and fixture cleanup | `READ` |
| `.agents/web-study/design.md` | admin, responsive, state and accessibility sections | Compare UI/UX against canonical Study visual guidance | `READ` |
| `.agents/web-study/frontend-rules.md` | page layers, data-access, model, UI and tests | Keep frontend changes within architecture | `READ` |
| `.agents/server-study/AGENTS.md` | server fix/test rules | Trace and repair API #97 safely | `READ` |
| `.agents/server-study/INDEX.md` | API #97 and runtime pages | Route backend exploration | `READ` |
| `.agents/server-study/apis/declared-routes.md` | APIs #3, #97 and #98 entries | Confirm endpoint registration and navigation dependency | `READ` |
| `.agents/server-study/core/runtime.md` | startup and health | Start or verify Study API without exposing credentials | `READ` |
| `.agents/server-study/database.md` | local schema/config state | Confirm effective test database boundary | `READ` |
| `.agents/server-study/tests.md` | focused pytest conventions | Select API #97 test command | `READ` |
| `.agents/server-study/workflows/README.md` | backend fix/test sequence | Trace caller, DB effects, response and regression | `READ` |
| `apps/study-client/docs/list_screen.md` | AD-22 inventory row | Confirm expected route and screen ownership | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API #97 inventory row | Verify frontend/API mapping | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD-22 entry | Confirm DD package and status | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-22_danh-sach-thao-luan-bi-bao-cao/AD-22.md` | sections A-F and acceptance | Establish screen intent, prototype behavior and known gates | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-22_danh-sach-thao-luan-bi-bao-cao/AD-22_PLAN.md` | current plan/status | Preserve prior decisions and blockers | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-22_danh-sach-thao-luan-bi-bao-cao/code.html` | controls, labels, metrics, states and actions | Compare the current screen with the prototype | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-22_danh-sach-thao-luan-bi-bao-cao/screen.png` | full reference image | Visual comparison at prototype dimensions | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-22_danh-sach-thao-luan-bi-bao-cao/AD-22_markers.json` | marker mapping | Trace visible elements to the screen DD | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-22_danh-sach-thao-luan-bi-bao-cao/screen_annotated.png` | numbered reference | Verify marker/image alignment | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/00-overview.md` | overview | Confirm traceability and runtime status | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/01-ui-elements.md` | UI elements | Map prototype controls to supported UI | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/02-events.md` | events | Verify interactions and expected outcomes | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/03-data-flow.md` | data flow | Trace UI state to API #97 | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/04-api-integration.md` | API integration | Preserve existing API evidence and discrepancies | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/05-business-rules.md` | business rules | Apply source-backed queue behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/06-navigation.md` | navigation | Verify AD-23 handoff | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/07-test-cases.md` | test cases | Design focused screen acceptance coverage | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/images/README.md` | image provenance | Verify which screen images are source references | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/images/screen-clean.png` | clean reference image | Compare layout without markers | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-22-DanhSachThaoLuanBiBaoCao/images/screen-numbered.png` | numbered reference image | Map all referenced components | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/00_Cover.md` | status and provenance | Verify API contract status | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/02_Overview.md` | purpose/scope | Confirm queue API behavior | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/03_Request.md` | request fields | Compare search/status prototype needs to contract | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/04_Response.md` | response fields | Compare report metadata needs to API output | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/05_Data_Mapping.md` | source mapping and query rules | Confirm DB-supported aggregates and filters | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/06_Error.md` | error contract | Match frontend error handling | `PLANNED` |
| `apps/study-server/docs/dd/97_admin_discussions_reported/OPEN_QUESTIONS.md` | current open questions | Avoid claiming unresolved report workflows | `PLANNED` |
| `.agents/skills/utc-screen-skill/SKILL.md` | full skill instructions | Apply registered screen test coverage workflow if required | `READ` |
| `.agents/skills/utc-screen-skill/huong-dan/01_Quy_trinh_12_buoc.md` | workflow checklist | Follow UTC generation and release gates | `READ` |
| `.agents/skills/utc-screen-skill/huong-dan/02_Quy_tac_sinh_ca.md` | test design rules | Ensure coverage of screen, elements and events | `READ` |
| `.agents/skills/utc-screen-skill/huong-dan/03_Anh_xa_Excel_JSON.md` | JSON/Excel mapping | Produce the required four-sheet Vietnamese workbook | `READ` |
| `.agents/skills/utc-screen-skill/huong-dan/04_Mau_lenh_giao_viec_cho_AI.md` | output requirements | Preserve UTC structure and traceability | `READ` |
| `.agents/skills/utc-screen-skill/tham-chieu/Nguon_quoc_te.md` | test design scope | Apply only relevant test conventions | `READ` |
| `.agents/skills/utc-screen-skill/vi-du/GS-01/utc-gs01.json` | sample specification | Check structure without treating sample cases as approved | `READ` |
| `.agents/skills/utc-screen-skill/schema/utc-spec.schema.json` | JSON schema | Validate the generated test specification | `READ` |
| `.agents/skills/utc-screen-skill/scripts/kiem_tra_utc.py` | validator entrypoint | Validate traceability and coverage | `CHECKED_BY_TOOL` |
| `.agents/skills/utc-screen-skill/scripts/tao_utc.py` | generator entrypoint | Generate the required workbook | `CHECKED_BY_TOOL` |
| `.agents/skills/utc-screen-skill/scripts/kiem_tra_excel.py` | workbook validator | Verify generated workbook structure | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.ts` | component state and events | Trace current filter/pagination/refresh behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.html` | page structure | Trace actual rendered UI | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.css` | page styling | Compare source styling to Study design guidance | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.spec.ts` | focused spec | Preserve and extend regression tests | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/data-access/ad22-api.service.ts` | #97 caller | Trace query construction and response mapping | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/data-access/ad22-api-boundary.ts` | request/response validation | Update exact boundary for contract extension | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/models/` | filename-only inventory | Identify exact screen model files before reading | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-query-params.ts` | query serialization | Verify filter/page parameter ordering and omission | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | request state orchestration | Preserve page loading/error/refresh behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Discussion row route/value mapping | Preserve safe AD-23 handoff and map only returned fields | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/models.py` | API query/response models | Trace and update API #97 types | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/query.py` | SQL projections and filters | Trace DB reads and implement backed filters/aggregates | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/view.py` | validation, mapping and response | Trace error/response effects | `PLANNED` |
| `apps/study-server/app/modules/admin/api_97_admin_discussions_reported/validate.py` | request validation | Verify new parameter parsing | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_97_admin_discussions_reported/test_admin_discussions_reported.py` | current API #97 tests | Add focused aggregate/filter cases | `PLANNED` |
| `docs/lists/list_api.md` | API #97 catalog row | Update the canonical API catalog if contract changes | `PLANNED` |
| `infra/postgres/study-server/study.sql` | user/report/discussion DDL | Confirm schema fields used by fixtures and API projection | `PLANNED` |
| `apps/study-server/app/core/config.py` | DB host/name/user/schema settings | Verify effective local target without emitting credentials | `PLANNED` |
| `apps/study-server/app/core/database.py` | engine/search-path setup | Verify isolated `DB_SCHEMA` behavior | `PLANNED` |
| `apps/study-server/.env` | effective nonsecret DB host/name/schema only | Confirm local target; never output password or connection string | `PLANNED` |
| `apps/study-server/scripts/create_admin.py` | account creation CLI behavior | Create only a temporary Admin in the isolated test schema if needed | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | login route and token response | Trace local Admin login used by browser demo | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | login/token lifecycle | Verify browser auth setup without bypassing guard | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | route guard/session behavior | Confirm AD-22 entry and redirect states | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD-22 and AD-23 route declarations | Verify route wiring and detail handoff | `PLANNED` |
| `apps/study-client/angular.json` | test/build target configuration | Confirm Angular test runner and scoped commands | `PLANNED` |
| `apps/study-server/README.md` | local startup command | Start API only if not already running | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API #97 registration | Trace route registration to view | `PLANNED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | login route/token handling | Trace test Admin login without bypassing auth | `PLANNED` |
| `apps/study-client/package.json` | scripts | Confirm focused Angular test/build commands | `PLANNED` |
| `apps/study-server/pyproject.toml` | test scripts/dependencies | Confirm focused pytest invocation | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận DB local an toàn để tạo fixture AD-22 | Verify effective API DB host/schema/name and test isolation | Local-only DB target is proven before fixture creation |
| Xác nhận Study Server khỏe mạnh hoặc khởi động trên loopback | Check health or start API on 127.0.0.1 | Health endpoint responds on the Study API port |
| Xác nhận Study Web route AD-22 mở được hoặc khởi động trên loopback | Check route or start Angular on 127.0.0.1 | AD-22 route loads from the current workspace |
| Mở rộng API #97 với metadata report, tìm kiếm và trạng thái active | Add source-backed queue response fields and filters | API contract and backend tests verify exact behavior |
| Đồng bộ UI AD-22 với contract và thiết kế | Implement supported filters, metrics, states, refresh and layout | Frontend specs pass and UI maps only returned fields |
| Thêm regression test backend cho API #97 | Cover aggregates, filters, pagination and auth | Focused API #97 pytest suite passes |
| Thêm regression test frontend cho AD-22 | Cover controls, states, pagination and refresh | Focused AD-22 Angular spec passes |
| Xác minh AD-22 trên trình duyệt với fixture tạm | Exercise authenticated loaded/empty/error states at desktop and mobile | Browser evidence matches DD and API payload |
| Dọn fixture AD-22 do task tạo | Delete only exact temporary schema/records owned by this task | DB state is clean and existing rows remain intact |
| Đồng bộ DD API #97 và DD màn AD-22 | Update canonical API and screen contract artifacts | Docs reflect implementation and validators pass |
| Tạo UTC spec truy vết cho AD-22 | Create JSON cases for screen, components and events from the current DD | Every supported requirement/element/event has a linked case; unresolved cases remain pending |
| Sinh UTC Excel bốn sheet cho AD-22 | Generate the required Vietnamese workbook from the spec | Workbook contains the four required sheets and keeps execution results blank until run |
| Xác minh coverage và cấu trúc UTC AD-22 | Run UTC JSON and Excel validators | Both validators pass with unresolved items clearly retained |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Previous checks found no Study API/Web listener and local PostgreSQL available; there was no Admin test identity. Recheck current processes and database before runtime or fixture work.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: An isolated temporary PostgreSQL schema was used for another screen; role/schema and server availability are historical. Recheck, use an isolated schema, and clean only task-owned resources.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Prior screen work separated unsupported prototype claims from source behavior and used focused test/runtime evidence; all AD-22 facts must be reverified.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: AD-22 must present an operational report queue with functional UI, UX and logic, match the screen design where backed by realistic source behavior, and repair backend API defects against its DD.
- Canonical contract/approved DD: AD-22 screen package and screen_stitch design; API #97 DD. Any inferred extension must use existing `discussion_reports` data, remain read-only, and be reflected in both contracts.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| All 13 AD-22 leaf targets | `0% → 0%` | Initial target set; no completion evidence yet |

## CURRENT_BEHAVIOR

- Source/config: pending current-source verification.
- Runnable tests: prior focused tests were reported as passing; rerun against current checkout after changes.
- Runtime wiring: prior port/DB checks are historical; recheck before starting services or creating fixture.

## SOURCE_TRACE

```text
AD22Page -> AD22ApiService -> AdminApiService -> API #97 route/guard/validator/query -> discussion_reports + discussions/users -> ApiEnvelope<Page<Discussion>> -> AD-22 states/spec
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| AD-22 prototype requests report metadata, keyword search and status filtering beyond API #97 | Pending current source and DD verification | `DISCREPANCY` | Extend only fields and filters derivable from the existing report rows; update contract |

## CHANGES

- Files changed: pending.
- CONTEXT_UPDATES: pending.
- Context pages changed: pending.
- Assumptions: pending current schema verification; no report writer or moderation action is added.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| | | |

## HANDOFF

- Remaining blockers: pending.
- Next owner/action: complete preflight, then reproduce and trace AD-22/API #97.
