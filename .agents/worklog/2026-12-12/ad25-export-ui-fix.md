---
task_id: "2026-12-12-ad25-export-ui-fix"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["coding", "test", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD25 client -> API #103 export acceptance -> API #18 owner operation polling and artifact; API #102 filter semantics; report export worker/object storage"]
status: "IN_PROGRESS"
---

# Worklog: Hoàn thiện và kiểm thử màn hình AD25

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Root router supplied in task context | Classify the task and honor project boundaries without reopening the supplied file | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, read-set, source-trace and communication rules | Route the cross-scope task and apply current repository controls | `READ` |
| `.agents/context-map.md` | Scope and page graph for Study Web and Study Server | Select only registered context needed for AD25 | `READ` |
| `.agents/context-manifest.json` | Entries for Study Web, Study Server, screen coding, UTC Screen and screen review | Confirm registered resources before opening them | `READ` |
| `.agents/project/agent-control.md` | Lines 1–82 | Apply targets, silent execution, worklog and verification requirements | `READ` |
| `.agents/project/INDEX.md` | Cross-scope page graph | Select ownership/dependency context for the AD25 client-to-server contract | `READ` |
| `.agents/target.md` | Active target table | Preserve existing targets and append independent AD25 leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog/read-set/preflight rules | Initialize this task's audit trail and same-type preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog structure | Initialize this worklog with required fields | `READ` |
| `scripts/select-worklogs.mjs` | Selector command and matching behavior | Run the mandatory `fix` worklog preflight | `READ` |
| `.agents/worklog/2026-12-12/ad25-export-ui-fix.md` | This task's worklog | Record selector paths and carry-forward evidence before deep inspection | `READ` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Selected prior `fix` worklog | Reuse evidence for local API and UI demo-safe test setup | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Selected prior `fix` worklog | Reuse current Study Web UI/API test workflow where applicable | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Selected prior `fix` worklog | Reuse demo cleanup and screen acceptance evidence where applicable | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules and mandatory Study subcontext | Route the client screen implementation | `READ` |
| `.agents/web-work/INDEX.md` | Web-work context page graph | Select the Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web screen coding and runtime rules | Apply the registered UI implementation workflow | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web context page graph | Load design, architecture and screen workflow pages | `READ` |
| `.agents/web-study/design.md` | Full Study Web visual/accessibility rules | Compare AD25 against canonical Ocean and responsive rules | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen layers, API/service and folder boundaries | Wire AD25 using existing client conventions | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen preflight, DD, source, test and browser workflow | Follow the registered UI implementation workflow | `READ` |
| `apps/study-client/docs/list_screen.md` | Screen inventory intro and AD25 row | Confirm the assigned screen identity and route inventory | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API catalog status/entry for #103 | Confirm catalog metadata without treating it as runtime wiring | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD25 package locator | Confirm the canonical package name and status | `PLANNED` |
| `.agents/skills/utc-screen-skill/SKILL.md` | Screen DD to event/test coverage workflow | Build verifiable AD25 test coverage | `READ` |
| `.agents/skills/utc-screen-skill/huong-dan/01_Quy_trinh_12_buoc.md` | Full UTC workflow checklist | Produce the required traceable test plan safely | `PLANNED` |
| `.agents/skills/utc-screen-skill/huong-dan/02_Quy_tac_sinh_ca.md` | Case design and coverage rules | Build separate screen/component/event cases | `PLANNED` |
| `.agents/skills/utc-screen-skill/huong-dan/03_Anh_xa_Excel_JSON.md` | JSON and workbook mapping | Generate the required four-sheet UTC deliverable | `PLANNED` |
| `.agents/skills/utc-screen-skill/huong-dan/04_Mau_lenh_giao_viec_cho_AI.md` | Applicable UTC generation instructions | Follow the registered task setup | `PLANNED` |
| `.agents/skills/utc-screen-skill/tham-chieu/Nguon_quoc_te.md` | Source/claim boundary | Avoid unsupported standards claims in test cases | `PLANNED` |
| `.agents/skills/utc-screen-skill/vi-du/GS-01/utc-gs01.json` | Example schema and trace format | Use structural guidance without treating it as approved requirements | `PLANNED` |
| `.agents/skills/utc-screen-skill/schema/utc-spec.schema.json` | UTC JSON schema | Validate the generated test specification | `PLANNED` |
| `.agents/skills/utc-screen-skill/scripts/kiem_tra_utc.py`, `tao_utc.py`, `kiem_tra_excel.py` | CLI behavior and arguments | Validate UTC, generate and check its workbook | `PLANNED` |
| `.agents/server-study/AGENTS.md` | Backend scope and API implementation rules | Apply server rules only if a reproduced API defect requires a fix | `READ` |
| `.agents/server-study/INDEX.md` | Study Server module/test context graph | Select API #102/#103/#18 and report worker context | `READ` |
| `.agents/server-study/tests.md` | Focused API and report-export test commands/status | Choose the narrow regression suite | `PLANNED` |
| `.agents/server-study/workflows/README.md` | Backend fix and verification workflow | Trace and verify any API defect against the DD | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-25-XuatBaoCaoVaTheoDoiTienTrinh/00-overview.md`–`07-test-cases.md` | All eight AD25 DD sections | Compare intended UI, interactions, API linkage and acceptance cases | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-25-XuatBaoCaoVaTheoDoiTienTrinh/images/README.md` | Image provenance | Treat screenshots as design evidence, not runtime proof | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-25-XuatBaoCaoVaTheoDoiTienTrinh/images/screen-clean.png`, `screen-numbered.png` | Clean and numbered design screenshots | Inspect layout and map test cases to visual markers | `PLANNED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-25_xuat-bao-cao-va-theo-doi-tien-trinh/AD-25.md`, `AD-25_PLAN.md`, `AD-25_markers.json`, `code.html` | Screen design, marker map and prototype | Compare the implementation with the documented layout and event targets | `PLANNED` |
| `apps/study-server/docs/dd/102_admin_reports_community_impact/` | Cover, request/filter, response, errors and resolved plan | Confirm segment/date semantics consumed by #103 | `PLANNED` |
| `apps/study-server/docs/dd/103_admin_reports_community_impact_export/` | Cover, request, response, error, data mapping, resolved plan and open questions | Use the accepted export contract and identify stale screen claims | `PLANNED` |
| `apps/study-server/docs/dd/18_operations/` | Operation polling, result and artifact contract | Implement #18 status and download handling without inventing API behavior | `PLANNED` |
| `apps/study-server/docs/dd/102_admin_reports_community_impact/00_Cover.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md` | Approved local #102 contract and date/segment rules | Confirm exact filter and response semantics used by export | `PLANNED` |
| `apps/study-server/docs/dd/103_admin_reports_community_impact_export/00_Cover.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md` | Accepted local export contract, request, Operation/result, errors and resolved decisions | Map AD25 directly to the implemented contract | `PLANNED` |
| `apps/study-server/docs/dd/18_operations/00_Cover.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md` | Accepted owner polling and export result contract | Implement API #18 status and artifact handling accurately | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/` | AD25 page, model, API boundary, styles and focused spec | Verify and update the current screen implementation | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.ts`, `ad25-page.html`, `ad25-page.css`, `ad25-page.spec.ts` | Full AD25 page behavior, template, styles and tests | Implement and verify the visible screen | `READ` |
| `apps/study-client/src/app/features/admin/AD25/data-access/ad25-api-boundary.ts`, `models/ad25-screen.model.ts`, `ui/ad25-screen.ui.ts` | API boundary, screen types and display constants | Preserve screen layer boundaries while adding the contract flow | `READ` |
| `apps/study-client/src/app/shared/ui/admin-screen.model.ts` | API-boundary state union | Keep the AD25 descriptor compatible with the shared screen model | `READ` |
| `apps/study-client/src/app/features/admin/AD25/data-access/ad25-api.service.ts` | Planned AD25-only #103/#18 adapter | Send supported Admin requests and parse screen-specific Operation results | `PLANNED_WRITE` |
| `apps/study-client/src/app/features/admin/AD25/models/ad25-export.models.ts` | Planned request/state/date mapping | Keep #102 filters, API Operation and time-zone date mapping explicit | `PLANNED_WRITE` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #103/#18 descriptors | Mark only the client APIs actually wired by AD25 | `READ` |
| `apps/study-client/src/app/core/` | Filename-only API/data-access inventory | Find the existing API client/auth patterns without reading unrelated feature bodies | `PLANNED` |
| `apps/study-client/src/app/features/shared/` | Filename-only operation-screen inventory | Determine whether an existing operation route/pattern should be reused | `PLANNED` |
| `apps/study-client/src/app/core/http/study-api.service.ts`, `admin-api.service.ts`, `api-envelope.ts` | Typed transport, Admin authorization header and envelope parsing | Reuse the verified API client contract | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin token/session access | Confirm the supported caller/auth path without storage changes | `READ` |
| `apps/study-client/src/app/features/shared/SH07/data-access/sh07-operation.service.ts`, `models/sh07-operation.models.ts` | Existing #18 client mapping | Determine reuse versus screen-local extension for community-export result | `READ` |
| `apps/study-client/src/styles.css`, `apps/study-client/angular.json` | Global design tokens and registered page styles | Match Ocean tokens and confirm current AD25 style loading | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD25 route entry | Confirm current route and page wiring | `PLANNED` |
| `apps/study-client/docs/dd_screens/` | Filename-only UTC artifact inventory | Select an established location/naming pattern for the AD25 UTC | `PLANNED` |
| `apps/study-client/package.json`, `apps/study-client/proxy.conf.json` | Test/build scripts and local API proxy target | Run focused frontend checks and use the current local API endpoint | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API registration for #102/#103/#18 | Confirm actual route wiring before any backend change | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/` | Models, normalization, query and view | Trace accepted filters and side effects used by #103 | `PLANNED` |
| `apps/study-server/app/modules/admin/api_103_admin_reports_community_impact_export/` | Models, validation, query and view | Trace request validation, durable Operation creation and response | `PLANNED` |
| `apps/study-server/app/modules/shared/api_18_operations/` | Models, view and query | Trace owner polling, result mapping and signed URL behavior | `PLANNED` |
| `apps/study-server/app/service/report_export/` | Worker, query, rendering and storage integration | Establish why the worker is required for end-to-end completion | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/{models.py,validate.py,query.py,view.py}` | Current #102 filter normalization/report projection | Verify segment/date mapping used by #103 | `PLANNED` |
| `apps/study-server/app/modules/admin/api_103_admin_reports_community_impact_export/{models.py,validate.py,query.py,view.py}` | Current #103 request validation, insert, commit and 202 response | Confirm exact wire shape and backend side effect | `PLANNED` |
| `apps/study-server/app/modules/shared/api_18_operations/{models.py,validate.py,query.py,view.py}` | Current #18 owner poll and artifact signing | Verify response types/status and avoid duplicate backend changes | `PLANNED` |
| `apps/study-server/app/service/report_export/{worker.py,query.py,render.py}` | Job claiming, retries, rendering, object storage and cleanup | Trace export completion dependencies | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_102_admin_reports_community_impact/` | Focused API #102 tests | Verify date/segment regression behavior | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_103_admin_reports_community_impact_export/` | Focused API #103 tests | Verify export acceptance and validation behavior | `PLANNED` |
| `apps/study-server/tests/modules/shared/api_18_operations/` | Focused API #18 tests | Verify owner-only polling/result behavior | `PLANNED` |
| `apps/study-server/tests/service/report_export/` | Report worker tests | Verify worker/export result mapping when needed | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_102_admin_reports_community_impact/test_admin_community_impact.py`, `tests/modules/admin/api_103_admin_reports_community_impact_export/test_admin_community_impact_export.py`, `tests/modules/shared/api_18_operations/test_operations.py`, `tests/service/report_export/test_report_export.py` | Focused API/worker regression files | Run current contract coverage and add backend regression only if an API defect is reproduced | `PLANNED` |
| `apps/study-server/app/core/database.py`, `apps/study-server/app/core/settings.py`, `.agents/server-study/core/database-security.md`, `.agents/server-study/database.md`, `.agents/server-study/core/runtime.md`, `.agents/server-study/apis/declared-routes.md` | Connection/session boundary, safe schema status, runtime and route source | Diagnose any live API dependency failure without reading secrets or changing an active DB | `PLANNED` |
| `apps/study-server/README.md`, `apps/study-server/.env.example` | Local runtime commands and configuration names only; never print values | Verify safe local service configuration without exposing credentials | `PLANNED` |
| `infra/docker/study-server/compose.yaml`, `infra/postgres/study-server/study.sql` | Service availability and empty-database bootstrap semantics | Use only if an isolated disposable runtime is needed; never bootstrap an unknown active DB | `PLANNED` |
| `.agents/worklog/2026-12-12/study_ui_optimization_context.md` | Prior context only | Preserve the prior untracked worklog and reuse relevant carry-forward facts | `PLANNED` |
| `apps/study-client/docs/dd_screens/AD-25-XuatBaoCaoVaTheoDoiTienTrinh/utc/utc-spec.json`, `kiem-tra-utc.json`, `UTC_AD25_XuatBaoCaoVaTheoDoiTienTrinh.xlsx` | Planned task deliverables | Store DD-traced cases and validation output with the screen package | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận trạng thái demo AD25 trong workspace | Verify current web, API and export-worker process/HTTP states | Worklog records process and safe HTTP evidence; no duplicate web/API process is started |
| Căn chỉnh cấu hình AD25 theo contract #102/#103 | Replace unsupported scope/preset semantics with supported values | Request mapping tests prove the exact contract fields and defaults |
| Kết nối AD25 với API #103 | Submit a supported export request and render its accepted Operation | Focused component/service tests prove request and 202 mapping |
| Kết nối AD25 với API #18 | Poll operation states and expose only a valid completed artifact | Tests prove queued/running/failed/completed and download-link behavior |
| Đồng bộ tài liệu AD25 với contract hiện hành | Update screen DD/Stitch behavior claims superseded by #102/#103/#18 | DD and marker plan describe the implemented controls and states |
| Xác minh regression AD25 trên frontend và backend | Run focused suites after changes | Relevant frontend/backend suites pass or a concrete blocker is recorded |
| Kiểm thử tương tác AD25 trên browser local | Exercise responsive, keyboard and export flows in a real browser | Browser evidence covers requested screen states at agreed viewport classes |
| Thu hồi fixture demo AD25 biệt lập | Remove only task-created disposable data/assets/processes | Post-cleanup checks show isolated fixture removed and pre-existing services preserved |
| Tạo UTC AD25 truy vết DD cho kiểm thử | Generate and validate cases for screen, components and events | UTC JSON passes coverage validation and four-sheet workbook passes structure check |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Use only a confirmed local/test DB for runtime writes; prior records show the active local DB had no Admin identity and previous approval not to create an account applied only to that earlier task.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: A prior AD06 task used an isolated synthetic fixture, but that screen-specific permission does not carry forward; use an isolated AD25 test DB/schema and synthetic identity only under this task's explicit authorization.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Do not infer a test identity from the shared local DB or bypass Admin auth; current authorization supports isolated setup, not changing an unknown shared DB.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Implement and test AD25 locally against the screen DD/Stitch while keeping its API behavior within the accepted #102/#103 and #18 contracts. A backend fix is allowed only for a reproduced contract defect.
- Canonical contract/approved DD: Current #103 accepts CSV/XLSX/PDF and #102 date/segment filters; #18 owner-polls export Operations and returns a signed artifact link. Unsupported three-way report taxonomy from stale AD25 materials is not an API contract.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Each AD25 leaf target above | `0% → 0%` | Initial target entries; no AD25 implementation evidence recorded yet. |

## CURRENT_BEHAVIOR

- Client route `/admin/reports/export` is registered under the Admin layout. `AD25Page` currently stores lower-case CSV/XLSX/PDF, obsolete course/learner/impact checkboxes and a week/month/custom radio locally; the template says #103 is absent, disables submit/download and makes no API call.
- API descriptor #103 is `GET /admin/reports/community-impact/export`, but its client status is `UNWIRED`; `AdminApiService.get` rejects it. API #18 is `WIRED` and uses `/operations/{operation_id}`. SH-07's parser intentionally accepts notification-only statuses, so AD25 needs a screen-local export parser.
- Local Study Server #103 validates ADMIN before parsing JSON filters containing only `from`, `to`, and `segment`; accepts uppercase `CSV|XLSX|PDF` (default CSV), commits a UUID `COMMUNITY_IMPACT_EXPORT` with `QUEUED`, then returns HTTP 202 `ApiEnvelope<Operation>`. The separate worker shares #102's report builder, retries up to 3 times and writes artifacts to configured storage.
- #18 retains its notification path and additionally owner-polls export Operations. Export statuses are `QUEUED|RUNNING|COMPLETED|FAILED`; completed result maps an `ExportAsset` with a fresh signed URL valid for 300 seconds while the stored asset remains within 24-hour retention. Live DB/bootstrap, object store and deployment remain unverified.
- Focused server tests previously passed (24 tests); those results are historical until rerun after this implementation. No current server source evidence identifies an API contract defect; do not patch BE unless a current runtime/test reproduces one.
- Prior runtime evidence found Study Web at `127.0.0.1:4200` and Study Server at `127.0.0.1:3003`, with no export worker or CUA browser surface. Recheck once before final verification.

## SOURCE_TRACE

```text
AD25 route (/admin/reports/export) -> AD25Page signals/template -> [currently no data-access call]
AD25ApiService (to add) -> AdminApiService.get(API_103 WIRED, filters=<URL-encoded JSON>, format=<CSV|XLSX|PDF>)
  -> #103 request_community_impact_export -> ADMIN guard -> #102 filter normalization
  -> INSERT+COMMIT COMMUNITY_IMPACT_EXPORT/QUEUED -> HTTP 202 ApiEnvelope<Operation>
  -> AD25 screen-local Operation parser/poller -> AdminApiService.get(API_018 WIRED, UUID path)
  -> #18 owner-only query -> queued/running: result absent; completed: fresh ExportAsset URL (300 s) while asset retention (24 h) remains; failed: OperationError
  -> visible download only for a valid, unexpired HTTP(S) signed URL.
Worker remains a separate process; FE/API acceptance does not prove report DB relations or object storage are available.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Mockup three-scope checkbox taxonomy versus current #102/#103 filter `segment=learning|community` (optional) | AD25 source has course/learner/impact; accepted #102/#103 source allows all/learning/community only | `DISCREPANCY_RESOLVED_FOR_CLIENT_MAPPING` | Replace scopes with exclusive all/learning/community; keep one community-impact export domain and do not extend API taxonomy. |
| Mockup period radios without dates versus accepted inclusive `from`/`to` ISO filters | #102/#103 DD and source use inclusive dates; FE mockup has no custom dates | `DISCREPANCY_RESOLVED_AS_CLIENT_RULE` | Implement Monday-to-today week, month-start-to-today month, and explicit custom dates in Asia/Ho_Chi_Minh; document as client mapping, not API semantics. |
| Historical T041 export policy versus latest #103/#18 plan/source | Latest plans specify `QUEUED/RUNNING/COMPLETED/FAILED`, 300-second URL, 24-hour asset retention | `DISCREPANCY_RESOLVED_BY_LATEST_LOCAL_PLAN` | Remove stale policy claims from live UI/current DD summaries; retain history explicitly as superseded evidence. |
| Current local browser and export runtime availability | Prior CUA/process preflight; to be rechecked | `PENDING_RECHECK` | Real-browser QA requires a browser surface; service/API tests do not prove UI rendering or live DB/object storage. |

## CHANGES

- Files changed: Worklog and active target table only so far.
- CONTEXT_UPDATES: Pending evidence from current source.
- Context pages changed: None yet.
- Assumptions: Use the current API contract; keep all demo writes isolated; preserve pre-existing worktree changes and services.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Baseline from prior planning turn: focused AD25 Angular spec | 1 passed; current assertion checks the disconnected placeholder | `BASELINE_FROM_PRIOR_TURN` |
| Baseline from prior planning turn: focused API #102/#103/#18/report worker pytest | 24 passed, one dependency deprecation warning | `BASELINE_FROM_PRIOR_TURN` |

## HANDOFF

- Remaining blockers: Browser availability and safe isolated DB/storage runtime need recheck; no production DB or data may be mutated.
- Next owner/action: Continue exact-type preflight, then source-backed AD25 implementation and local verification.
