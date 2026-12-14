---
task_id: "2026-12-14-fix-admin-course-create-local-schema"
date: "2026-12-14"
primary_task_type: "fix"
secondary_task_types: ["test", "docs"]
project_scopes: ["server-study", "web-work"]
cross_scope_dependencies: ["Study Web AD06 -> Study Server API #104 -> courses.category_id"]
status: "PARTIAL"
---

# Worklog: Fix tạo khóa học AD06 trên database local

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router context | Classify task, obey read-set and worklog workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Global scope, target, worklog, validator rules | Route the task and maintain evidence | `READ` |
| `.agents/context-map.md` | Canonical load flow and server-study/web-work graph | Identify exact scope pages and dependency | `READ` |
| `.agents/context-manifest.json` | `scopes.server-study`, `scopes.web-work`, `workflows.fix`, `workflows.study-web-screen-coding`, `contracts` | Confirm registered scope/workflow context | `READ` |
| `.agents/project/agent-control.md` | Target and execution rules | Track leaf operations and preserve other work | `READ` |
| `.agents/target.md` | Active target table | Add two independently verifiable operations | `READ` |
| `.agents/worklog/README.md` | Read-set, preflight and required order | Initialize and maintain this worklog | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required fields | Structure the task evidence | `READ` |
| `scripts/select-worklogs.mjs` | Selector options and metadata behavior | Run required fix preflight | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md` | Current task plan and carried evidence | Selector returned the active log as the newest `fix` entry | `READ` |
| `.agents/worklog/2026-12-13/s2w-admin-production-readiness.md` | Isolated migration and Admin QA boundary | Carry forward current task evidence without repeating earlier work | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-fix-study-web-build-local.md` | Local Study Web startup/build notes | Use current runtime workflow if needed for browser verification | `READ` |
| `.agents/project/INDEX.md` | Cross-scope ownership and dependency map | Confirm Study Web/API ownership boundary | `READ` |
| `.agents/project/workflows.md` | Fix workflow and verification order | Follow registered fix process | `READ` |
| `.agents/server-study/AGENTS.md` | Scope rules and DB/API constraints | Confirm migration and API requirements | `READ` |
| `.agents/server-study/INDEX.md` | Page graph | Route migration and API context | `READ` |
| `.agents/server-study/database.md` | Local DB status and revision `20261214_01` | Confirm migration behavior and verified target scope | `READ` |
| `.agents/server-study/core/database-security.md` | Settings/DB ownership behavior | Ensure only the intended local DB is changed | `READ` |
| `.agents/server-study/modules/README.md` | API #104 module contract | Trace API #104 wiring and accepted fields | `READ` |
| `.agents/server-study/tests.md` | Current test commands and fake-DB limits | Run relevant existing regression checks | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules | Confirm Study Web constraints | `READ` |
| `.agents/web-work/INDEX.md` | Study Web subcontext route | Select the relevant frontend guidance | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web source and workflow constraints | Validate the AD06 interaction | `READ` |
| `.agents/web-work/study/INDEX.md` | AD06 route/API and current Admin context | Route AD06 context | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Local browser verification and cleanup | Verify the retained AD06 form safely | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular source/test/dependency rules | Confirm Study Web layer and test conventions | `READ` |
| `apps/study-client/docs/list_screen.md` | AD06 row only | Confirm screen ID, name and route required by screen workflow | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #104 row only | Confirm endpoint ID and route | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | AD06 row only | Locate canonical AD06 package | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/` | Filename inventory only | Enumerate the required AD06 screen package files | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/00-overview.md` | Full file | Read expected screen scope and status | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/01-ui-elements.md` | Create controls and form states | Read create-form controls and expected states | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/02-events.md` | EV-10 create flow | Read create interaction and API event | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/03-data-flow.md` | Create-flow addendum | Trace create data flow | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/04-api-integration.md` | API #104 section | Read API #104 contract mapping | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/05-business-rules.md` | Create extension rules | Confirm allowed field values | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/06-navigation.md` | Create success navigation | Confirm success navigation behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/07-test-cases.md` | Create cases | Read acceptance cases for create success/failure | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/README.md` | Provenance and marker mapping | Check screenshot provenance and marker map | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-clean.png` | Visual inspection | Compare AD06 design reference to current screen | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/images/screen-numbered.png` | Visual inspection | Map numbered controls to the create event | `READ` |
| `apps/study-client/docs/dd_screens/AD-06-DanhSachKhoaHocQuanTri/code.html` | Create modal/action search | Compare reference create interaction | `CHECKED_BY_TOOL` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-06_danh-sach-khoa-hoc-quan-tri/AD-06.md` | Current source addendum | Read linked Stitch source for comparison | `READ` |
| `apps/study-server/app/api/v1.py` | API #104 route registration | Trace endpoint wiring | `READ` |
| `apps/study-server/app/main.py` | Application factory and router inclusion | Assemble rollback-only API verification without using browser access | `READ` |
| `apps/study-server/app/core/database.py` | Session factory and rollback behavior | Use the configured local DB in a rollback-only verification | `READ` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/view.py` | Create flow, DB side effects, response/error mapping | Confirm API failure and safe create semantics | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/query.py` | Insert and response projection | Confirm schema dependency | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_104_admin_courses_create/validate.py` | Optional category and zero-price rules | Check the submitted form is valid | `READ` |
| `apps/study-server/tests/modules/admin/api_104_admin_courses_create/test_admin_courses_create.py` | Create cases and DB expectations | Identify focused API regression coverage | `CHECKED_BY_TOOL` |
| `apps/study-server/alembic/versions/20261214_01_course_category.py` | Full migration | Apply the existing nullable relation safely | `READ_FROM_CONTEXT` |
| `apps/study-server/alembic/env.py` | Schema preflight and version-table schema | Verify migration target behavior | `READ_FROM_CONTEXT` |
| `apps/study-server/alembic.ini` | Alembic script configuration | Run the registered migration | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Create handler, error and success paths | Trace browser action to API | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Create modal and retained field values | Verify screenshot flow | `READ` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | API #104 request path/payload | Trace client request | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Existing create test | Confirm client success and failure behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/proxy.conf.json` | Local API proxy target | Confirm browser reaches Study Server | `READ` |
| `apps/study-client/package.json` | Test script names | Choose the focused Angular test command | `READ` |
| `apps/study-client/angular.json` | Test builder/options | Verify `--include` support for focused spec | `READ` |
| `apps/study-server/pyproject.toml` | Pytest command/dependencies | Choose the focused API test command | `READ` |
| Configured local DB `study2work.public` | Read-only schema, Alembic revision, and role checks | Verify exact migration target and preflight | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Áp dụng migration khóa học vào database Study local | Upgrade configured local schema to the existing Alembic head | Revision `20261214_01`; nullable `BIGINT courses.category_id`, FK and index present; prior course rows preserved |
| Tạo khóa học Lập trình C++ từ biểu mẫu AD06 | Submit the retained browser form once after migration | API success; one matching DRAFT course with price zero and null category appears in the list |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md`
    - carry_forward: Current task log selected itself; no historical facts carried from this entry.
  - path: `.agents/worklog/2026-12-13/s2w-admin-production-readiness.md`
    - carry_forward: Isolated QA database applied revision `20261214_01` and completed authenticated API/Chrome verification; no production DB was touched. Its migration proof is separate from the current local database, which was directly rechecked and lacks `courses.category_id`.
  - path: `.agents/worklog/2026-12-12/2026-12-12-fix-study-web-build-local.md`
    - carry_forward: Node is available from `/home/daovanhung/.local/opt/node-v22.23.4/bin`; earlier browser tool availability was blocked, so recheck current Chrome surface before relying on browser QA.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Admin can create the valid course in the retained AD06 form.
- Study FE scope: `screens=AD-06; APIs=#68,#73,#104`; route `/admin/courses`.
- Canonical contract/approved DD: API #104 validates an ACTIVE Mentor, accepts an optional category and decimal price 0, and returns a DRAFT course on success.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Áp dụng migration khóa học vào database Study local | `0% → 100%` | `alembic upgrade head` succeeded on configured local `127.0.0.1:5432 / study2work / public`; revision `20261214_01`, nullable BIGINT column, SET NULL FK and index verified; existing 2 course rows preserved. |
| Tạo khóa học Lập trình C++ từ biểu mẫu AD06 | `0% → 75%` | The real API route returned 201 for the same zero-price/nullable-category payload against local PostgreSQL in a rollback-only probe; API and Angular focused tests pass. Chrome could not attach, so the actual retained form and persisted list row remain unverified. |

## CURRENT_BEHAVIOR

- Source/config: API #104 inserts and projects `courses.category_id` even when the request has no category. Before migration the configured local DB `study2work.public` lacked the column/revision table; the additive migration is now applied and verified. API SQL errors map to HTTP 500, which AD06 displays as the generic message seen in the screenshot.
- Runnable tests: Existing API #104 and AD06 tests cover the create flow; focused rerun is pending.
- Runtime wiring: Study Web is on localhost:4200 and Study Server on 127.0.0.1:3003; the configured database role can create in the schema and alter the relevant tables.

## SOURCE_TRACE

```text
AD06 create form -> AD06ApiService -> Study API #104 -> INSERT courses.category_id -> local PostgreSQL rejects missing column -> API 500 / DESIGN_INTERNAL_ERROR -> AD06 retains form and shows generic create error
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Runtime database initially lagged the API schema | Before migration `courses.category_id` and `alembic_version` were absent; `20261214_01` adds the optional column/FK/index and now verifies as applied | `RESOLVED` | The missing-column API 500 is addressed on the local runtime database |
| AD06 catalog contract omits a field currently sent by the client | API #104 source accepts `category_id`; the list-endpoint row omits it; the current screenshot sends null | `DISCREPANCY` | Current source accepts null; no contract change was needed for this request |
| Historical Stitch header says AD06 is unwired | Its 2026-11-20 header is superseded by current-source addenda and checked-in Angular route/page/API caller | `DISCREPANCY` | Current source was used for this fix; the stale header is not runtime evidence |

## CHANGES

- Files changed: local PostgreSQL schema via existing migration; `.agents/server-study/database.md`; `.agents/server-study/modules/README.md`; worklog and active target tracker.
- CONTEXT_UPDATES: recorded local revision/schema verification and clarified API #104's optional category relation after revision `20261214_01`.
- Context pages changed: `.agents/server-study/database.md`; `.agents/server-study/modules/README.md`.
- Assumptions: Apply only to the configured local `study2work.public` DB and submit the already-filled form once.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Read-only local database schema and role preflight | Confirmed configured DB/schema, missing column and revision table; migration prerequisites and permissions are present | `VERIFIED` |
| `./.venv/bin/alembic upgrade head` from `apps/study-server/` | Applied revision `20261214_01` to local `study2work.public` | `PASS` |
| Read-only post-migration metadata query | Confirmed revision, nullable BIGINT column, `ON DELETE SET NULL` FK, index, and 2 pre-existing courses preserved | `PASS` |
| `curl http://127.0.0.1:3003/health/live` | HTTP 200, `environment=local` | `PASS` |
| Rollback-only API #104 `TestClient` probe against local PostgreSQL | HTTP 201 `DESIGN_RESOURCE_CREATED`, DRAFT, price `0.00`, null category, Mentor 6; transaction rolled back and title count remained 0. ID 3 sequence value was consumed, so a later insert may skip to ID 4. Auth guard was stubbed only in this local probe. | `PASS_ROLLBACK_ONLY` |
| Focused Study Server API #104 pytest | 6 passed; upstream Starlette/httpx deprecation warning | `PASS_WITH_WARNING` |
| Focused AD06 Angular spec | 10 passed | `PASS` |
| CUA attach to existing Chrome tab | Rejected with `Browser attachment requires a network policy`; retry requires an updated Codex desktop app | `BLOCKED_BROWSER` |
| `git diff --check` | No whitespace errors | `PASS` |
| `node scripts/validate-agent-context.mjs` | Exit 1 from existing repository-wide baseline issues: missing db-admin context/source entries, target-tracker consistency diagnostics and stale scope registrations; no diagnostic references this worklog. The reported target-tracker diagnostic count is 365, lower than the previously recorded 388. | `BASELINE_INVALID` |

## HANDOFF

- Remaining blockers: Chrome attachment failed due desktop network policy, so the retained form was not submitted and the persistent AD06 list refresh was not browser-verified. The local schema is ready and the user can retry the retained form once.
- Next owner/action: update/enable the Codex desktop browser attachment to complete the UI smoke; no course row was persisted by the rollback-only API probe.
