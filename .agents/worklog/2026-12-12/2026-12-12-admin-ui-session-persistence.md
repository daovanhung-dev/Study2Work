---
task_id: "2026-12-12-admin-ui-session-persistence"
date: "2026-12-12"
primary_task_type: "coding"
secondary_task_types: ["test", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web auth services -> existing Study Server POST /auth/refresh contract (R-X01)"]
status: "IN_PROGRESS"
---

# Worklog: Chuẩn hóa UI Admin và duy trì phiên Study

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router and user-supplied task rules | Classify scope and follow repository workflow; supplied in task context | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, read-set, target, worklog rules | Mandatory global routing and evidence rules | `READ` |
| `.agents/context-map.md` | Canonical load flow and Study Web scope map | Route the Study Web implementation context | `READ` |
| `.agents/context-manifest.json` | `web-work/study-web`, server-study, workflow, skills, worklog registry | Verify registered paths/workflow/required context | `READ` |
| `.agents/project/agent-control.md` | READ_PLAN, leaf targets, silent execution and verification rules | Mandatory target and worklog behavior | `READ` |
| `.agents/target.md` | Active table structure and last rows | Preserve existing targets and add independently verifiable leaves | `READ` |
| `.agents/worklog/README.md` | Read-set and preflight contract | Create compliant task log and same-type history review | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Initialize this task's worklog | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Select exact-type coding worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md` | Relevant admin implementation carry-forward | Avoid repeating or contradicting current Admin work | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md` | Relevant shell/dashboard decisions | Preserve prior accepted visual and data decisions | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-create-study-admin-account.md` | Relevant local Admin environment and auth context | Identify constraints from recent Admin work | `READ` |
| `/home/daovanhung/.codex/skills/frontend-design/SKILL.md` | Frontend design principles already loaded in the prior context | Apply the user's explicitly requested design workflow | `READ_FROM_CONTEXT` |
| `.agents/project/INDEX.md` | Cross-scope context links | Auth consumes an existing server refresh contract | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope ownership and implementation rules | Study Web source scope | `READ` |
| `.agents/web-work/INDEX.md` | Study Web subcontext route | Find required screen implementation context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web coding boundaries | Follow frontend-specific rules | `READ` |
| `.agents/web-work/study/INDEX.md` | Screen workflow and source map | Route exact Admin/auth source areas | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web scope behavior and context guardrails | Update stale auth and Admin API #102 source status in the scope router | `CHANGED` |
| `.agents/web-study/design.md` | Visual, responsive, and accessibility requirements | Apply existing Study design language | `READ` |
| `.agents/web-study/frontend-rules.md` | Screen layering and UI conventions | Keep changes within established Angular architecture | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Preflight, implementation, tests, fixture cleanup | Follow registered Study Web screen workflow | `READ` |
| `.agents/server-study/AGENTS.md` | Server scope rules | Verify refresh endpoint contract without changing server | `READ` |
| `.agents/server-study/INDEX.md` | Auth route/runtime context links | Route to exact refresh endpoint source | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Refresh route registration | Confirm current endpoint wiring | `READ` |
| `.agents/server-study/core/runtime.md` | Auth/refresh runtime configuration | Confirm expiry and refresh rotation behavior | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Session state, login, refresh, logout | Implement Admin session persistence against current API | `CHANGED` |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | Session state and unauthorized refresh | Implement Student session persistence | `CHANGED` |
| `apps/study-client/src/app/core/auth/mentor-session.service.ts` | Session state and refresh/logout | Implement Mentor session persistence | `CHANGED` |
| `apps/study-client/src/app/app.config.ts` | App providers and bootstrap | Restore saved role sessions before protected route resolution | `CHANGED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin session and route guards | Prevent login flash and handle restore state | `CHANGED` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | Student session gate | Integrate session restore with Student routing | `CHANGED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.ts` | Mentor session gate | Integrate session restore with Mentor routing | `CHANGED` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Refresh handler only | Confirm request/response behavior and rotation | `PLANNED` |
| `apps/study-server/app/core/security/refresh_token.py` | Opaque token creation/hash validation | Confirm refresh token type and lifecycle | `PLANNED` |
| `apps/study-server/app/core/constants.py` | Auth expiry constants | Confirm default session lifetime | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | AD route groups | Inventory the complete Admin UI scope | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Shared authenticated shell | Normalize shared Admin shell structure | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Shared shell styles | Normalize widths, spacing, and responsive layout | `PLANNED` |
| `apps/study-client/src/styles.css` | Admin width and shared style rules | Replace inconsistent width tiers with agreed values | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface/` | Prototype implementation and references | Determine whether prototype is wired and safe to reuse | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/` | Page, UI, data-access, tests | Preserve API metrics/activity while simplifying presentation | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/` | Page, UI, data-access, tests | Preserve API-backed user records and normalize table | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/` | Page, UI, data-access, tests | Normalize user detail/actions | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/` | Page, UI, data-access, tests | Normalize user form/status management | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/` | Page, UI, data-access, tests | Normalize user activity/content view | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/` | Page, UI, data-access, tests | Preserve supported course list behavior and truthful unsupported states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/` | Page, UI, data-access, tests | Normalize course create/edit details | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/` | Page, UI, data-access, tests | Normalize course detail and boundary states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/` | Page, UI, data-access, tests | Normalize course status/actions | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD10/` | Page, UI, data-access, tests | Preserve moderation queue and empty state | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD11/` | Page, UI, data-access, tests | Normalize moderation detail/actions | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD12/` | Page, UI, data-access, tests | Normalize lesson list | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD13/` | Page, UI, data-access, tests | Normalize lesson creation/edit | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/` | Page, UI, data-access, tests | Normalize lesson detail/status | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD15/` | Page, UI, data-access, tests | Normalize quiz list | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD16/` | Page, UI, data-access, tests | Normalize quiz detail/actions | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/` | Page, UI, data-access, tests | Normalize quiz statistics and API-backed states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD18/` | Page, UI, data-access, tests | Normalize quiz questions/results | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD19/` | Page, UI, data-access, tests | Normalize notification list | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD20/` | Page, UI, data-access, tests | Remove only UI-created notification filler; retain API rows | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD21/` | Page, UI, data-access, tests | Normalize notification delivery/status view | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/` | Page, UI, data-access, tests | Normalize discussion list | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/` | Page, UI, data-access, tests | Normalize discussion detail/actions | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/` | Page, UI, data-access, tests | Remove proposed KPIs; retain truthful API #102 notice | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/` | Page, UI, data-access, tests | Preserve supported API #103 export and remove filler | `PLANNED` |
| `apps/study-client/package.json` | scripts and Angular version | Determine available verification commands | `PLANNED` |
| `apps/study-client/angular.json` | style registration and budgets | Keep shared styles wired and respect build constraints | `PLANNED` |

| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.ts` | Admin AD-01 page source | Audit/refactor the screen while preserving its source-backed data and states | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.html` | Admin AD-01 page source | Audit/refactor the screen while preserving its source-backed data and states | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.css` | Admin AD-01 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.spec.ts` | Admin AD-01 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.ts` | Admin AD-02 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.html` | Admin AD-02 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.css` | Admin AD-02 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.spec.ts` | Admin AD-02 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.ts` | Admin AD-03 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.html` | Admin AD-03 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.css` | Admin AD-03 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.spec.ts` | Admin AD-03 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.ts` | Admin AD-04 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.html` | Admin AD-04 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.css` | Admin AD-04 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.spec.ts` | Admin AD-04 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.ts` | Admin AD-05 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.html` | Admin AD-05 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.css` | Admin AD-05 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.spec.ts` | Admin AD-05 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Admin AD-06 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Admin AD-06 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.css` | Admin AD-06 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Admin AD-06 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.ts` | Admin AD-07 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html` | Admin AD-07 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.css` | Admin AD-07 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | Admin AD-07 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.ts` | Admin AD-08 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.html` | Admin AD-08 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.css` | Admin AD-08 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.spec.ts` | Admin AD-08 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.ts` | Admin AD-09 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.html` | Admin AD-09 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.css` | Admin AD-09 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.spec.ts` | Admin AD-09 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.ts` | Admin AD-10 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.html` | Admin AD-10 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.css` | Admin AD-10 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.spec.ts` | Admin AD-10 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.ts` | Admin AD-11 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.html` | Admin AD-11 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.css` | Admin AD-11 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.spec.ts` | Admin AD-11 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.ts` | Admin AD-12 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.html` | Admin AD-12 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.css` | Admin AD-12 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.spec.ts` | Admin AD-12 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.ts` | Admin AD-13 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.html` | Admin AD-13 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.css` | Admin AD-13 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.spec.ts` | Admin AD-13 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.ts` | Admin AD-14 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.html` | Admin AD-14 page source | Audit/refactor the screen while preserving its source-backed data and states | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.css` | Admin AD-14 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.spec.ts` | Admin AD-14 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.ts` | Admin AD-15 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.html` | Admin AD-15 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.css` | Admin AD-15 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.spec.ts` | Admin AD-15 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.ts` | Admin AD-16 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.html` | Admin AD-16 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.css` | Admin AD-16 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.spec.ts` | Admin AD-16 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.ts` | Admin AD-17 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.html` | Admin AD-17 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.css` | Admin AD-17 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.spec.ts` | Admin AD-17 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.ts` | Admin AD-18 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.html` | Admin AD-18 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.css` | Admin AD-18 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.spec.ts` | Admin AD-18 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.ts` | Admin AD-19 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.html` | Admin AD-19 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.css` | Admin AD-19 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.spec.ts` | Admin AD-19 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.ts` | Admin AD-20 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.html` | Admin AD-20 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.css` | Admin AD-20 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.spec.ts` | Admin AD-20 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.ts` | Admin AD-21 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.html` | Admin AD-21 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.css` | Admin AD-21 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.spec.ts` | Admin AD-21 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.ts` | Admin AD-22 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.html` | Admin AD-22 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.css` | Admin AD-22 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.spec.ts` | Admin AD-22 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.ts` | Admin AD-23 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.html` | Admin AD-23 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.css` | Admin AD-23 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.spec.ts` | Admin AD-23 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.ts` | Admin AD-24 page source | Audit/refactor the screen while preserving its source-backed data and states | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.html` | Admin AD-24 page source | Audit/refactor the screen while preserving its source-backed data and states | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.css` | Admin AD-24 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.spec.ts` | Admin AD-24 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.ts` | Admin AD-25 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.html` | Admin AD-25 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.css` | Admin AD-25 page source | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.spec.ts` | Admin AD-25 page source tests | Audit/refactor the screen while preserving its source-backed data and states | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.spec.ts` | Admin auth service tests | Extend restoration and token rotation coverage | `CHANGED` |
| `apps/study-client/src/app/core/auth/mentor-session.service.spec.ts` | Mentor auth service tests | Extend restoration and token rotation coverage | `PLANNED` |
| `apps/study-client/src/app/app.routes.ts` | Root and role route composition | Determine startup restore placement and protected route behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin child route composition | Verify the existing AD-25 export route before linking from AD-24 | `PLANNED` |
| `apps/study-client/src/app/main.ts` | Angular bootstrap entry | Confirm application initialization path | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Shared Admin shell template | Normalize content frame and navigation shell | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Shared Admin shell styles | Normalize shared responsive layout | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Student role gate template | Preserve route behavior during session restoration | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Student role gate styles | Avoid a login flash during restore | `PLANNED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.html` | Mentor role gate template | Preserve route behavior during session restoration | `PLANNED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.css` | Mentor role gate styles | Avoid a login flash during restore | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.ts` | Dashboard overview presentation | Retain API-backed metrics/activity and simplify decorative filler | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.html` | Dashboard overview markup | Retain API-backed metrics/activity and simplify decorative filler | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.css` | Dashboard overview styling | Apply agreed dashboard hierarchy and width | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-metrics.html` | Dashboard metric markup | Verify metrics are API-backed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-shortcuts.html` | Dashboard shortcut markup | Verify actions route only to supported screens | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Shared Admin detail styles | Normalize existing shared detail forms without affecting non-Admin UI | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.ts` | Unrouted Admin surface prototype | Confirm whether its placeholder UI is used before removal or reuse | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.html` | Unrouted Admin surface template | Audit source-created placeholder text | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.css` | Unrouted Admin surface styles | Determine styling scope before replacing or isolating it | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Shared Admin page rendering utilities | Reuse existing shared states if appropriate | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Shared Admin screen state model | Preserve loading/error/empty semantics | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/ui/ad24-screen.ui.ts` | Community impact report view model | Remove speculative metrics and retain unsupported API message | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/ui/ad25-screen.ui.ts` | Report export view model | Preserve only the source-backed export feature | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #101–#103 and refresh descriptors | Verify current client descriptors and route status | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Admin request transport | Confirm bearer auth and unauthorized handling | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Admin login/shell state | Integrate session restore without a login flash | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | Student layout gate | Integrate role restore | `PLANNED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.ts` | Mentor layout gate | Integrate role restore | `PLANNED` |
| `apps/study-client/src/app/app.config.ts` | Application providers | Add a coordinated auth restore initializer if supported by current wiring | `PLANNED` |
| `apps/study-client/src/styles.css` | Global Admin page-width rules | Standardize width tiers and common page structure | `PLANNED` |
| `apps/study-client/angular.json` | Global stylesheet registration and budgets | Keep shared styles bundled and respect build budgets | `PLANNED` |
| `apps/study-client/package.json` | Scripts and dependencies | Select repository-supported verification commands | `PLANNED` |

| `apps/study-client/src/app/app.routes.ts` | Root route composition | Determine root startup restore placement | `PLANNED` |
| `apps/study-client/src/app/main.ts` | Angular bootstrap entry | Confirm application initialization path | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin shell template | Normalize shared Admin shell structure | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Admin shell styles | Normalize shared responsive layout | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Student role gate template | Preserve routing during session restoration | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Student role gate styles | Avoid a login flash during restore | `PLANNED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.html` | Mentor role gate template | Preserve routing during session restoration | `PLANNED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.css` | Mentor role gate styles | Avoid a login flash during restore | `PLANNED` |
| `apps/study-client/src/app/core/auth/admin-session.service.spec.ts` | Admin auth service tests | Add refresh lifecycle coverage | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | Shared role login caller | Trace role login and session acceptance before adding persistence | `CHANGED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Shared login page caller | Verify Admin, Student and Mentor login route behavior | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts` | Shared role login tests | Preserve role verification while verifying persistent session acceptance | `CHANGED` |
| `apps/study-client/src/app/core/auth/student-session.service.spec.ts` | New Student auth service tests | Cover refresh persistence and restore for the role that has no current spec | `CHANGED` |
| `apps/study-client/src/app/core/auth/mentor-session.service.spec.ts` | Mentor auth service tests | Add refresh lifecycle coverage | `PLANNED` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Shared Study API transport | Confirm response/error envelope for refresh | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Admin API transport | Trace 401 handling and session clearing | `PLANNED` |
| `apps/study-client/src/app/core/http/student-api.service.ts` | Student API transport | Preserve 401 refresh retry behavior | `PLANNED` |
| `apps/study-client/src/app/core/http/mentor-api.service.ts` | Mentor API transport | Preserve request and refresh behavior | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | Refresh and report API descriptors | Verify current endpoint status | `PLANNED` |
| `apps/study-server/app/core/constants.py` | Auth expiry defaults | Confirm access and refresh token defaults | `PLANNED` |
| `apps/study-server/app/core/config.py` | Auth settings overrides | Confirm server-configured expiry behavior | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.ts` | Dashboard overview presentation | Retain source-backed data while simplifying filler | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.html` | Dashboard overview markup | Retain source-backed data while simplifying filler | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.css` | Dashboard overview styles | Apply common Admin width/hierarchy | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-metrics.html` | Dashboard metrics markup | Confirm visible metrics derive from API | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-shortcuts.html` | Dashboard shortcuts markup | Confirm shortcuts point to routed pages | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Shared Admin detail styles | Normalize common forms and details | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.ts` | Unrouted Admin prototype component | Confirm prototype is not consumed by pages | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.html` | Unrouted Admin prototype template | Identify UI-created placeholder content | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.css` | Unrouted Admin prototype style | Assess whether to remove or isolate its styles | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-renderers.ts` | Shared Admin state renderers | Reuse consistent loading/empty/error patterns | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Shared Admin state model | Preserve current page state semantics | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/ui/ad24-screen.ui.ts` | Community impact report view model | Remove unsupported speculative metrics | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD25/ui/ad25-screen.ui.ts` | Report export view model | Preserve supported export behavior | `PLANNED` |
| `apps/study-client/src/app/styles.css` | Admin shared styles | Check if a nested styles file exists and avoid assuming it | `PLANNED` |
| `apps/study-server/app/modules/admin/` | Filename inventory only | Locate API #103 source to verify the supported export route | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/guest/` | Filename inventory only | Locate API #18 source used by AD-25 operation polling | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/` | Filename inventory only | Locate the source owner of API #18 operation polling | `PLANNED` |
| `apps/study-server/app/modules/admin/api_103_admin_reports_community_impact_export/view.py` | Export request handler | Verify whether AD-25 export request is wired and which behavior it supports | `PLANNED` |
| `apps/study-server/app/modules/admin/api_103_admin_reports_community_impact_export/validate.py` | Export request validation | Confirm exact filter and format contract before changing the UI | `PLANNED` |
| `apps/study-server/app/modules/admin/api_103_admin_reports_community_impact_export/models.py` | Export request/response models | Verify API contract used by AD-25 | `PLANNED` |
| `apps/study-server/app/modules/admin/api_103_admin_reports_community_impact_export/__init__.py` | API #103 route declaration | Confirm route and middleware wiring | `PLANNED` |
| `apps/study-server/app/modules/shared/api_18_operations/view.py` | Operation status handler | Verify API #18 status polling used by AD-25 | `PLANNED` |
| `apps/study-server/app/modules/shared/api_18_operations/validate.py` | Operation ID validation | Verify operation lookup contract | `PLANNED` |
| `apps/study-server/app/modules/shared/api_18_operations/models.py` | Operation response model | Verify the response parsed by AD-25 | `PLANNED` |
| `apps/study-server/app/modules/shared/api_18_operations/__init__.py` | API #18 route declaration | Confirm exact operation status route | `PLANNED` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #18/#101–#103 and refresh descriptors | Verify exact client paths/statuses for existing Admin flows | `PLANNED` |
| `apps/study-server/app/api/v1.py` | API #102/#103 route composition | Confirm server route registration before marking client descriptor WIRED | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/` | API #102 implementation filename inventory | Locate current metrics/date/segment contract | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/view.py` | API #102 handler | Verify current supported report response | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/validate.py` | API #102 date/segment validation | Use only source-supported filter behavior | `PLANNED` |
| `apps/study-server/app/modules/admin/api_101_admin_reports_summary/validate.py` | Shared report period normalization | Honor exact optional date/default behavior used by API #102 | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/models.py` | API #102 input/response types | Implement an exact typed client model | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/query.py` | API #102 query projection | Verify four metric definitions before display | `PLANNED` |
| `apps/study-server/app/modules/admin/api_102_admin_reports_community_impact/__init__.py` | API #102 route declaration | Confirm route contract and middleware registration | `PLANNED` |
| `apps/study-server/tests/modules/admin/api_102_admin_reports_community_impact/test_admin_community_impact.py` | API #102 focused tests | Verify intended response/filter semantics | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/models/ad24-screen.model.ts` | Report model definition | Replace speculative metric model only with API-supported values | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/data-access/ad24-api-boundary.ts` | Client report boundary | Reuse existing validated API boundary | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-screen.model.ts` | Shared screen boundary type | Update AD24 source-state without inventing a boundary value | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-report.service.ts` | Admin #101 request/response pattern | Reuse the existing source-backed report parsing convention | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/models/ad01-report.model.ts` | API #101 report model | Check reusable shape before defining AD24 response model | `PLANNED` |
| `apps/study-client/src/app/core/http/api-envelope.ts` | API envelope type | Parse API #102 response with the existing response contract | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.spec.ts` | Current AD-24 component tests | Replace placeholder assertions with API-backed/loading/empty/error cases | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.css` | Current report styles | Rework report hierarchy and use the shared 1440px report width | `CHANGED` |

| `apps/study-client/src/app/core/auth/study-session-token-store.ts` | New role-scoped localStorage and refresh lock service | Share refresh-token storage, cross-tab sync and per-role lock | `CHANGED` |
| `apps/study-client/src/app/core/auth/study-session-restore.service.ts` | New app startup session restoration coordinator | Restore existing role sessions before routing | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD24/data-access/ad24-api.service.ts` | New API #102 read service | Call the source-wired community report endpoint with supported filters | `CHANGED` |
| `apps/study-client/src/app/features/admin/AD24/models/ad24-report.model.ts` | New validated API #102 response model | Render only the four source-backed metric keys | `CHANGED` |
| `apps/study-client/src/admin-design-system.css` | New final-loaded Admin shared stylesheet | Normalize all routed Admin widths and common heading/control tokens | `CHANGED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Khôi phục phiên Admin sau tải lại trang | Persist Admin refresh token and restore its session | Reload obtains a valid Admin session from `/auth/refresh` without showing login first |
| Khôi phục phiên Student sau tải lại trang | Persist Student refresh token and restore its session | Reload obtains a valid Student session from `/auth/refresh` |
| Khôi phục phiên Mentor sau tải lại trang | Persist Mentor refresh token and restore its session | Reload obtains a valid Mentor session from `/auth/refresh` |
| Đồng bộ xoay vòng refresh token giữa các tab | Serialize refresh requests and propagate rotated token/logout | Concurrent tabs continue using one current refresh token without invalidating the session |
| Chuẩn hóa khung chiều rộng Admin | Apply the 1120px and 1440px width tiers responsively | Shared layout and page groups use the agreed maximum widths and viewport gutters |
| Dùng mẫu tiêu đề và vùng thao tác Admin thống nhất | Apply shared title type and control/focus rules to all Admin routes | All 25 roots expose the selector used by the final-loaded shared Admin stylesheet |
| Chuẩn hóa nhóm màn người dùng và khóa học | Align AD-02–AD-09 layout and table/form states | Shared width/title/control rules apply to each route root; preserve API-backed rows and form states |
| Chuẩn hóa nhóm kiểm duyệt, bài học và bài kiểm tra | Align AD-10–AD-18 layout and state patterns | Shared responsive root and control rules apply; preserve supported read-only and mutation gates |
| Chuẩn hóa nhóm thông báo và thảo luận | Align AD-19–AD-23 layout and state patterns | Shared responsive root and control rules apply; preserve API records and user-created notification drafts |
| Chuẩn hóa nhóm báo cáo Admin | Align AD-24–AD-25 with supported report contracts | AD-24 loads API #102 date/segment aggregates and notes unsupported time series; AD-25 retains supported API #103 export |
| Dọn placeholder do UI tạo trong Admin | Remove speculative/mock UI content without filtering API results | AD-01 sample metric labels are gone, AD-14 stale mock status note is gone, and AD-24 shows source-backed metrics; API rows and meaningful editing drafts are preserved |
| Kiểm tra accessibility và responsive Admin | Verify representative page families at desktop/mobile and keyboard/zoom | No blocking reflow, focus, contrast, or keyboard issues in reviewed routes |
| Kiểm tra phiên xác thực ba vai trò | Verify role restore, token rotation, logout and failure cases | Focused tests cover all roles and the agreed refresh lifecycle |
| Xác minh Study Web sau thay đổi | Run focused Angular tests and production build | Test and build commands complete successfully |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `deno run --allow-read scripts/select-worklogs.mjs --type coding --limit 3` (Node unavailable; Deno fallback)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md`
    - carry_forward: AD-01 uses API #101 metrics and API #106 activity; recent visual work already established responsive sidebar/navigation and truthful empty/loading/error states. Preserve these changes and source-backed behavior.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md`
    - carry_forward: Admin brand/shell decisions and API #106 are already implemented locally; previous screenshot fixture was synthetic only, so do not treat it as server data.
  - path: `.agents/worklog/2026-12-12/2026-12-12-create-study-admin-account.md`
    - carry_forward: a Study Admin local-account task remains in progress in the tracker; this task does not modify account/database state and must preserve that work.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Keep Admin UI work scoped to AD-01–AD-25, but extend login persistence to all authenticated Study roles. Store refresh token in localStorage, keep access JWT in memory, restore through `/auth/refresh`; preserve API-backed data; remove only UI-created mock/placeholder content; retain a clear unsupported-API message; use 1120px form/detail and 1440px dashboard/list/report widths.
- Canonical contract/approved DD: Existing R-X01 `/auth/refresh` contract; Study Web design and screen workflow pages to be read.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Rows 259–272 | `0% → 40–100%` | Updated after focused tests, successful production build, shared CSS source checks, cross-tab lock tests and the blocked live-browser attempt; exact current values are in `.agents/target.md`. |

## CURRENT_BEHAVIOR

- Source/config: The three role services now keep access JWTs in memory and persist only role-scoped refresh token/session ID pairs. The app initializer restores available roles through the existing refresh route. Admin shell and routed pages receive shared width, heading, control, spacing and focus rules.
- Admin content: AD-01 no longer invents sample KPI labels, AD-14 no longer shows a stale developer note, and AD-24 uses the source-backed API #102 date/segment aggregate contract. API records are not filtered by draft/test wording.
- Runnable tests: Focused auth, SH-02, AD-01/14/24 tests pass 8 files/43 tests; AD-24 page tests cover supported metrics, date/segment filtering, invalid ranges and API unsupported errors.
- Runtime wiring: Existing `/auth/refresh` is wired in Study Server. Local browser refresh persistence and visual runtime remain to be verified.

## SOURCE_TRACE

```text
Study role layout -> role session service -> existing POST /auth/refresh -> Study Server refresh rotation -> auth payload -> role session state
Admin route -> page/data-access/UI -> Admin API services -> existing API responses -> rendered page states
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Existing Admin page layouts and placeholder content | User screenshots, Admin route source, global stylesheet and focused AD-01/14/24 source | `IMPLEMENTED_PENDING_VISUAL_QA` | Shared rules normalize the routed Admin width and controls; targeted UI-owned filler was removed |
| Session restoration lifecycle | Existing API #03 refresh route and current role session services | `IMPLEMENTED_TESTED_PENDING_BROWSER_RELOAD` | Refresh-only persistence across roles; access JWT remains memory-only |

## CHANGES

- Files changed: role token store, three role session services and specs, app initializer, login/logout/restore layouts, SH-02 login service/spec, AD-01 metric model/page/template/spec, AD-14 status copy/spec, AD-24 API client/model/page/styles/spec, API registry #102 state, shared Admin stylesheet and Angular style registration, shared auth feedback styles, Study Web context pages, worklog and target tracker.
- CONTEXT_UPDATES: Updated `.agents/web-work/study/AGENTS.md` and `INDEX.md` to describe the live source wiring and login persistence model.
- Context pages changed: Study Web scope router and Study Web source index.
- Assumptions: Refresh token is opaque and server-issued; localStorage keeps only refresh token and session ID; access JWT stays in memory; no API/DB changes. Preserve API records regardless of test/draft-like labels.
- Verification: Combined focused run passes 8 files/43 tests. Production build exits 0; Angular reports initial bundle 505.00 kB against a 500 kB warning and existing component-style warnings. All 25 Admin roots carry `data-screen-id`. Browser attachment for localhost was blocked by the desktop tool's missing network policy, so live visual QA is unavailable in this run. Agent context validation exits 1 on repo-wide db-admin missing-context/source, stale registry/source, and target tracker format/sequence issues; filtered output names no new target rows 259–272. `git diff --check` is pending.
- Target progress updates and completion evidence: Active rows 259–272 in `.agents/target.md` were revised after verification; browser-dependent targets remain below complete.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `deno run --allow-read scripts/select-worklogs.mjs --type coding --limit 3` | selected three recent exact-type worklogs | `VERIFIED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run test -- --include=src/app/features/admin/AD24/pages/ad24-page.spec.ts` | AD-24 focused component tests pass 5/5 after explicit change-detection updates | `VERIFIED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run test -- --include=src/app/core/auth/admin-session.service.spec.ts --include=src/app/core/auth/student-session.service.spec.ts --include=src/app/core/auth/mentor-session.service.spec.ts --include=src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts --include=src/app/features/admin/AD01/pages/ad01-page.spec.ts --include=src/app/features/admin/AD14/pages/ad14-page.spec.ts --include=src/app/features/admin/AD24/pages/ad24-page.spec.ts --include=src/app/features/admin/AD24/data-access/ad24-api.service.spec.ts` | 8 focused test files pass, 43/43 tests including role restore, refresh lock, simulated cross-tab restore, AD-01/14/24 and SH-02 | `VERIFIED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run build` | First run exited 1 because Student Layout stylesheet exceeded 8 KB; role-shared styles were moved into global `styles.css`, then the final build passed | `REPAIRED` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm run build` | Production build succeeds after moving role-shared feedback styles into global CSS and excluding checkbox/radio/hidden inputs from 44px control sizing; initial bundle 505.00 kB vs 500 kB warning; component-style warnings remain below the 8 kB error limit. | `VERIFIED` |
| CUA attach to existing `http://localhost:4200/admin` Chrome tab | Tool rejected browser attachment because this desktop app has no network policy; in-app browser unavailable | `BLOCKED_TOOL_POLICY` |
| `rg -n "data-screen-id|<main|<h1" apps/study-client/src/app/features/admin/AD{01..25}/pages/*.html` | All 25 AD-01–AD-25 page roots expose `data-screen-id`, which the shared Admin design system targets | `VERIFIED` |
| `node scripts/validate-agent-context.mjs` | Exits 1 on repo-wide db-admin missing-context/source, stale registry/source and existing target tracker format/sequence issues; filtered rerun names no added target rows 259–272 | `BLOCKED_BASELINE_CONTEXT_ERRORS` |
| `git diff --check` | No whitespace errors or conflict markers in the diff | `VERIFIED` |

## HANDOFF

- Remaining blockers: Live visual QA is blocked because CUA browser attachment requires a network policy unavailable in this desktop session. Agent context validation remains blocked by repository-wide errors outside this task's scope.
- Next owner/action: Implementation and available code verification are complete; review the visual result in the local browser after the desktop policy is available.
