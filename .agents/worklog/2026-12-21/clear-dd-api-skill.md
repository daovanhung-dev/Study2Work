---
task_id: "2026-12-21-clear-dd-api-skill"
date: "2026-12-21"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["server-study", "server-work", "server-ai", "web-work"]
cross_scope_dependencies: ["web-api-dd"]
status: "VERIFIED"
---

# Worklog: Create clear-dd-api skill

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Load flow, read-set, worklog and skill-routing rules | Follow the repo-required workflow before implementation | `READ` |
| `.agents/context-map.md` | API DD scope tree and shared skill routing | Confirm cross-scope ownership and generated routes | `READ` |
| `.agents/target.md` | Entire three-column tracker | Record this task's leaf targets without disturbing active work | `READ` |
| `.agents/worklog/README.md` | Worklog lifecycle, read-set and target rules | Follow worklog requirements | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections and status values | Keep this audit log canonical | `READ` |
| `scripts/select-worklogs.mjs` | Selector implementation/CLI | Run same-type docs preflight after this log exists | `CHECKED_BY_TOOL` |
| `.agents/skills/INDEX.md` | Skill table and boundary rules | Register the new skill and distinguish it from createDD-markdown | `READ` |
| `.agents/context-manifest.json` | `skills.createDD-markdown`, API-DD route skillRefs, scopeRefs | Add the new skill and generated scope routes | `READ` |
| `.agents/project/INDEX.md` | Ownership/boundary and workflow routing | Confirm the shared API DD integration points | `READ` |
| `.agents/project/workflows.md` | `Docs/DD` route and validator baseline | Preserve current DD deliverable workflow boundaries | `READ` |
| `.agents/server-study/MAP.md` | API Detail Design route | Register Study API cleanup without loading feature leaves | `READ` |
| `.agents/server-work/MAP.md` | API Detail Design route | Register Work API cleanup without loading feature leaves | `READ` |
| `.agents/server-ai/MAP.md` | API Detail Design route | Register AI API cleanup without loading feature leaves | `READ` |
| `.agents/web-work/MAP.md` | Study/Work API DD routes | Register Web API cleanup at its owning route | `READ` |
| `.agents/web-work/study/MAP.md` | Web/API Detail Design route | Confirm Study Web API DD routing | `READ` |
| `.agents/web-work/work-web/MAP.md` | Web/API Detail Design route | Confirm Work Web API DD routing | `READ` |
| `.agents/server-study/workflows/README.md` | Study API DD deliverable rule | Confirm Markdown is the canonical Study DD format | `READ` |
| `.agents/server-work/workflows/README.md` | API DD route/workflow section | Confirm Work API DD format and path | `READ` |
| `.agents/server-ai/workflows/README.md` | API DD route/workflow section | Confirm AI API DD format and path | `READ` |
| `.agents/web-work/dependencies.md` | API DD dependency/ownership section | Confirm Web API DD owner and linked backend contracts | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API identifiers used by representative tests | Select existing source-backed test fixtures | `READ` |
| `apps/study-server/app/api/v1.py` | `POST /api/v1/auth/register` route registration and dependency | Trace API #001 current behavior during the real dry-run | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/models.py` | `RegisterRequest` fields and schema | Verify current request shape | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/validate.py` | Request normalization and validation branches | Verify current request errors | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/view.py` | `create_user` flow, persistence and responses | Trace side effects and response branches | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/query.py` | `CHECK_DUPLICATE`, `INSERT_USER` | Verify read/write mapping | `READ` |
| `apps/study-server/app/core/security/password.py` | Password hashing helper invoked by the route | Verify security side effect | `READ` |
| `apps/study-server/app/core/responses.py` | Success/error envelope builders used by the route | Verify status/code/body shape | `READ` |
| `apps/study-server/app/utils/validate.py` | Shared email normalization helper | Trace validation dependency | `READ` |
| `apps/study-server/tests/modules/guest/api_01_auth_register/test_register.py` | Focused test cases | Corroborate branches; do not run tests | `READ` |
| `.agents/server-work/apis/foundation.md` | Work API routes and authentication boundary | Confirm cross-scope test source layout | `READ_FROM_CONTEXT` |
| `.agents/skills/create_dd_api/docs/dd/createDD_MARKDOWN_SKILL.md` | Shared API DD source precedence, evidence and template rules | Avoid conflict with existing API authoring skill | `READ` |
| `docs/tasks/task.md` | Entire task examples | Use cleanup examples as reference, not as API-specific rules | `READ` |
| `docs/outputs/study/api/01_auth_register.xlsx` | Sheet order and Request/Response/history content | Compare workbook with canonical Markdown during dry-run | `READ` |
| `docs/` | `rg --files docs` fallback used by nested Codex dry-run to resolve the workbook pairing | Record read-only target discovery performed during skill smoke test | `CHECKED_BY_TOOL` |
| `apps/study-server/docs/dd/01_auth_register/` | All sheets for API 001 | Identify the canonical Markdown source for paired Markdown/XLSX dry-run | `READ` |
| `apps/study-server/docs/dd/07_courses_search/` | Request, Response and Data Mapping | Additional read/search fixture; unnecessary after the paired safety case passed | `SKIPPED` |
| `apps/study-server/docs/dd/14_users_me_profile/` | Request, Response and Data Mapping | Additional update fixture; unnecessary after the paired safety case passed | `SKIPPED` |
| `apps/study-server/docs/dd/100_admin_discussions_delete/` | Request, Response and Data Mapping | Additional delete fixture; unnecessary after the paired safety case passed | `SKIPPED` |
| `apps/study-server/docs/dd/03_auth_login/` | Overview, Response and Error | Additional auth fixture; unnecessary after the paired safety case passed | `SKIPPED` |
| `apps/study-server/docs/dd/31_attempts_submit/` | Response, Error and Data Mapping | Additional multi-response fixture; unnecessary after the paired safety case passed | `SKIPPED` |
| `apps/study-server/docs/dd/88_admin_quizzes_create/` | Data Mapping and DB detail sheets | Additional multi-table fixture; unnecessary after the paired safety case passed | `SKIPPED` |
| `apps/work-server/docs/dd/updateBusinessJob_PUT_businesses_me_jobs_jobId/` | All sheets for the Work API | Additional cross-scope fixture; routing was verified without a second model run | `SKIPPED` |
| `.agents/worklog/2026-12-21/commit-all-remaining-worktree.md` | Summary, safety decisions and handoff | Carry forward batch worktree handling | `READ` |
| `.agents/worklog/2026-12-21/improve-study-api-request-response-examples.md` | Summary, source trace and handoff | Carry forward API #016/#017 status and recent workbook-only edits | `READ` |
| `.agents/worklog/2026-12-20/export-study-dd-to-excel.md` | Summary, decisions, handoff | Carry forward Markdown/XLSX relationship and temporary exporter evidence | `READ` |
| `/home/daovh/.codex/plugins/cache/openai-primary-runtime/spreadsheets/26.1119.11507/skills/spreadsheets/SKILL.md` | Workbook load/export, preservation and verification sections | Follow the supported workflow for paired fixtures | `READ_FROM_CONTEXT` |
| `/home/daovh/.codex/skills/.system/skill-creator/SKILL.md` | Anatomy, initializer, naming and validation sections | Use supported skill structure and initializer | `READ_FROM_CONTEXT` |
| `/home/daovh/.codex/skills/.system/skill-creator/scripts/init_skill.py` | CLI/help interface | Initialize the skill and UI metadata | `CHECKED_BY_TOOL` |
| `/home/daovh/.codex/skills/.system/skill-creator/scripts/quick_validate.py` | Name and frontmatter checks | Validate the completed skill | `READ_FROM_CONTEXT` |
| `/tmp/clear-dd-api-skill-init.u4YFOr/clear-dd-api/SKILL.md` | Initializer scaffold | Copy scaffold to the existing empty project skill directory, then replace TODOs | `CHECKED_BY_TOOL` |
| `/tmp/clear-dd-api-skill-init.u4YFOr/clear-dd-api/agents/openai.yaml` | Initializer interface metadata | Copy generated UI metadata to the project skill | `CHECKED_BY_TOOL` |
| `scripts/generate-agent-context-map.mjs` | CLI options and write/check behavior | Regenerate generated maps after manifest changes | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | Baseline and final context validation | Compare pre-existing and task-introduced findings | `CHECKED_BY_TOOL` |
| `/tmp/clear-dd-api-context-baseline.txt` | Complete pre-edit validator findings, grouped by identity/category | Compare final findings against the captured baseline | `CHECKED_BY_TOOL` |
| `.agents/skills/clear-dd-api/SKILL.md` | Full entrypoint | Review initialized skill and verify task coverage | `READ` |
| `.agents/skills/clear-dd-api/` | Filename inventory only | Check why the Skill Creator initializer reports an existing directory; protect any pre-existing files | `CHECKED_BY_TOOL` |
| `.agents/skills/clear-dd-api/agents/openai.yaml` | Interface metadata | Verify display name, prompt and official invocation | `READ` |
| `.agents/skills/clear-dd-api/references/cleanup-rules.md` | General and sheet-specific cleanup rules | Document semantic pruning without API-specific hard-coding | `READ` |
| `.agents/skills/clear-dd-api/references/source-tracing.md` | Evidence tracing, response coverage, DB mapping | Document source-backed analysis and conflict handling | `READ` |
| `.agents/skills/clear-dd-api/references/formats-and-safety.md` | Markdown/XLSX, selection, batch, recovery and report | Specify format sync and safe execution behavior | `READ` |
| `git status --short --branch` | Initial worktree state | Preserve pre-existing user changes | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Create clear-dd-api skill | Create the reusable skill entrypoint, supporting references and UI metadata; register its scope boundary | Skill Creator validator passes; INDEX and generated scope routes register existing API DD cleanup; no application/DD source changes |
| Verify clear-dd-api behavior | Run one read-only dry-run on the paired Study API #001 DD and statically verify safety/report rules | Actual Codex skill run returns `SKIPPED` on substantive pair drift, traces source without running tests, and leaves both DD files unchanged; static assertions cover selection, rollback, status and references |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-21/commit-all-remaining-worktree.md`
    - carry_forward: `Recent Study API workbook and Study screen DD changes were committed in separate groups; only user-provided docs/tasks/task.md and this worklog are currently untracked.`
  - path: `.agents/worklog/2026-12-21/improve-study-api-request-response-examples.md`
    - carry_forward: `101 workbook Request/Response sheets were updated while Markdown stayed unchanged; API #016/#017 are NOT_FOUND. Treat the current Markdown/XLSX drift as a discrepancy and do not drop workbook-only content silently.`
  - path: `.agents/worklog/2026-12-20/export-study-dd-to-excel.md`
    - carry_forward: `Study API workbooks were exported from Markdown with a temporary artifact-tool script; no tracked converter is recorded.`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Create and test a reusable API DD cleanup skill. Do not perform broad cleanup of repository DDs during skill creation.
- Canonical contract/approved DD: `.agents/skills/INDEX.md`, `.agents/context-manifest.json`, scope maps and user-provided `docs/tasks/task.md`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Tạo và đăng ký skill clear-dd-api | `0% → 100%` | Skill Creator validator passes; INDEX, manifest and generated route maps register the skill; no app/DD source was changed. |
| Kiểm thử skill bằng dry-run read-only | `0% → 100%` | Actual Codex read-only dry-run on API #001 detected substantive pair drift and returned `SKIPPED`; no DD file changed. Static route/reference/safety assertions and `git diff --check` passed. |

## CURRENT_BEHAVIOR

- Source/config: Existing API authoring skill and scope routes are registered. Study has Markdown DD as canonical; workbook #001 contains substantive Request/Response/history content absent from Markdown. AI server has no DD API folders in this checkout.
- Runnable tests: Skill Creator validator passes. Context validator still exits 1 with 104 categorized findings: 83 `ORPHAN_SKILL_RESOURCE`, 14 missing Study DD artifacts and 7 `CONTEXT_STALE`; it reports no new finding identities. The 4 baseline target-tracker findings are resolved by leaving a valid empty three-column table. Baseline text is captured at `/tmp/clear-dd-api-context-baseline.txt`.
- Runtime wiring: Skill metadata and generated context maps only; no application runtime changes.

## SOURCE_TRACE

```text
API #001 -> .agents/server-study/apis/declared-routes.md -> app/api/v1.py
-> api_01_auth_register models/validate/view/query and password/response helpers
-> paired Markdown/XLSX comparison -> dry-run report
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Study API #001 has substantive content in workbook Request/Response/history absent from canonical Markdown | Read-only `$clear-dd-api` dry-run compared all eight matching sheets; Markdown history has `1.0` absent from workbook, workbook Request has example/auth header absent from Markdown, and workbook Response has success envelope/profile/example absent from Markdown | `DISCREPANCY` / `SKIPPED` | Regenerating XLSX from Markdown would discard meaningful workbook content; pair requires reconciliation before cleanup or export |
| API #001 runtime behavior exceeds current Markdown Request/Response coverage | Route source and focused tests were inspected. Current validation rules include normalized email, nonblank password and 1–150 character name; source exposes 201/409/422/500 branches | `SOURCE_BACKED` | Recorded as a coverage gap in dry-run output only; no DD content was changed |
| AI server DD files | `.agents/server-ai/MAP.md` and registry show route support; the checkout has no AI DD API folders | `NOT_FOUND` | Skill route is registered for future user-selected targets; no AI DD fixture could be exercised |

## CHANGES

- Files changed: `.agents/skills/clear-dd-api/SKILL.md`, `agents/openai.yaml`, three references, `.agents/skills/INDEX.md`, `.agents/context-manifest.json`, generated scope MAPs, `.agents/target.md` (valid empty tracker after target completion), and this worklog.
- CONTEXT_UPDATES: Added `clear-dd-api` with API DD cleanup triggers, `docs-dd` workflow and cleanup references; added exact cleanup routes to Study/Work/AI server and Study/Work Web context.
- Context pages changed: `.agents/context-map.md`, `.agents/server-study/MAP.md`, `.agents/server-work/MAP.md`, `.agents/server-ai/MAP.md`, `.agents/web-work/MAP.md`, `.agents/web-work/study/MAP.md`, `.agents/web-work/work-web/MAP.md` (generated from manifest).
- Assumptions: Official skill ID uses hyphen-case and invocation is `$clear-dd-api`; Codex does not provide a custom `/clear_dd_api` command. For Study pairs, Markdown is canonical and XLSX export is part of the same cleanup operation when the pair is reconciled. API ID/name discovery is constrained to the selected scope's DD root and paired export location.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `python3 /home/daovh/.codex/skills/.system/skill-creator/scripts/init_skill.py clear-dd-api --path .agents/skills --resources references --interface ...` | Refused because target directory already existed and was empty; initialized a temporary skeleton, then copied scaffold files without overwriting pre-existing content | `PASS` |
| `uv run --with pyyaml python /home/daovh/.codex/skills/.system/skill-creator/scripts/quick_validate.py .agents/skills/clear-dd-api` | `Skill is valid!` | `PASS` |
| `node scripts/generate-agent-context-map.mjs --write` | Regenerated context map and all scope maps from manifest | `PASS` |
| `node scripts/validate-agent-context.mjs` | Exit 1; 104 findings remain (83 orphan resources, 14 missing Study artifacts, 7 stale scopes), no new identities; 4 baseline target-tracker findings resolved | `BASELINE_INVALID` |
| `codex exec --ephemeral --sandbox read-only ... 'Use $clear-dd-api ... 01_auth_register --dry-run'` | Skill discovered and ran. Returned `SKIPPED` for substantive Markdown/XLSX drift; source traced; tests/export not run; files changed: none | `PASS` |
| Static skill/route assertion script | Entry, references, all server/Web scope refs, bounded ID/name discovery, format/safety/report rules and absence of API-specific identifiers passed | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |

## HANDOFF

- Remaining blockers: The pre-existing context validator baseline remains invalid; the Study #001 pair needs independent reconciliation before a cleanup run can proceed. This task did not edit the pair.
- Next owner/action: Invoke `$clear-dd-api <existing API DD target>`; for a paired Study DD, resolve the documented Markdown/workbook drift before export.
