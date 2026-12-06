---
task_id: "2026-12-01-prepare-web-review-context"
date: "2026-12-01"
primary_task_type: "review"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Nạp context web-work để chuẩn bị review code

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router task classification, read-set and web-work routing (supplied in task context) | Establish review type, scope and mandatory repository workflow without reopening the supplied file | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, global context graph, review skill reference, read-set and worklog rules | Bootstrap required global routing and task controls | `READ` |
| `.agents/context-map.md` | Canonical load flow and `web-work` scope/subcontext graph | Identify the registered Web context pages and boundaries before choosing detailed context | `READ` |
| `.agents/context-manifest.json` | `web-work`, its `work-web` and `study-web` subcontexts, and their skill/workflow refs | Verify machine-readable wiring for Web review context | `READ` |
| `.agents/project/agent-control.md` | Target tracking, read-set, silent execution, review constraints and worklog sections | Apply repository task controls | `READ` |
| `.agents/target.md` | Active target table | Preserve existing active targets and register this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog contract, read-set discipline, mandatory review preflight and required order | Create a compliant task record and perform same-type preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections and table shapes | Initialize this task's worklog before deep inspection | `READ` |
| `scripts/select-worklogs.mjs` | CLI options, exact type matching, output paths | Run mandatory review-worklog preflight | `READ` |
| `.agents/worklog/2026-12-01/2026-12-01-prepare-web-review-context.md` | Entire body, including selected body | Record this review context preparation and confirm selector path/plan consistency | `READ` |
| `.agents/worklog/2026-11-19/study-screen-completion-status-audit.md` | Entire selected body | Carry forward review process facts or blockers from the second exact-type selected log | `READ` |
| `.agents/web-work/AGENTS.md` | Scope ownership, rules, review routing | Load the mandatory Web scope entry | `READ` |
| `.agents/web-work/INDEX.md` | Web context page graph | Select the registered parent and subcontext pages required for review | `READ` |
| `.agents/web-work/architecture.md` | Web app ownership and runtime boundaries | Establish the two Web source roots and their separation | `READ` |
| `.agents/web-work/conventions.md` | Shared Web conventions relevant to review | Load cross-Web review conventions | `READ` |
| `.agents/web-work/dependencies.md` | Web dependency boundaries | Identify cross-scope/runtime dependencies relevant to review routing | `READ` |
| `.agents/web-work/modules/README.md` | Module/page routing inventory | Know how to choose module context once a review target is supplied | `READ` |
| `.agents/web-work/workflows/README.md` | Web workflow and registered review process | Load Web-specific review workflow guidance | `READ` |
| `.agents/project/design.md` | Work Web shared design system; Cobalt tokens and shared UI rules | Load the global design source required by the Web workflow | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web ownership and constraints | Prepare the Angular Web subcontext | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web context page graph | Route later reviews to the appropriate Study Web page | `READ` |
| `.agents/web-study/design.md` | Study Web visual, interaction and accessibility criteria | Prepare for reviews that affect Study UI | `READ` |
| `.agents/web-study/frontend-rules.md` | Study Web layers, route groups and dependency rules | Prepare for reviews that affect Study frontend architecture | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Registered Study Web workflow boundaries and verification notes | Know the relevant Study Web workflow without executing it | `READ` |
| `.agents/web-work/work/AGENTS.md` | Not registered; check parent graph reuse only | Avoid treating Work Web as an independent page tree if registry says it reuses parent pages | `SKIPPED` |
| `.agents/web-work/work/INDEX.md` | Not registered; check parent graph reuse only | Avoid treating Work Web as an independent page tree if registry says it reuses parent pages | `SKIPPED` |
| `.agents/project/workflows.md` | `code-review` workflow definition | Load the registered review workflow and required evidence sequence | `READ` |
| `.agents/skills/INDEX.md` | `code-review` skill registration and resources | Confirm and locate the mandatory read-only review workflow | `READ` |
| `.agents/skills/code-review/` | Filename inventory only | Find skill resource files referenced by the skill instructions without opening them prematurely | `CHECKED_BY_TOOL` |
| `.agents/skills/code-review/SKILL.md` | Review method, evidence requirements, safety limits | Prepare the code review procedure requested by the user | `READ` |
| `.agents/skills/code-review/references/review-checklist.md` | Review checklist sections referenced by the skill | Prepare issue severity/evidence checks for a future target review | `READ` |
| `.agents/skills/code-review/references/report-format.md` | Finding/report format sections referenced by the skill | Prepare the expected review handoff format | `READ` |
| `.agents/skills/code-review/workflow.md` | Not registered; confirm workflow location from manifest | Avoid using an unwired or guessed workflow file | `SKIPPED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Nạp context scope web-work và ranh giới hai ứng dụng Web | Đọc các trang scope đã đăng ký để xác định ownership, page graph và nguồn Web | Worklog ghi rõ hai source roots, subcontext routing và trang cần dùng khi có review target |
| Nạp quy trình code review Web đã đăng ký | Đọc skill và workflow review được registry wire cho `web-work` | Worklog ghi lại quy tắc review chỉ đọc, tiêu chí evidence và đầu ra dự kiến |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `review`
- selector_command: `node scripts/select-worklogs.mjs --type review --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-01/2026-12-01-prepare-web-review-context.md`
    - carry_forward: Selected current worklog; confirms this task's initial classification and read plan, no historical carry-forward.
  - path: `.agents/worklog/2026-11-19/study-screen-completion-status-audit.md`
    - carry_forward: Recheck current source per target; route/page presence is not acceptance; do not inherit historical progress or runtime claims; this static audit did not run tests/browser/live API.
- shortage: `1 missing; selector found 2 exact-type entries for a limit of 3`

## EXPECTED_BEHAVIOR

- Requirement: Nạp context dự án Web và chuẩn bị context để review code Web.
- Canonical contract/approved DD: Không có phạm vi module/diff cụ thể; dùng scope context và registered code-review workflow để định tuyến review khi có target.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Nạp context scope web-work và ranh giới hai ứng dụng Web | `0% → 100%` | Đã đọc scope entry/index và parent pages; manifest xác nhận hai source roots, `study-web` có context riêng còn `work-web` dùng lại parent graph. Đã ghi chú mâu thuẫn giữa architecture page và Study context; chưa kiểm tra source cụ thể. Hoàn tất và gỡ target khỏi tracker. |
| Nạp quy trình code review Web đã đăng ký | `0% → 100%` | Đã xác nhận registry wire `code-review` cho `web-work`, đọc workflow, skill, checklist và report format; quy tắc chỉ đọc/no tests và yêu cầu target/diff cụ thể đã được ghi lại. Hoàn tất và gỡ target khỏi tracker. |

## CURRENT_BEHAVIOR

- Source/config: Chưa đọc source ứng dụng; registry/context pages phân biệt `apps/study-client/` (Study Web Angular 22) và `apps/work-client/web/` (Work Web React/Vite). Review cụ thể phải recheck target source.
- Runnable tests: Không chạy theo quy tắc code review chỉ đọc; đọc test source liên quan khi đã có target.
- Runtime wiring: Chỉ ghi nhận các claim trong context pages, chưa xác minh runtime/source của app cụ thể.

## SOURCE_TRACE

```text
Not applicable: no code path or review target was supplied.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Study Web context inconsistency | `.agents/web-work/architecture.md` describes only an Angular scaffold with business routes/auth/API calls unwired; `.agents/web-work/study/AGENTS.md` and `context-map.md` document current routed, source-wired screens/callers. No app source was inspected in this preparation task. | `DISCREPANCY` | Recheck current source for the named Study path before a specific review; do not inherit the older architecture claim. |
| Review target not specified | User requested general Web review context only; no diff, PR, revision range, path or module was named | `NOT_FOUND` | Context is prepared for both Web apps, but a code-specific review cannot start until a target is supplied. |

## CHANGES

- Files changed: `.agents/worklog/2026-12-01/2026-12-01-prepare-web-review-context.md` and `.agents/target.md` only.
- CONTEXT_UPDATES: none planned.
- Context pages changed: none.
- Assumptions: “Web” covers both registered `study-web` and `work-web` subcontexts until a specific target is supplied. The Study Web UI guide is distinct from Work Web's shared Cobalt design system.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type review --limit 3` | SHORTAGE: 2 matching worklogs selected (current setup log and 2026-11-19 Study audit); 1 fewer than requested. Both selected bodies read; no other task type substituted. | `VERIFIED_PREFLIGHT` |
| Read registered Web context and code-review resources | Loaded Work Web parent graph, Study Web subcontext guidance, design rules, registered workflow, review skill/checklist/report format. Recorded the Study architecture/context discrepancy; did not inspect app code. | `VERIFIED_CONTEXT_PREPARATION` |
| Tests/builds/linters/scanners | Not run, as required by the read-only code-review skill. | `NOT_RUN` |

## HANDOFF

- Remaining blockers: Specific diff/PR/revision range or path/module and the intended app (Study Web or Work Web) are needed for code-specific review.
- Next owner/action: On the next review request, add exact changed/target paths and related contracts/test source to `READ_PLAN`; resolve Study context claims against current source, then review read-only without running tests.
