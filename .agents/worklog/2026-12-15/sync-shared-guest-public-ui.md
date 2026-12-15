---
task_id: "2026-12-15-sync-shared-guest-public-ui"
date: "2026-12-15"
primary_task_type: "coding"
secondary_task_types: ["fix"]
project_scopes: ["web-work"]
cross_scope_dependencies: ["Study Web Shared and Guest screens share the public layout and semantic design tokens"]
status: "VERIFIED"
---

# Worklog: Đồng bộ giao diện công khai Shared và Guest

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router instructions supplied in task context | Classify task and required repository workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Task classification, read-set, worklog, target rules | Mandatory repo process | `READ` |
| `.agents/context-map.md` | Canonical load flow and Study Web page graph | Route to registered scope context | `READ` |
| `.agents/context-manifest.json` | `study-web-screen-coding` and `web-work/study-web` registry entries | Confirm workflow registration | `READ` |
| `.agents/project/agent-control.md` | All sections | Worklog, target, evidence and communication rules | `READ` |
| `.agents/target.md` | Current table | Preserve active targets and append this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Full | Worklog format and exact preflight requirements | `READ` |
| `.agents/worklog/TEMPLATE.md` | Full | Required fields | `READ` |
| `scripts/select-worklogs.mjs` | Selector invocation | Choose matching coding history | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/study-web-education-design-system.md` | Selected coding worklog | Carry forward visual system and verification findings | `READ` |
| `.agents/worklog/2026-12-14/guest-public-footer.md` | Selected coding worklog | Carry forward Guest public footer state and decisions | `READ` |
| `.agents/worklog/2026-12-14/redesign-guest-ui-ux.md` | Selected coding worklog | Carry forward Guest public shell redesign constraints | `READ` |
| `.agents/web-work/AGENTS.md` | Relevant Study Web scope rules | Required scope context | `READ` |
| `.agents/web-work/study/AGENTS.md` | Relevant Study Web subcontext rules | Screen coding requirements | `READ` |
| `.agents/web-work/study/INDEX.md` | Shared and Guest page graph/workflow links | Identify screen source and exact behavior references | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Full | Required Study Web screen workflow | `READ` |
| `.agents/web-work/study/shared-design.md` | Shared composition constraints | Confirm Shared-specific shell rules | `READ` |
| `.agents/web-study/design.md` | Public visual tokens and shell guidance | Canonical Study Web visual authority | `READ` |
| `.agents/web-study/frontend-rules.md` | Relevant frontend architecture/state rules | Preserve app behavior and layering | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Route declarations | Inventory SH route/screen ownership | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Route declarations | Inventory GS journey ownership | `READ` |
| `apps/study-client/src/app/features/shared/` | SH-01–SH-07 templates, styles and component code | Compare all Shared screen chrome and responsive behavior | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/` | GS-01–GS-07 templates, styles and component code | Compare all Guest course journey chrome and responsive behavior | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/ui/public-site-layout.*` | Component, template, styles and callers | Trace shared public header/footer implementation | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.spec.ts` | Public shell variants, nav/account tests | Cover shared header/footer structure and behavior | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/` | Guest layout component and caller wiring | Trace Guest shell variant and behavior | `READ` |
| `apps/study-client/src/shared-design.css` | Public shell Shared overrides | Identify divergent shell styling | `READ` |
| `apps/study-client/src/guest-design-system.css` | Public shell Guest overrides | Identify divergent shell styling | `READ` |
| `apps/study-client/src/styles.css` | Imports and public tokens only | Confirm style loading/cascade | `READ` |
| `apps/study-client/package.json` | Scripts | Select supported build/test/audit commands | `READ` |
| Existing focused public screen tests and audit scripts | Relevant public routes/tests only | Verify behavior and accessibility/responsive checks | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | Validator invocation only | Validate after worklog/target context updates | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Chuẩn hóa cấu trúc header/footer công khai giữa Shared và Guest | Align shared public shell composition and responsive layout across the selected screens | SH and GS callers render the same header/footer structure and active/account states remain correct; focused tests/build pass |
| Chuẩn hóa token và trạng thái tương tác công khai | Align public typography, controls, spacing, and interactive/focus states to Study tokens | Shared and Guest CSS use the same public tokens and responsive/focus checks have no regressions |
| Xác minh hành trình công khai Shared và Guest | Run focused route tests, client verification and available public UI audit | Commands/results recorded; no route/API/data behavior changed |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `docker run --rm -v "$PWD:/workspace" -w /workspace node:22.22.3-alpine node scripts/select-worklogs.mjs --type coding --limit 3` (`node` is not installed on host)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/study-web-education-design-system.md`
    - carry_forward: Canonical Study semantic tokens already exist; all-role visual migration and route audit are largely implemented, while full manual WCAG review was incomplete. Shared and Guest may not define separate palettes.
  - path: `.agents/worklog/2026-12-14/guest-public-footer.md`
    - carry_forward: Guest footer had grouped discovery/account links and was reviewed at 1440/768/390/320; API-backed ready states were unavailable because local proxy port 3003 refused connections.
  - path: `.agents/worklog/2026-12-14/redesign-guest-ui-ux.md`
    - carry_forward: GS-01–GS-07 retain Guest public shell; Guest pages use GuestSiteLayout over PublicSiteLayout. Six Guest specs/56 tests and build passed historically, but live ready states were unavailable.
- shortage: `none` (3 of 187 available selected)

## EXPECTED_BEHAVIOR

- Requirement: Shared SH-01–SH-07 and Guest GS-01–GS-07 use the same public header/footer and normalized visual style, retaining task-specific layouts.
- Canonical contract/approved DD: latest user clarification; preserve routes, API/data flow, permissions, authentication flow and page IA.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Chuẩn hóa cấu trúc header/footer công khai giữa Shared và Guest | `0% → 100% → removed` | Common footer template and navigation inspected at `/` and `/courses`; same links and shell structure confirmed by browser and test. |
| Chuẩn hóa token và trạng thái tương tác công khai | `0% → 100% → removed` | Shared/Guest shell overrides removed; both routes measured at 1376px content width at desktop, 320px with no horizontal overflow, and keyboard focus outline visible. |
| Xác minh hành trình công khai Shared và Guest | `0% → 100% → removed` | 18 Shared/Guest spec files (119 tests), focused shell spec (4 tests), development build and browser navigation/SH-02 demo passed. |

## CURRENT_BEHAVIOR

- Source/config after implementation: Shared SH-01–SH-07 and Guest GS-01–GS-07 continue through their existing role wrappers into one `PublicSiteLayout`. The layout now renders one common header/footer; both use the same responsive width rules and token-based component styles. Guest screen-specific page styles remain under its adapter.
- Runnable tests: Shared/Guest suite has 18 test files and 119 passing tests; the focused shared public-layout spec passes 4 tests after final assertions.
- Runtime wiring: Route files, role layout wrappers, session detection, active navigation and Guest student-context chrome suppression are unchanged.
- Original DISCREPANCY is resolved: the independent footer markup and role-scoped chrome overrides were removed; public link destinations and page IA are retained.

## SOURCE_TRACE

```text
public routes -> Shared/Guest pages -> public layout component -> design styles -> route tests/audit
```

## IMPLEMENTATION_PLAN

- Keep Shared and Guest routes, role wrappers, active-route/account state, embedded student-context chrome suppression and screen-specific page markup unchanged.
- Use the existing `PublicSiteLayout` as the single header/footer renderer. Remove its footer fork and Guest-only `footerVariant` so both public shells expose the same semantic footer markup and destinations.
- Remove role-specific header/footer CSS from `shared-design.css` and `guest-design-system.css`; keep each adapter's semantic aliases and all screen-local styles. Put the common public width and responsive geometry in `public-site-layout.css`.
- Extend the existing PublicSiteLayout spec to assert one footer structure and preserve the existing nav/account interaction coverage. Run the focused client test/build and a Chrome keyboard/responsive smoke check.
- No API, service/model/data flow, guard, route, permission, content or page layout change is planned. No axe scan was run in this focused shell task. Test demo and local fixture write/cleanup are not applicable to this presentation-only shell change.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Shared vs Guest public shell behavior | `shared-design.css` and `guest-design-system.css` apply independent dimensions and footer structure on the same `PublicSiteLayout`; prior screenshots show compact Shared footer versus grouped Guest footer | `DISCREPANCY` | Public screens differ in shell and footer despite same requested public visual language |

## CHANGES

- Files changed: `public-site-layout.html`, `public-site-layout.ts`, `public-site-layout.css`, `public-site-layout.spec.ts`, `guest-site-layout.html`, `shared-design.css`, `guest-design-system.css`, this worklog and `.agents/target.md`.
- Removed the separate Guest footer branch and `footerVariant` input; Guest and Shared now use one footer markup with the same five existing destinations/account links.
- Moved common public header/footer geometry to the base public layout; removed Guest and Shared shell-specific styles while retaining Guest page-level CSS and Shared semantic aliases.
- Added a regression assertion that Public and Shared layout variants render identical footer markup.
- CONTEXT_UPDATES: No architecture/design guide changed; worklog records source implementation and acceptance evidence.
- Context pages changed: None.
- Assumptions: Same public chrome means shared DOM/component shell and normalized visual rules while preserving each page's information architecture.
- Target progress updates and completion evidence: all three targets completed; evidence below.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node node_modules/@angular/cli/bin/ng.js test --watch=false --include=src/app/shared/ui/public-site-layout.spec.ts` | 1 file, 4 tests passed | `PASS` |
| `deno run --allow-all --node-modules-dir=manual node_modules/@angular/cli/bin/ng.js test --watch=false --include='src/app/features/shared/**/*.spec.ts' --include='src/app/features/guest/**/*.spec.ts'` | 18 files, 119 tests passed | `PASS` |
| `node node_modules/@angular/cli/bin/ng.js build --configuration development --output-path=/tmp/s2w-public-ui-build-node` | Angular development build completed; emitted output to temporary directory | `PASS` |
| Headless Chrome via Playwright at `/`, `/courses`, `/login` | Shared and Guest routes show one header/footer; the home course link navigates to `/courses` and marks it active; SH-02 keeps shell visible | `PASS` |
| Headless Chrome at 1440px and 320px | `/` and `/courses` footer links match (5), header/footer content widths match at 1376px desktop, no horizontal overflow at 320px, visible 3px keyboard focus outline observed | `PASS` |
| `git diff --check` on changed Study Client/worklog paths | No whitespace errors | `PASS` |
| `node scripts/validate-agent-context.mjs` | Global validator returns `AGENT_CONTEXT_INVALID` for pre-existing missing db-admin context/source and unrelated orphan skill resources; targeted output contains no finding for this worklog/Study Web target | `BASELINE_FAIL` |

## HANDOFF

- Remaining blockers: Full repo context validator remains invalid for existing db-admin and orphan-skill registry issues outside this task. Initial `ng serve` with Vite prebundling hit an EACCES unlink in Angular cache; `--prebundle=false` served the app for Chrome review. No API-backed course records were available in the local browser session, so course detail navigation with live data was not exercised.
- Next owner/action: None for the requested Shared/Guest public shell synchronization.
