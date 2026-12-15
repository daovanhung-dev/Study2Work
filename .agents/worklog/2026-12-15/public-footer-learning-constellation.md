---
task_id: "2026-12-15-public-footer-learning-constellation"
date: "2026-12-15"
primary_task_type: "coding"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Nâng cấp public footer theo hướng Learning Constellation

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | supplied task context | Repository router and mandatory worklog/read-set rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | scope routing, read-set, worklog and verification rules | Bootstrap context and task protocol | `READ` |
| `.agents/context-map.md` | canonical load flow, web-work/study-web graph | Choose client scope and required pages | `READ` |
| `.agents/context-manifest.json` | registry entries for web-work/study-web, design and workflow | Confirm context wiring | `READ` |
| `.agents/project/agent-control.md` | target and worklog rules | Track the independently verifiable target | `READ` |
| `.agents/target.md` | current target table | Preserve existing targets and add this task target | `READ` |
| `.agents/worklog/README.md` | read-set and selector preflight rules | Create compliant task worklog | `READ` |
| `.agents/worklog/TEMPLATE.md` | required worklog structure | Create this task record | `READ` |
| `scripts/select-worklogs.mjs` | selector implementation/invocation | Select prior coding worklogs | `READ` |
| `.agents/worklog/2026-12-15/remove-sh01-hero-actions.md` | SH-01 scope and current navigation/content decisions | Carry forward latest public-shell work | `READ` |
| `.agents/worklog/2026-12-15/study-web-education-design-system.md` | accepted tokens, accessibility and verification limitations | Carry forward shared visual language | `READ` |
| `.agents/worklog/2026-12-15/sync-shared-guest-public-ui.md` | public footer structure, link destinations and component verification | Carry forward current footer structure and routes | `READ` |
| `.agents/skills/INDEX.md` | Study UI skill/resource wiring | Confirm registered implementation workflow | `READ` |
| `.agents/web-work/AGENTS.md` | scope rules and entrypoints | Route Study Client implementation | `READ` |
| `.agents/web-work/INDEX.md` | Study Client ownership and context links | Confirm scope graph | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web implementation constraints | Apply Study Web rules | `READ` |
| `.agents/web-work/study/INDEX.md` | Shared shell ownership and relevant pages | Identify task-specific guidance | `READ` |
| `.agents/web-work/study/shared-design.md` | Shared shell composition and content rules | Preserve public-shell navigation and task fit | `READ` |
| `.agents/web-study/design.md` | tokens, typography, accessibility and motion | Apply canonical Study visual language | `READ` |
| `.agents/web-study/frontend-rules.md` | UI ownership, layering, and shared component rules | Keep implementation within the right layer | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | relevant coding and verification sequence | Follow registered Study Web workflow | `READ` |
| `.agents/skills/impeccable/reference/craft-floor.md` | contrast, motion, states and real-render guidance | Applied to footer layout, motion and browser review | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | public footer markup and link labels | Redesign the shared public footer while preserving destinations | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | footer and shell styles | Implement Learning Constellation visual treatment | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | component lifecycle and accessibility hooks | Determine if one-shot viewport reveal can be implemented without dependencies | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.spec.ts` | footer behavior and existing expectations | Identify focused regression coverage | `READ` |
| `apps/study-client/src/study-design-system.css` | canonical public semantic tokens | Reuse current Study tokens | `READ` |
| `apps/study-client/src/styles.css` | global reduced-motion and responsive conventions | Check existing global behavior before styling | `READ` |
| `apps/study-client/src/app/features/shared/` | bounded filename and layout usage inventory only | Find current Shared callers of the public site layout | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | public layout selector and inputs | Confirm Guest caller wiring and variant behavior | `READ` |
| `apps/study-client/src/app/shared/ui/` | bounded filename inventory for the existing brand component | Identify logo component files before reading them | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/ui/study-brand-logo.ts` | public brand component inputs/template/styles | Reuse existing approved logo and avoid unsupported size API | `READ` |
| `apps/study-client/package.json` | script names for focused tests/build | Run the supported component test and production build if feasible | `READ` |
| `apps/study-client/angular.json` | Study Client test/build target configuration | Confirm the actual Angular runner and project target | `READ` |
| `scripts/validate-agent-context.mjs` | validator invocation only | Check worklog and active target structure before closeout | `CHECKED_BY_TOOL` |
| `PRODUCT.md` | brand identity and positioning only | Avoid inventing brand claims or copy | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Thiết kế lại footer công khai theo hướng Learning Constellation | Cập nhật footer Shared/Guest bằng một bố cục navy, wordmark lớn và SVG constellation nhẹ, giữ nguyên các liên kết công khai | Source diff shows shared footer treatment and unchanged link destinations; responsive and keyboard browser review passes |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3` (Node unavailable); fallback `deno run --allow-read scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/remove-sh01-hero-actions.md`
    - carry_forward: the last homepage edit removed only hero CTAs; shared header/footer and course/account navigation remain in scope and should stay intact.
  - path: `.agents/worklog/2026-12-15/study-web-education-design-system.md`
    - carry_forward: use canonical Study tokens; previous all-route WCAG verification was partial and no AA conformance claim is allowed without a full audit.
  - path: `.agents/worklog/2026-12-15/sync-shared-guest-public-ui.md`
    - carry_forward: one `PublicSiteLayout` renders Shared and Guest public chrome with five existing destinations; previous browser review confirmed desktop/mobile widths, keyboard focus and no 320px overflow. Existing local suite/build passed at that time.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Upgrade only the public Shared + Guest footer using the user-selected Learning Constellation direction; preserve existing navigation labels, destinations and product behavior.
- Canonical contract/approved DD: Public Shared/Guest shell keeps its navigation and route behavior; Study Web tokens, shell-specific composition and accessibility guidance govern implementation.

## IMPLEMENTATION_PLAN

- Keep one shared footer in `PublicSiteLayout`, with the five existing public destinations/account links and no new product claims or route behavior.
- Build an expressive deep-navy composition from canonical Study tokens: oversized Study2Work mark/wordmark through an explicit large variant of the shared brand component, responsive navigation grouping, and a decorative inline SVG network of learning nodes.
- Add a one-shot `IntersectionObserver` entrance class in the existing layout component; static rendering remains complete when observer APIs are absent, and CSS disables nonessential motion for `prefers-reduced-motion`.
- Update only the public layout markup/styles, the shared brand component's opt-in large size, component observer lifecycle and the focused layout spec; preserve pre-existing shell edits in those files.
- Verify focused public layout tests/build and browser-rendered footer at desktop/mobile widths, keyboard focus, 320px reflow, and reduced-motion mode.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Thiết kế lại footer công khai theo hướng Learning Constellation | `0% → 100% → removed` | Shared footer, optional large brand variant, one-shot constellation reveal, preserved public/account routes, focused test/build, responsive/browser/reduced-motion/keyboard checks are complete. See `VERIFICATION`. |

## CURRENT_BEHAVIOR

- Source/config: PublicSiteLayout currently renders a compact logo and a single five-link nav at the bottom; Guest wrapper embeds the same component and suppresses all chrome for Student-context aliases. SH-05–SH-07 also directly import the layout. The shared header/footer component, stylesheet, brand component and test already have unrelated prior edits in this worktree.
- Runnable tests: The focused PublicSiteLayout spec asserts one shared footer and exact public link labels; Study Client package scripts use Angular CLI via `ng test` and `ng build`.
- Runtime wiring: Shared pages and Guest public wrapper both use `study-public-site-layout`; Shared SH-05–SH-07 templates also import this component directly. Footer remains hidden when `showChrome` is false.

## SOURCE_TRACE

```text
SH and Guest routes -> PublicSiteLayout -> shared footer markup/styles + StudyBrandLogo -> existing RouterLink destinations -> PublicSiteLayout spec and browser route smoke
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Existing shell worktree contains prior uncommitted changes | Initial `git status --short --branch` showed many unrelated edits and dirty public layout files; this change preserved those existing edits and only added the footer redesign | `RESOLVED_BY_NARROW_EDIT` | No unrelated files or prior UI work were reverted |
| Angular component-style and initial bundle budgets | Production build passed with `public-site-layout.css` at 7.02 kB against a 4.00 kB warning budget and initial bundle at 629.96 kB against 500.00 kB | `BUILD_WARNING` | Build is runnable; existing app budget warnings remain and are not hidden |
| Two other current target rows are marked 100% while still active | Final validator reports target tracker progress errors for rows 15 and 16; the two task names/statuses appeared after the initial target snapshot and were preserved while STT values were renumbered contiguously | `OUT_OF_SCOPE_BASELINE` | Their completion evidence belongs to separate work; no unrelated task was deleted or downgraded |

## CHANGES

- Files changed: `apps/study-client/src/app/shared/ui/public-site-layout.html`, `public-site-layout.css`, `public-site-layout.ts`, `public-site-layout.spec.ts`, `study-brand-logo.ts`, this worklog and `.agents/target.md`.
- Added a dark, token-based constellation footer with the approved logo mark, visible discovery/account link groups and one SVG trace animation when the footer enters the viewport. The logo mark receives a white plate for contrast; reduced-motion and unsupported-observer paths remain static.
- Preserved all five guest destinations and the authenticated profile link. Added focused assertions for the large logo, decorative SVG accessibility, exact guest destinations and the authenticated `/student` footer destination.
- CONTEXT_UPDATES: none.
- Context pages changed: none expected
- Target tracker maintenance: after removing this completed target row, active rows 16–23 were renumbered to 15–22; their names and progress values were preserved.
- Assumptions: SVG is decorative and hidden from assistive technology; motion is a one-time viewport reveal, has a static fallback, and respects reduced motion; no new dependency or product copy is introduced.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `deno run --allow-all --node-modules-dir=manual node_modules/@angular/cli/bin/ng.js test --watch=false --include=src/app/shared/ui/public-site-layout.spec.ts` | 1 spec file and 4 tests passed | `PASS` |
| `deno run --allow-all --node-modules-dir=manual node_modules/@angular/cli/bin/ng.js build --output-path=/tmp/study-footer-learning-constellation-build` | Production build completed, exit 0; initial bundle/style budget warnings recorded above | `PASS_WITH_WARNINGS` |
| Default `ng build` without custom output path | Bundle generated; command then failed during Angular temporary cleanup with `EACCES: permission denied, rm`; rerun with isolated output path passed | `RETRIED_SUCCESSFULLY` |
| Playwright with system Chrome at `/`, footer link click to `/courses`, and footer in desktop/mobile viewports | Exactly one shared footer and existing destinations rendered; click reached `/courses`; 1440px, 390px and 320px had no horizontal overflow; footer heights 382px, 434px and 584px; no page errors | `PASS` |
| Browser keyboard and motion review | First footer link exposes a 3px white outline; default IntersectionObserver adds the arrived class on entry and trace animation finishes once without replay after leaving/re-entering; reduced-motion mode keeps a static footer and no animation | `PASS` |
| axe-core scoped to `footer.site-footer` | 14 rules passed, 0 violations; color-contrast reported incomplete because layered gradient could not be automatically evaluated, so no full WCAG conformance claim | `PASS_WITH_MANUAL_REVIEW_LIMIT` |
| `.agents/skills/impeccable/scripts/impeccable detect --json apps/study-client/src/app/shared/ui/public-site-layout.html` | Returned no findings | `PASS` |
| `git diff --check` for scoped source/worklog/target paths | No whitespace errors | `PASS` |
| `deno run --allow-all scripts/validate-agent-context.mjs` | Exits 1 with `AGENT_CONTEXT_INVALID` for missing DB Admin context/source and contract paths, orphan skill resources and stale scope snapshots; after contiguous STT repair, the two other active targets marked 100% remain flagged. No finding references this worklog or footer implementation. | `FAILED_REPOSITORY_BASELINE` |

## HANDOFF

- Remaining blockers: repository-wide agent-context validation remains invalid for unrelated DB Admin/contract/skill/snapshot state and two other active targets marked 100%; no footer implementation blocker remains.
- Next owner/action: complete targeted context/source review, implement the public footer, then perform focused visual and accessibility verification.
