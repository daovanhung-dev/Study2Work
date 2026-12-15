---
task_id: "2026-12-15-authenticated-route-shell-redirect"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "COMPLETED_WITH_LIMITATIONS"
---

# Worklog: Điều hướng người dùng đã đăng nhập khỏi màn hình Guest/Shared

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied router context | Required task and read-set rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Bootstrap paths, read-set and scope rules | Required project router | `READ` |
| `.agents/context-map.md` | Web/Study scope routing | Required before choosing concrete context | `READ` |
| `.agents/context-manifest.json` | Study Web workflow/skill registrations | Verify implementation workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Leaf targets, read-set and worklog rules | Required target/worklog workflow | `READ` |
| `.agents/target.md` | Existing table tail and conflict markers | Check whether new leaf targets can be recorded safely | `CHECKED_BY_TOOL` |
| `.agents/worklog/README.md` | Worklog and same-type selector contract | Required preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Required worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Metadata-only selector | Required fix worklog preflight | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | Run declared context validation after updating the Study Web index | Required validation when task changes an `.agents/` context page | `PLANNED` |
| `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md` | Current task record | Create before task-specific source reads | `READ` |
| `.agents/worklog/2026-12-15/npm-start-fix.md` | Prior source trace/changes/verification | Preserve the committed PublicSiteLayout fix and carry route context | `READ` |
| `.agents/worklog/2026-12-15/student-course-discovery-sync.md` | Current Guest/Student discovery route history | Carry forward discovery alias behavior and verification limits | `READ` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Relevant route/workflow notes | Complete exact-type selector preflight | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Required parent scope entry | `READ` |
| `.agents/web-work/INDEX.md` | Web Study routing | Select Study Web context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web coding and screen workflow rules | Required Study subcontext entry | `READ` |
| `.agents/web-work/study/INDEX.md` | Current Shared, Guest, Student route/source status | Locate verified route and test context | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Route integration and test/demo sections | Follow registered screen implementation workflow | `READ` |
| `.agents/web-work/study/shared-design.md` | Public Shared shell boundaries | Preserve Shared public shell for unauthenticated visitors | `READ` |
| `apps/study-client/docs/list_screen.md` | SH-01/SH-02–SH-04 and GS-01–GS-07 screen entries | Record affected screen IDs and expected route ownership | `READ` |
| `apps/study-client/docs/list_endpoint.md` | Affected screen/API index entries only | Confirm no API contract changes are needed | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | SH/GS screen package paths and route locators | Locate relevant DD status before changing route behavior | `READ` |
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/00-overview.md` | Route/session and expected landing behavior | Check Shared root expectations before enforcing the user-approved route policy | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/00-overview.md` | Authenticated/unauthenticated login-route rules | Preserve public login access while redirecting existing sessions | `READ` |
| `apps/study-client/docs/dd_screens/SH-03-DangKyHocVien/00-overview.md` | Route and registration handoff expectations | Check the authenticated redirect boundary | `READ` |
| `apps/study-client/docs/dd_screens/SH-04-HandoffXacThucEmail/00-overview.md` | Route and one-use handoff expectations | Check the authenticated redirect boundary | `READ` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/00-overview.md` | Guest route/session entry behavior | Check public catalog policy and Student alias scope | `READ` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/00-overview.md` | Route/query behavior | Preserve search parameters during Student redirect | `READ` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/00-overview.md` | Course detail/tab/return route behavior | Preserve query context during Student redirect | `READ` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/00-overview.md` | Resource route/session context | Confirm there is no approved generic Student resource alias | `READ` |
| `apps/study-client/package.json` | Test/build scripts | Confirm runnable verification commands | `READ` |
| `apps/study-client/angular.json` | Serve/test target configuration | Confirm Angular test target | `READ` |
| `apps/study-client/src/app/app.config.ts` | Session restore initializer and router provider | Verify session readiness before route guards execute | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Top-level Shared/Guest/workspace composition | Trace public route boundaries | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | SH-01–SH-07 child routes | Guard only SH-01/auth pages and preserve error/operation pages | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Guest discovery/resource routes | Apply role-aware redirect to Guest paths | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student workspace and discovery aliases | Verify Student route mapping | `READ` |
| `apps/study-client/src/app/core/auth/study-session-restore.service.ts` | All-role restore behavior | Confirm authenticated state readiness and multi-role case | `READ` |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | `isAuthenticated` contract and restore result | Guard only a confirmed Student session | `READ` |
| `apps/study-client/src/app/core/auth/mentor-session.service.ts` | `isAuthenticated` contract and restore result | Guard only a confirmed Mentor session | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | `isAuthenticated` contract and restore result | Guard only a confirmed Admin session | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | Existing role-home mapping | Preserve verified successful-login destinations | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts` | Existing role mapping cases | Retain login destination regression coverage | `READ` |
| `apps/study-client/src/app/features/shared/SH03/` | Page/service filename inventory | Locate registration success transition implicated by the focused route-suite failure | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.ts` | Registration success state and route handoff | Trace whether registration mutates session state before SH-04 dispatch | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | Registration created-state rendering | Confirm expected button is tied to the response signal | `READ` |
| `apps/study-client/src/app/features/shared/SH03/data-access/sh03-registration.service.ts` | Registration API response/session effects | Verify callee side effects and response handling | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | Current active-role precedence | Reuse existing deterministic role priority | `READ` |
| `apps/study-client/src/app/app.routes.spec.ts` | Route integration cases for Shared, Guest and exceptions | Add focused route-level acceptance cases | `READ` |
| `apps/study-client/src/app/features/student/student.route.spec.ts` | Discovery alias contract | Preserve Student route registration | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.ts` | Student discovery route-awareness | Verify links remain inside Student workspace | `READ` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.ts` | Search/detail path generation | Verify query and route-context behavior | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | Detail tabs/back-path generation | Preserve query/fragment context on redirect | `READ` |
| `apps/study-client/src/app/core/auth/` | Filename/symbol inventory for existing router guard patterns | Reuse current app conventions instead of introducing a parallel guard structure | `READ` |
| `apps/study-client/src/app/core/auth/public-session-redirect.guard.ts` | New internal route guard | Planned single source for authenticated public-route decisions | `READ` |
| `apps/study-client/src/app/core/auth/public-session-redirect.guard.spec.ts` | New guard regression cases | Planned role routing, fallback and URL preservation tests | `READ` |
| `.agents/context-manifest.json` | `web-work.study-web` source-registration fields | Determine whether new Study Web source files require an inventory update | `READ` |
| `scripts/validate-agent-context.mjs` | `CONTEXT_STALE` source-inventory comparison logic | Identify whether the validator stale result is project-wide baseline or caused by this task's new files | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Điều hướng Shared home và auth routes theo vai trò | Redirect authenticated access to SH-01–SH-04 | Direct-route tests land on the authenticated role home |
| Chuyển Guest discovery vào đúng workspace | Redirect Student discovery to existing aliases and Mentor/Admin to their homes | Course route/query tests and role-specific route assertions pass |
| Giữ nguyên các Shared exception routes | Leave SH-05/06/07 available with an authenticated session | Route tests render all three exception pages |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-15/npm-start-fix.md`: previous fix restored both Shared and Guest public shell inputs; its current root path is SH-01 and component may display an authenticated identity while rendering public content.
  - `.agents/worklog/2026-12-15/student-course-discovery-sync.md`: Student discovery aliases exist beneath StudentLayout and route-aware GS links preserve Student context; verify current source.
  - `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md`: prior focused Angular-test/build workflow and browser attachment limitation; no Admin course behavior is in this task.
- shortage: `none` (selector returns three entries, including the prior npm-start fix)

## EXPECTED_BEHAVIOR

- Requirement: Authenticated users are routed to their role workspace rather than seeing public Guest/Shared pages. Student can browse courses through `/student/discovery`; `/forbidden`, `/not-found`, and `/operations/:operationId` remain accessible.
- Canonical behavior: Existing SH-02 login destinations, role-specific layouts, Student discovery aliases and confirmed role session services. The SH-02 DD keeps `/login` public for unauthenticated visitors; the new guard redirects authenticated sessions only. No backend/API/session-storage changes.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Điều hướng Shared home và auth routes theo vai trò | `new → 100%` | Guard spec verifies role-home redirects for `/`, `/login`, `/register` and `/register/verification`; app route test verifies guard wiring. |
| Chuyển Guest discovery vào đúng workspace | `new → 100%` | Guard spec verifies Student catalog/search/detail alias mapping, query/fragment retention, role precedence and Mentor/Admin fallback. |
| Giữ nguyên các Shared exception routes | `new → 100%` | Guard spec verifies `/forbidden`, `/not-found` and `/operations/:operationId` stay accessible; app route test verifies those routes have no redirect guard. |

## CURRENT_BEHAVIOR

- Source/config: SH-02 maps successful login to `/student`, `/mentor` or `/admin`; initialization awaits all three role restores. SH-01/02/03/04 now use a confirmed-session redirect guard, Guest courses use a role-aware guard and resources return to role home. PublicSiteLayout's priority is reused as Student > Mentor > Admin. Student discovery aliases already use StudentLayout and GS-01/02/03 preserve Student context. SH-05/06/07 remain unguarded. No generic Student route exists for `/resources/:resourceId`.
- Runnable tests: package script is `ng test --watch=false`, using the Angular unit-test builder with Vitest. Existing app route tests cover Shared/Guest route mapping, Student discovery aliases, SH-06 fallback and SH-07; SH-02 service tests already assert role-home destinations.
- Runtime wiring: `provideAppInitializer` awaits `StudySessionRestoreService.restore()`; each role's `isAuthenticated()` requires a live in-memory access token and validated role profile. Public guard decisions can therefore use confirmed role sessions, not persisted refresh-token presence.

## SOURCE_TRACE

```text
SH-02LoginService (#03; Student also verifies #04) -> `/student` | `/mentor` | `/admin`
app initializer -> restore Admin/Student/Mentor sessions -> Shared SH-01/auth routes or Guest GuestLayout -> authenticated redirect guard -> role home or Student `/student/discovery` alias -> existing role-specific layout
unauthenticated visitor -> public SH-01/auth/Guest routes; `/forbidden`, `/not-found`, `/operations/:operationId` bypass the public redirect guard
```

The new guards use the session services' confirmed `isAuthenticated()` state
with Student > Mentor > Admin precedence. Student redirects from `/courses`,
`/courses/search` and `/courses/:courseId` map to matching discovery aliases and
retain query parameters and fragments. Authenticated GS-07 visits return to the
role home because there is no generic Student resource alias.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Authenticated public navigation | Route guards now implement role redirects while leaving SH-05/06/07 available | `RESOLVED` | Authenticated users enter their role workspace; unauthenticated access remains public |
| SH-02 login DD | SH-02 DD says `/login` remains public for guests; guard will allow unauthenticated navigation and only redirect an authenticated role session | `CONSISTENT` | No conflict with the new user-approved behavior |
| Target tracker | `.agents/target.md` has conflicting merge sections after existing rows 308–310 | `BLOCKED` | Do not rewrite unrelated task rows or resolve their duplicate IDs in this task |

## CHANGES

- Files changed: `apps/study-client/src/app/core/auth/public-session-redirect.guard.ts`, `apps/study-client/src/app/core/auth/public-session-redirect.guard.spec.ts`, `apps/study-client/src/app/features/shared/shared.route.ts`, `apps/study-client/src/app/features/guest/guest.route.ts`, `apps/study-client/src/app/app.routes.spec.ts`, `.agents/web-work/study/INDEX.md`.
- CONTEXT_UPDATES: current route status now records authenticated redirects and preserved exceptions.
- Context pages changed: `.agents/web-work/study/INDEX.md`.
- Assumptions: reuse existing role workspaces; Student discovery paths preserve query/fragment; Student GS-07 without an equivalent generic route returns to `/student`; active-role precedence matches PublicSiteLayout.
- Target progress updates and completion evidence: tracker update blocked by the existing merge conflict; implementation evidence will be recorded here.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Focused guard spec | 15/15 tests pass, including unauthenticated access, role redirects, discovery alias/query/fragment mapping, role priority, resource fallback and Shared exceptions | `PASS` |
| `app.routes.spec.ts` | 15/16 tests pass, including the new route-wiring assertion; the SH-03 test expects `.verification-continue`, while current SH-03 source renders a success heading and `/login` link and registration has no session side effect | `BLOCKED_BY_EXISTING_TEST_SOURCE_MISMATCH` |
| Study Web build | Passed; initial bundle and pre-existing component CSS budget warnings remain | `PASS` |
| SH-02 login service regression spec | 4/4 tests pass; existing successful-login destinations remain `/student`, `/mentor` and `/admin` | `PASS` |
| Agent context validation | `AGENT_CONTEXT_INVALID`: missing db-admin context/source paths, malformed target tracker and broad `CONTEXT_STALE web-work/study-web` against the old source commit | `BLOCKED_BY_REPO_BASELINE` |
| Browser demo | Existing Chrome tab listed but CUA rejected browser attachment with “requires a network policy”; no browser state was changed | `BLOCKED_ENVIRONMENT` |
| `git diff --check` | Passed | `PASS` |

## HANDOFF

- Remaining limitations: target tracker merge conflict was preserved; browser attachment is unavailable under current network policy. The unrelated SH-03 test/source mismatch and repository-wide context validation errors remain outside the redirect change.
- Completion evidence: focused guard spec 15/15, SH-02 destination spec 4/4, production build passed with existing budget warnings, route wiring assertion passed, and `git diff --check` passed.
