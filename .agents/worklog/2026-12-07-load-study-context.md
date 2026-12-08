# Load study project context

primary_task_type: docs
secondary_task_types:
  - none
project_scopes:
  - web-work
  - server-study
cross_scope_dependencies:
  - Study client/server boundary, to be identified from the context map

## READ_PLAN
- `.agents/AGENTS.md` — required agent routing and context loading rules.
- `.agents/context-map.md` — identify Study page graph and scope boundaries.
- `.agents/context-manifest.json` — resolve registered Study contexts and workflows.
- `.agents/project/agent-control.md` — required target/worklog process.
- `.agents/target.md` — inspect and update task leaf target.
- `.agents/worklog/README.md` — required worklog structure and selection process.
- `.agents/worklog/TEMPLATE.md` — required worklog fields.
- `scripts/select-worklogs.mjs` — select prior worklogs for docs task.

## LEAF_TARGET_PLAN
- Load Study context pages — record the verified Study context paths and contracts needed for future work.

## PRIOR_WORKLOG_REVIEW
Pending selector run.
