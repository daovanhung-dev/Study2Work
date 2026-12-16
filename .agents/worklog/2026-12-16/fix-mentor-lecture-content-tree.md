---
task_id: "2026-12-16-fix-mentor-lecture-content-tree"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["coding", "test", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["API #47 lecture-to-Content reference; API #49 tree response; ME-03/ME-06 navigation to ME-05"]
status: "COMPLETED"
---

# Worklog: Hiển thị bài giảng trong cây nội dung khóa học

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| AGENTS.md | Instructions supplied in conversation | Follow repository workflow and scope boundaries | READ_FROM_CONTEXT |
| .agents/AGENTS.md | Task routing, worklog, target, evidence rules | Follow repository workflow | READ |
| .agents/context-map.md | Scope routing | Select Study Web and Study Server | READ |
| .agents/target.md | Existing three-column target tracker | Preserve concurrent targets and add one leaf target | READ; OWN TARGET REMOVED ON COMPLETION |
| .agents/worklog/README.md | Worklog and tracker requirements | Create task record | READ |
| .agents/worklog/TEMPLATE.md | Required worklog sections | Match repository template | READ |
| scripts/select-worklogs.mjs | `--type fix --limit 3` | Select recent fix worklogs | CHECKED_BY_TOOL |
| .agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md | Related course-to-first-lecture flow and existing target | Avoid overlapping the separate course creation fix | READ |
| .agents/worklog/2026-12-16/fix-mentor-lecture-video-upload.md | API #47 and asset transaction behavior | Preserve verified lecture/upload behavior | READ |
| .agents/worklog/2026-12-16/study-client-angular-cache-permission.md | Client runtime boundary | Avoid claiming dev-server runtime from source | READ |
| .agents/web-work/MAP.md | Web ownership and routing | Confirm Study Web scope | READ |
| .agents/web-work/study/MAP.md | Study screen route | Confirm screen workflow/context | READ |
| .agents/server-study/MAP.md | Server route | Select Mentor API/module leaves | READ |
| .agents/web-work/study/INDEX.md | ME-03, ME-04, ME-06 and ME-05 behavior | Verify screen/API ownership | READ |
| .agents/server-study/apis/declared-routes.md | API #47 and #49 sections | Verify request, response and persistence contracts | READ |
| .agents/server-study/modules/README.md | API #47/#49 module ownership | Select server implementation modules | READ |
| .agents/server-study/AGENTS.md | View/query/test rules | Follow Study Server source conventions | READ |
| .agents/server-study/tests.md | Focused API test conventions and evidence limits | Plan regression coverage | READ |
| .agents/server-study/database.md | Existing DB artifact and migration limits | Avoid assuming live schema/deployment | READ |
| .agents/web-work/study/AGENTS.md | Study screen source rules | Follow client conventions | READ |
| .agents/web-work/study/workflows/screen-implementation.md | Fix workflow for routed Study screens | Follow screen implementation and verification | READ |
| apps/study-client/docs/list_screen.md | ME-03 and ME-06 inventory rows | Complete mandatory screen preflight | READ_RELEVANT |
| apps/study-client/docs/list_endpoint.md | ME-03/ME-06 API mapping rows | Complete mandatory API preflight | READ_RELEVANT |
| apps/study-client/docs/dd_screens/screen-index.md | ME-03 and ME-06 package pointers | Confirm screen IDs, routes and DD status | READ_RELEVANT |
| apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/ | `00` through `07`, `code.html`, both images and `images/README.md` | Crosswalk ME-03 interaction, navigation and prototype references | READ_RELEVANT; BOTH IMAGES INSPECTED |
| apps/study-client/docs/dd_screens/ME-06-CayNoiDungKhoaHoc/ | `00` through `07`, `code.html`, both images and `images/README.md` | Crosswalk ME-06 tree interaction and existing content actions | READ_RELEVANT; BOTH IMAGES INSPECTED |
| apps/study-client/docs/screen_stitch/04_mentor/ME-03 workspace folder | ME-03 HTML, plan and markers referenced by package | Compare approved source prototype/markers with routed behavior | READ_RELEVANT |
| apps/study-client/docs/screen_stitch/04_mentor/ME-06 content-tree folder | ME-06 HTML, plan and markers referenced by package | Compare approved source prototype/markers with routed behavior | READ_RELEVANT |
| apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/view.py and query.py | Lecture, asset-link, transaction flow | Add an atomic course-content reference | READ_AND_UPDATED |
| apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/models.py | API #47 wire models | Preserve request/response contract | READ |
| apps/study-server/app/modules/mentor/api_49_mentor_content_list/view.py and query.py | Content projection and tree ordering | Confirm compatible pointer node shape | READ |
| apps/study-server/app/modules/mentor/api_50_mentor_content_create/query.py | Root order allocation pattern | Reuse established active-root append rule | READ |
| apps/study-server/tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py | Success and transaction failure scenarios | Add atomic reference regression coverage | READ_AND_UPDATED |
| apps/study-client/src/app/features/mentor/ME03/pages/me03-page.ts, .html and .spec.ts | Course workspace content rendering/navigation | Link LESSON nodes to ME-05 | READ_AND_UPDATED |
| apps/study-client/src/app/features/mentor/ME06/pages/me06-page.ts, .html and .spec.ts | Content-tree item actions | Link LESSON nodes to ME-05 and preserve generic Content actions | READ_AND_UPDATED; NEW FOCUSED SPEC |
| apps/study-client/package.json | `scripts.test` | Select the focused Angular screen test command | READ |
| apps/study-client/src/app/features/mentor/ME06/ | Locate the routed screen's existing test spec | Confirm the actual ME-06 test owner before editing | READ |
| apps/study-client/src/app/features/mentor/mentor-uncovered-screens.spec.ts | Existing ME-06 pending-state coverage | Preserve broad loading coverage and add focused behavior separately | READ |
| apps/study-client/src/app/features/mentor/ | Search `*.spec.ts` for ME06Page or the content-tree route | Confirm whether a new ME-06 spec is needed | READ |
| apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/00-overview.md through 07-test-cases.md and images/README.md | ME-03 source expectations and referenced assets | Follow the screen implementation workflow for course workspace navigation | READ_RELEVANT |
| apps/study-client/docs/dd_screens/ME-06-CayNoiDungKhoaHoc/00-overview.md through 07-test-cases.md and images/README.md | ME-06 content-tree expectations and referenced assets | Preserve the existing tree behavior while routing lecture references | READ_RELEVANT |
| apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts | MentorContent payload and safe int64 IDs | Reuse existing decimal-string ID handling | READ |
| apps/study-client/src/app/features/mentor/mentor.route.ts and ME05 page | Existing lecture detail route | Confirm direct navigation target | READ |
| apps/study-server/docs/dd/47_mentor_lectures_create/05_Data_Mapping.md | API #47 persistence mapping | Document the additional atomic Content reference | READ_AND_UPDATED |
| .agents/server-study/apis/declared-routes.md and modules/README.md | API #47 source summary | Keep context aligned with source | READ_AND_UPDATED |
| .agents/web-work/study/INDEX.md and ME-03/ME-06 source reconciliation | Mentor page behavior | Keep context aligned with source | READ_AND_UPDATED |
| scripts/generate-agent-context-map.mjs and scripts/validate-agent-context.mjs | Context map regeneration and validation | Required if context pages are updated | RAN |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Gắn node LESSON vào cây nội dung sau khi tạo bài giảng | API #47 atomically writes a root LESSON reference and ME-03/ME-06 route it to ME-05 | Focused API and screen regression cases cover successful linking, generic-content preservation and rollback on write failure |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: fix
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/fix-course-creation-with-first-lecture.md`
    - carry_forward: Separate first-lecture navigation work; do not edit its target or source scope.
  - path: `.agents/worklog/2026-12-16/fix-mentor-lecture-video-upload.md`
    - carry_forward: API #47 already commits a PUBLISHED lesson and ordered asset links; preserve this wire behavior and transaction.
  - path: `.agents/worklog/2026-12-16/study-client-angular-cache-permission.md`
    - carry_forward: Source tests do not establish browser runtime status.
- shortage: none

## EXPECTED_BEHAVIOR

- Saving a Mentor lecture creates a visible `LESSON` node in the course's existing content tree.
- Selecting that node opens the lecture detail route; ordinary Content nodes retain their current edit/action routes.
- API #47's request and response stay unchanged; lesson, asset links and node reference commit or roll back together.

## CURRENT_BEHAVIOR

- API #47 inserts into `lessons` and `lesson_uploads`.
- API #49 lists active rows from `contents`; it does not read `lessons`.
- ME-03 and ME-06 render API #49 nodes and use generic Content routes.
- Source evidence only; live DB schema/deployment and current browser runtime are not inferred.

## SOURCE_TRACE

```text
ME-04 -> POST API #47 -> lessons + lesson_uploads
ME-03/ME-06 -> GET API #49 -> contents only
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Lecture missing from course tree | API #47 writes `lessons`; API #49 reads `contents` only | VERIFIED_SOURCE_DISCREPANCY | A transactional LESSON reference is required for the selected UI behavior |
| Content payload subtype | API #49 accepts object payload; API #50 leaves subtype schema open | DERIVED_LOCAL_MAPPING | Use only `payload.lecture_id` as a decimal string pointer; no payload schema migration |

## CHANGES

- Files changed: API #47 now inserts a root `LESSON` pointer into `contents` in the same transaction as the lesson and optional upload links; ME-03 and ME-06 resolve `payload.lecture_id` to the existing ME-05 detail route; ordinary Content navigation/actions remain intact; added focused ME-06 coverage; updated API/screen source maps and DD notes.
- CONTEXT_UPDATES: API #47 data mapping, Study Server route/module/test summaries, Study Web index, and ME-03/ME-06 DD integration/navigation notes. Regenerated all context maps; generated files had no further diff.
- Assumptions: root node appended after active root content using API #50's order allocation; node title/status mirror the created lecture; a valid pointer uses `content_type=LESSON` and `payload.lecture_id`.
- Target completion evidence: API #47 route suite 34 passed; ME-03/ME-06 focused Angular specs 7 passed; scoped Ruff and formatting checks passed; `git diff --check` passed. Removed this completed leaf from `.agents/target.md` after recording the evidence here.
- Source/deployment boundary: tests use fake sessions; no live DB schema, browser session or deployment was exercised.

## VERIFICATION

| Command / scenario | Result | Status |
|---|---|---|
| `uv run pytest tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py -q` | 34 passed, one upstream Starlette/httpx deprecation warning | PASS |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test -- --include=src/app/features/mentor/ME03/pages/me03-page.spec.ts --include=src/app/features/mentor/ME06/pages/me06-page.spec.ts` | 2 spec files passed; 7 tests passed; Angular bundle built | PASS |
| `uv run ruff check app/modules/mentor/api_47_mentor_lectures_create tests/modules/mentor/api_47_mentor_lectures_create` | All checks passed | PASS |
| `uv run ruff format --check app/modules/mentor/api_47_mentor_lectures_create tests/modules/mentor/api_47_mentor_lectures_create` | 6 files already formatted | PASS |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/generate-agent-context-map.mjs --write` | Regenerated context maps; no additional generated-map diff | PASS |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/validate-agent-context.mjs` | Exit 1: 83 `ORPHAN_SKILL_RESOURCE` findings and 6 repository-wide `CONTEXT_STALE` groups, including files changed in this task and unrelated files; no finding directly names the updated route/index summary pages | BLOCKED_BY_REPOSITORY_CONTEXT_DEBT |
| `git diff --check` | No whitespace errors | PASS |
