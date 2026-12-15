---
task_id: "YYYY-MM-DD-short-name"
date: "YYYY-MM-DD"
primary_task_type: "coding | fix | docs | test | review"
secondary_task_types: []
project_scopes: []
cross_scope_dependencies: []
status: "PLANNED | IN_PROGRESS | VERIFIED | PARTIAL | BLOCKED"
---

# Worklog: <task title>

## READ_PLAN

Declare each exact path, section/query and task reason before reading/searching.
Track `PLANNED`, `READ`, `READ_FROM_CONTEXT`, `CHECKED_BY_TOOL` or `SKIPPED`.

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `<path>` | `<section or bounded query>` | `<task-specific reason>` | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| `<target>` | `<one independently verifiable action>` | `<observable evidence>` |

## PRIOR_WORKLOG_REVIEW

- primary_task_type:
- selector_command:
- prior_worklogs_reviewed:
  - path:
    - carry_forward:
- shortage: `none | <number missing>`

## EXPECTED_BEHAVIOR

- Requirement:
- Canonical contract/approved DD:

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| `<target>` | `0% → 0%` | `<initial or verified progress evidence>` |

## CURRENT_BEHAVIOR

- Source/config:
- Runnable tests:
- Runtime wiring:

## SOURCE_TRACE

```text
caller -> callee -> DB/external side effect -> response -> tests
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| | | | |

## CHANGES

- Files changed:
- CONTEXT_UPDATES:
- Context pages changed:
- Assumptions:
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| | | |

## HANDOFF

- Remaining blockers:
- Next owner/action:
