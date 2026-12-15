---
task_id: "2026-12-15-student-course-discovery-sync"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "PARTIAL"
---

# Worklog: Đồng bộ luồng khám phá khóa học trong Student

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Task context supplied by user | Root routing and mandatory read-set/worklog rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, global context and worklog rules | Route to Study Web context and mandatory workflow | `READ` |
| `.agents/context-map.md` | Canonical load flow and web-work/study-web entry | Discover Study Web context graph and wiring | `READ` |
| `.agents/context-manifest.json` | Registry entries for web-work/study-web and coding workflow | Verify scope, workflow, skill and resource wiring | `READ` |
| `.agents/project/agent-control.md` | Targets, silent execution, read-set and worklog rules | Apply target tracking and execution evidence rules | `READ` |
| `.agents/target.md` | Current active target rows | Preserve other work and update this task's leaf targets | `UPDATED` |
| `.agents/worklog/README.md` | Read-set, selector and worklog preflight | Follow mandatory task preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections and worklog fields | Create this task's worklog | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Select same-type prior worklogs | `READ` |
| `.agents/worklog/2026-12-15/student-course-discovery-sync.md` | Entire selected current worklog | Record selector's exact selected path and complete mandatory preflight | `READ` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Task classification, sources, changes and verification | Carry forward relevant Study Web detail-route patterns | `READ` |
| `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md` | Task classification, sources, changes and verification | Carry forward recent Guest course-list routing/search evidence | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules and context routing | Apply Web scope boundaries and conventions | `READ` |
| `.agents/web-work/INDEX.md` | Study Web subcontext route | Select mandatory Study Web pages | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web coding rules | Apply screen/component/layer rules | `READ` |
| `.agents/web-work/study/INDEX.md` | Guest, Student and route/test status | Select screen-specific source and design context | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Route checklist and test/demo/completion sections | Follow Study Web implementation workflow | `READ` |
| `.agents/web-study/frontend-rules.md` | Route/layout, component and test rules | Preserve Study Angular routing/layout boundaries | `READ` |
| `.agents/web-study/design.md` | Student shell and approved Guest visual override sections | Align shared GS views within Student shell without undoing prior design | `READ` |
| `apps/study-client/gui/architech.md` | Route groups and application shell outline | Keep route alias consistent with documented Study Web structure | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Root Student/Guest route composition | Verify shell ownership and route alias boundary | `READ` |
| `apps/study-client/src/app/app.routes.spec.ts` | Root routing tests and test setup | Add route continuity regression assertions | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student child route table | Add nested discovery route aliases | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | Shell mode and active section calculation | Extend Student nav active state for discovery | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Sidebar links and router outlet | Keep toolbar/nav consistent across discovery routes | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.spec.ts` | Student workspace shell/nav test setup | Verify sidebar and header remain active on list/search/detail routes | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Workspace route content layout | Check shell content sizing for shared Guest views | `READ` |
| `apps/study-client/src/student-workspace.css` | Learning workspace shell and content sizing | Confirm existing Student shell content contract | `READ` |
| `apps/study-client/src/app/layouts/guest/guest-layout.css` | Guest group layout sizing | Confirm public layout route wrapper has no separate shell chrome | `READ` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.html` | Discovery CTAs | Route learner CTAs into Student discovery | `READ` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.spec.ts` | Existing ST08 page interaction tests | Verify discovery CTA destinations remain in Student route family | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Public catalog/search/detail routes | Preserve Guest route family and identify shared views | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.ts` | Catalog actions/state | Route catalog actions by active route context | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.html` | Search/category/result links | Preserve Guest versus Student route family | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.spec.ts` | Catalog page behavior tests | Update route-aware action assertions if needed | `READ` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-hero.ts` | Hero search submit navigation | Preserve originating route family on search submit | `READ` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.ts` | Card input/view boundary | Route-aware detail link was inspected with its template | `READ` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.html` | Course card detail navigation | Preserve originating route family | `READ` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.ts` | Query state, requests, submit/pagination/clear | Make URL the committed state for keyword/category/page | `READ` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.html` | Search controls and pagination | Keep controls bound to restored URL state | `READ` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.spec.ts` | Search/deep-link/pagination tests | Add URL/history/state regression cases | `READ` |
| `apps/study-client/src/app/features/guest/GS02/data-access/gs02-search.service.ts` | API request parameters | Confirm page/category/q request boundary | `READ` |
| `apps/study-client/src/app/features/guest/GS02/models/gs02-search.models.ts` | Query/category parsing and search state | Reuse established query parsing and state shape | `READ` |
| `apps/study-client/src/app/features/guest/GS02/ui/gs02-course-card.ts` | Card input contract | Pass route-aware detail link from page | `READ` |
| `apps/study-client/src/app/features/guest/GS02/ui/gs02-course-card.html` | Search result detail navigation | Preserve q/category/page for returning to results | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | Course detail route, tabs, errors and navigation | Keep Student shell and search return state through details | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html` | Detail tabs and breadcrumbs | Preserve route context for tabs/back navigation | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.spec.ts` | Detail route/tabs/error tests | Add Student route context assertions | `READ` |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | Authentication interface used by Student shell | Understand workspace shell availability and focused route test setup | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.ts` | Public wrapper inputs and route context | Suppress nested public shell in Student context | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | Guest wrapper/public layout nesting | Avoid duplicate public header/footer in Student shell | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.css` | Guest wrapper sizing and styles | Preserve Guest content sizing when public chrome is suppressed | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | Public layout inputs | Preserve existing footer customization behavior | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | Public header/footer projection | Avoid overwriting user changes and confirm wrapper behavior | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Public layout content shell styles | Determine required Guest content sizing | `READ` |
| `apps/study-client/src/guest-design-system.css` | Guest wrapper scoping and content sizing | Preserve shared Guest visual styles under route aliases | `READ` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.css` | Search content max-width and responsive layout | Ensure Student shell displays the shared screen without public chrome | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.css` | Detail content sizing and responsive layout | Ensure Student shell displays the shared detail without public chrome | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #7 descriptor only | Confirm existing search contract; do not alter API | `CHECKED_BY_TOOL` |
| `apps/study-client/package.json` | Test/build scripts | Select focused verification commands | `CHECKED_BY_TOOL` |
| `apps/study-client/angular.json` | Test target and styles loading | Confirm actual Angular test command | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Thêm route khám phá khóa học vào Student shell | Wire catalog, search and detail routes beneath Student shell with discovery nav state | `app.routes.spec.ts` resolves all three Student aliases; `student-layout.spec.ts` verifies the shell and active nav at catalog/search/detail |
| Giữ ngữ cảnh route khi chuyển giữa danh mục, kết quả và chi tiết | Make shared discovery links select the Student or Guest route family and preserve return search state | GS01–GS03 and ST08 focused tests verify Student and public destinations, detail return state and tab state |
| Đồng bộ phân trang tìm kiếm với URL và lịch sử | Synchronize q/category/page controls, requests and URL across submit, pagination and history navigation | GS02 focused tests verify direct page deep links, URL-driven requests, clear/reset and restored route state |
| Cập nhật context route khám phá Student | Record the approved route aliases and shell/search behavior in Study Web context pages | Study Web index, design, route status and GUI architecture notes match current source and approved behavior |
| Xác minh luồng khám phá Student và Guest | Run focused route/search tests and relevant Study Web checks | Focused tests and build pass; browser visual QA remains blocked by browser attachment policy and one unrelated SH-03 assertion fails in the broader route spec |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `deno run --allow-read=.agents/worklog scripts/select-worklogs.mjs --type fix --limit 3` (`node` unavailable; selector metadata-only)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/student-course-discovery-sync.md`
    - carry_forward: Current task's classification, target plan and accepted behavior recorded above.
  - path: `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md`
    - carry_forward: Prior Admin detail fix preserved guarded route behavior and kept database/API boundaries explicit; browser visual QA was blocked by a network policy. No route implementation directly reusable here.
  - path: `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md`
    - carry_forward: Preserve existing user edits in Study Web; keep this task client-only and do not touch Study Server or database. Prior browser attachment was blocked; local focused tests/build are available with the pinned Node binary.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Student course discovery stays inside the Student shell through catalog, search, course detail and its tabs. Search keyword, category and page remain synchronized with URL, results and browser back/forward. Existing public Guest route family remains available.
- Canonical contract/approved DD: approved implementation plan from the user conversation; reuse existing GS-01–GS-03 views and existing search API contract.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Thêm route khám phá khóa học vào Student shell | `0% → 100%` | `student.route.ts`, root route assertions and shell tests cover catalog, search and detail aliases with StudentLayout active. Completed target removed from `.agents/target.md`. |
| Giữ ngữ cảnh route khi chuyển giữa danh mục, kết quả và chi tiết | `0% → 100%` | GS01–GS03/ST08 focused specs pass with route-family links, detail return context and tab query preservation. Completed target removed from `.agents/target.md`. |
| Đồng bộ phân trang tìm kiếm với URL và lịch sử | `0% → 100%` | GS02 specs pass for q/category/page restoration, page navigation, clearing filters and URL-driven results. Completed target removed from `.agents/target.md`. |
| Cập nhật context route khám phá Student | `0% → 100%` | Updated Study Web index, design context, route status and GUI architecture summary to match source. Completed target removed from `.agents/target.md`. |
| Xác minh luồng khám phá Student và Guest | `0% → 75%` | Five focused specs (48 tests) and production build pass. One unrelated SH-03 registration assertion fails in `app.routes.spec.ts`; Chrome attachment is blocked by network policy, so visual shell QA is incomplete. |

## CURRENT_BEHAVIOR

- Source/config: Student sidebar “Khám phá khóa học” and ST08 CTAs navigate to `/courses`; GS01/GS02 cards and hero links also hardcode the public `/courses` route family. GS01–GS03 always render `GuestSiteLayout`, which always nests `PublicSiteLayout`. StudentLayout only marks `studentWorkspace` routes and its active section has no discovery state. GS02 mirrors `q`/`category` from query params and sends API #7 requests with a page value, but route changes always request page 1 and pagination calls the service without changing the URL. GS03 tab navigation merges query params; its detail 404 navigates to `/not-found`.
- Runnable tests: Existing `app.routes.spec.ts` asserts the public Guest routes; GS01–GS03 page specs cover Guest behavior. GS02 tests assert page 2 API request but not a page URL; no Student discovery route exists in current source.
- Runtime wiring: `app.routes.ts` lazy-loads `guestRoutes` at `/courses` and `studentRoutes` at `/student`. API #7 is registered `WIRED`; its existing service sends `page`, optional `q` and optional `category` to the current client API descriptor. No Study Server or DB change is required.

## SOURCE_TRACE

```text
Student sidebar and ST08 CTA -> `/courses` -> `app.routes.ts` guestRoutes -> GuestLayout -> GS01/GS02/GS03 -> GuestSiteLayout -> PublicSiteLayout header/footer
GS01 hero/category/course card -> `/courses/search` or `/courses/:courseId`; GS02 card -> `/courses/:courseId`; GS03 tabs merge `tab` into query params and detail 404 -> `/not-found`
GS02 queryParamMap(q,category) -> normalize/validate controls -> GS02Page.search(query,category,page=1) -> GS02SearchService.search(q,category,page) -> StudyApiService API #7 GET `/courses/search`
GS02 pagination -> GS02Page.search(query,category,page) directly -> API #7 (URL unchanged; browser history cannot restore page)
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Student discovery leaves the Student workspace | Before change, sidebar/ST08/shared links routed to `/courses` and only `studentWorkspace` routes activated StudentLayout | `RESOLVED_IN_SOURCE` | Student aliases now host GS01–GS03 and route-aware links select Student or public route families. |
| Search page state is not URL-backed | Before change, GS02 pagination called API directly and ignored URL `page` | `RESOLVED_IN_SOURCE_AND_TESTS` | q/category/page are restored from URL, drive result requests and survive browser-history navigation; focused specs pass. |
| Student detail 404 loses its shell | Before change, GS03 sent every `not-found` state to `/not-found` | `RESOLVED_IN_SOURCE_AND_TESTS` | Student alias retains the inline state; public Guest still uses SH-06; focused GS03 tests pass. |

## CHANGES

- Files changed: Student discovery route aliases and nav state; route-aware GS01/GS02/GS03 links and return context; GS02 URL-backed q/category/page state; embedded Guest layout mode for Student shell; focused route, page and shell regression specs; Study Web route/design context.
- CONTEXT_UPDATES: `.agents/web-work/study/AGENTS.md`, `.agents/web-work/study/INDEX.md`, `.agents/web-study/design.md`, and `apps/study-client/gui/architech.md` now record Student discovery aliases, search-state continuity and the Student-specific detail 404 behavior.
- Context pages changed: `.agents/web-work/study/AGENTS.md`, `.agents/web-work/study/INDEX.md`, `.agents/web-study/design.md`, `apps/study-client/gui/architech.md`.
- Assumptions: Keep standalone GS-07 resource viewer outside Student-shell continuity; no API or backend contract changes.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

### Implemented route and state behavior

- Student aliases reuse GS01–GS03 under StudentLayout at `/student/discovery`, `/student/discovery/search` and `/student/discovery/:courseId`. Public `/courses` routes remain available.
- Student discovery navigation and ST08 calls-to-action stay in the Student route family. Shared cards and detail return links select the family from route context; search `q`, `category`, `page` and detail tab survive return navigation.
- GS02 treats URL state as committed state: direct links restore controls and results, submit/clear/pagination update query parameters, and query-param history changes reload the matching search. Invalid page values canonicalize to page one.
- Embedded Guest pages suppress public chrome inside StudentLayout while keeping the same public header/footer on Guest routes. Student detail-not-found remains within StudentLayout; public Guest behavior remains SH-06.
- No API, server or database contract changed. GS07 remains outside this shell-continuity change.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm test -- --include='src/app/layouts/student/student-layout.spec.ts' --include='src/app/features/student/ST08/pages/st08-page.spec.ts' --include='src/app/features/guest/GS01/pages/gs01-page.spec.ts' --include='src/app/features/guest/GS02/pages/gs02-page.spec.ts' --include='src/app/features/guest/GS03/pages/gs03-page.spec.ts'` | 5 spec files passed; 48 tests passed. | `PASS` |
| Focused specs plus `src/app/app.routes.spec.ts` | New discovery route alias assertions pass; one unrelated existing SH-03 registration assertion at `app.routes.spec.ts:317` fails because `button.verification-continue` is absent before the expected continue text. | `PARTIAL` |
| `npm run build` | Angular production build passed; existing bundle-size and component-style budget warnings remain. Separate `student-route` and `guest-route` chunks are emitted. | `PASS_WITH_WARNINGS` |
| Chrome attach to `http://localhost:4200/student` through CUA | Browser attachment failed with `Browser attachment requires a network policy. Update the Codex desktop app to latest version and retry.` No visual browser inspection was possible. | `BLOCKED` |
| `git diff --check` | No whitespace errors. | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/validate-agent-context.mjs` | Exits 1 with repository-wide `AGENT_CONTEXT_INVALID`: missing db-admin paths/source roots, legacy target STT numbering diagnostics and orphan skill-resource registrations. The target file was kept to its required three-column table; broader missing-scope/registry repairs are outside this task. | `BASELINE_INVALID` |

## HANDOFF

- Remaining blockers: visual browser QA cannot run because Chrome attachment is blocked by network policy. The broader `app.routes.spec.ts` also includes one failing SH-03 registration assertion unrelated to discovery routes. Context validator remains blocked by repository-wide baseline errors outside this task.
- Next owner/action: after browser attachment is available, inspect Student shell continuity on `/student/discovery`, `/student/discovery/search` and `/student/discovery/:courseId`; address the SH-03 assertion in its own fix if still reproducible.
