---
task_id: "2026-12-12-ad18-runtime-ui-qa-fix"
date: "2026-12-12"
primary_task_type: "fix"
secondary_task_types: ["test", "coding"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies:
  - "AD18 route /admin/quizzes/:quizId/delete; API #90 DELETE /api/v1/admin/quizzes/{quiz_id} remains disabled under the current blocked/read-only DD."
status: "PARTIAL"
---

# Worklog: AD18 runtime UI/UX and logic verification

## READ_PLAN

| Path | Part to read | Purpose |
|---|---|---|
| `AGENTS.md` | Supplied task router | Record task entry context | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry and all-scope read/worklog rules | Confirm router and workflow requirements | `READ` |
| `.agents/context-map.md` | Study Web and Study Server branches, workflow registry | Select exact context | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | `workflows/study-web-screen-coding`, `scopes/server-study`, relevant skill/workflow references | Confirm canonical workflow and boundaries | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Target/read-set/silent execution rules | Follow task controls | `READ` |
| `.agents/target.md` | Current 3-column leaf target table | Preserve existing rows and add AD18 targets | `READ` |
| `.agents/worklog/README.md` | Read-set and mandatory preflight | Follow log procedure | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match template | `READ` |
| `scripts/select-worklogs.mjs` | Selector CLI and ordering | Required fix-task preflight | `READ` |
| `scripts/validate-agent-context.mjs` | Context/worklog validation command | Validate the updated target and worklog contract | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md` | Prior fix evidence relevant to local demo behavior | Carry forward only relevant facts | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md` | Prior UI/UX fix workflow | Carry forward screen comparison conventions | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md` | Prior screen QA workflow | Carry forward runtime/test evidence boundaries | `READ_FROM_CONTEXT` |
| `.agents/web-work/AGENTS.md` | Web routing and scope rules | Confirm web scope requirements | `READ` |
| `.agents/web-work/INDEX.md` | Study Web branch | Find exact Study Web context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web screen implementation rules | Apply screen fix/test workflow | `READ` |
| `.agents/web-work/study/INDEX.md` | AD18 screen/API source map | Resolve exact source and contracts | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Relevant DD, browser, fix and test sections | Apply registered screen workflow | `READ` |
| `.agents/web-study/design.md` | Admin visual, responsive and accessibility rules | Set evidence-based UI acceptance | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen layer, route, and test conventions | Keep any frontend patch minimal and wired | `READ` |
| `.agents/server-study/AGENTS.md` | Scope and API safety rules | Apply backend boundaries if an API defect is found | `READ` |
| `.agents/server-study/INDEX.md` | API #90 navigation | Select exact backend context | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #90 entry and current route status | Trace the registered backend boundary; this path was discovered by the scope index search | `READ` |
| `.agents/server-study/tests.md` | API #90 focused test status and execution boundaries | Select safe backend verification | `READ` |
| `.agents/server-study/workflows/README.md` | API debug/test workflow | Follow server workflow if needed | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18.md` | Screen intent and marker semantics | Establish expected UI/UX behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_PLAN.md` | Design decisions and open constraints | Separate intended behavior from mock content | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_markers.json` | Marker definitions | Map exact design regions | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_markers.svg` | Visual marker overlay | Locate numbered elements if JSON/screenshot mapping is unclear | `SKIPPED` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/code.html` | Prototype layout and states | Compare structure and copy | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/screen.png` | Clean Stitch reference | Visual baseline | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/screen_annotated.png` | Numbered Stitch reference | Locate specific differences | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/00-overview.md` | Screen scope and status | Establish canonical screen status | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/01-ui-elements.md` | UI elements and content | Compare visible screen elements | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/02-events.md` | Interaction behaviors | Compare supported event logic | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/03-data-flow.md` | State and data flow | Trace route/API data behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/04-api-integration.md` | API binding and blockers | Confirm whether AD18 calls API #90 | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/05-business-rules.md` | Business policy and unsupported states | Preserve contract blockers | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/06-navigation.md` | Route and navigation rules | Verify route/return links | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/07-test-cases.md` | Acceptance cases | Build focused regression coverage | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/images/README.md` | Screenshot provenance and image list | Verify screenshot roles | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/images/screen-clean.png` | Clean DD screenshot | Visual baseline | `READ` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/images/screen-numbered.png` | Numbered DD screenshot | Map screen details | `READ` |
| `apps/study-client/docs/dd_screens/AD-18-XacNhanXoaBaiKiemTra/code.html` | DD copy of prototype | Check package parity with Stitch | `READ_FROM_CONTEXT` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/00_Cover.md` | API contract status | Establish draft/approval status | `READ` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/01_Lich_su.md` | API decision history | Understand accepted and unresolved decisions | `SKIPPED` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/02_Overview.md` | API contract overview | Identify supported flow | `READ` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/03_Request.md` | Request contract | Verify method, path, payload and constraints | `READ` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/04_Response.md` | Response contract | Verify success/error results | `READ` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/05_Data_Mapping.md` | Data mapping | Trace persistence effects | `SKIPPED` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/06_Error.md` | Error mappings | Diagnose only contract-backed API errors | `READ` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/07_quizzes_soft_delete.md` | Soft-delete policy | Identify unresolved deletion behavior | `SKIPPED` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/08_quiz_choices_delete.md` | Child choice deletion | Trace destructive policy | `SKIPPED` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/09_quiz_questions_delete.md` | Child question deletion | Trace destructive policy | `SKIPPED` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/10_quizzes_delete.md` | Quiz deletion logic | Trace destructive policy | `SKIPPED` |
| `apps/study-client/docs/list_screen.md` | AD18 inventory row and route | Complete screen-workflow preflight | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #90 catalog row | Complete screen/API scope preflight | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD18 package row | Confirm package locator/status | `READ` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/OPEN_QUESTIONS.md` | Unresolved policy decisions | Keep destructive path gated | `READ` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/PLAN_RESULT.md` | Prior implementation decisions | Compare source to documented derivations | `SKIPPED` |
| `apps/study-server/docs/dd/90_admin_quizzes_delete/VERIFICATION_REPORT.md` | Existing verification limits | Avoid overstating runtime evidence | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD18 route registration | Trace route to page | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.ts` | AD15 list-to-delete navigation | Trace the route caller | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.html` | AD15 delete link | Verify visible entry behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.ts` | Route ID and screen state | Trace component behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.html` | Rendered structure and controls | Compare actual screen source | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.css` | Local responsive rules | Compare screen layout | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.spec.ts` | Existing focused test cases | Identify regression gaps | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD18/models/ad18-screen.model.ts` | Screen state model | Confirm data shape | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD18/data-access/ad18-api-boundary.ts` | API boundary | Verify no unsupported caller | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD18/ui/ad18-screen.ui.ts` | UI state projection | Trace displayed states | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Auth gate | Understand unauthenticated route rendering | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin auth-gated shell template | Verify login vs route rendering | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin session behavior | Confirm login requirement without accessing credentials | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json` | Test script | Re-run the focused Angular spec with the configured test runner | `READ_FROM_CONTEXT` |
| `apps/study-client/` | Filename-only test config inventory | Locate an independent focused Vitest runner without reading unrelated source | `CHECKED_BY_TOOL` |
| `apps/study-client/src/styles.css` | Build-tool error reference only | Record the external unresolved stylesheet import blocking the latest Angular run | `CHECKED_BY_TOOL` |
| `apps/study-server/pyproject.toml` | Pytest configuration | Re-run the API #90 fake-session suite safely | `READ_FROM_CONTEXT` |
| `apps/study-server/app/api/v1.py` | API #90 route composition | Verify runtime registration | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_90_admin_quizzes_delete/view.py` | API #90 handler | Trace request to response | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_90_admin_quizzes_delete/query.py` | API #90 SQL effects | Trace DB effects | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_90_admin_quizzes_delete/validate.py` | API #90 validation | Trace business/error mapping | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_90_admin_quizzes_delete/models.py` | API #90 response model | Verify output shape | `READ_FROM_CONTEXT` |
| `apps/study-server/tests/modules/admin/api_90_admin_quizzes_delete/test_admin_quizzes_delete.py` | Fake-session test cases | Run safe backend regression tests | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/ad18-runtime-ui-qa-fix.md` | Task plan and evidence log | Record declared reads and results | `READ_FROM_CONTEXT` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Đọc workflow và scope áp dụng cho AD18 | Nạp hướng dẫn Study Web và Study Server đã được registry wire | Worklog có đúng workflow và scope pages đã đọc |
| Đối chiếu AD18 với DD và Stitch | So sánh source/runtime với bộ thiết kế AD18 | Bảng discrepancy có dẫn chứng; không suy từ mock |
| Giữ API #90 ngoài luồng AD18 read-only | Xác minh nút xóa disabled không phát request | Source/runtime evidence và API #90 tests; không gửi DELETE |
| Bổ sung test route ID biên cho AD18 | Thêm regression cases cho missing, invalid, max-int64 route IDs | Focused Angular spec passes and keeps no-request assertions |
| Chạy test Angular tập trung AD18 | Xác nhận các case AD18 đạt | Command và kết quả test |
| Chạy pytest tập trung API #90 | Xác nhận backend delete tests đạt mà không dùng DB thật | Command và kết quả pytest |
| Mở AD18 trong browser với phiên Admin thử nghiệm | Kiểm tra desktop/mobile sau đăng nhập | Ảnh/DOM evidence; chỉ dùng DB biệt lập, nếu chưa có phiên thì giữ blocker |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- selector_result: `available=30`, `selected=3`, `READY`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/ad04-demo-ui-logic-fix.md`
    - carry_forward: Historical API/DB startup state is stale; this turn rechecked and found ports 3003/4200 already active. Require current DB safety proof before authenticated demo.
  - path: `.agents/worklog/2026-12-12/ad06-demo-ui-ux-fix-test.md`
    - carry_forward: A temporary schema was approved for AD06 specifically; that authorization does not apply to AD18. Do not create or seed DB fixtures for this task.
  - path: `.agents/worklog/2026-12-12/ad10-demo-ui-ux-fix-test.md`
    - carry_forward: Admin-protected browser QA requires a test session; unauthenticated 401/login are expected gates, not API defects. Preserve the no-DB-write boundary unless a safe account/schema is explicitly established.
- shortage: `none`

## SOURCE_AND_DESIGN_FINDINGS

- Study Web `screen-implementation` workflow requires all eight DD sheets, clean/numbered images, source Stitch HTML and marker map; read-only/blocked actions remain disabled, and live DB fixtures require a verified disposable target and exact cleanup.
- The AD18 package and source Stitch screenshot mark the shell, policy, ISO-27001 and SAFE-GUARD strings as static prototype content. The DD explicitly says those claims are not runtime evidence. Current Admin shell and AD18 copy are source-bound; do not reintroduce unsupported claims.
- The clean screenshot and numbered screenshot were visually inspected. The target card is a no-selection mockup; current source has the valid route ID but no detail API or attempt/course-title data.
- API #90 is `Draft — Needs Confirmation`; the page has no API #90 caller. Backend DELETE is present in runtime OpenAPI, but the AD18 read-only path never sends it. No API error was observed.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `curl --max-time 4 -sS -o /dev/null -w 'web_route_http=%{http_code}\n' http://127.0.0.1:4200/admin/quizzes/52/delete` | HTTP 200 from existing Study Web listener | `VERIFIED` |
| `curl --max-time 4 -sS -o /dev/null -w 'server_openapi_http=%{http_code}\n' http://127.0.0.1:3003/openapi.json` | HTTP 200 from existing Study Server listener | `VERIFIED` |
| Headless Chrome `--dump-dom` to `/admin/quizzes/52/delete` with fresh temporary profile | Rendered Study Web Admin login gate; route page requires an Admin session | `VERIFIED`; authenticated AD18 view remains blocked |
| `npm test -- --include=src/app/features/admin/AD18/pages/ad18-page.spec.ts` | 1 file, 7 tests passed | `PASS` |
| Repeat `npm test -- --include=src/app/features/admin/AD18/pages/ad18-page.spec.ts` after concurrent worktree edits | Angular build fails before tests: `styles.css` imports deleted `AD14/pages/ad14-page.css` | `BLOCKED_EXTERNAL_WORKTREE` |
| `.venv/bin/python -m pytest tests/modules/admin/api_90_admin_quizzes_delete/test_admin_quizzes_delete.py -q` | 18 passed; one upstream Starlette/httpx deprecation warning | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID`; reports missing DB Admin scope, existing target progress/sequence issues and broad context drift; no error names this AD18 worklog or its active target row | `FAIL_BASELINE` |

## TARGET_HISTORY

Created seven leaf targets, recorded and removed the six completed rows after verification, and left the authenticated browser blocker active. Its current `.agents/target.md` row is STT 82, matching its current table position. Existing rows from other tasks were preserved.

## EXPECTED_BEHAVIOR

- Requirement: compare AD18 runtime UI, UX, route logic and supported API behavior with its screen DD and Stitch; repair only verified mismatches.
- Canonical contract/approved DD: AD18 currently declares `BLOCKED` and read-only behavior. Keep deletion and audit-reason controls disabled, and do not invoke API #90 DELETE. API #90 is still draft with open policy decisions.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Nạp workflow và scope đã đăng ký cho AD18 | `0% → 100%` | Read manifest-wired Study Web screen workflow and relevant Study Server context; recorded carry-forward. |
| Đối chiếu AD18 với DD, Stitch và source hiện tại | `0% → 100%` | Compared source against eight DD sheets and clean/numbered prototype; documented unsupported static claims and retained read-only source behavior. Authenticated runtime remains a separate blocked target. |
| Xác minh API #90 không được gọi trong flow read-only AD18 | `0% → 100%` | AD18 has no API caller and disabled controls; no API error or DELETE request occurred. |
| Bổ sung test route ID biên cho AD18 | `0% → 100%` | Added invalid/zero/overflow, max signed-int64 and missing route-ID assertions; focused spec passed 7/7. |
| Chạy test Angular tập trung AD18 | `0% → 100%` | `npm test -- --include=src/app/features/admin/AD18/pages/ad18-page.spec.ts` passed 7/7. |
| Chạy pytest tập trung API #90 | `0% → 100%` | Fake-session suite passed 18/18; no live DB or DELETE request. |
| Kiểm tra AD18 trên browser với phiên Admin biệt lập | `0% → 0%` | Initial leaf target; no Admin test session supplied. |

## CURRENT_BEHAVIOR

- Source/config: `/admin/quizzes/:quizId/delete` routes to `AD18Page`; it keeps route IDs as text, validates positive signed-int64, renders a read-only notice, disables delete/reason controls and has no API service call. AD-15 links only safe positive integer IDs to the route. AdminLayout renders a login form until an in-memory Admin session is established.
- Runnable tests: The AD18 focused suite has 7 tests; it passed 7/7 before concurrent workspace edits. The latest Angular CLI retry cannot build because the global stylesheet imports a deleted AD14 stylesheet, so that retry stops before test execution. API #90 fake-session tests pass 18/18.
- Runtime wiring: Study Web and Study Server listeners remain active on loopback ports 4200 and 3003. Unauthenticated route HTML serves, while headless Chrome renders the Admin login gate. No Admin test identity or isolated DB was supplied; no login/DB request or write was attempted.

## SOURCE_TRACE

```text
AD-15 safe-ID row action -> /admin/quizzes/:quizId/delete -> admin.routes.ts -> AD18Page route-param signal -> positive signed-int64 check -> read-only template and disabled controls -> no API caller / no DB side effect -> focused AD18 spec
```

The separate backend route is `api/v1.py -> API #90 view -> query constants -> fake-session test`; it is not called by AD18 in the current source.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Stitch contains static compliance/security claims and selected-record placeholders not backed by source/API | Stitch markers, DD notes and current component/model boundary | `EXPECTED_ARTIFACT_VS_RUNTIME`; current truthful copy retained | No new policy or Quiz data is fabricated. |
| AD18 exposes only route ID; no supported detail API resolves title/course/attempts | Screen API/events DD and current source | `BLOCKED` by contract/data source | Keep destructive action and audit input disabled. |
| Authenticated browser view unavailable without a test Admin session | AdminLayout auth gate and current Chrome DOM | `BLOCKED` | Do not bypass auth or touch DB. |
| Route-ID edge cases lacked tests | Existing spec and local validator behavior; new focused spec passes 7/7 | `RESOLVED_TEST_COVERAGE` | Keep the read-only flow and prove no request on invalid/missing IDs. |

## CHANGES

- Files changed by this task: `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.spec.ts` (added route-ID validation regression coverage), `.agents/target.md` (completed the verified AD18 leaf targets and left the browser blocker open), and this worklog.
- Concurrent worktree changes observed and preserved: AD04, AD08, AD09, AD14, AD19, AD20, AD21, AdminLayout CSS and global stylesheet edits appeared during this task; this task did not modify them.
- CONTEXT_UPDATES: none; no API, schema or source contract changed.
- Context pages changed: none.
- Assumptions: Keep AD18 read-only per blocked DD. Do not authenticate or write DB without an isolated test account/database.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## HANDOFF

- Remaining blockers: no isolated Admin test session/database was supplied, so authenticated browser comparison at desktop/mobile sizes could not be performed. No database was accessed and no fixture was created. The latest Angular test retry is blocked before tests by a concurrent AD14 stylesheet deletion/import mismatch. AD18 UI source has no verified mismatch against its current blocked/read-only behavior; the static Stitch security/compliance claims are intentionally not restored.
- Next owner/action: after the concurrent AD14 stylesheet work is reconciled, rerun the focused Angular test; provide an isolated local Admin test session/database to complete visual browser QA. Keep API #90 DELETE disabled until its open decisions are approved.
