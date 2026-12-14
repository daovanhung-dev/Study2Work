---
task_id: "2026-12-14-ad07-detail-screen-ux-fix"
date: "2026-12-14"
primary_task_type: "fix"
secondary_task_types: ["coding", "test", "docs"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "PARTIAL"
---

# Worklog: Tối ưu UI/UX và logic màn chi tiết khóa học AD-07

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task router | Classify task and follow read-set/target/silent-work rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Global registry, read-set, worklog and validator rules | Route the task and maintain evidence | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web load graph | Resolve Study Web scope and workflow | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Study Web screen coding workflow registry | Confirm workflow registration | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Target, source and verification rules | Maintain leaf targets and preserve dirty changes | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Active rows and table schema | Add this task's leaf targets without changing existing progress | `READ_FROM_CONTEXT` |
| `.agents/worklog/README.md` | Read-set and exact-type preflight | Follow mandatory task workflow | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Required task evidence sections | Structure this worklog | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Selector behavior | Select same-type prior fix logs | `READ_FROM_CONTEXT` |
| `.agents/web-work/AGENTS.md` | Web scope router | Confirm Study Web subcontext | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/AGENTS.md` | Screen workflow and frontend boundaries | Apply Study Web implementation workflow | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | Admin source/status map | Check relevant screen context | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD, source, tests and browser QA steps | Implement and verify the named screen | `READ_FROM_CONTEXT` |
| `.agents/web-study/design.md` | Visual/accessibility rules | Apply shared Study Web UI requirements | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | Angular layers, styles and testing rules | Keep changes within AD-07 | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md` | Prior create-flow evidence/browser limitation | Carry forward current local DB and browser status | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-13/s2w-admin-production-readiness.md` | Prior Admin screen/source state | Carry forward unresolved contract boundaries | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/2026-12-12-fix-study-web-build-local.md` | Local frontend/browser setup | Carry forward available verification commands | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/` | All eight sections, image README and clean/numbered PNGs | Compare expected behavior with the screenshot | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/` | AD-07 overview, plan, markers, screenshot and HTML | Compare prototype provenance with current source | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD07/` | Page, template, CSS, API boundary/service, model and spec | Trace AD-07 state, action routes and visible defects | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin-detail-pages.spec.ts` | AD-07 routed detail tests | Update assertions for gated lesson handoff | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Course detail/edit/action/lesson routes | Verify navigation destinations | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Shared detail action/layout rules | Avoid collisions with global styles and AD-13 | `READ_FROM_CONTEXT` |
| `apps/study-client/src/admin-design-system.css` | Admin page sizing, buttons and focus styles | Preserve shared Admin system | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Create success route state only | Verify one-time notice handoff | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_screen.md` | AD-07 inventory row | Reconcile guarded AD-08/09 and unavailable AD-12 status | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/06-navigation.md` | AD-07 current navigation summary | Reconcile summary with dated source re-audit | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Current task plan and prior-worklog review | Selector returned this as the newest `fix` log | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sửa handoff bài học AD-07 | Gỡ liên kết bài học chung chưa lọc theo khóa | AD-07 không điều hướng đến `/admin/lessons`; unavailable curriculum copy remains |
| Cải thiện nhóm thao tác AD-07 | Tạo khoảng cách và vùng bấm nhất quán cho liên kết AD-08/09 | CSS/DOM shows distinct, keyboard-focusable links |
| Cho phép đóng thông báo tạo khóa học | Thêm nút đóng truy cập được cho success notice | Focused spec confirms dismissal and absence without navigation state |
| Chuẩn hóa thông báo ID khóa học | Dùng “ID khóa học” nhất quán trong lỗi AD-07 | No remaining incorrect “mã khóa học” copy in AD-07 page |
| Đồng bộ tài liệu điều hướng AD-07 | Ghi AD-08/09 guarded và AD-12 unavailable trong inventory/DD summary | Documentation matches current page behavior and open contract gate |
| Xác minh AD-07 sau chỉnh sửa | Chạy focused tests/build và kiểm tra trình duyệt nếu Chrome attach được | Test/build results recorded; browser limitation reported if still blocked |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md`
    - carry_forward: Local migration `20261214_01` is applied; Chrome CUA attachment previously failed due network policy; do not claim visual QA from source/tests.
  - path: `.agents/worklog/2026-12-13/s2w-admin-production-readiness.md`
    - carry_forward: Admin API/UI evidence is scope-specific; production database/deployment remain outside local screen verification.
  - path: `.agents/worklog/2026-12-12/2026-12-12-fix-study-web-build-local.md`
    - carry_forward: Node 22 is available at `/home/daovanhung/.local/opt/node-v22.23.4/bin`.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Improve UI, UX and logic of the displayed Admin course detail screen.
- Canonical behavior: AD-07 reads API #74; only safe, exact-matching IDs expose AD-08/09 handoffs. AD-12 handoff remains unavailable pending route/response contract resolution. Unsupported counters, lessons and quality claims are not fabricated.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sửa handoff bài học AD-07 | `0% → 100%` | Removed the unfiltered `/admin/lessons` link; focused detail spec asserts the route and action label are absent. |
| Cải thiện nhóm thao tác AD-07 | `0% → 100%` | Wrapped guarded edit/status links in the shared spaced action list and scoped full-width alignment to AD-07. |
| Cho phép đóng thông báo tạo khóa học | `0% → 100%` | Added an accessible dismiss button; AD07Page spec clicks it and confirms the notice is removed. |
| Chuẩn hóa thông báo ID khóa học | `0% → 100%` | Updated validation/mismatch/not-found copy and unavailable-action guidance to use “ID”. |
| Đồng bộ tài liệu điều hướng AD-07 | `0% → 100%` | Inventory and AD-07 navigation summary now distinguish guarded AD-08/09 routes from unavailable AD-12. |
| Xác minh AD-07 sau chỉnh sửa | `0% → 75%` | Two focused specs pass (5 tests), production build passes, diff check passes. Chrome attachment remains blocked by network policy, so visual browser acceptance is incomplete. |

## CURRENT_BEHAVIOR

- Source/config: AD07 renders #74 fields and gated AD-08/09 links after a safe exact ID match, but also exposes an unconditional `/admin/lessons` link. Action links are inline without a spacing wrapper. Creation notice is navigation-state-bound but not dismissible. Error copy uses “mã khóa học”.
- Runnable tests: AD07Page spec covers presence/absence of create notice; shared detail spec currently expects the generic lessons link.
- Runtime wiring: Chrome tab is at `http://localhost:4200/admin/courses/4`; CUA attachment returned `Browser attachment requires a network policy` during planning.

## SOURCE_TRACE

```text
AD-06 create #104 -> Router state courseCreated -> AD07Page notice
AD07Page -> AD07ApiService -> AdminApiService GET #74 -> guarded AD-08/09 links
AD07 template -> unconditional /admin/lessons link (no course filter) -> AD12 generic list
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| AD-07 action links | Dated DD re-audit allows guarded AD-08/09 links; older inventory row says all disabled | `DISCREPANCY` | Preserve current guarded routes and align summaries without changing downstream write policy |
| AD-12 handoff | Current overview says unavailable; template links to generic unfiltered list | `DISCREPANCY` | Remove misleading navigation |
| Browser QA | Chrome is present but CUA attach blocked by network policy | `BLOCKED_BROWSER` | Do not claim visual/runtime acceptance unless attachment recovers |

## CHANGES

- Files changed: AD07 page TypeScript/template/UI definition, AD07 and shared detail CSS, focused specs, AD-07 inventory/navigation docs, target tracker and this worklog.
- CONTEXT_UPDATES: none; no route/API/schema contract changed.
- Context pages changed: none.
- Assumptions: Scope remains AD-07; no API/database changes. Keep exact API-returned status and price values.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm test -- --include='src/app/features/admin/AD07/pages/ad07-page.spec.ts' --include='src/app/features/admin/admin-detail-pages.spec.ts'` | 2 files passed; 5 tests passed | `PASS` |
| `npm run build` | Exit 0. Existing CSS budget warnings remain in unrelated screens; AD-07 stylesheet is below its budget after moving scoped rules to shared detail CSS. | `PASS_WITH_EXISTING_WARNINGS` |
| `git diff --check` | No whitespace errors | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/validate-agent-context.mjs` | Exit 1 due existing missing db-admin context/source, extensive target tracker errors and stale scope registrations; no new worklog/schema diagnostic observed. | `BASELINE_INVALID` |
| CUA attach to Chrome tab `http://localhost:4200/admin/courses/4` | `Browser attachment requires a network policy`; browser visual QA could not run. | `BLOCKED_BROWSER` |

## HANDOFF

- Remaining blockers: Chrome attachment policy prevents visual/responsive browser acceptance. Automated tests and build pass, but the page has not been observed after the changes in Chrome.
- Next owner/action: retry Chrome visual QA when desktop browser attachment is available.
