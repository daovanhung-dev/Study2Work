---
task_id: "2026-12-12-fix-ad08-ui-runtime"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web AD08 -> Study Server API #74/#75; inspect backend only if runtime exposes a contract-backed API defect"]
status: "PARTIAL"
---

# Worklog: Align, test, and demo Study Admin AD08

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | supplied task context | Router and safety requirements | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | scope registry and worklog/read-set rules | Route the task and honor repository workflow | `READ` |
| `.agents/context-map.md` | canonical load flow and Study Web subcontext | Identify required Study Web workflow/pages | `READ` |
| `.agents/context-manifest.json` | Study Web scope, screen workflow, skills | Verify workflow and skill wiring | `READ` |
| `.agents/project/agent-control.md` | targets, execution, worklog sections | Create leaf targets and preserve unrelated work | `READ` |
| `.agents/project/INDEX.md`, `.agents/project/dependencies.md`, `.agents/project/contracts.md` | cross-scope load order, Study Web/API dependencies and contract status | Trace AD08 to Study Server APIs without broadening the implementation | `READ` |
| `.agents/project/workflows.md` | `fix` and `test` execution order | Reproduce and repair only evidenced UI/API defects | `READ` |
| `.agents/target.md` | active three-column table | Preserve current targets and add AD08 leaf goals | `READ` |
| `.agents/worklog/README.md` | preflight and required evidence | Follow worklog contract | `READ` |
| `.agents/worklog/TEMPLATE.md` | required worklog headings | Initialize this task record | `READ` |
| `scripts/select-worklogs.mjs` | selector parsing and invocation | Run exact-type fix preflight | `READ` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Current source keeps unsupported write flow disabled; authenticated browser requires safe local test identity and DB | Carry forward safe handling for an unresolved API write contract | `READ` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Current task is pending; prior task selected a temporary DB schema and synthetic records for a different authorized test | Do not borrow AD06 fixture approval for AD08 | `READ` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Unsupported prototype fields are not invented; no DB writes; browser access had an auth blocker | Keep AD08 read-only and report browser/auth limitations accurately | `READ` |
| `.agents/web-work/AGENTS.md`, `.agents/web-work/INDEX.md` | scope rules and Study Web routing | Confirm owning frontend scope | `READ` |
| `.agents/web-work/study/AGENTS.md`, `.agents/web-work/study/INDEX.md` | AD screen workflow and page graph | Load screen-specific rules | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | preflight, implementation, demo and cleanup | Execute AD08 coding workflow | `READ` |
| `.agents/web-study/design.md`, `.agents/web-study/frontend-rules.md` | Study Web visual, accessibility and layer rules | Align the screen with canonical design system | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/00-overview.md`, `01-ui-elements.md`, `02-events.md`, `03-data-flow.md`, `04-api-integration.md`, `05-business-rules.md`, `06-navigation.md`, `07-test-cases.md`, `images/README.md` | all eight DD sections and image provenance | Compare expected AD08 behavior and blockers | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/images/screen-clean.png`, `screen-numbered.png` | supplied clean/numbered images | Inspect the design artifact and marker mapping | `READ` |
| `apps/study-client/docs/dd_screens/AD-08-ChinhSuaKhoaHoc/code.html` | duplicate static HTML artifact | Not needed after reading canonical Stitch HTML and image README | `SKIPPED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-08_chinh-sua-khoa-hoc/AD-08.md`, `AD-08_PLAN.md`, `AD-08_markers.json`, `code.html` | prototype flow, implementation plan, markers and markup | Compare the assigned design source | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-08_chinh-sua-khoa-hoc/screen.png`, `screen_annotated.png` | visual reference and marker overlay | Visually compare design structure and claims | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-08_chinh-sua-khoa-hoc/AD-08_markers.svg` | duplicate vector marker overlay | JSON marker map and annotated PNG provide the needed mapping | `SKIPPED` |
| `apps/study-client/docs/list_screen.md`, `apps/study-client/docs/list_endpoint.md`, `apps/study-client/docs/dd_screens/screen-index.md` | AD-08 inventory, API #74/#75 rows, package locator | Complete mandatory screen preflight | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.ts`, `ad08-page.html`, `ad08-page.css`, `ad08-page.spec.ts`, `ui/ad08-screen.ui.ts`, `models/ad08-screen.model.ts`, `data-access/ad08-api.service.ts`, `data-access/ad08-api-boundary.ts` | complete current AD08 implementation | Verify current behavior and make the smallest correction | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html`, `ad07-page.ts`, `apps/study-client/src/app/features/admin/admin.routes.ts` | AD07 entry link and route declaration | Verify route identity and return navigation | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts`, `apps/study-client/src/app/core/constant/api.constants.ts`, `apps/study-client/src/app/features/admin/admin-api-guards.ts`, `apps/study-client/src/app/features/admin/admin-api.models.ts` | API #74 transport, descriptor and response guard/types | Trace GET caller and verify field mapping boundary | `READ` |
| `apps/study-server/docs/dd/74_admin_course_detail/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md`, `VERIFICATION_REPORT.md` | API #74 contract/status and open questions | Confirm the loaded Course data contract and distinguish local tests from runtime proof | `READ` |
| `apps/study-server/docs/dd/75_admin_course_update/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md`, `VERIFICATION_REPORT.md` | API #75 contract/status and open questions | Verify why Save/upload and mutation stay gated | `READ` |
| `.agents/server-study/AGENTS.md`, `.agents/server-study/INDEX.md`, `.agents/server-study/tests.md` | Study Server ownership, route context and test conventions | Apply server-specific rules if API diagnosis or a backend fix is needed | `READ` |
| `apps/study-server/app/api/v1.py`, API #74/#75 modules and focused tests | registration, validator, query, response, regression coverage | No API runtime defect observed; backend source need not be opened unless the focused suites reveal a failure | `SKIPPED` |
| `apps/study-client/package.json`, `apps/study-server/pyproject.toml` | run/test commands | Use repository-supported verification commands | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác nhận Study Web và Study API local sẵn sàng cho AD08 | Kiểm tra listener, health API và route SPA | Health 200, SPA route trả HTML; không khởi chạy trùng dịch vụ |
| Đối chiếu UI/UX và logic AD08 với Stitch, DD và source | Lập bảng discrepancy theo current source và expected behavior | Mỗi mismatch gắn marker/DD/source/test hoặc ghi rõ chưa được hỗ trợ |
| Sửa UI AD08 để loại nội dung không có nguồn và giữ luồng được hỗ trợ | Chỉ chỉnh AD08 theo API #74, design system và DD hiện hành | Không còn số liệu/claim giả; GET, local draft, disabled save/upload và điều hướng đúng |
| Kiểm thử AD08 trên browser local | Quan sát route, trạng thái tải/lỗi, draft và điều hướng | Browser state/screenshot cho thấy screen và hành vi; nếu không có browser surface thì ghi blocker |
| Chạy kiểm thử Angular tập trung AD08 | Chạy spec AD08 sau sửa | Tất cả test liên quan pass |
| Chạy kiểm thử API Study #74/#75 | Chạy pytest focused API modules | Tất cả test liên quan pass; chỉ sửa backend nếu có defect được tái hiện |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Keep unapproved write flow disabled; do not proceed with authenticated browser verification without a safe local test identity/DB.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: Its temporary-schema fixture approval is scoped to AD06 and cannot authorize AD08 writes or fixtures.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Do not fabricate unsupported Stitch fields; no DB writes; an Admin auth/session blocker must remain explicit.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: AD08 phải trình bày dữ liệu khóa học có nguồn, hỗ trợ luồng người dùng được tài liệu cho phép và không giả lập backend behavior.
- Canonical contract/approved DD: Stitch là visual reference; DD/API #74/#75 còn blocker cho write, mentor edit, upload, permission mapping và live schema. Theo kế hoạch được duyệt, giữ save/upload/mentor mutation khóa cho đến khi contract được chốt.

## IMPLEMENTATION_PLAN

- Scope: existing `apps/study-client/src/app/features/admin/AD08/` only. Keep the current `/admin/courses/:courseId/edit` route, AdminLayout and API #74 read caller; do not add folders, routes, APIs or backend behavior.
- Reuse: keep existing `AD08Page`, `AD08ApiService`, `AdminApiService` and `StudyIcon`; no new screen/shared component. Keep the existing two-column form/preview composition and responsive ocean-token styles.
- Page/UI edits: replace implementation-facing API/contract copy with clear Admin-facing copy that says the form is a local preview and edits are discarded on leaving. Keep title/description/price local draft, course ID/mentor/status read-only, thumbnail URL as text, and upload/save disabled. Add `aria-describedby` links for field help and disabled actions. Remove the technical API diagnostics card in favor of a truthful save-status card; retain no mock course codes, counts, production/RBAC/audit/health claims.
- Tests: update focused AD08 assertions for the copy, field help associations, source-backed preview values, disabled writes and absence of mock claims. No server code changes unless a contract-backed runtime defect is reproduced.
- Demo/cleanup: use already-running local Web/API only; confirm API health and SPA deep route. Do not seed or mutate a database. Browser CUA had no connected surface; recheck, and if still absent report the visual/runtime flow as blocked rather than claiming it was seen.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Xác nhận Study Web và Study API local sẵn sàng cho AD08 | `— → 0%` | Initial target; acceptance requires current local listener/health/route checks. |
| Đối chiếu UI/UX và logic AD08 với Stitch, DD và source | `— → 0%` | Initial target; acceptance requires marker/DD/source evidence. |
| Sửa UI AD08 để loại nội dung không có nguồn và giữ luồng được hỗ trợ | `— → 0%` | Initial target; scope follows the approved source-backed plan. |
| Kiểm thử AD08 trên browser local | `— → 0%` | Initial target; runtime browser evidence required. |
| Chạy kiểm thử Angular tập trung AD08 | `— → 0%` | Initial target; run the AD08 focused spec. |
| Chạy kiểm thử API Study #74/#75 | `— → 0%` | Initial target; run focused fake-session regression suites. |
| Xác nhận Study Web và Study API local sẵn sàng cho AD08 | `0% → 100%` | `ss` shows existing listeners 4200/3003; `/health/live` returns 200 local; AD08 deep route returns SPA HTML 200; unauthenticated #74 returns expected `401 DESIGN_AUTHENTICATION_REQUIRED`. |
| Đối chiếu UI/UX và logic AD08 với Stitch, DD và source | `0% → 100%` | Read all eight AD08 DD sections, source AD-08/plan/markers/HTML and clean/numbered images; confirmed unsupported course code, mentor mutation, upload, metrics, system/RBAC/audit/production claims are static-only and absent from current source. |
| Sửa UI AD08 để loại nội dung không có nguồn và giữ luồng được hỗ trợ | `0% → 100%` | Updated user-facing local-draft/save/upload copy and descriptions; kept GET #74 data fields and routes; no false metrics, no PUT caller and no DB writes. |
| Kiểm thử AD08 trên browser local | `0% → 0%` | CUA still reports no apps/browsers; no browser screenshot or authenticated route interaction could be captured. Keep target open. |
| Chạy kiểm thử Angular tập trung AD08 | `0% → 100% → 50%` | The first focused run passed 4 tests. After adding two input/error cases, the current six-test run stops at Angular bundle generation because concurrent work deleted the imported AD05 stylesheet; no current six-test result is available. |
| Chạy kiểm thử API Study #74/#75 | `0% → 100%` | Focused pytest passes: 42 tests; one upstream Starlette/httpx deprecation warning. |

## CURRENT_BEHAVIOR

- Source/config: `/admin/courses/:courseId/edit` is wired to AD08. The page validates the raw signed-int64 ID, calls GET #74 through `AD08ApiService`/`AdminApiService`, maps a validated singleton `Page<Course>`, and supports loading/error/local draft states. Save and thumbnail upload stay disabled; no #75 client caller exists.
- Runnable tests: the AD08 spec passed 4/4 before two additional malformed-ID and API-500 cases were added. The current six-test run is blocked before execution by a missing `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.css` imported by the global stylesheet; that file is concurrently deleted and was left untouched. API #74/#75 focused fake-session suites pass 42/42 with one upstream deprecation warning.
- Runtime wiring: existing `ng serve` and Uvicorn listeners respond on 4200/3003; API `/health/live` is HTTP 200 local; the AD08 SPA deep route is HTTP 200; unauthenticated GET #74 is expected 401. This does not prove authenticated route rendering or DB-backed data.

## SOURCE_TRACE

```text
AD07 route link -> AD08 page -> AdminApiService GET #74 -> course detail projection -> loading/error/local-draft UI
Save is disabled; no #75 caller. Backend #75 is conditional and remains untouched unless a runtime API defect is reproduced against its DD.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Stitch prototype includes unsupported mentor edit, upload/S3, counts, course code and runtime/permission/audit claims | Current AD-08 markup contains only API-backed fields; marker/image/HTML and DD map these as static-only | `RESOLVED_IN_SOURCE_UI` | Keep unsupported content and controls out of the rendered AD08 screen |
| API #75 body, permission/schema and revalidation remain unapproved | Current screen/API DDs and API #75 open questions remain Draft | `OPEN` | Keep Save/upload/mentor mutation blocked; no backend changes |
| Browser surface unavailable for authenticated visual QA | CUA `getState()` returned empty apps and browsers; `createBrowserTab` reported browser unavailable in prior turn | `BLOCKED` | Need an attached browser with an Admin session or a user-provided screenshot |

## CHANGES

- Files changed: `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.html`, `apps/study-client/src/app/features/admin/AD08/ui/ad08-screen.ui.ts`, `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.spec.ts`.
- CONTEXT_UPDATES: none planned unless implementation changes registered behavior.
- Context pages changed: none planned.
- Assumptions: preserve existing concurrent worktree changes; do not write to demo DB; no new API behavior.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test -- --progress=false --include src/app/features/admin/AD08/pages/ad08-page.spec.ts` (before two additional cases) | 1 file, 4 tests passed | `PASS` |
| Same focused AD08 command (current six-case spec) | Bundle generation stops before tests: cannot resolve concurrently deleted `src/app/features/admin/AD05/pages/ad05-page.css` from the global styles entry | `BLOCKED_EXTERNAL_WORKTREE_CHANGE` |
| `uv run pytest tests/modules/admin/api_74_admin_course_detail tests/modules/admin/api_75_admin_course_update -q` | 42 passed; 1 upstream Starlette/httpx deprecation warning | `PASS` |
| `git diff --check -- apps/study-client/src/app/features/admin/AD08` | no whitespace errors | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/validate-agent-context.mjs` | Exit 1 `AGENT_CONTEXT_INVALID`, 302 findings: 219 target tracker numbering/progress issues, 44 missing `db-admin` context/source references, and 39 other registered-context/source findings including missing AD15 CSS. Left unrelated target rows and missing scopes untouched. | `FAIL_EXISTING_CONTEXT` |
| Local runtime HTTP checks | `/health/live` 200; AD08 deep route 200 HTML; no-token GET #74 401 expected | `PASS_LIMITED` |
| Browser visual/runtime interaction | CUA has no available app/browser; authenticated screen not observed | `BLOCKED` |

## HANDOFF

- Remaining blockers: the current six-test Angular run needs the unrelated AD05 stylesheet restored by its owner; visual browser comparison and authenticated AD08 interaction need a connected Chrome/browser surface with an Admin session. The repository context validator also reports broad target-tracker and db-admin/registered-source findings outside AD08; no unrelated entries were changed. API #75 write behavior remains blocked by its draft contract, so Save stays disabled by design.
- Next owner/action: attach an authenticated local browser or provide a post-login AD08 screenshot; then verify loading/loaded/error/draft/navigation visually without writing DB data.
