---
task_id: "2026-12-16-install-academic-prose"
date: "2026-12-16"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: [server-work, web-work, mobile-work, server-study, server-ai]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Cài Academic Prose vào Study2Work

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Root instructions supplied with the request | Apply repository workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Load flow, read-set, worklog, target and registry rules | Required router bootstrap | `READ` |
| `.agents/context-map.md` | Scope tree and shared context routing | Confirm project skill registry route | `READ` |
| `.agents/target.md` | Full active three-column tracker | Preserve user targets before adding/removing task row | `READ` |
| `.agents/target.md` | Recheck after concurrent rows 12–14 appeared | Preserve newly added user targets and move this task's temporary row to a unique ID | `READ` |
| `.agents/target.md` | Recheck after user renumbered concurrent Sowi rows to 15–17 | Preserve latest target changes and move this task row above current IDs | `READ` |
| `.agents/worklog/README.md` | Read-set, selector and target rules | Follow required docs preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections and status fields | Keep task evidence in canonical format | `READ` |
| `scripts/select-worklogs.mjs` | CLI/options and selection behavior | Select same-type docs worklogs | `READ` |
| `.agents/worklog/2026-12-16/full-context-work-study.md` | Handoff scope, worktree preservation and status limits | Carry forward current Study2Work worktree context | `READ` |
| `.agents/worklog/2026-12-16/install-academic-prose.md` | Current classification and read plan; selector included this task log | Audit selector behavior without treating self as prior work | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-16/ttnn-study2work-report.md` | Header, prior-worklog review, and task-scope summary | Review the third selected same-type log | `READ` |
| `.agents/skills/INDEX.md` | Existing skill table and boundary rules | Add the new skill using project convention | `READ` |
| `.agents/context-manifest.json` | `skillsIndex`, current `skills` entries and current worktree diff | Additive registration while preserving concurrent entries | `READ` |
| `.agents/skills/academic-prose` | Exact destination existence check | Avoid overwriting an existing skill | `CHECKED_BY_TOOL` |
| `/home/daovanhung/.codex/skills/.system/skill-installer/SKILL.md` | GitHub install options and destination behavior | Use supported installer with project destination | `READ_FROM_CONTEXT` |
| `/home/daovanhung/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py` | `--path`, `--ref`, `--name`, `--dest`, copy/validation behavior | Install the pinned repository root safely | `READ_FROM_CONTEXT` |
| `scripts/generate-agent-context-map.mjs` | Skill references, outputs and check mode | Regenerate and check maps after registry update | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | Skill registration/resource checks | Verify registry after installation and compare baseline | `CHECKED_BY_TOOL` |
| `https://github.com/mxuanvan02/academic-prose/tree/2efd04d2db4bf6b70523dfb81115f3f1d3a8eabe` | Pinned root tree, version and license | Confirm upstream revision to install | `CHECKED_BY_TOOL` |
| `https://raw.githubusercontent.com/mxuanvan02/academic-prose/2efd04d2db4bf6b70523dfb81115f3f1d3a8eabe/SKILL.md` | Front matter, purpose and exclusions | Verify skill routing contract | `READ_FROM_CONTEXT` |
| `https://raw.githubusercontent.com/mxuanvan02/academic-prose/2efd04d2db4bf6b70523dfb81115f3f1d3a8eabe/README.md` | Installation and repository layout | Confirm complete payload expectations | `READ_FROM_CONTEXT` |
| `https://raw.githubusercontent.com/mxuanvan02/academic-prose/2efd04d2db4bf6b70523dfb81115f3f1d3a8eabe/requirements.txt` | Declared Python dependencies | Record runtime setup boundary | `READ_FROM_CONTEXT` |
| `https://raw.githubusercontent.com/mxuanvan02/academic-prose/2efd04d2db4bf6b70523dfb81115f3f1d3a8eabe/LICENSE` | MIT terms | Preserve license with vendored files | `READ_FROM_CONTEXT` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Academic Prose skill installation | Install and register the pinned skill in Study2Work | Complete package present, registry links valid, maps current, existing user work preserved |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type docs --limit 3`
- selection: `available: 313`, `selected: 3`, `status: READY`; no shortage.
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/full-context-work-study.md`
    - carry_forward: Work + Study context is map-routed; preserve current app changes and avoid treating architecture/deployment snapshots as fresh runtime evidence.
  - path: `.agents/worklog/2026-12-16/install-academic-prose.md`
    - carry_forward: Selector included the current task log; its classification, READ_PLAN and target plan are the current audit state.
  - path: `.agents/worklog/2026-12-16/ttnn-study2work-report.md`
    - carry_forward: The active worktree contains ongoing Sowi/AI Server work and user-owned target rows 10/11; keep those changes untouched.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Install Academic Prose as a project-local skill in Study2Work.
- Canonical contract/approved DD: Root `.agents/skills/INDEX.md` and `context-manifest.json` are the project skill registry; the skill installer must target `.agents/skills`, not global `~/.codex/skills`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Academic Prose skill installation | `0% → removed` | Installer copied the pinned 3.26.0 package (129 files); required assets exist, manifest JSON parses, generated maps pass, and validator reports no new skill/resource errors. Evidence recorded before removing only task row 18. |

## CURRENT_BEHAVIOR

- Source/config: Upstream `main` resolves to `2efd04d2db4bf6b70523dfb81115f3f1d3a8eabe` and `SKILL.md` declares version `3.26.0`, MIT. The installer placed 129 files under `.agents/skills/academic-prose`; the manifest uses schema v6. Existing uncommitted Code Runner and Sowi changes remain in the worktree.
- Runnable tests: Not run; not requested. The upstream `requirements.txt` is retained; `defusedxml` and `python-docx` are absent from the default Python interpreter and were not installed into an application environment.
- Runtime wiring: Project-local skill routing only; no application runtime dependency is in scope.

## SOURCE_TRACE

```text
GitHub skill root -> .agents/skills/academic-prose -> skill index + context manifest -> generated map/registry validation
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Validator baseline | Final full validation reports 83 orphan skill-resource, 7 stale-scope and 5 target-sequence findings. `--skip-drift` reports 83 orphan resources and 5 target findings. | `AGENT_CONTEXT_INVALID` pre-existing | No new skill registration/resource findings; preserve unrelated baseline errors |
| Python helper dependencies | Default `python3` cannot import `defusedxml` or `docx` | `DECLARED_NOT_RUNNABLE` | Keep upstream `requirements.txt`; do not alter application dependency environments |
| Active target tracker changed during task | Rows 12–14 appeared, then were renumbered to 15–17 while this task was active. This task's temporary row was moved to 18 and removed after evidence. | `CONCURRENT_CHANGE_PRESERVED` | Existing user rows and progress remain intact; five sequence findings persist in the validator baseline |

## CHANGES

- Files changed: `.agents/skills/academic-prose/` (129-file upstream payload), `.agents/skills/INDEX.md`, `.agents/context-manifest.json`, this worklog; temporary target row 18 was removed after completion.
- CONTEXT_UPDATES: Registered `academic-prose` with a project-local entrypoint, five active app scope references, academic-purpose triggers, excluded tasks and the complete resource root.
- Context pages changed: Generated maps were regenerated and pass the freshness check; no app source changed.
- Assumptions: Install the entire upstream skill root at a pinned commit; preserve app dependencies and all unrelated worktree changes.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `deno run --allow-read scripts/select-worklogs.mjs --type docs --limit 3` | 313 docs logs available; selected the current context handoff, this task log and the TTNN report; no shortage | `VERIFIED` |
| `python3 /home/daovanhung/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py --repo mxuanvan02/academic-prose --path . --ref 2efd04d2db4bf6b70523dfb81115f3f1d3a8eabe --name academic-prose --dest .agents/skills --method download` | Installed `academic-prose` to `.agents/skills/academic-prose` | `VERIFIED` |
| Required payload and registry path check | All 129 files present, including entry, interface metadata, license, requirements and resource directories | `VERIFIED` |
| `python3 -m json.tool .agents/context-manifest.json > /dev/null` | Context manifest parses | `VERIFIED` |
| `deno run --allow-read --allow-write scripts/generate-agent-context-map.mjs --write` | Regenerated all 9 scope/root maps | `VERIFIED` |
| `deno run --allow-read scripts/generate-agent-context-map.mjs --check` | `CONTEXT_MAPS_OK (9 maps)` | `VERIFIED` |
| `deno run --allow-read --allow-run --allow-env scripts/validate-agent-context.mjs --skip-drift` | `AGENT_CONTEXT_INVALID`: 83 orphan skill resources and 5 target-sequence findings; no new skill diagnostics | `BASELINE` |
| `deno run --allow-read --allow-run --allow-env scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID`: 83 orphan skill resources, 7 stale scopes and 5 target-sequence findings; no new skill/resource errors | `BASELINE` |
| `git diff --check -- .agents/skills/INDEX.md .agents/context-manifest.json .agents/target.md` | No whitespace errors | `VERIFIED` |
| Application and upstream skill tests | Not run; user requested installation, not test execution | `NOT_RUN` |

## HANDOFF

- Remaining blockers: The project validator remains invalid on pre-existing orphan skill resources, stale scope snapshots and target numbering. Python helper dependencies remain declared but uninstalled.
- Next owner/action: The project-local skill is available through the registry for academic-purpose requests.
