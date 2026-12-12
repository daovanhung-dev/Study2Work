---
task_id: "2026-12-12-admin-dashboard-redesign-feed-fix"
date: "2026-12-12"
primary_task_type: "coding"
secondary_task_types: ["fix"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AdminApiService -> Study Server API #106 -> Admin authentication and existing audit tables"]
status: "COMPLETED"
---

# Worklog: Redesign Admin dashboard and repair recent activity loading

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router and scope rules | Apply project boundaries and target/worklog workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Bootstrap/read-set and scope routing | Follow repository workflow | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web and Study Server graph | Confirm UI/API ownership | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Web/API workflow and module registrations | Confirm connected context and API #106 wiring | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Worklog, read-set and target rules | Preserve current task tracking conventions | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Current target table | Append leaf targets without altering prior rows | `READ_FROM_CONTEXT` |
| `.agents/worklog/README.md`, `.agents/worklog/TEMPLATE.md` | Coding preflight and required sections | Keep the new fix reviewable | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Coding selector | Select up to three same-type prior worklogs | `READ_FROM_CONTEXT` |
| `.agents/web-work/AGENTS.md`, `.agents/web-work/study/AGENTS.md` | Web routing and implementation rules | Follow Study Web ownership | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | Current AD-01 API and runtime boundary | Correct the schema-verification status after live local inspection | `READ` |
| `.agents/web-work/study/INDEX.md`, `.agents/web-study/design.md`, `.agents/web-study/frontend-rules.md` | Admin package, palette, responsive rules | Redesign the visible shared shell and dashboard with supported tokens | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | AD-01 screen workflow | Meet screen implementation and browser review requirements | `READ_FROM_CONTEXT` |
| `.agents/server-study/AGENTS.md`, `.agents/server-study/INDEX.md`, `.agents/server-study/apis/declared-routes.md` | Study Server API/auth ownership | Trace API #106 authentication and current route contract | `READ_FROM_CONTEXT` |
| `.agents/server-study/modules/README.md`, `.agents/server-study/tests.md` | Module and test conventions | Make the smallest backed server correction | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/` | Shared Admin layout source | Materially change shell structure and responsive navigation | `READ` |
| `apps/study-client/src/app/features/admin/AD01/` | Dashboard page, activity UI/service/model/spec | Inspect error state, data path and current dashboard hierarchy | `READ` |
| `apps/study-client/src/app/shared/ui/study-icon.ts` | Supported icon names for shared Admin navigation | Use existing icon component without adding a dependency | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts`, `apps/study-client/src/app/core/http/admin-api.service.ts`, `apps/study-client/src/app/core/auth/admin-session.service.ts` | API #106 descriptor, request headers, Admin session | Trace request credentials from actual client state | `READ` |
| `apps/study-client/src/styles.css` | Shared tokens/content container | Scope redesigned Admin page without unrelated global changes | `READ` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/` | Approved dashboard behavior and states | Preserve report semantics while changing hierarchy | `READ` |
| `apps/study-client/proxy.conf.json` | `/api/v1` destination | Verify local proxy path | `READ_FROM_CONTEXT` |
| `apps/study-server/app/api/v1.py`, `apps/study-server/app/modules/admin/api_106_admin_activity/` | API registration, auth guard, query and mapper | Trace why current page reports failure | `READ` |
| `apps/study-server/app/utils/auth.py`, `apps/study-server/app/core/security/access_token.py`, `apps/study-server/app/core/database.py` | Admin credential verification, token decoding, DB query error behavior | Trace the API #106 auth contract and database execution path | `READ` |
| `infra/postgres/study-server/study.sql` | Existing audit-table definitions | Compare API #106 selected columns to current source schema | `READ` |
| `apps/study-server/tests/modules/admin/api_106_admin_activity/` | Current tests and auth expectations | Add regression evidence for the actual failure | `READ` |
| `apps/study-server/pyproject.toml`, `apps/study-client/package.json` | Supported build/test/lint commands | Run focused verification | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md` | Selector-returned coding worklog | Carry forward API #106 implementation, visual and local auth/database evidence | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-create-study-admin-account.md` | Selector-returned coding worklog | Carry forward local Admin account state without assuming browser/API authentication | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-fix-study-web-build-local.md` | Not returned by exact-type selector | Preserve selector scope; do not inspect an unselected log | `SKIPPED` |
| `.agents/worklog/2026-12-12/2026-12-12-check-admin-shared-layout.md` | Not returned by exact-type selector | Preserve selector scope; do not inspect an unselected log | `SKIPPED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Trace the visible AD-01 activity failure | Capture the real browser/API error and source cause | Exact status/business code or DB error mapped to a traced caller/callee path |
| Restore the Admin activity request | Correct the smallest client/server contract mismatch | Focused test covers the failing request; authenticated local request returns activity or a clear dependency error |
| Redesign the shared Admin shell | Recompose the authenticated Admin navigation and content frame | Desktop/tablet/mobile views look materially different from the previous top-nav layout and remain usable |
| Redesign AD-01 dashboard hierarchy | Recompose the hero, metric cards and recent activity panel | Screenshot comparison shows a visible structural redesign while preserving API #101 values and date controls |
| Recheck the final local Admin view | Inspect the live page and all affected endpoints | Build/focused tests pass; screenshot confirms final styles, activity loading and proxy/auth result |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md`: implementation is source-wired; prior unauthenticated direct and proxy checks both received the auth gate, and the active DB schema was not verified. Prior visual browser data was synthetic.
  - `.agents/worklog/2026-12-12/2026-12-12-create-study-admin-account.md`: preserve the chosen local DB and avoid treating account creation as proof of a browser API session.
- shortage: `1` (the active worklog self-matched the three-item selection)

## EXPECTED_BEHAVIOR

- User says the current UI still looks nearly unchanged and the activity panel shows “Chưa tải được”. Make the visual redesign materially clear and repair the loading failure if the source-backed cause is fixable locally.
- Preserve API #101 metrics and date presets. Activity is limited to the three existing status audits, the last 24 hours, at most 10 rows, as previously approved.
- Do not claim a database-backed success unless a real authenticated local browser/API request proves it.

## CURRENT_BEHAVIOR

- Screenshot supplied in this turn: shared horizontal navigation and four KPI cards remain; the recent activity label is “Chưa tải được”.
- Read-only inspection of the active local PostgreSQL schema found `courses.name` and no `courses.title`. API #106 currently selects `course.title`; the same query with `course.name` runs successfully and returns zero rows for the selected 24-hour period.
- CUA browser automation remains unavailable because its request-header policy could not load. A locally signed short-lived test ADMIN token was used through the Study Web proxy: API #106 returned HTTP 200 `DESIGN_RESOURCE_RETRIEVED` with an empty list. The active local database has no matching audit rows in the 24-hour window.
- The redesigned layout was inspected at desktop, tablet and mobile widths. Screenshots with mocked display-only fixtures confirmed the new shell, cards and timeline; the final empty-state view showed “Chưa có hoạt động trong 24 giờ qua”.
- Worktree contains the prior logo/feed implementation and unrelated dirty edits; preserve them.

## SOURCE_TRACE

`AD01Page -> AD01ActivityService -> AdminApiService (Bearer token) -> API #106 ADMIN guard -> GET_ADMIN_RECENT_ACTIVITY -> query_many -> active local PostgreSQL`. API #101 metrics currently render. API #106 SQL selected `courses.title`, which is absent from the active DB (`courses.name` is present); that caused the generic activity failure. The query now uses `course.name AS target_name`; the authenticated local proxy request returns HTTP 200 with 0 audit rows in the 24-hour window, so the client renders its truthful empty state.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Activity error in user's browser | Active local schema has `courses.name`; API #106 now selects that field and authenticated local proxy request returns HTTP 200 | `FIXED_LOCALLY` | The UI receives an empty list rather than a query error; no events exist in the selected period |
| Database-backed query | Corrected SQL executes against the active local schema and returns 0 rows in 24 hours | `VERIFIED_EMPTY` | No activity should be fabricated for the display |

## CHANGES

- Server: corrected the API #106 course target projection to `course.name AS target_name`; added a regression assertion for the source column mismatch.
- Web: replaced the authenticated top navigation with a responsive desktop sidebar/tablet-mobile navigation; reworked AD-01 hero, KPI cards, activity timeline and empty/error/loading states; retained API #101 date controls and metrics.
- Context pages: `.agents/server-study/AGENTS.md`, `.agents/server-study/apis/declared-routes.md`, `.agents/server-study/modules/README.md`, `.agents/web-work/study/INDEX.md`, `.agents/target.md`.
- Existing user work: prior AD-23/AD-25 edits, worklogs and other unrelated dirty changes remain unstaged and untouched by this task.

## VERIFICATION

| Command / inspection | Result | Status |
|---|---|---|
| Active local schema inspection and API #106 query | `courses.name` exists; `courses.title` does not; corrected read-only query succeeds with 0 rows in the rolling 24-hour window | `PASS` |
| Study Web proxy request with short-lived locally signed test ADMIN token | `GET /api/v1/admin/activity` returned HTTP 200 `DESIGN_RESOURCE_RETRIEVED`, `items=0` | `PASS` |
| `curl http://127.0.0.1:3003/health/live` | HTTP 200 `SYSTEM_HEALTH_LIVE`, environment `local` | `PASS` |
| `npm run build` | Angular production bundle generated successfully; CSS component-size budget warnings remain | `PASS_WITH_WARNINGS` |
| `npm test -- --include=src/app/features/admin/AD01/pages/ad01-page.spec.ts` | 1 file, 10 tests passed | `PASS` |
| `uv run pytest -q tests/modules/admin/api_106_admin_activity` | 7 passed; one upstream Starlette/httpx deprecation warning | `PASS_WITH_WARNING` |
| Headless Chrome visual QA, 1440/1024/390/320px | Desktop sidebar, responsive horizontal nav, stacked mobile content and no horizontal overflow; mocked activity fixture used for layout only; real empty-state text verified | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |
| `node scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID` reports missing pre-existing db-admin scope files/source roots and legacy target tracker separator/sequence/duplicate issues; no task-specific API #106 or AD-01 failure identified | `BLOCKED_BY_REPOSITORY_BASELINE` |

## HANDOFF

- Remaining blockers: none for the local goal. There are no real audit rows in the last 24 hours, so the feed correctly shows an empty state. Deployment schema/runtime is not verified. The repository-wide agent-context validator remains blocked by missing db-admin context/source and existing target-tracker validation findings.
- Next owner/action: reload `http://localhost:4200/admin` if the existing browser tab has not applied Angular HMR; Study Web and Study Server are running locally.
