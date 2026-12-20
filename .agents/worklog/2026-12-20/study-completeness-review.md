---
task_id: "2026-12-20-study-completeness-review"
date: "2026-12-20"
primary_task_type: "review"
secondary_task_types: []
project_scopes: ["web-work/study", "server-study", "server-ai"]
cross_scope_dependencies: ["Study Web to Study Server API boundary", "Study Web Sowi flow to AI Server boundary"]
status: "PARTIAL"
---

# Worklog: Đánh giá mức độ hoàn thiện Study

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Load flow, review rule, read-set, evidence limits | Follow repository review workflow | READ |
| `.agents/context-map.md` | Scope tree and cross-scope routing | Select only the Study scopes | READ |
| `.agents/target.md` | Current target rows | Establish named open work without editing tracker | READ |
| `.agents/worklog/README.md` | Review/read-set/target requirements | Follow audit process | READ |
| `.agents/worklog/TEMPLATE.md` | Required report sections | Keep findings auditable | READ |
| `scripts/select-worklogs.mjs` | CLI/options behavior | Run same-type review preflight | READ |
| `git status --short --branch` | Current checkout state | Preserve user changes and identify review baseline | CHECKED_BY_TOOL |
| `node scripts/select-worklogs.mjs --type review --limit 3` | Selector output only | Select prior review worklogs | CHECKED_BY_TOOL |
| `.agents/worklog/2026-12-17/load-context-work-study.md` | Task scope and handoff evidence | Carry forward only relevant Study review boundaries | READ |
| `.agents/worklog/2026-12-15/review-study-frontend-api-link-audit.md` | Review scope and findings summary | Carry forward prior Study Web/Server linkage findings as historical leads | READ |
| `.agents/web-work/MAP.md` | Scope overview and Study route | Route Study Web review without reading Work Web | READ |
| `.agents/web-work/study/MAP.md` | Study Web routes relevant to project review | Determine allowed context and source evidence | READ |
| `.agents/server-study/MAP.md` | Study Server routes relevant to project review | Determine allowed context and source evidence | READ |
| `.agents/server-ai/MAP.md` | AI Server overview and Study Sowi boundary route | Study completeness includes Sowi/API delivery through the separate AI service | READ |
| `.agents/project/INDEX.md` | Cross-app Study ownership/boundary overview | This assessment spans Study Web and Study Server | READ |
| `.agents/project/architecture.md` | Study app ownership, deployables, actor/system boundaries | Set completeness scope across client and server | READ |
| `.agents/project/dependencies.md` | Study-specific upstream/downstream dependencies | Assess integration and deployment dependencies | READ |
| `.agents/project/contracts.md` | Study API and Study-to-Work contract statuses | Assess implemented versus missing shared contracts | READ |
| `.agents/project/source-status.md` | Study rows, current source status and discrepancies | Identify documented gaps to verify against current source | READ |
| `.agents/web-work/study/INDEX.md` | Screen/module coverage and status summaries | Assess routed Study Web breadth without loading individual screen DDs | READ |
| `.agents/web-work/study/INDEX.md` | Bounded search for API #56/#57 and Mentor grading/Student feedback screen IDs | Route the open Mentor grading target to exact source evidence | SEARCHED |
| `.agents/server-study/INDEX.md` | API/module coverage and route context | Assess Study Server breadth without loading unrelated modules | READ |
| `.agents/server-study/apis/declared-routes.md` | Study route inventory and statuses | Compare declared context with current server router | READ |
| `.agents/server-ai/apis/chat.md` | Chat endpoint and wiring status | Assess Sowi chat backend dependency | READ |
| `.agents/server-ai/apis/code-runner.md` | Code execution endpoint and wiring status | Assess Study code-runner dependency | READ |
| `.agents/server-ai/tests.md` | Latest recorded AI verification headings | Report historical AI tests separately from current review | READ |
| `apps/study-client/src/app/app.routes.ts` | Root route group composition | Determine currently reachable Study roles and route groups | READ |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API descriptor registry summary and relevant IDs | Assess frontend/server contract coverage and known gaps | SEARCHED |
| `apps/study-client/src/app` | Bounded search for API #26/#61/#82/#93 descriptor callsites and Sowi request paths | Check current UI/service reachability for representative learning, mentor, admin and AI workflows | SEARCHED |
| `apps/study-client/src/app` | Bounded search for API #36/#56/#57 callsites and grading/feedback route ownership | Check whether the current client connects Mentor grading to Student-visible feedback | SEARCHED |
| `apps/study-client/src/app/features/mentor/ME10` | Bounded filename inventory then grade/feedback UI handlers | Verify whether API #56/#57 are reachable from the Mentor UI | CHECKED_BY_TOOL |
| `apps/study-client/src/app/features/mentor/ME10/data-access/me10-submission-review.service.ts` | API #56/#57 requests | Confirm current Mentor grade/feedback transport | READ |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.ts` | Grade and feedback submission handlers | Trace Mentor UI to API calls | READ |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.html` | Grade and feedback controls | Confirm Mentor can set both fields | READ |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | ME10 route registration | Confirm Mentor grading screen is reachable | READ |
| `apps/study-client/src/app/features/student/ST19/data-access/st19-submission.service.ts` | API #36 request | Confirm Student result retrieval path | READ |
| `apps/study-client/src/app/features/student/ST19` | Bounded filename inventory then score/feedback display source | Verify whether the Student UI renders grade and feedback | CHECKED_BY_TOOL |
| `apps/study-client/src/app/features/student/ST19/pages/st19-page.html` | Visible submission summary and policy gate | Confirm whether Student can see Mentor grade and feedback | READ |
| `apps/study-client/src/app/features/student/ST19/pages/st19-page.spec.ts` | Assertions about score/feedback visibility only | Confirm current policy gate has a source expectation | SEARCHED |
| `apps/study-client/src/app/features/student/student.route.ts` | ST19 route registration | Confirm Student submission detail screen is reachable | READ |
| `apps/study-server/app/modules/student/api_36_submissions_detail` | Bounded filename inventory then response projection | Confirm backend exposes Student grade/feedback data | CHECKED_BY_TOOL |
| `apps/study-server/app/modules/student/api_36_submissions_detail/view.py` | Student response projection | Confirm whether API #36 exposes score and feedback | READ |
| `apps/study-client/src/app/features/student/ST12/data-access/st12-resources.service.ts` | API #26 consumer path | Confirm lesson resource retrieval is reached from the Student flow | READ |
| `apps/study-client/src/app/features/mentor/ME12` | Bounded filename inventory then API #61 gate/callsite search | Verify whether mentor support resolution is user-operable | CHECKED_BY_TOOL |
| `apps/study-client/src/app/features/mentor/ME12/data-access/me12-support-thread.service.ts` | API #59/#60 call behavior and absence/presence of #61 | Verify whether mentor support resolution has a frontend mutation path | READ |
| `apps/study-client/src/app/features/mentor/ME12/pages/me12-page.html` | Resolve control state | Verify whether the user can mark requests resolved | CHECKED_BY_TOOL |
| `apps/study-client/src/app/features/admin/AD12` | Bounded filename inventory then API #82/#113 callsite search | Verify current Admin lesson-list API usage | CHECKED_BY_TOOL |
| `apps/study-client/src/app/features/admin/AD12/data-access/ad12-api.service.ts` | API ID used by current Admin lesson list | Verify the active read path | READ |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Descriptor transport behavior | Confirm API descriptors reach the HTTP boundary | READ |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Admin transport behavior | Confirm Admin API transport coverage | READ |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Sowi chat/code route methods | Trace Study AI consumer boundary | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Chat/code action handlers | Confirm user-facing Sowi API wiring | READ |
| `apps/study-server/app/main.py` | Application composition and health routes | Confirm server entrypoint composition | READ |
| `apps/study-server/app/api/v1.py` | Mounted route imports and registrations | Compare current implementation breadth with context status | READ |
| `apps/study-server/app` | Route decorator inventory (HTTP method/path and owning module) | Estimate current API breadth from source, not context labels alone | CHECKED_BY_TOOL |
| `apps/study-server/app/modules/student/api_26_lessons_resources` | Bounded filename inventory then read API #26 query/view | Trace what Student lesson resources actually return | CHECKED_BY_TOOL |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create` | Bounded filename inventory then read API #47 upload/write path | Compare lesson attachment writer with API #26 reader | CHECKED_BY_TOOL |
| `apps/study-server/app/modules/student/api_26_lessons_resources/query.py` | Resource query and joins | Check whether Mentor lesson uploads are visible to the Student reader | READ |
| `apps/study-server/app/modules/student/api_26_lessons_resources/view.py` | API #26 response mapping | Confirm current resource projection | READ |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/query.py` | Lesson/upload/content persistence operations | Confirm current attachment write path | READ |
| `apps/study-server/app/modules/mentor/api_47_mentor_lectures_create/view.py` | API #47 transaction flow | Confirm current side effects and response | READ |
| `apps/study-server/tests/modules/student/api_26_lessons_resources/test_lessons_resources.py` | Resource query test expectations only | Check whether tests exercise the Mentor upload-to-Student resource flow | SEARCHED |
| `apps/study-server/tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py` | Upload-link and Content-pointer test expectations only | Check whether tests exercise the Student API #26 reader after Mentor upload | SEARCHED |
| `apps/ai-server/app/api/v1.py` | Mounted AI API routes | Confirm Study Web Sowi API provider boundary | READ |
| `apps/study-client/package.json` | scripts and build/test configuration | Assess available verification commands without running them | READ |
| `apps/study-server/pyproject.toml` | test/lint/type-check configuration | Assess available verification commands without running them | READ |
| `.agents/server-study/tests.md` | latest recorded Study test and runtime evidence headings | Report historical verification separately from current review | READ |
| `infra/docker/study-server/compose.yaml` | services, healthchecks, volumes and deployment wiring | Assess reproducible Study Server local packaging only | READ |
| `apps/study-client/nginx.conf` | Runtime route/proxy configuration for `/api/v1` and `/sowi-api` | Check production client-to-API and AI routing | READ |
| `apps/study-client/Dockerfile` | Build/runtime image and config substitution | Check whether deployment artifact supports runtime API routing | READ |
| `apps/study-client/proxy.conf.json` | Local Study and Sowi API proxies | Compare local wiring with deployment route evidence | READ |
| `apps/study-client/docker/runtime-config.sh` | Runtime-config generation and API base variables | Check whether production package configures Study API and Sowi routes | READ |
| `apps/study-server/app` | Filename inventory of modules/routes/tests only | Count source/test breadth without opening unrelated files | SKIPPED (route and test inventories were sufficient) |
| `apps/study-client/src/app` | Filename inventory of routes, screens, API services and specs only | Count routed UI and test breadth without opening unrelated files | CHECKED_BY_TOOL |
| `apps/study-client` | Filename inventory for Dockerfile, nginx/proxy, and environment config only | Inspect production Study API/Sowi routing and packaging artifacts | CHECKED_BY_TOOL |
| `apps/study-server/tests` | Test filename inventory only | Confirm checked-in test breadth without execution | CHECKED_BY_TOOL |
| `contracts/openapi/study` | Directory existence check only | Confirm whether a formal Study OpenAPI artifact is present in this checkout | CHECKED_BY_TOOL |
| `apps/study-client/src/app/features/student/ST12/pages/st12-page.ts` | Resource state and service call | Trace rendered Student attachment behavior | READ |
| `apps/study-client/src/app/features/student/ST12/pages/st12-page.html` | Visible resources and empty/error states | Determine whether the known attachment flow affects learner UX | READ |
| `apps/study-client/src/app/features/student/ST12/pages/st12-page.spec.ts` | Resource success/empty UI expectations only | Check whether the client spec covers cross-service attachment creation | SEARCHED |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Study project completeness | Review Study Web, Study Server, and the Study Sowi/AI boundary across source, tests, contracts, and packaging | Evidence-based maturity estimate with completed, partial, and unverified areas; no source or tracker changes |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `review`
- selector_command: `node scripts/select-worklogs.mjs --type review --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-17/load-context-work-study.md`
    - carry_forward: `The prior context handoff did not inspect source or runtime; map registry labels are not current runtime evidence.`
  - path: `.agents/worklog/2026-12-15/review-study-frontend-api-link-audit.md`
    - carry_forward: `At that snapshot 120 mounted paths matched 118 frontend descriptors; API #61 was intentionally gated, #82 was not called by AD-12, and API #2 had no producer for its SH-04 precondition. Recheck current source.`
- shortage: `none; selector returned 3 entries including this current worklog`

## EXPECTED_BEHAVIOR

- Requirement: Assess Study project completeness from current evidence and keep source, test, runtime, and deployment claims separate.
- Canonical contract/approved DD: current Study maps, project architecture/contracts, and source-backed route/screen context.

## TARGET_UPDATES

None; assessment is read-only and does not change `.agents/target.md`.

## CURRENT_BEHAVIOR

- Source/config: Root Angular router loads Shared, Guest, Student, Mentor, and Admin groups. Static inventory found 118 numbered Study API descriptor definitions (117 marked `WIRED`, API #2 marked `STUB`) plus source-only refresh R-X01; 121 decorators are present in the Study API router. Scope breadth is substantial, but screen-to-API reachability varies. The formal `contracts/openapi/study` directory is absent.
- Runnable tests: No tests were run. The checkout contains 123 Study Web `.spec.ts` files and 126 Study Server Python test files. Latest historical local evidence found in memory (2026-12-19) reports 665 Study Web, 1,742 Study Server, and 13 AI Server test cases plus accessibility checks for 87 URL variants / 83 screen IDs; that is not a fresh run in this review.
- Runtime wiring: Local Study Web proxy config routes `/sowi-api` to AI Server and `/api/v1` to Study Server. The production Nginx config only serves static files/SPA fallback; runtime config sets only the Study API base URL. Compose defines Web, Study API, worker, Postgres and AI services, but `study-web` has no `study-network` attachment, while `study-ai-server` does. Compose also requires an external `study-ai-runner` network. No deployed route, TLS, live DB schema, or full production acceptance was checked.
- Open tracked Study work: target #5 85%, #9 25%, #10 95%, #12 75%, and #16 80%. These tracker values are not a computed product score; target #9's 25% matches the current Student page withholding grades and feedback.
- Assessment: approximately **70/100** as a heuristic maturity estimate. Source breadth and automated test assets are strong; end-to-end policy, lesson-resource integration, and packaged AI routing remain incomplete, and production acceptance is unverified.

## SOURCE_TRACE

```text
Mentor ME10 -> API #56 grade / #57 feedback -> Study Server persists score/feedback
Student ST19 -> API #36 returns score/feedback -> current ST19 page and test hide both while policy is unresolved

Mentor API #47 -> writes lesson_uploads + root LESSON Content pointer
Student ST12 -> API #26 -> reads resources table only; upload links are not part of that query

Sowi browser service -> same-origin /sowi-api -> local dev proxy -> AI Server /api/v1/chat, /chat/stream, /code/run
Packaged Study Web Nginx -> no /sowi-api proxy; same path falls through to SPA fallback
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Mentor score/feedback not visible to Student | API #36 response projects `score` and `feedback`; ST19 template only renders status/content and its spec asserts both fields remain hidden while policy is unresolved | `PARTIAL / POLICY_GATED` | The end-to-end acceptance named in target #9 is not complete despite Mentor ME10 calling #56/#57. |
| Lesson uploads do not feed Student lesson resources | API #47 inserts UploadAsset IDs into `lesson_uploads` and a root Content pointer; API #26 selects only from `resources` | `DISCREPANCY / SOURCE_GAP` | Mentor-added attachments can remain absent from ST12's resource list. |
| Study AI packaged routing | Sowi uses same-origin `/sowi-api`; local proxy rewrites it to AI `/api/v1`; packaged Nginx has no such location and Study Web Compose service does not join the AI service network | `UNWIRED_IN_CHECKED_IN_PACKAGE` | Chat/code calls are not evidenced in the checked-in production package; an external ingress could supply routing but is not represented here. |
| Study Web context index is stale for ME10 | Index says #56/#57 have no ME10 callers; current ME10 service and route use both APIs | `CONTEXT_STALE` | Source currently shows the Mentor write half is implemented; don't treat the older map statement as current source status. |
| Formal Study OpenAPI | `contracts/openapi/study` directory existence check returned false; current client descriptor registry exists separately | `NOT_FOUND` | Cross-team contract coverage relies on source/catalog rather than a formal OpenAPI artifact. |
| Production state | Source/docs record local and historical checks; this review did not query deployment, production DB, TLS, or external dependencies | `SOURCE_REQUIRED` | Local source and tests do not establish current production acceptance. |

## CHANGES

- Files changed: this worklog only.
- CONTEXT_UPDATES: none.
- Context pages changed: none.
- Assumptions: “dự án” means Study Web, Study Server, and the separate AI Server endpoints used by Study Sowi; Work is outside this review.
- Target progress updates and completion evidence: no tracker changes.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type review --limit 3` | Selected current review log and two prior review logs; both prior summaries reviewed | CHECKED_BY_TOOL |
| `rg -o "@router\.(get|post|put|patch|delete|api_route)" apps/study-server/app -g '*.py' | wc -l` | 121 decorated operations in current Study Server source | CHECKED_BY_TOOL |
| `rg -o 'API_[0-9]{3}:' apps/study-client/src/app/core/constant/api.constants.ts | wc -l` | 118 numbered Study API descriptor definitions | CHECKED_BY_TOOL |
| `rg --files apps/study-client/src/app | rg '\.spec\.ts$' | wc -l` | 123 frontend spec files; not executed | CHECKED_BY_TOOL |
| `rg --files apps/study-server/tests | rg '\.py$' | wc -l` | 126 Python test files; not executed | CHECKED_BY_TOOL |
| `python3 -c "import os; print('study_openapi_exists=', os.path.isdir('contracts/openapi/study'))"` | `study_openapi_exists=False` | CHECKED_BY_TOOL |
| `git status --short --branch` | Branch `develop`; final status showed untracked export worklog, `docs/outputs/`, and this review log; no source edits made | CHECKED_BY_TOOL |
| Tests | Not run under review-only workflow | NOT_RUN |

## HANDOFF

- Remaining blockers: Student score/feedback visibility policy, API #47-to-#26 resource projection, production Sowi routing, and current production/deployment evidence.
- Next owner/action: resolve the policy and integration gaps, then run full Study UTR and production deployment verification before treating the project as complete.
