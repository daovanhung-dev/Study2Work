---
task_id: "2026-12-12-ad16-demo-ui-ux-logic-fix"
date: "2026-12-12"
primary_task_type: "coding"
secondary_task_types: ["fix", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["AD16 calls Study API #73 for courses and #88 for quiz creation; backend changes only if a contract defect is reproduced."]
status: "IN_PROGRESS"
---

# Worklog: AD16 demo UI/UX and logic implementation

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Router and project constraints were supplied in the conversation | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope, read-set, target, worklog rules | Required project context bootstrap | `READ` |
| `.agents/context-map.md` | Study Web/server-study routing | Load page graph before selecting scope context | `READ` |
| `.agents/context-manifest.json` | Relevant Study Web and screen workflow registrations | Confirm wired workflows and skills | `READ` |
| `.agents/project/agent-control.md` | Target, worklog, read-set, source/evidence rules | Apply global execution controls | `READ` |
| `.agents/target.md` | Current table | Preserve user edits and add only this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Full preflight and worklog rules | Required coding preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required front matter and sections | Conform this task log | `READ` |
| `scripts/select-worklogs.mjs` | Selection logic and CLI | Select same-type worklogs | `READ` |
| `.agents/worklog/2026-12-12/study_ui_optimization_context.md` | Selected coding worklog | Carry forward current Study UI context | `READ` |
| `.agents/worklog/2026-12-11/study-web-docker-image-deploy.md` | Selected coding worklog | Carry forward current server/client boundary notes | `READ` |
| `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md` | Selected coding worklog | Carry forward API DD/source rules | `READ` |
| `.agents/project/INDEX.md`, `.agents/project/dependencies.md`, `.agents/project/contracts.md` | Study Web to Study Server boundary | Resolve actual #73/#88 contract ownership if runtime API defect appears | `SKIPPED` |
| `.agents/web-work/AGENTS.md`, `.agents/web-work/INDEX.md` | Web scope registry and page graph | Load the required parent scope context before the Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md`, `.agents/web-work/study/INDEX.md` | Screen workflow routing | Apply Study Web conventions | `READ` |
| `.agents/web-study/design.md` | Whole visual guide | Canonical visual/responsive target | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen layer/ownership rules | Keep changes within approved frontend structure | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Named-screen workflow | Complete the screen DD, visual, source, and demo checks | `READ` |
| `.agents/server-study/AGENTS.md`, `.agents/server-study/INDEX.md`, `.agents/server-study/tests.md` | Server scope and test routing; only if backend error needs repair | Avoid unrelated server reads; follow scope if #73/#88 defect reproduces | `SKIPPED` |
| `apps/study-client/docs/list_screen.md` | AD16 entry | Confirm screen identity and linked artifacts | `READ` |
| `apps/study-client/docs/list_endpoint.md` | API #73/#88/#89 rows | Confirm screen API mapping | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/00-overview.md` | Screen summary, status, routes and blockers | Confirm screen intent and contract gates | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/01-ui-elements.md` | All UI elements and marker mapping | Compare visible screen elements | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/02-events.md` | Events and state transitions | Verify user interactions and outcomes | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/03-data-flow.md` | Data/state source and flow | Trace UI/API data behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/04-api-integration.md` | API mapping and status | Validate #73/#88 and keep #89 gated | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/05-business-rules.md` | Validation and business rules | Avoid unsupported rules | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/06-navigation.md` | Routes and navigation | Check create/edit/cancel/success behavior | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/07-test-cases.md` | All documented cases and evidence | Map existing/new tests to DD | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/images/README.md`, `screen-clean.png`, `screen-numbered.png` | Image README and both images | Verify marker/screenshot mapping and visual evidence | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/code.html` | Screen package HTML copy | Compare with matching Stitch HTML and detect asset drift | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16.md`, `AD-16_PLAN.md`, `AD-16_markers.json`, `AD-16_markers.svg`, `code.html`, `screen.png`, `screen_annotated.png` | Source design notes, marker map, prototype and images | Compare layout and separate static prototype claims from supported behavior | `READ` |
| `apps/study-server/docs/dd/73_admin_courses_list/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `07_table.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md`, `VERIFICATION_REPORT.md` | #73 direct contract, open questions and verification status | Diagnose course-options responses if they fail | `READ` |
| `apps/study-server/docs/dd/88_admin_quizzes_create/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `05_Data_Mapping.md`, `06_Error.md`, `07_quizzes_insert.md`, `08_quiz_questions_insert.md`, `09_quiz_choices_insert.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md`, `VERIFICATION_REPORT.md` | #88 direct contract and derived nested schema/source status | Validate create request and response boundary | `READ` |
| `apps/study-server/docs/dd/89_admin_quizzes_update/00_Cover.md`, `02_Overview.md`, `03_Request.md`, `04_Response.md`, `OPEN_QUESTIONS.md`, `PLAN_RESULT.md` | #89 contract and body gap | Preserve user-approved Edit gate | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.ts`, `ad16-page.html`, `ad16-page.css`, `ui/ad16-screen.ui.ts`, `data-access/ad16-api-boundary.ts`, `data-access/ad16-api.service.ts`, `models/ad16-screen.model.ts` | Current component, UI, data-access and model | Recheck page state, UI and create/edit behavior before editing | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.spec.ts` | Focused AD16 assertions | Establish regression coverage before edits | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD16 route entries | Verify create/edit route wiring | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.spec.ts` | Admin route behavior tests | Confirm direct AD16 route coverage | `PLANNED` |
| `apps/study-client/package.json`, `proxy.conf.json` | Scripts and API proxy target | Select scoped checks and validate local service path | `READ` |
| `apps/study-client/src/app/features/admin/**` | Filename-only inventory for Admin shell/layout used by AD16 | Locate exact current shell source before reading | `READ` |
| `apps/study-client/src/app/core/http/**` | Filename-only inventory for Admin API transport dependencies | Locate the exact auth/API transport used by AD16 | `READ` |
| `apps/study-client/src/app/layouts/admin/**`, `apps/study-client/src/app/shared/**` | Filename-only shell/shared UI inventory | Find the shell and existing reusable UI candidates before any layout/style change | `READ` |
| `apps/study-client/src/styles.css`, `apps/study-client/angular.json` | Global styles, style registration and budgets | Trace Admin host-scoped styles and responsive tokens | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts`, `admin-layout.html`, `admin-layout.css` | Admin session gating, outer main and shell UI | Confirm route rendering and visual shell ownership | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts`, `apps/study-client/src/app/core/auth/admin-session.service.ts` | Admin Bearer transport and in-memory session | Trace auth, request, 401 behavior and browser-test limits | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.ts`, `apps/study-client/src/app/core/constant/api.constants.ts` | Generic request path/status and #73/#88 descriptors | Confirm the exact registered method/path and proxy transport | `READ` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts`, `admin-api-guards.ts`, `admin-query-params.ts`, `admin-screen-state.ts` | Course/Quiz shapes, response guards, page query and error mapping | Trace #73/#88 caller and payload validation end to end | `READ` |
| `apps/study-client/src/app/shared/ui/study-icon.ts`, `study-icon.html`, `study-icon.css` | Existing icon names and rendering | Reuse supported icons instead of adding one-off visual glyphs | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.css` | Full screen CSS | Check design tokens, spacing, breakpoints and focus styling | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.spec.ts` | Focused AD16 assertions | Establish current regression coverage before edits | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.spec.ts` | Admin route behavior tests | Confirm direct AD16 create/edit route registration | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/images/README.md`, `screen-clean.png`, `screen-numbered.png` | Screenshot provenance and visual review | Validate the 35-marker target and image copies | `READ` |
| `apps/study-client/docs/dd_screens/AD-16-TaoChinhSuaQuiz/code.html` | Copied prototype HTML | Check package copy against source Stitch HTML | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16_markers.svg` | Marker overlay | Confirm annotation placement if JSON/PNG comparison leaves ambiguity | `READ` |
| Backend source paths for #73/#88 | Exact route/service/schema/test files to be added if a matching API defect reproduces | Trace and repair only a reproduced backend mismatch | `SKIPPED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Rà soát DD và source hiện tại của AD16 | Xác định các sai lệch có căn cứ giữa DD, design guide và source | Worklog có evidence expected/current và discrepancy list |
| Sửa UI/UX luồng tạo AD16 theo DD | Cập nhật phần screen-owned source có sai lệch đã xác minh | Scoped source diff khớp marker, states và guide |
| Giữ Edit AD16 khóa theo contract | Bảo đảm edit không giả dữ liệu hoặc gọi API chưa được chốt | Focused test chứng minh form khóa và không gọi #89 |
| Xác minh AD16 trên local demo | Chạy test và kiểm tra browser được hỗ trợ | Command outputs, screenshots/interaction evidence, giới hạn được ghi rõ |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/study_ui_optimization_context.md`
    - carry_forward: Study Web uses Angular 22; ocean/light-first tokens, 4px spacing, 1120px default content, 768/1024 breakpoints, 44px controls, WCAG AA/focus/reduced motion remain the visual baseline. The prior context task did not select a screen and its discrepancies are historical; validate AD16 source and screen DD directly.
  - path: `.agents/worklog/2026-12-11/study-web-docker-image-deploy.md`
    - carry_forward: A local proxy targets Study API on port 3003; earlier deployment and live API results are historical, do not infer current state. Protect deployed/shared DBs and recheck current runtime.
  - path: `.agents/worklog/2026-12-09/implement-study-apis-99-100-102-103.md`
    - carry_forward: API descriptors and actual caller/server wiring are distinct; local SQL/bootstrap may be unapplied, so do not treat deployment/DB state as verified. Preserve user-owned untracked SQL and isolate any test data.
- shortage: `none` (selector found 173 coding logs and selected 3).

## EXPECTED_BEHAVIOR

- Requirement: AD16 must match its documented UI/UX/logic and work in the local demo; keep Edit gated per the user's explicit choice; repair #73/#88 backend behavior only if a defect is reproduced and supported by API DD.
- Canonical contract/approved DD: AD16 screen DD plus Stitch marker package, Study Web design guide, and direct API DDs #73/#88/#89 with `Draft`, `DERIVED`, and `SOURCE_REQUIRED` states preserved.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Rà soát DD và source hiện tại của AD16 | `0% → 0%` | Created from the approved task; pending source inspection. |
| Sửa UI/UX luồng tạo AD16 theo DD | `0% → 0%` | Created from the approved task; pending discrepancy findings. |
| Giữ Edit AD16 khóa theo contract | `0% → 0%` | User selected locked Edit; verify against current source and test. |
| Xác minh AD16 trên local demo | `0% → 0%` | User requested screen testing; pending local browser/API evidence. |

## CURRENT_BEHAVIOR

- Source/config: AD16 now has a page -> AD16 API service -> registered #73 GET `/api/v1/admin/courses?page=N` and #88 POST `/api/v1/admin/quizzes` flow; #88 payload remains the direct outer `{config: string, questions: string}` shape. Admin bearer transport is held in tab memory. Edit route does not call #73, detail GET, or #89 and disables mutation controls.
- Source discrepancy: the page renders a required title input in a normal validating form. Browser native validation can stop the submit event before `saveQuiz()` runs, so its existing accessible custom validation message is bypassed for an empty title. The current unit test invokes `saveQuiz()` directly and does not cover this browser path.
- Source discrepancy: page copy exposes API IDs, `DERIVED`, and validator implementation details to learners/admins; the local-draft checkmark can imply persistence despite the draft being memory-only. Screen Stitch title/copy differ from current `AD16_UI`, which currently exposes English `QUIZ BUILDER` and technical backend details. Retain truthful create/edit behavior, remove unsupported status claims, and keep Edit blocked.
- Source discrepancy: several page labels/help/status/action fonts are 10–13px; inline and course-pagination actions are 40px; tablet collapse begins at 920px. Design guide calls for readable 16px body where practical, 44px controls, and 1024px tablet/desktop boundary.
- Runnable tests: focused AD16 and route specs exist; current baseline is pending this execution.
- Runtime wiring: local Angular route and Study Server health endpoints were reachable on ports 4200 and 3003; those responses establish process/route availability only, not authenticated API or DB health. The browser surface is unavailable in CUA, so use local headless Chrome if possible.

## SOURCE_TRACE

```text
AD16 route -> AD16Page -> AD16ApiService -> AdminApiService (in-memory Bearer) -> StudyApiService -> registered #73 GET /admin/courses and #88 POST /admin/quizzes -> Study Server
  #73 response is checked as the expected paged course envelope before selection; page recovery stays in the screen.
  #88 receives exactly {config: string, questions: string}; success requires HTTP 201, success=true, DESIGN_RESOURCE_CREATED, and a Quiz-shaped response.
  Edit route stores the raw path ID, disables form controls/save, and sends neither course-list nor quiz mutation requests.
No authenticated #73/#88 server response was reproduced in this run; backend source remains out of scope.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Stitch content and user-facing copy | Current source exposes internal API/schema wording and a generic title not shown by the source screenshot | `FIX_PLANNED` | Remove implementation details from normal create flow; retain a plain reason for locked edit |
| Browser form validation | `required` controls can prevent native submit before Angular custom validation | `FIX_PLANNED` | Add `novalidate` and browser-path regression coverage so the custom error is reachable |
| Text/action sizing and responsive breakpoint | Current source uses sub-14px text, 40px inline controls and 920px collapse | `FIX_PLANNED` | Align practical reading sizes, 44px target controls and 1024px tablet boundary |
| AD16 visual and behavior match | Implementation and local browser review pending | `NOT_VERIFIED` | Do not claim screen acceptance yet |
| Edit details and update body | User-approved scope keeps Edit gated; DD has no detail GET and #89 body is absent | `BLOCKED_BY_CONTRACT` | No #89 request or invented prefill |
| #73/#88 backend runtime | No current API error reproduced in this execution yet | `NOT_VERIFIED` | Inspect/modify server only if reproduced |

## CHANGES

- Files changed before implementation: worklog only.
- CONTEXT_UPDATES: none.
- Context pages changed: none.
- Implementation plan (recorded before source edits): update AD16 user-facing copy to match the source screen without exposing API internals or implying autosave; set the visual form title to the documented title; allow the custom title/course validation path to run by disabling native form interception; increase small page text/action target sizes and apply the documented 1024px breakpoint; add a regression assertion for native browser submit behavior; preserve #73/#88 request contracts and keep Edit locked.
- Assumptions: use existing local demo processes; do not write to a shared database; use headless Chrome/DevTools with temporary fixtures only if feasible and do not equate mocked API screenshots with backend acceptance.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `git status --short --branch` | Existing user modifications/untracked logs present; preserve them | `CHECKED` |
| Selector command above | 173 coding logs; selected 3; no shortage | `VERIFIED` |

## HANDOFF

- Remaining blockers: complete current-source/browser/API review; backend source is conditional on a reproduced matching API defect.
- Next owner/action: continue this task.
