---
task_id: "2026-12-12-admin-full-redesign-auth-session"
date: "2026-12-12"
primary_task_type: "coding"
secondary_task_types: ["fix"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web auth client -> existing Study Server /auth/refresh contract; verify before implementation, do not change backend/API without evidence"]
status: "IMPLEMENTED_WITH_VERIFICATION_BLOCKED"
---

# Worklog: Study Web Admin redesign and persistent sessions

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Router and task workflow | Route current source and mandatory implementation workflow | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Scope routing, skill/workflow registry, Study Web graph | Choose exact Study Web context | `READ` |
| `.agents/context-manifest.json` | Study Web skill/workflow registrations | Verify canonical skill/workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Read-set, target, worklog, execution sections | Apply task control | `READ` |
| `.agents/project/INDEX.md` | Cross-scope contract and project page graph | Route Web-to-Study Server refresh dependency | `READ` |
| `.agents/skills/INDEX.md` | Impeccable skill registry entries | Record whether the requested skill is registered in project context | `READ` |
| `.agents/target.md` | Current active target table | Preserve and update the sole live progress tracker | `READ` |
| `.agents/worklog/README.md` | Worklog preflight and lifecycle | Follow required worklog procedure | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Initialize this worklog correctly | `READ` |
| `scripts/select-worklogs.mjs` | Selector implementation/CLI | Select matching prior coding worklogs | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md` | Full selected coding worklog | Carry forward recent Admin source and verification evidence | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md` | Full selected coding worklog | Carry forward shared shell/dashboard work | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-ui-session-persistence.md` | Full selected coding worklog | Carry forward auth/session and Admin UI progress | `READ` |
| `.agents/skills/impeccable/SKILL.md` | Main skill instructions | Apply the requested design workflow | `READ` |
| `.agents/skills/impeccable/reference/init.md` | Product-truth capture workflow | Create/update only verified product facts before replacement-world design | `READ` |
| `.agents/skills/impeccable/reference/new-work.md` | New/replacement UI workflow | Apply requested Admin redesign sequence | `READ` |
| `.agents/skills/impeccable/reference/new-work-world.md` | Replacement visual world decisions | Follow required concept selection and design authority workflow | `READ` |
| `.agents/skills/impeccable/reference/mode-operate.md` | Operate-mode requirements | Design for Admin task completion and scanability | `READ` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Before-edit craft and accessibility requirements | Meet the mandatory quality floor before UI edits | `READ` |
| `.agents/skills/impeccable/reference/routing.md` | Design-work routing | Confirm applicable Impeccable command path | `READ` |
| `.agents/web-work/AGENTS.md` | Scope rules for Study Web | Apply Angular/web boundaries | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation scope | Apply source layering and screen rules | `READ` |
| `.agents/web-work/study/INDEX.md` | Admin routes, API wiring, current implementation map | Recheck task-specific source map | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen implementation and verification sequence | Follow Study Web screen workflow where applicable | `READ` |
| `.agents/web-study/design.md` | Existing shared design guide, Admin scope only | Replace Admin rules while preserving guidance for other roles | `READ` |
| `.agents/web-study/frontend-rules.md` | Angular structure and styling boundaries | Avoid architecture changes outside UI scope | `READ` |
| `.agents/server-study/AGENTS.md` | Study Server ownership and security boundary | Verify existing refresh contract without changing server | `READ` |
| `.agents/server-study/INDEX.md` | Refresh API route/module map | Find exact route source and test paths | `READ` |
| `.agents/server-study/apis/declared-routes.md` | R-X01/refresh route status | Confirm source-wired endpoint and contract | `READ` |
| `apps/study-client/src/app/features/admin/` | Filename inventory only | Identify all route/page sources for AD-01–AD-25 | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/layouts/admin/` | Filename inventory only | Identify shared shell, Admin login and routed layout sources | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/shared/SH02/` | Filename inventory only | Locate login form presentation/caller | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/auth/` | Filename inventory only | Locate role session, refresh and token store sources before declaring exact source paths | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | R-X01 descriptor only | Confirm the current refresh route id/method/path | `READ` |
| `apps/study-client/src/app/` | Filename inventory only for application bootstrap | Locate app initialization and Study API transport paths | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/app.config.ts` | App initializer registration | Verify refresh restore runs before route access | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Refresh request path/response handling | Trace the existing `/auth/refresh` consumer | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.spec.ts` | Refresh request tests | Reuse existing contract coverage and add only missing regression evidence | `READ` |
| `apps/study-client/src/styles.css` | Admin stylesheet import and global load order | Confirm the new scoped Admin system is loaded without affecting other roles | `READ` |
| `apps/study-client/src/admin-design-system.css` | Admin-only visual rules | Replace the prior Admin design authority after the new world is selected | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route table | Preserve all existing AD route paths and layout ownership | `READ` |
| `apps/study-client/src/app/features/admin/AD02/data-access/ad02-api.service.ts` | API #68 request/response mapping | Check if the existing Admin user list provides a safe total for learner accounts | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/models/ad02-screen.model.ts` | API #68 pagination, query types and display copy | Preserve exact role filtering and pagination semantics for the dashboard and review screen wording | `READ` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | API #73 request/response mapping | Check if the existing Admin course list provides a safe total for courses | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/models/ad06-screen.model.ts` | API #73 pagination, query types and display copy | Preserve exact course total semantics for the dashboard and review screen wording | `READ` |
| `apps/study-client/src/app/features/admin/AD24/data-access/ad24-api.service.ts` | API #102 report caller | Verify whether current Admin report data supports completion/popularity signals | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD24/models/ad24-report.model.ts` | API #102 metric projection and display copy | Preserve exact report metric meanings and unavailable states while auditing screen wording | `READ` |
| `apps/study-client/src/app/features/admin/admin-api.models.ts` | Shared current Admin API projection types | Reuse existing `Page` and `UserProfile` contracts without inventing fields | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-api-guards.ts` | Shared API envelope and pagination validators | Reuse exact validation before rendering new dashboard summaries | `PLANNED` |
| `apps/study-client/src/app/shared/ui/admin-detail-page.css` | Shared Admin detail layout styles | Re-skin AD-07/AD-13 without changing non-Admin pages | `READ` |
| `apps/study-client/src/app/shared/ui/admin-screen-surface.css` | Shared Admin surface styles | Confirm whether its old shared style is routed or only test-owned before changing it | `READ` |
| `apps/study-client/src/app/features/admin/AD02/ui/` | Filename inventory only | Locate the imported user-create dialog files before styling its current behavior | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/admin/AD02/ui/ad02-create-user-dialog.ts` | Create-user dialog component and event contract | Preserve current form state, validation, submission and focus behavior while redesigning | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/ui/ad02-create-user-dialog.html` | Create-user dialog template | Apply the Admin visual system to the existing user-create dialog | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/ui/ad02-create-user-dialog.css` | Create-user dialog styles | Apply the Admin visual system without changing Student/Mentor styles | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.css` | Current dashboard layout | Recompose the first screen after direction selection | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-shortcuts.html` | Existing supported dashboard actions | Keep only valid route actions in the first dashboard section | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-shortcuts.css` | Current shortcut presentation | Recompose existing actions without inventing dashboard queue data | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-shortcuts.ts` | Current dashboard shortcut behavior | Preserve supported navigation behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-metrics.html` | Four API-backed metric labels/states | Preserve the existing API #101 presentation contract | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.html` | Recent-activity content and states | Preserve API #106 truthful loading/error/empty/presented states | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-insights.service.ts` | Orchestration of existing Admin APIs #68, #73, and #102 | Supply the user-prioritized dashboard signals only from source-backed response fields | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-report.service.ts` | API #101 caller | Verify dashboard metric data source | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-activity.service.ts` | API #106 caller | Verify recent activity source and refresh behavior | `READ` |
| `apps/study-client/src/app/features/admin/AD01/models/ad01-report.model.ts` | Metric mapping and period behavior | Avoid changing KPI meanings/date semantics | `READ` |
| `apps/study-client/src/app/features/admin/AD01/models/ad01-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD03/models/ad03-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD04/models/ad04-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD05/models/ad05-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD07/models/ad07-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD08/models/ad08-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD09/models/ad09-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD10/models/ad10-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD11/models/ad11-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD12/models/ad12-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD13/models/ad13-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD14/models/ad14-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD15/models/ad15-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD16/models/ad16-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD17/models/ad17-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD18/models/ad18-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD19/models/ad19-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD20/models/ad20-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD21/models/ad21-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD22/models/ad22-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD23/models/ad23-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/src/app/features/admin/AD25/models/ad25-screen.model.ts` | Screen metadata and display copy | Review titles/descriptions as part of the all-screen UI copy audit | `READ` |
| `apps/study-client/public/` | Filename inventory only | Identify existing brand assets and avoid replacing a confirmed mark | `CHECKED_BY_TOOL` |
| `apps/study-server/app/api/v1.py` | Refresh route registration | Verify server caller and route composition | `READ` |
| `apps/study-server/app/` | Filename inventory only for auth/refresh-related modules | Identify refresh handler, token rotation and tests before exact reads | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/guest/api_03_auth_login/` | Filename inventory only | Locate refresh implementation file before exact source read | `CHECKED_BY_TOOL` |
| `apps/study-server/tests/modules/guest/api_03_auth_login/` | Filename inventory only | Locate existing refresh contract tests before exact test read | `CHECKED_BY_TOOL` |
| `.impeccable/working/admin-visual-contract.md` | Impeccable surface-brief body | Persist and verify the approved Admin direction and six build contract blocks | `READ` |
| `.impeccable/surfaces/features-admin-ad01-pages-ad01-page-html-83b360af.md` | Impeccable-generated surface brief | Verify the canonical surface brief contains all six approved direction blocks before implementation | `READ` |
| `.impeccable/briefs/` | Filename inventory only | Locate a prior surface brief before the required Impeccable read/update | `PLANNED` |
| `PRODUCT.md` | New root product-truth record, write target | Impeccable init requires confirmed product facts before new visual-world work | `UPDATED` |
| `DESIGN.md` | Replacement design authority | Record and review the selected Admin visual world without inheriting the old look | `READ` |
| `.agents/skills/impeccable/scripts/impeccable` | CLI command and flags | Run the required init/concept/capture workflow | `READ` |
| `.impeccable/mocks/decision/assigned.html` | Generated decision sketch | Inspect and correct the Admin world card before presentation | `CHECKED_BY_TOOL` |
| `.impeccable/mocks/decision/admin-visual-world.json` | Impeccable direction choices and decision-page payload | Present the required replacement-world choice and record the selected direction | `CHECKED_BY_TOOL` |
| `.impeccable/mocks/decision/model-pick.html` | Generated decision sketch | Inspect and correct the alternate world card before presentation | `PLANNED` |
| `.impeccable/mocks/decision/canon.html` | Generated decision sketch | Inspect and correct the category-standard card before presentation | `PLANNED` |
| `apps/study-client/angular.json` | Study Web style load order | Confirm which global/admin stylesheet owns routed style precedence | `READ` |
| `scripts/validate-agent-context.mjs` | Required final context validator | Validate the changed `.agents/` context before finishing | `READ` |
| `apps/study-client/package.json` | Existing build/test scripts | Use supported Study Web verification commands | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.css` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.html` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.ts` | Page template, page stylesheet or current caller/state source | Redesign the Admin presentation while preserving existing behavior and data wiring | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy and dashboard data-source changes | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD10/pages/ad10-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD12/pages/ad12-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD13/pages/ad13-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD15/pages/ad15-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD16/pages/ad16-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD17/pages/ad17-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD18/pages/ad18-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD19/pages/ad19-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD21/pages/ad21-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD22/pages/ad22-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD23/pages/ad23-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/features/admin/AD24/pages/ad24-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy and API #102 dashboard-source changes | `READ` |
| `apps/study-client/src/app/features/admin/AD25/pages/ad25-page.spec.ts` | Existing screen assertions | Identify assertions affected by user-visible copy changes | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.spec.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/admin-session.service.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/authorization-error.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/mentor-session.service.spec.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/mentor-session.service.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/student-session.service.spec.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/study-session-restore.service.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/core/auth/study-session-token-store.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.css` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.spec.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/__init__.py` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/models.py` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/validate.py` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |
| `apps/study-server/tests/modules/guest/api_03_auth_login/test_auth_login.py` | Authentication caller/state source | Verify existing all-role refresh restore and token rotation before deciding whether session code needs a change | `READ` |


## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| 259 | Khôi phục phiên Admin sau tải lại trang | Restore Admin session from a persisted refresh token | An Admin refresh reload restores the authenticated session; failed refresh clears it |
| 260 | Khôi phục phiên Student sau tải lại trang | Restore Student session from a persisted refresh token | A Student refresh reload restores the authenticated session |
| 261 | Khôi phục phiên Mentor sau tải lại trang | Restore Mentor session from a persisted refresh token | A Mentor refresh reload restores the authenticated session |
| 262 | Đồng bộ xoay vòng refresh token giữa các tab | Synchronize refresh-token rotation across tabs | Concurrent tabs use the rotated token without invalidating the session |
| 271 | Kiểm tra phiên xác thực ba vai trò | Verify the three role session lifecycle | Login, refresh failure, logout and role separation behave correctly |
| 274 | Chốt hướng thiết kế Admin qua Impeccable concept-seed | Lock an Impeccable replacement-world direction | User selects a direction before any visual implementation |
| 275 | Ghi hệ thống hình ảnh Admin đã chọn vào DESIGN.md | Record the selected Admin visual authority | DESIGN.md captures the selected system without inheriting the discarded Admin look |
| 276 | Giới hạn hướng dẫn Study Web cũ cho Student, Mentor và Guest | Preserve non-Admin design guidance | Shared Study Web guidance clearly excludes the new Admin visual system |
| 277 | Thiết kế lại shell Admin dùng chung | Redesign the authenticated Admin shell | Navigation, header and content frame use the selected direction across all Admin routes |
| 278 | Thiết kế lại đăng nhập Admin | Redesign Admin sign-in | Login uses the Admin world and keeps current credential/session behavior |
| 279 | Thiết kế lại AD-01 tổng quan | Redesign AD-01 | Existing shortcuts lead; API #101 counts retain their selected-period record-creation meaning; requested learner/course/progress/popularity signals appear only where current Admin APIs support them, with unsupported limits clear |
| 280 | Thiết kế lại AD-02 danh sách người dùng | Redesign AD-02 | User list and API-backed rows keep current filters and actions |
| 281 | Thiết kế lại AD-03 chi tiết người dùng | Redesign AD-03 | User detail preserves current profile fields and supported actions |
| 282 | Thiết kế lại AD-04 chỉnh sửa người dùng | Redesign AD-04 | Edit form preserves source-backed fields and validation |
| 283 | Thiết kế lại AD-05 trạng thái người dùng | Redesign AD-05 | Status screen preserves supported transitions and unavailable actions |
| 284 | Thiết kế lại AD-06 danh sách khóa học | Redesign AD-06 | Course rows, search/filter states and supported actions remain accurate |
| 285 | Thiết kế lại AD-07 chi tiết khóa học | Redesign AD-07 | Course detail preserves API fields and supported actions |
| 286 | Thiết kế lại AD-08 chỉnh sửa khóa học | Redesign AD-08 | Edit form preserves current fields, validation and unsupported-feature notices |
| 287 | Thiết kế lại AD-09 trạng thái khóa học | Redesign AD-09 | Status screen shows only source-supported transitions |
| 288 | Thiết kế lại AD-10 hàng đợi kiểm duyệt | Redesign AD-10 | Moderation queue preserves all API rows and filter behavior |
| 289 | Thiết kế lại AD-11 chi tiết kiểm duyệt | Redesign AD-11 | Review detail preserves source-backed content and available review actions |
| 290 | Thiết kế lại AD-12 danh sách bài học | Redesign AD-12 | Lesson list preserves current filters, rows and supported actions |
| 291 | Thiết kế lại AD-13 chi tiết bài học | Redesign AD-13 | Lesson detail preserves current fields and contract-gated actions |
| 292 | Thiết kế lại AD-14 cập nhật bài học | Redesign AD-14 | Read-only fields remain source-backed, with one concise capability notice and no repeated disabled-action filler |
| 293 | Thiết kế lại AD-15 danh sách bài kiểm tra | Redesign AD-15 | Quiz list preserves API rows and supported operations |
| 294 | Thiết kế lại AD-16 trình tạo bài kiểm tra | Redesign AD-16 | Builder preserves current question workflow and API-supported fields |
| 295 | Thiết kế lại AD-17 thống kê bài kiểm tra | Redesign AD-17 | Statistics show only current API-backed measures and states |
| 296 | Thiết kế lại AD-18 xóa bài kiểm tra | Redesign AD-18 | Destructive action remains gated wherever policy/preview is unavailable |
| 297 | Thiết kế lại AD-19 danh sách thông báo | Redesign AD-19 | Notification list preserves API records, filters and status |
| 298 | Thiết kế lại AD-20 soạn thông báo | Redesign AD-20 | Compose screen preserves supported recipient and send behavior |
| 299 | Thiết kế lại AD-21 chi tiết thông báo | Redesign AD-21 | Notification detail preserves current data and unsupported status notices |
| 300 | Thiết kế lại AD-22 hàng đợi thảo luận cần xử lý | Redesign AD-22 | Reported discussion queue preserves API rows and available filters |
| 301 | Thiết kế lại AD-23 chi tiết thảo luận | Redesign AD-23 | Discussion detail preserves content and only source-supported moderation actions |
| 302 | Thiết kế lại AD-24 báo cáo tác động cộng đồng | Redesign AD-24 | Report uses current API metrics and clearly labels unavailable capability |
| 303 | Thiết kế lại AD-25 xuất báo cáo | Redesign AD-25 | Export flow preserves API #103/#18 behavior and current unsupported notices |
| 304 | Kiểm tra responsive Admin ở 320px, tablet và desktop | Review responsive layout across Admin screens | All 25 screens remain usable at 320px, tablet and desktop widths |
| 305 | Kiểm tra keyboard, focus và tương phản trong UI Admin | Review Admin keyboard, focus and contrast behavior | Keyboard access, focus visibility and text/control contrast pass the craft floor |
| 306 | Build Study Web sau thiết kế lại Admin | Build Study Web | The existing production build completes successfully |
| 307 | Xác minh context registry sau thay đổi tài liệu thiết kế | Validate changed agent context | Context validation reports no new errors attributable to this task |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `deno run --allow-read=scripts,.agents/worklog scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md`
    - carry_forward: AD-01 API #101 metrics and API #106 activity are source-backed; preserve the prior responsive shell, truthful loading/error/empty states, and do not fabricate activity or claim deployment/runtime proof.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md`
    - carry_forward: shared Admin logo/sidebar and AD-01 activity work already exist; prior layout QA included synthetic fixtures, so recheck current rendered UI and don't treat fixtures as API data.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-ui-session-persistence.md`
    - carry_forward: source already stores only role-scoped refresh credentials while access JWTs stay memory-only; existing `/auth/refresh` restore and cross-tab coordination were reported as implemented/tested; Admin width tiers and shared selectors already span 25 page roots. Continue incomplete visual targets and reverify current behavior.
- shortage: `none`

## Init interview

- User confirmed the primary Admin audience and task set from the prompt: account, course, content, quiz, moderation, notification/discussion and reporting work; no distinct positioning claim is confirmed.
- User selected the category-standard direction: a familiar, neutral Admin workspace in white, navy and blue.
- When asked for product references, the user instead prioritized four dashboard signals: learner count, course volume, learner completion progress, and most popular courses. No reference product names were supplied; use a category-standard craft bar and preserve the stated API boundary.
- Impeccable `init` can record the confirmed facts and leave positioning open; do not make product claims from visual references.

## EXPECTED_BEHAVIOR

- Requirement: redesign Admin sign-in, shared shell, and AD-01–AD-25 as one white/navy/blue workspace; keep Student/Mentor/Guest design guidance; preserve API rows and drafts; explain unsupported API capabilities plainly.
- Session behavior requested for every Study role is already present in the current source: refresh token/session ID in localStorage, access JWT in memory, and restore through the existing `/auth/refresh` contract. Do not rework or widen that behavior during this Admin visual pass.
- Dashboard priorities from the user: learner count, course volume, learner completion progress, and popular courses. Source-supported meanings are total STUDENT accounts from API #68, total courses from API #73, and course-completion events in the selected range from API #102. Per-learner progress rates and popularity ranking remain unavailable; do not imply either is measured.
- Existing API #101 cards continue to mean records created within the selected range. Keep those secondary to the existing work shortcuts and the requested overview signals.
- Craft bar supplied by the user: a polished, familiar learning-management workspace that makes learner volume, courses, completion, and course interest easy to scan; no competitor products were named.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| 264 Dùng mẫu tiêu đề và vùng thao tác Admin thống nhất | `75% → removed` | Superseded by the full Admin visual-system replacement; leaf targets 279–303 track the screens. |
| 265 Chuẩn hóa nhóm màn người dùng và khóa học | `50% → removed` | Superseded and split into AD-02–AD-09 leaf targets. |
| 266 Chuẩn hóa nhóm kiểm duyệt, bài học và bài kiểm tra | `50% → removed` | Superseded and split into AD-10–AD-18 leaf targets. |
| 267 Chuẩn hóa nhóm thông báo và thảo luận | `50% → removed` | Superseded and split into AD-19–AD-23 leaf targets. |
| 268 Chuẩn hóa nhóm báo cáo Admin | `90% → removed` | Superseded and split into AD-24 and AD-25 leaf targets. |
| 269 Dọn placeholder do UI tạo trong Admin | `90% → removed` | Per-screen acceptance preserves API data and removes only UI-owned filler. |
| 270 Kiểm tra accessibility và responsive Admin | `40% → removed` | Replaced by separate responsive and keyboard/focus/contrast targets. |
| 273 Ghi nhận product truth Study Web trong PRODUCT.md | `0% → 100%` | User confirmed Admin audience/tasks and no distinct positioning; PRODUCT.md records those facts and sourced API limits. |
| 274 Chốt hướng thiết kế Admin qua Impeccable concept-seed | `— → 100%` | User selected a familiar white, navy and blue workspace. |
| 275 Ghi hệ thống hình ảnh Admin đã chọn vào DESIGN.md | `— → 85%` | `DESIGN.md` was created from the selected direction and implementation tokens; finish review remains. |
| 276 Giới hạn hướng dẫn Study Web cũ cho Student, Mentor và Guest | `— → 100%` | Shared guide now preserves those role journeys and links Admin to its separate authority. |
| 277 Thiết kế lại shell Admin dùng chung | `— → 75%` | New shell and responsive rules are implemented; live visual review remains. |
| 278 Thiết kế lại đăng nhập Admin | `— → 75%` | Sign-in presentation is redesigned; runtime state review remains. |
| 279 Thiết kế lại AD-01 tổng quan | `— → 80%` | Action-first layout and sourced API #68/#73/#102 signals implemented; build and visual QA remain. |
| 280 Thiết kế lại AD-02 danh sách người dùng | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 281 Thiết kế lại AD-03 chi tiết người dùng | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 282 Thiết kế lại AD-04 chỉnh sửa người dùng | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 283 Thiết kế lại AD-05 trạng thái người dùng | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 284 Thiết kế lại AD-06 danh sách khóa học | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 285 Thiết kế lại AD-07 chi tiết khóa học | `— → 80%` | Detail title and unsupported-action notice are clearer; a supported lesson-list route is now linked. Build/render confirmation remains. |
| 286 Thiết kế lại AD-08 chỉnh sửa khóa học | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 287 Thiết kế lại AD-09 trạng thái khóa học | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 288 Thiết kế lại AD-10 hàng đợi kiểm duyệt | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 289 Thiết kế lại AD-11 chi tiết kiểm duyệt | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 290 Thiết kế lại AD-12 danh sách bài học | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 291 Thiết kế lại AD-13 chi tiết bài học | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 292 Thiết kế lại AD-14 cập nhật bài học | `— → 85%` | Repeated lock copy was consolidated; source fields are keyboard-focusable readonly values and empty content has an honest empty state. Build/render confirmation remains. |
| 293 Thiết kế lại AD-15 danh sách bài kiểm tra | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 294 Thiết kế lại AD-16 trình tạo bài kiểm tra | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 295 Thiết kế lại AD-17 thống kê bài kiểm tra | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 296 Thiết kế lại AD-18 xóa bài kiểm tra | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 297 Thiết kế lại AD-19 danh sách thông báo | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 298 Thiết kế lại AD-20 soạn thông báo | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 299 Thiết kế lại AD-21 chi tiết thông báo | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 300 Thiết kế lại AD-22 hàng đợi thảo luận cần xử lý | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 301 Thiết kế lại AD-23 chi tiết thảo luận | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 302 Thiết kế lại AD-24 báo cáo tác động cộng đồng | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 303 Thiết kế lại AD-25 xuất báo cáo | `— → 65%` | Shared visual system and screen-specific copy cleanup applied; confirm the built route and states before completion. |
| 304 Kiểm tra responsive Admin ở 320px, tablet và desktop | `— → 40%` | Responsive rules exist; rendered review remains. |
| 305 Kiểm tra keyboard, focus và tương phản trong UI Admin | `— → 55%` | Shared focus/control styling and readonly Admin fields were source-reviewed; visual contrast and browser keyboard checks remain. |
| 306 Build Study Web sau thiết kế lại Admin | `— → 0%` | `npm run build` was attempted but this environment has no `npm` executable. |
| 307 Xác minh context registry sau thay đổi tài liệu thiết kế | `— → 0%` | Validator ran through Deno but returned `AGENT_CONTEXT_INVALID`; acceptance remains blocked. |
## CURRENT_BEHAVIOR

- Source/config: `admin.routes.ts` routes all 25 screens under `AdminLayout`; the `/admin` sign-in form is an unauthenticated branch in that layout. Existing Admin design CSS sets 1120px detail/form and 1440px wide-page widths and targets all Admin page roots.
- Source/config: `StudySessionTokenStore` persists only role-scoped refresh token/session ID pairs; each authenticated role keeps access JWT in memory. `app.config.ts` restores Admin, Student and Mentor before routing. API R-X01 is source-only in the registry but explicitly callable; Study Server mounts `POST /api/v1/auth/refresh`, rotates refresh tokens, and returns the new pair.
- Screen source: AD-01 now puts existing route shortcuts first, then the requested overview cards. The cards use API #68 STUDENT pagination total, API #73 course pagination total, and API #102 `course_completions` for the selected range. API #101 record-creation metrics are retained in a secondary disclosure; API #106 activity remains below. The server-health notice remains unsupported/clear.
- Dashboard signal discrepancy: API #102 exposes course-completion counts, not completion rates by learner; none of the reviewed Admin APIs ranks course popularity. The UI labels the former as selected-period completion events and the latter as unavailable. API #101 is not relabeled.
- Screen source: visible API numbers, internal server names, screen codes, signed-int64 jargon, and response-jargon were removed from the Admin templates. AD-14 now shows source fields as focusable readonly values with one consolidated capability notice; user-entered previews/drafts on AD-04/08/16 remain. API-returned DRAFT/test-like records are not filtered.
- Runtime/tests: auth persistence was already implemented and verified in prior scoped work; current source confirms the all-role refresh restore and this task leaves it untouched. The Admin stylesheet loads last in `angular.json`. No local browser/runtime is available, the build is blocked because this environment has no Node/npm, and the required context validator returned `AGENT_CONTEXT_INVALID`.

## SOURCE_TRACE

```text
SH02 or Admin /admin login -> role session login -> POST API #03 -> validate role and token payload -> store refresh token/session ID in localStorage and access JWT in service memory
appConfig initializer -> StudySessionRestoreService -> Admin/Student/Mentor restoreSession -> R-X01 POST /auth/refresh -> Study Server refresh handler atomically rotates refresh token -> role session/profile restored before route rendering
Admin route -> AdminLayout -> authenticated RouterOutlet -> AD-01..AD-25 page -> screen-local data-access -> existing Admin API -> page model/UI state
AD-01 -> existing route shortcuts first -> #68 STUDENT account total + #73 course total + #102 selected-range course-completion count -> #101 secondary record-creation metrics -> #106 recent activity
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Impeccable skill registration | Explicit user request and `.agents/skills/impeccable/SKILL.md`; project registry search found no `impeccable` entry | `USER_DIRECTIVE_APPLIES; REGISTRY_NOT_WIRED` | Follow the requested skill without claiming it is project-registered; do not change unrelated registry wiring |
| Visual direction | User chose the category-standard card; the follow-up named dashboard signals rather than reference products | `LOCKED_CATEGORY_STANDARD; NO_REFERENCE_PRODUCTS_SUPPLIED` | Use a neutral white/navy/blue workspace; treat the four requested signals as priorities and retain explicit limits where APIs do not support them |
| Dashboard summary vs requested signals | Existing APIs #68/#73/#102 provide learner-account, course and completion-event totals; per-learner progress and popularity ranking are absent | `RESOLVED_WITH_EXACT_LABELS` | Use supported totals, call completions events, and state both missing measures clearly |
| Internal contract copy in Admin UI | Screen copy scan and Impeccable reviewer feedback; unsupported gates and genuine user drafts remain | `CLEANUP_APPLIED; SOURCE_REVIEWED` | Keep concise notices and sourced values; browser review remains unverified |

## CHANGES

- Files changed: `PRODUCT.md`, root `DESIGN.md`; `.agents/target.md`, `.agents/web-study/design.md`, and this worklog; Impeccable decision/surface artifacts; `admin-design-system.css`; Admin shell HTML/CSS; AD-01 overview/page and an orchestration service over existing APIs; AD-02–AD-25 templates, visible errors, selected form copy and affected existing assertions. See Git diff for the exact path list.
- CONTEXT_UPDATES: `PRODUCT.md` records verified product truth and the API-backed dashboard signal boundary. `.agents/web-study/design.md` preserves Guest/Student/Mentor guidance and points Admin to its new design authority. No API contract or backend changed.
- Assumptions: API rows, including DRAFT/test-like rows, are kept. Existing user-entered draft behavior and unsupported API notices remain. Auth/session behavior was already implemented and is outside the Admin UI source changes.
- Process note: one broad `pages/*.ts` text search included existing `*.spec.ts` files before their exact paths had been added to READ_PLAN. The affected screen specs were then declared and their copy assertions updated. No test runner was executed.
- Target progress updates and completion evidence: direction locked; source implementation and Impeccable review/documenter are complete. Build and rendered responsive/keyboard review remain unverified; context validation is blocked by `AGENT_CONTEXT_INVALID`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `deno run --allow-read=scripts,.agents/worklog scripts/select-worklogs.mjs --type coding --limit 3` | Selected the three current coding worklogs recorded above | `CHECKED_BY_TOOL` |
| `npm run build` in `apps/study-client` | Exit 127: `/bin/bash: npm: command not found`; `node` is also absent | `BLOCKED_ENVIRONMENT` |
| `deno run --allow-read=. scripts/validate-agent-context.mjs` | Returned `AGENT_CONTEXT_INVALID`; reported target tracker format/sequence errors and unresolved context-resource/path findings | `FAILED_CONTEXT_VALIDATION` |
| `curl --max-time 5 -sS -I http://localhost:4200/admin` | Connection refused; no local Admin preview is running | `BLOCKED_RUNTIME` |
| `mcp__cua_repl` browser discovery/open | No browser surfaces available; in-app browser reported unavailable | `BLOCKED_RUNTIME` |
| `impeccable detect --json` | Attempted once; `/bin/bash: impeccable: command not found` | `BLOCKED_TOOLING` |
| Admin template/internal-copy scan | No visible API number, server-internal name, screen code, signed-int64 term, or response jargon remains in the 25 page templates | `CHECKED_BY_TOOL` |
| `Impeccable design documenter` | Wrote `DESIGN.md`; root reviewed the palette, layout, states and role boundary | `CHECKED_BY_TOOL` |
| `Impeccable source reviewer` | Four initial findings were fixed; follow-up confirmed AD07 API/navigation truth and AD14 keyboard focus | `CHECKED_BY_TOOL` |
| `rg -n -C4 "admin-design-system|styles.css|styles" apps/study-client/angular.json` | Admin-only system is the final global style entry, after page styles | `CHECKED_BY_TOOL` |

## HANDOFF

- Remaining blockers: no user decision is pending. The selected direction and Admin craft bar are explicit; no named competitor product was provided. Preserve the current API-only boundary.
- Next owner/action: provide a Node/npm-enabled environment, run the Study Web production build, review responsive/keyboard states in a browser, and resolve repository-wide context-validator findings before marking those targets complete.
