---
task_id: "2026-12-21-work-web-topcv-blue-ui-redesign"
date: "2026-12-21"
primary_task_type: "coding"
secondary_task_types: ["docs"]
project_scopes: ["web-work", "server-work"]
cross_scope_dependencies: ["server-work-runtime-for-visual-review-only"]
status: "COMPLETED_WITH_LIMITATION"
---

# Worklog: Redesign toàn bộ Work Web theo cảm hứng TopCV, tông xanh biển

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Full router | Follow mandatory scope, worklog, tracker and evidence rules | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Work Web branch and scope tree | Confirm React Work Web ownership and exclude mobile/server | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Current three-column tracker | Preserve existing targets and add independent Work Web leaf targets | `READ_FROM_CONTEXT` |
| `.agents/worklog/README.md` | Worklog and target rules | Follow READ_PLAN and completion evidence requirements | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Full template | Use required audit sections | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Full script | Select prior coding logs | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-19/grouped-commits.md` | Prior coding worklog | Carry forward worktree preservation conventions | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-18/docker-production-stack.md` | Prior coding worklog | Carry forward verification and runtime-boundary evidence rules | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-17/agent-browser-skill-install.md` | Prior coding worklog | Carry forward browser evidence and preservation conventions | `READ_FROM_CONTEXT` |
| `.agents/web-work/MAP.md` | Work Web route | Select React Work Web subcontext | `READ_FROM_CONTEXT` |
| `.agents/web-work/work-web/MAP.md` | UI/feature route | Select Work Web contexts and source files | `READ_FROM_CONTEXT` |
| `.agents/server-work/MAP.md` | Local Work API runtime and asset serving | Check whether the service can be started for representative workspace visual review; no server code changes | `READ` |
| `.agents/server-work/architecture.md` | Work API service start composition | Determine the smallest supported local runtime command | `READ` |
| `.agents/server-work/core/runtime-http.md` | Runtime and HTTP availability | Identify startup dependencies and whether a local preview can serve workspace data/media | `READ` |
| `apps/work-server/src/utils/constants.ts` | DB host locality only; never print credentials or other DB config | Avoid connecting the visual-review server to a remote environment | `HOST_CHECK_REMOTE` |
| `apps/work-server/public/img/logo-nobr.png` | Existence/path check only | Verify the existing Study2Work logo asset served by Work API static middleware | `PRESENT` |
| `apps/work-server/package.json` | `scripts` and `engines` only | Discover the existing local Work service start script | `READ_CONFIG_ONLY` |
| `.agents/web-work/architecture.md` | Work source ownership and presentation foundation | Bound changes to React and shared UI | `READ_FROM_CONTEXT` |
| `.agents/web-work/modules/README.md` | Work app shell, pages and UI ownership | Map all surfaces to source | `READ_FROM_CONTEXT` |
| `.agents/web-work/AGENTS.md` | Matching Work Web UI rule | Preserve React, API, auth and placeholder boundaries | `READ_FROM_CONTEXT` |
| `.agents/web-work/conventions.md` | Work Web source conventions | Use existing semantic tokens and primitives | `READ_FROM_CONTEXT` |
| `.agents/web-work/dependencies.md` | Work Web dependencies and proxy constraints | Avoid package/runtime boundary changes | `READ_FROM_CONTEXT` |
| `.agents/project/design.md` | Shared baseline and role/content rules | Preserve other apps and existing product behavior | `READ_FROM_CONTEXT` |
| `.agents/project/workflows.md` | Coding workflow | Follow project coding workflow | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/SKILL.md` | Full skill | Apply required redesign workflow and quality checks | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/init.md` | Product truth and PRODUCT.md scope | Complete Work-specific product record before redesign | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/shape.md` | Discovery and design brief | Carry confirmed audience, goal and boundaries into implementation | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/new-work.md` | Replacement visual world and implementation workflow | Establish the replacement direction before UI edits | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/new-work-world.md` | New/replacement world procedure | Follow visual direction decision and documentation process | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/mode-operate.md` | Operate design boundaries | Keep job platform tasks and standard controls primary | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/document.md` | DESIGN.md and token capture requirements | Document the replacement visual system at its Work Web boundary | `READ_FROM_CONTEXT` |
| `.impeccable/design.json` | Existing top-level design sidecar title/scope and structure | Preserve the pre-existing Study Web sidecar while documenting only Work Web | `READ` |
| `.agents/skills/impeccable/reference/document.md` | Sidecar/write-boundary guidance for parallel app-specific design systems | Choose a non-conflicting Work Web documentation boundary | `READ` |
| `.agents/skills/impeccable/reference/new-work.md` | `Record the decision` and `Documentation and close` | Record the pinned direction and final artifact rules | `PLANNED` |
| `.agents/skills/impeccable/scripts/impeccable` | `serve-question --schema`; `concept-seed --scope direction --mode operate` | Build the required direction decision page from the canonical payload schema and seeded candidates | `CHECKED_BY_TOOL` |
| `.agents/skills/impeccable/scripts/impeccable` | `surface-brief read apps/work-client/web/src/pages/PublicPages.tsx` | Resolve whether Work Web already has a persisted surface brief | `CHECKED_BY_TOOL` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Full craft floor | Apply immediately before UI edits | `READ_FROM_CONTEXT` |
| `PRODUCT.md` | Work Web-specific product truth, audience and constraints | Required before new-work because Impeccable context found no product file | `CREATED_AND_REVIEWED` |
| `apps/work-client/web/DESIGN.md` | Replacement Work Web design system | Record durable visual direction inside the authorized Work Web boundary | `CREATED_AND_REVIEWED` |
| `.impeccable/work-web/design.json` | Work Web sidecar token and component record | Keep the Work Web design tokens separate from the existing Study Web sidecar | `CREATED_AND_VALIDATED` |
| `.impeccable/surfaces/apps-work-client-web-src-pages-publicpages-tsx.md` | Work Web surface direction contract | Record the chosen direction, first viewport and interaction thesis | `CREATED` |
| `.impeccable/mocks/decision/work-web-blue-world.json` | Direction-card payload | Record the unused reference decision attempt; the user's explicit TopCV/blue brief is binding | `CREATED_UNSELECTED` |
| `.impeccable/mocks/decision/assigned.html` | First viewport sketch | Initial exploratory sketch, not the selected product direction | `CREATED_UNSELECTED` |
| `.impeccable/mocks/decision/model-pick.html` | First viewport sketch | Initial exploratory sketch, not the selected product direction | `CREATED_UNSELECTED` |
| `.impeccable/mocks/decision/canon.html` | First viewport sketch | Initial exploratory sketch, not the selected product direction | `CREATED_UNSELECTED` |
| `apps/work-client/web/src/app/router.tsx` | Routes, aliases, role guards and page bindings | Preserve every existing destination and access rule | `READ_FROM_CONTEXT` |
| `apps/work-client/web/src/app/router.test.ts` | Route and access guard assertions | Preserve current route behavior while changing presentation | `PLANNED` |
| `apps/work-client/web/src/App.tsx` | Query and auth providers | Preserve app-level wiring | `PLANNED` |
| `apps/work-client/web/src/main.tsx` | Root render and stylesheet import | Confirm visual stylesheet entry | `PLANNED` |
| `apps/work-client/web/src/shared/api/work.ts` | Existing endpoint names and request/mutation behavior used by page components | Avoid changing the API boundary during page markup work | `PLANNED` |
| `apps/work-client/web/src/layouts.tsx` | Public and role workspace shells | Redesign shared navigation without changing route behavior | `READ_FROM_CONTEXT` |
| `apps/work-client/web/src/pages/PublicPages.tsx` | Public screen inventory and handlers | Preserve search, auth and registration behavior | `READ_FROM_CONTEXT` |
| `apps/work-client/web/src/pages/WorkspacePages.tsx` | Student/business screen inventory, states and handlers | Preserve current queries, mutations and static surfaces | `READ_FROM_CONTEXT` |
| `apps/work-client/web/src/shared/ui/Primitives.tsx` | Existing primitive contracts | Retain compatible public component APIs | `READ_FROM_CONTEXT` |
| `apps/work-client/web/src/shared/ui/States.tsx` | Loading/error/empty states | Preserve state semantics and recovery behavior | `READ_FROM_CONTEXT` |
| `apps/work-client/web/src/styles/main.css` | Current tokens, responsive rules and shared selectors | Replace Work Web visual system at its source | `READ_FROM_CONTEXT` |
| `apps/work-client/web/index.html` | Font and asset loading | Preserve installed assets and avoid new runtime dependencies | `READ_FROM_CONTEXT` |
| `apps/work-client/web/README.md` | Runtime and API proxy notes | Keep same-origin and development boundaries | `READ_FROM_CONTEXT` |
| `apps/work-client/web/package.json` | Stack and scripts | Confirm existing React/Vite tooling | `READ_FROM_CONTEXT` |
| `apps/work-client/web/public/img/logo-nobr.png` | Existence/path check only | Resolve broken existing logo URLs visible in desktop and mobile captures | `CHECKED_NOT_PRESENT_IN_WORK_WEB` |
| `apps/work-client/web` | File names matching `logo|brand` | Check for an available local Work Web mark before replacing the broken URL with the wordmark | `CHECKED_NOT_FOUND` |
| `apps/study-client/public/img/logo-nobr.png` | Existing Work logo source path | Locate the shared app's existing logo for the Work Web deployment | `CHECKED_NOT_PRESENT_IN_STUDY_WEB` |
| `package.json` | Package manager and install/workspace configuration | Resolve the documented npm/pnpm discrepancy before verification | `READ` |
| `package-lock.json` | Root dependency lockfile | Confirm available install path for Work Web verification | `READ` |
| `https://www.topcv.vn/` | Home navigation, search and featured jobs | Ground the visual reference in current page structure | `READ_FROM_CONTEXT` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Establish Work Web product and visual direction | Record confirmed Work-only product truth and blue visual direction | Work-scoped product/design docs and surface brief agree on audience, blue palette, Operate mode and preserved capabilities |
| Redesign public Work Web screens | Apply the new shared system to public home, role selection, auth and status screens | Routes render in the new system; existing links, fields and submission behavior remain intact |
| Redesign Student Work Web screens | Apply the new system across Student workspace routes | Existing navigation, query/mutation handlers, static states and role guard remain intact |
| Redesign Business Work Web screens | Apply the new system across Business workspace routes | Existing navigation, form and candidate actions, static states and role guard remain intact |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-19/grouped-commits.md`
    - carry_forward: Preserve unrelated existing worktree changes.
  - path: `.agents/worklog/2026-12-18/docker-production-stack.md`
    - carry_forward: Distinguish configuration/build evidence from runtime evidence.
  - path: `.agents/worklog/2026-12-17/agent-browser-skill-install.md`
    - carry_forward: Record browser evidence directly and preserve user-owned files.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Redesign all Work Web public, Student and Business UI using a blue, TopCV-inspired recruitment marketplace direction.
- Canonical contract/approved DD: User brief and current React route/component/API behavior; no new feature contract.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Establish Work Web product and visual direction | `0% → 100%` | Work-only PRODUCT.md, surface direction contract, `apps/work-client/web/DESIGN.md` and scoped sidecar agree on the pinned TopCV-like sea-blue direction, audience and behavior boundary |
| Redesign public Work Web screens | `0% → 100%` | Final public home and role-selection desktop/mobile captures inspected; Impeccable finish verdict `ship` for Work Web presentation |
| Redesign Student Work Web screens | `0% → 85%` | Shared UI system and source/build verified; protected Student workspace could not be opened without connecting the Work server to a remote DB; user accepted source-level review |
| Redesign Business Work Web screens | `0% → 85%` | Shared UI system and source/build verified; protected Business workspace could not be opened without connecting the Work server to a remote DB; user accepted source-level review |

## CURRENT_BEHAVIOR

- Source/config: Work Web is React 19 + TypeScript + Vite. `router.tsx` owns public, Student and Business routes, uppercase/lowercase aliases, and role guards. `layouts.tsx`, `PublicPages.tsx`, `WorkspacePages.tsx` and `main.css` own the current UI.
- Runnable tests: Not run; the task is a presentation redesign and no test run was requested.
- Runtime wiring: `src/shared/api/work.ts` remains the `/api/v1` boundary; routes without APIs remain static placeholders.

## SOURCE_TRACE

```text
router -> layout/page -> existing React Query or local UI state -> existing API client (where wired) -> existing response/error state
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Product documentation | Impeccable context reported no PRODUCT.md or visual authority; Work-specific PRODUCT.md was added before UI changes | `RESOLVED` | Design constraints are documented at the Work product boundary |
| Work Web search behavior | Public search form currently prevents submit and holds local input state | `VERIFIED` | Redesign only; do not invent search behavior or API |
| Work shared design baseline | `.agents/project/design.md` is shared with Flutter Student and Business | `VERIFIED` | Keep it unchanged; scope new visual direction to Work Web |
| Local preview API and image proxy | The Work API connects to a remote DB before listening; locality check found a remote DB endpoint, so it was not started. A temporary local static-only preview served the existing `apps/work-server/public/img/logo-nobr.png` asset for final captures; `/api/v1/jobs` remained unavailable. | `VERIFIED` | No server or API behavior changed; live job rows and protected workspace content are unverified |

## CHANGES

- Files changed: `PRODUCT.md`, `.impeccable/surfaces/apps-work-client-web-src-pages-publicpages-tsx.md`, `apps/work-client/web/DESIGN.md`, `.impeccable/work-web/design.json`, `apps/work-client/web/index.html`, `apps/work-client/web/src/layouts.tsx`, `apps/work-client/web/src/pages/PublicPages.tsx`, `apps/work-client/web/src/shared/ui/Primitives.tsx`, `apps/work-client/web/src/styles/main.css`.
- The public shell and both workspace shells now share a sea-blue recruitment-marketplace system. The public home exposes job search and the employer entry at the top, features real existing jobs, and has no invented vacancy-count claim. Auth/role pages, forms, dashboard/task cards, data rows, states, navigation, focus, and mobile layouts use the same token system.
- Removed the nonessential PageHeader eyebrow while retaining its compatible optional prop; the local search still filters the existing public-job response only. No route, endpoint, request, auth, mutation, placeholder, or dependency source code was changed.
- Changed browser theme color and title; retained the existing logo URL with a text/icon fallback when unavailable. Restored the original image in the role chooser when the Work server's static asset route is available.
- Kept the Work Web design doc and sidecar inside the app boundary because `.impeccable/design.json` is the existing Study Web sidecar; the shared Study design files were left unchanged.
- CONTEXT_UPDATES: none
- Context pages changed: none
- Assumptions: Audience is balanced between job seekers and businesses; existing routes, APIs, auth, forms and placeholder status are preserved; TopCV is a visual/category reference, not a source of copied assets or claims.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm install --prefix apps/work-client/web --package-lock=false --no-audit --no-fund` | Installed 139 packages for local Work Web verification; did not create an app lockfile | `PASS` |
| `npm --prefix apps/work-client/web run typecheck` | `tsc --noEmit` passed | `PASS` |
| `npm --prefix apps/work-client/web run build` | `tsc --noEmit` and Vite production build passed (108 modules) | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |
| `impeccable first-viewport http://127.0.0.2:3001/ --thesis '.hero' --action '.home-search button' --capture .impeccable/review` | Desktop 1440×900 and mobile 390×844; hero/action inside fold and action responds | `PASS` |
| `impeccable first-viewport` on `/signInRole`, `/SignInStudent`, and `/signUpBusiness` | Desktop/mobile captures inspected; role and sign-in navigation links respond. Required business-registration fields retain native validation. | `PASS_WITH_EXPECTED_VALIDATION` |
| `.agents/skills/impeccable/scripts/impeccable detect --json` | `[]` | `PASS` |
| Work Web design sidecar schema check | Schema v2 JSON parsed; 9 component records and narrative present | `PASS` |
| Work server runtime | Server startup requires a remote DB connection; did not start or connect to it. User chose to close with source-level review and leave live workspace captures unverified. | `USER_ACCEPTED_LIMITATION` |
| Impeccable finish review | Corrected logo and focus ring; final verdict `ship` for reviewed Work Web presentation. Reviewer noted live job rows and protected Student/Business workspace rendering are unverified. | `SHIP_WITH_EVIDENCE_LIMITATION` |
| Test suite | Not run; the user requested UI implementation and did not request tests | `NOT_RUN` |

## HANDOFF

- Remaining blockers: Live job data and protected Student/Business workspace rendering were not captured; the user accepted closing with source-level review because the Work service requires a remote database connection.
- Next owner/action: Revisit the two 85% targets when a sanitized local Work service and test accounts are available.
