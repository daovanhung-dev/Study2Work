---
task_id: "2026-12-15-fix-mentor-course-load"
date: "2026-12-15"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["server-study"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Sửa lỗi tải khóa học trong Mentor

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied router and fix workflow | Required task classification and project routing | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Bootstrap, read-set, target and worklog rules | Required project router | `READ` |
| `.agents/context-map.md` | Canonical read flow and server-study route | Select the scoped context | `READ` |
| `.agents/context-manifest.json` | `server-study` workflows and worklog preflight | Verify registered workflow/context wiring | `READ` |
| `.agents/project/agent-control.md` | Silent work, leaf targets, read-set, source preservation | Apply task controls | `READ` |
| `.agents/target.md` | Active target table | Register and later close leaf targets | `READ` |
| `.agents/worklog/README.md` | Preflight and read-set requirements | Follow fix worklog contract | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Structure this task record | `READ` |
| `scripts/select-worklogs.mjs` | Exact-type selector behavior | Required fix preflight | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md` | `PRIOR_WORKLOG_REVIEW`, source scope and verification notes | Selected same-type worklog carry-forward | `READ` |
| `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md` | `PRIOR_WORKLOG_REVIEW`, Mentor source/test status | Selected same-type worklog carry-forward | `READ` |
| `.agents/worklog/2026-12-15/fix-npm-start.md` | `PRIOR_WORKLOG_REVIEW`, runtime and current worktree notes | Selected same-type worklog carry-forward | `READ` |
| `.agents/server-study/AGENTS.md` | Fix workflow and current API/status context | Apply Study Server conventions | `READ` |
| `.agents/server-study/INDEX.md` | Task page routing | Find API #46 and test/database pages | `READ` |
| `.agents/server-study/workflows/README.md` | Coding/fix steps and verification order | Follow scoped implementation workflow | `READ` |
| `.agents/server-study/modules/README.md` | API #46 and API #77 behavior | Verify Mentor and soft-delete semantics | `READ` |
| `.agents/server-study/database.md` | API #77 tombstone contract and current local migration evidence | Verify deleted-course representation | `READ` |
| `.agents/server-study/tests.md` | Current test boundary and focused suite status | Select focused verification | `READ` |
| `apps/study-server/app/api/v1.py` | Mentor #46 route and injected dependencies | Trace route to caller | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/query.py` | Count/list SQL predicates | Implement tombstone exclusion consistently | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/view.py` | Handler mapping/error path | Confirm unsupported status causes current failure | `READ` |
| `apps/study-server/app/modules/mentor/api_46_mentor_courses/validate.py` | Supported Course statuses | Confirm response status allowlist | `READ` |
| `apps/study-server/app/modules/admin/api_77_admin_course_delete/query.py` | Soft-delete SQL marker | Confirm `DELETED` semantics | `READ` |
| `apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` | Query predicates and status/mapping cases | Add regression coverage | `READ` |
| `apps/study-client/src/app/features/mentor/ME01/data-access/me01-dashboard.service.ts` | API #46 preview call | Trace dashboard caller and empty-page behavior | `READ` |
| `apps/study-client/src/app/features/mentor/ME02/data-access/me02-courses.service.ts` | API #46 list call | Trace courses page caller | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Loại khóa học đã xóa khỏi danh sách Mentor | Exclude `DELETED` rows from API #46 count and page queries | Regression coverage proves mixed lists omit tombstones and count/pagination agree |
| Xác minh API #46 sau khi lọc khóa học đã xóa | Run focused API #46 tests | Focused suite passes, including deleted-only owner returning an empty success page |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md`
    - carry_forward: Mentor workspace routing belongs to Study Web, but this failure is the shared API #46 response path; keep this fix server-scoped.
  - path: `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md`
    - carry_forward: Mentor screens use per-screen API callers; verify current source and avoid unrelated screen/UI changes.
  - path: `.agents/worklog/2026-12-15/fix-npm-start.md`
    - carry_forward: Local Study Web dev server may be running; do not disturb it for the server-side fix.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Mentor dashboard and course list load successfully even when the owner has soft-deleted courses.
- Canonical contract/approved plan: API #77 marks a deleted Course with `status='DELETED'`; Mentor Course responses support only `DRAFT`, `PENDING_REVIEW`, `REJECTED` and `PUBLISHED`. API #46 must omit tombstones from both its page and total.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Loại khóa học đã xóa khỏi danh sách Mentor | `new → 100%` | Count/list SQL variants exclude tombstones; focused tests verify all four query predicates and the empty-success response. |
| Xác minh API #46 sau khi lọc khóa học đã xóa | `new → 100%` | Focused API #46 suite passes 32 tests; full Study Server suite passes 1,710 tests. |

## CURRENT_BEHAVIOR

- Source/config: API #46 count/page SQL now excludes rows with `status='DELETED'` in all filtered/unfiltered query variants, keeping totals aligned. API #77 soft-deletes by setting `courses.status='DELETED'`.
- Runnable tests: API #46 focused suite passes 32 tests; the full Study Server suite passes 1,710 tests. Tests cover tombstone SQL predicates and empty-success mapping.
- Runtime wiring: Mentor ME-01 dashboard and ME-02 course list both call API #46. Read-only queries against the configured local database now return visible total 0 and zero rows for the screenshot Mentor, whose only course is soft-deleted.

## SOURCE_TRACE

```text
ME-01 dashboard / ME-02 course list -> GET /api/v1/mentor/courses (#46) -> count/list SQL includes DELETED -> map_course succeeds -> status allowlist rejects DELETED -> generic 500 response
API #77 -> UPDATE courses.status='DELETED' -> tombstone must be hidden by read lists
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #46 did not hide #77 tombstones | Initial SQL returned `DELETED`; handler status allowlist excludes it; local data reproduced the owner/status shape | `RESOLVED` | Count/page SQL now omit tombstones, so both Mentor screens receive an empty success page |

## CHANGES

- Files changed: `apps/study-server/app/modules/mentor/api_46_mentor_courses/query.py`, `apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py`, `.agents/server-study/modules/README.md`, `.agents/server-study/tests.md`, this worklog, `.agents/target.md`.
- CONTEXT_UPDATES: API #46 module routing description and test evidence now document tombstone exclusion and empty-page behavior.
- Context pages changed: `.agents/server-study/modules/README.md`, `.agents/server-study/tests.md`.
- Assumptions: Deleted courses are excluded from all Mentor list/count variants; other unsupported statuses remain integrity errors.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Read-only local DB query using current Study Server settings | Visible total 0 and zero rows for Mentor ID 10 after the SQL change | `PASS` |
| `apps/study-server/.venv/bin/python -m pytest -q apps/study-server/tests/modules/mentor/api_46_mentor_courses/test_mentor_courses.py` | 32 passed; one upstream Starlette/httpx deprecation warning | `PASS` |
| `apps/study-server/.venv/bin/python -m pytest -q apps/study-server/tests` | 1,710 passed; one upstream Starlette/httpx deprecation warning | `PASS` |
| Import `app.main` with Study Server source on `PYTHONPATH` | Composition root imported successfully | `PASS` |
| Ruff on changed Python files with `UP032` ignored | All remaining checks pass; unignored `UP032` findings also occur on unchanged `HEAD` SQL source | `PASS_WITH_BASELINE_RULE_EXCLUDED` |
| `git diff --check` | No whitespace errors | `PASS` |
| `node scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID` for missing DB Admin scope/contracts, orphaned skill resources, and concurrent active target rows numbered 3–5; no Study Server context findings reported in the captured prefix | `BASELINE_FAILURE` |

## HANDOFF

- Remaining blockers: repository-wide agent-context validation remains invalid for unrelated missing DB Admin scope/contracts, orphaned skill resources, and target numbering in the concurrent active task. Ruff reports pre-existing `UP032` findings in the SQL module when that rule is not excluded.
- Target tracker: this task's completed target rows are absent; `.agents/target.md` now contains unrelated active rows 3–5, which were preserved.
- Next owner/action: none.
