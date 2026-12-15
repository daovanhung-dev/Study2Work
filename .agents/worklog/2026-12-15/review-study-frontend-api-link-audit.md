---
task_id: "2026-12-15-review-study-frontend-api-link-audit"
date: "2026-12-15"
primary_task_type: "review"
secondary_task_types: []
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Server mounted API routes -> Study Web descriptors, transport callers and routed UI"]
status: "COMPLETE"
---

# Worklog: Review Study API links into frontend

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Scope routing, review-skill policy, worklog/read-set rules | Required project router; recently read in this session | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Server and Study Web trees, skill/workflow wiring | Confirm scope boundary and review routing | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | `server-study`, `web-work.study-web`, `code-review` skill and workflow entries | Confirm exact registered scope and review workflow | `CHECKED_BY_TOOL` |
| `.agents/project/agent-control.md` | Sections 1–4 | Apply read-only review, target and worklog rules | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Entire three-column table | Check active target state; preserve existing rows | `READ` |
| `.agents/worklog/README.md` | Worklog contract and review preflight | Apply required matching-type selector process | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Use canonical worklog structure | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Selector CLI behavior | Run required `review` preflight | `CHECKED_BY_TOOL` |
| `.agents/skills/code-review/SKILL.md` | Entire skill and linked review rules | Required read-only review method | `READ` |
| `.agents/skills/code-review/references/review-checklist.md` | Relevant API wiring and evidence checklist | Apply the registered review checklist | `READ` |
| `.agents/skills/code-review/references/report-format.md` | Findings format and severity/evidence requirements | Structure the audit report | `READ` |
| `.agents/project/workflows.md` | `Code review` workflow row/section | Follow the registered review workflow | `READ` |
| `.agents/worklog/2026-12-15/review-study-frontend-api-link-audit.md` | Full selected worklog body | Selector returned the active log; record its selection | `READ` |
| `.agents/web-work/AGENTS.md` | Study subcontext routing and review restrictions | Load parent Web scope boundary | `READ` |
| `.agents/web-work/INDEX.md` | Study Web subcontext locator | Route to Study Web page graph | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules and review routing | Apply Angular/API caller boundaries | `READ` |
| `.agents/web-work/study/INDEX.md` | API caller/wiring summaries and current status only | Cross-check current screen wiring context | `READ` |
| `.agents/server-study/AGENTS.md` | Current source/status and review rules | Load Study Server scope | `READ` |
| `.agents/server-study/INDEX.md` | Route-to-page map | Route to backend API inventory context | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Global status and route ID/module mapping only | Secondary route index; compare with current router | `READ` |
| `.agents/server-study/tests.md` | Current verification status headings only | Note existing test evidence without running tests | `READ` |
| `.agents/project/contracts.md` | Study OpenAPI and Study-to-Work entries | Record contract limitations relevant to API classification | `READ` |
| `apps/study-server/app/api/v1.py` | All route declarations and imports | Build the current mounted `/api/v1` API inventory | `READ` |
| `apps/study-server/app/main.py` | Root/health route declarations only | Exclude operational endpoints consistently from app API audit | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | Full Study API descriptor registry | Compare frontend descriptor IDs/methods/paths with server routes | `READ (bounded registry extraction)` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Descriptor lookup and transport mapping | Verify how Study descriptors become HTTP calls | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Admin transport behavior | Verify Admin frontend call path | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Root route group composition | Check whether caller groups are reachable from the application router | `READ` |
| `apps/study-client/src/app/` | Bounded search for API descriptor/transport callers, route ownership and exact consumer paths | Locate and trace frontend callers without searching other apps | `SEARCHED` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Shared route declarations | Check routed reachability of matching API callers | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Guest route declarations | Check routed reachability of matching API callers | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student route declarations | Check routed reachability of matching API callers | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Mentor route declarations | Check routed reachability of matching API callers | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route declarations | Check routed reachability of matching API callers | `READ` |
| `apps/study-client/src/app/features/system/system.routes.ts` | System route declarations only if root routes mount them | Root router does not mount this route group | `SKIPPED (not mounted)` |
| `apps/study-client/src/app/features/admin/AD12/data-access/ad12-api.service.ts` | AD-12 API methods and descriptor references | Verify whether the routed Admin lesson list calls API #82 or another route | `READ` |
| `apps/study-client/src/app/features/mentor/ME12/data-access/me12-support-thread.service.ts` | ME-12 API methods and descriptor references | Verify whether the routed support thread exposes API #61 | `READ` |
| `apps/study-client/src/app/features/shared/SH04/data-access/sh04-verification.service.ts` | Verification action and API descriptor status | Determine whether API #2 is an intentional frontend stub | `READ` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.ts` | AD-12 page call into its data-access service | Confirm the lesson-list UI reaches the inspected API method | `SEARCHED` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.ts` | ME-12 action handlers and route params | Confirm the support page exposes only detail/reply calls | `READ` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.html` | ME-12 user-visible controls | Verify whether Resolve is intentionally disabled | `READ` |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.spec.ts` | Existing source expectation for #61 resolve gate only | Corroborate current intentional UI gate without running tests | `READ (not executed)` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.ts` | SH-04 verification state and action handling | Determine whether API #2 is reachable from the screen | `READ` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.html` | SH-04 visible action/state | Determine whether verification action is available | `READ` |
| `apps/study-client/src/app/features/shared/SH04/data-access/sh04-registration-handoff.service.ts` | Registration handoff availability | Verify the precondition for the verification screen action | `READ` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.spec.ts` | Existing source expectation for unavailable handoff only | Corroborate current action gate without running tests | `SEARCHED (found in bounded call-site search)` |
| `apps/study-client/src/app/features/shared/SH03/data-access/sh03-registration.service.ts` | Registration request completion behavior | Trace whether successful registration populates the SH-04 handoff | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.ts` | Registration page success/navigation behavior | Verify whether the active registration flow reaches SH-04 with data | `SEARCHED` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | Registration success UI and links | Verify whether a visible action reaches SH-04 after registration | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS05/data-access/gs05-reviews.service.ts` | GS-05 API call | Check reachability of API #10's only service caller | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS05/pages/gs05-page.ts` | GS-05 route component and service use | Verify whether the only API #10 caller is active | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS05/pages/gs05-page.html` | GS-05 page navigation/action links | Check if another active UI route reaches the page | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS06/data-access/gs06-resources.service.ts` | GS-06 API call | Check reachability of API #11's only service caller | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS06/pages/gs06-page.ts` | GS-06 route component and service use | Verify whether the only API #11 caller is active | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS06/pages/gs06-page.html` | GS-06 page navigation/action links | Check if another active UI route reaches the page | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | GS03 imports and child component registration | Check whether GS-05/GS-06 are embedded by a routed page | `SEARCHED` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html` | Active course detail page tabs | Check whether GS-05/GS-06 are embedded in a reachable screen | `SEARCHED` |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | Refresh descriptor use | Verify source-only refresh is internal session wiring | `SEARCHED` |
| `apps/study-client/src/app/core/auth/mentor-session.service.ts` | Refresh descriptor use | Verify source-only refresh is internal session wiring | `SEARCHED` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Refresh descriptor use | Verify source-only refresh is internal session wiring | `SEARCHED` |
| `.agents/worklog/2026-12-15/student-course-discovery-sync.md` | Task scope and carried-forward Study Web route context | Not returned by the exact-type selector | `SKIPPED` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Task scope and carried-forward Study Web API context | Not returned by the exact-type selector | `SKIPPED` |
| `.agents/worklog/2026-12-13/nap-context-s2w.md` | Full selected review worklog body | Carry forward relevant scope and findings from the newest prior review | `READ` |
| `.agents/worklog/2026-12-13/ra-soat-admin-chrome.md` | Full selected review worklog body | Carry forward relevant Study Web review evidence | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Lập danh mục API Study Server hiện đang mount | Đọc router hiện tại và đối chiếu ID/path/module | Danh sách route nguồn có method/path và ID xác nhận hoặc ghi rõ chưa có ID |
| Đối chiếu descriptor, caller và route Study Web | Truy dấu từng API qua catalog, transport, data-access và router UI | Mỗi backend route được phân loại theo mức kết nối frontend với path evidence |
| Ghi báo cáo API chưa link vào frontend | Tổng hợp các gap và các trạng thái intentional/unverified | Báo cáo chỉ rõ API ID/method/path, bằng chứng hai phía, phân loại và giới hạn |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `review`
- selector_command: `node scripts/select-worklogs.mjs --type review --limit 3`
- selection: `available: 15`, `selected: 3`, `status: READY`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/review-study-frontend-api-link-audit.md`
    - carry_forward: Selector included the active worklog itself; current classification and scope were reviewed.
  - path: `.agents/worklog/2026-12-13/nap-context-s2w.md`
    - carry_forward: A prior cross-scope review recorded server APIs #107–#111 and corresponding frontend descriptors as wired at that snapshot; it also recorded Study OpenAPI as unavailable. This is dated evidence and does not settle current caller/UI reachability.
  - path: `.agents/worklog/2026-12-13/ra-soat-admin-chrome.md`
    - carry_forward: API #99/#100 were documented as server routes with client data-access methods while AD-23 controls remained disabled; useful precedent to distinguish client method presence from a reachable screen action.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Identify which current Study Server application APIs are not linked to a reachable Study Web UI caller.
- Canonical contract/approved DD: Current mounted Study Server routes and current Study Web API catalog/source; the Study OpenAPI file is known to be a placeholder and is not authoritative coverage.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Task targets not registered | blocked | `.agents/target.md` contains an unresolved merge conflict; review must remain read-only and not overwrite competing tracker data. |

## CURRENT_BEHAVIOR

- Source/config: `api/v1.py` currently declares 120 routes. The Study Web registry has 117 numbered API descriptors plus source-only `R-X01`; all 118 descriptors match a mounted route by method/path. Two additional mounted router endpoints, `GET /hello` and `GET /test/db`, have no API descriptor.
- Runnable tests: Not run; read-only review task. Existing ME-12 gate test was read as source evidence only.
- Runtime wiring: API #2 has a service call but no active handoff producer or navigation from registration, so SH-04 remains in `missing-handoff`; API #61 has a disabled resolve control and no caller; API #82 has no caller while the Admin lesson screen calls API #113. GS-05/#10 and GS-06/#11 are embedded in the routed GS-03 course detail tabs and are reachable. Other numbered APIs have caller references in the active feature graph.

## SOURCE_TRACE

```text
Study Server app/api/v1.py -> Study Web descriptor -> transport/data-access caller -> routed or embedded feature UI
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Prior context route counts | Recent context pages disagree between #98, #106 and #117 | `DISCREPANCY` | Rebuild inventory from current mounted source; do not infer coverage from documented totals. |
| Active target tracker | `.agents/target.md` contains unresolved merge markers | `BLOCKED` | Do not modify target rows during this read-only audit. |
| API #2 verify-email request | `SH03` success stores the registration result and links to `/login`; no source calls `SH04RegistrationHandoffService.set`; SH-04 consumes a nullable one-time handoff and only calls API #2 when ready. | `UNREACHABLE / GATED` | Service and route exist, but a normal registration path cannot make the request. The descriptor is marked `STUB`; UI explains test provider only and no email verification. |
| API #61 mentor support resolve | Backend route and descriptor exist; ME-12 service calls #59/#60 only; visible #61 button is disabled with “conditions ... chưa được chốt”, and source test asserts it stays disabled. | `INTENTIONAL_GATE / UNWIRED` | No frontend HTTP call. Enable only after resolve behavior is agreed. |
| API #82 admin lessons list | Backend route and `WIRED` descriptor exist; routed AD-12 list calls `API_113` (`GET /admin/lessons/search`) instead. No source references `API_082`. | `UNWIRED / DISCREPANCY` | Current UI is served by #113; source does not say whether #82 is legacy or should be used. |
| `/hello` and `/test/db` router paths | Mounted in `api/v1.py` without API IDs/descriptors; handler docstrings describe route and DB probes. | `NOT_FOUND (catalog)` | No frontend caller. Keep separate from numbered product API coverage. |

## CHANGES

- Files changed: this worklog only.
- CONTEXT_UPDATES: None.
- Context pages changed: None.
- Assumptions: “Frontend link” means a caller reachable from a Study Web route/action; descriptor-only entries are not counted as wired.
- Target progress updates and completion evidence: target tracker blocker recorded above.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Read-only AST inventory of `apps/study-server/app/api/v1.py` matched against `api.constants.ts` method/path pairs | 120 mounted routes; 118 descriptors matched; only `/hello` and `/test/db` were outside the descriptor registry | `COMPLETE` |
| Bounded search of Study Web API descriptor references, excluding specs | No source callsites for API #61 or #82; API #2 has a service but its SH-04 precondition has no producer | `COMPLETE` |
| Routed UI trace for guest/admin/mentor/shared feature groups | Verified API #10/#11 embedded under active GS-03; AD-12 uses #113; ME-12 resolve remains disabled | `COMPLETE` |
| Tests/build/lint | Not run under read-only code-review workflow | `NOT_RUN` |

## HANDOFF

- Remaining blockers: `.agents/target.md` has unresolved merge markers, so target progress could not be updated.
- Next owner/action: If making the gaps functional is requested, decide whether API #2 should be reachable from registration, whether to implement/unlock #61 after its behavior is agreed, and whether AD-12 should use #82 or continue using #113. The two extra diagnostic routes should remain a separate source/catalog decision.
