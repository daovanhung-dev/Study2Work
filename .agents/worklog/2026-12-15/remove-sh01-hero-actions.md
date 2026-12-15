---
task_id: "2026-12-15-remove-sh01-hero-actions"
date: "2026-12-15"
primary_task_type: "coding"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Bỏ hai CTA khỏi trang chủ SH-01

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router instructions supplied in task context | Classify and follow Study Web task process | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Required routing, worklog and target rules; already read in preceding task | Carry forward current repo workflow | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web workflow routing; already read in preceding task | Carry forward scope graph | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | `study-web-screen-coding` registration; already read in preceding task | Confirm applicable workflow | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Target and worklog rules; already read in preceding task | Apply tracker/worklog convention | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Current active target table | Add one leaf target without altering unrelated rows | `READ` |
| `.agents/worklog/README.md` and `.agents/worklog/TEMPLATE.md` | Required fields; already read in preceding task | Reuse canonical worklog format | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Selector invocation | Select exact-type coding history | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/remove-sh01-hero-actions.md` | Selected by the selector as the newest coding log; task plan and acceptance | Validate this worklog's own plan fields | `READ` |
| `.agents/worklog/2026-12-15/study-web-education-design-system.md` | Selected coding worklog; relevant SH-01 scope and testing constraints | Carry forward design authority and previous SH status | `READ` |
| `.agents/worklog/2026-12-15/sync-shared-guest-public-ui.md` | Selected coding worklog | Carry forward recent SH-01 shell implementation and verification | `READ` |
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/code.html` | SH-01 HTML screen reference | Review the design's CTA grouping and search placement | `READ` |
| `apps/study-client/docs/screen_stitch/01_shared_auth_system/SH-01_trang-gioi-thieu-study__variant-1/SH-01_PLAN.md` and `SH-01_markers.json` | Linked screen plan and element map | Trace hero actions to reference markers | `READ` |
| `apps/study-client/docs/screen_stitch/01_shared_auth_system/SH-01_trang-gioi-thieu-study__variant-1/code.html` | Matching screen_stitch HTML | Compare reference CTA and search structure | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | SH-01-specific requirements; already read in preceding task | Apply registered screen workflow | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/screen-index.md` | SH-01 package locator | Resolve the current SH-01 DD package | `READ` |
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/images/README.md` | Image provenance and screen mapping | Check design references before changing hero content | `READ` |
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/images/screen-clean.png` and `screen-numbered.png` | SH-01 design references | Inspect expected hero/CTA composition | `READ` |
| `apps/study-client/docs/dd_screens/SH-01-TrangGioiThieuStudyVariant1/00-overview.md` through `07-test-cases.md` | All eight SH-01 package sections | Cross-check task, layout, events, data, navigation and tests | `READ` |
| `apps/study-client/docs/screen_stitch/01_shared_auth_system/SH-01_trang-gioi-thieu-study__variant-1/SH-01.md` | Matching reference evidence and interactions | Locate CTA representation and nearby search layout | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Hero action links | Remove the two requested home-page actions | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.ts` | Search submit handler and route behavior | Preserve the existing search action | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Existing hero/search expectations | Identify tests coupled to the removed CTA text without running tests | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | Hero/title/search composition | Ensure removal leaves a balanced responsive heading layout | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page-responsive.css` | Responsive hero action selectors | Remove dead CTA-specific rules if present | `CHECKED_BY_TOOL` |
| `apps/study-client/package.json` | Script inventory; already read in preceding task | Note available commands without running tests | `READ_FROM_CONTEXT` |
| `scripts/validate-agent-context.mjs` | Validator invocation only | Validate repository context after target/worklog updates | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Bỏ hai CTA khỏi phần đầu trang chủ SH-01 | Remove “Khám phá khóa học” and “Đăng ký tài khoản” from the home hero while preserving the search action and responsive layout | Neither CTA remains in SH-01; search remains available; no dead CTA-specific styling remains |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/remove-sh01-hero-actions.md`
    - carry_forward: Current task scope is limited to the two home hero links; search remains available.
  - path: `.agents/worklog/2026-12-15/study-web-education-design-system.md`
    - carry_forward: SH-01 uses canonical Study tokens; an earlier audit found 1/1 accessibility route pass after token adjustment. User's latest screen request overrides old design composition.
  - path: `.agents/worklog/2026-12-15/sync-shared-guest-public-ui.md`
    - carry_forward: Shared/Guest public shell was recently unified; preserve it and limit this edit to SH-01 hero content.
- shortage: `none` (3 of 188 available selected)

## EXPECTED_BEHAVIOR

- Requirement: Remove both named links/buttons from `/`; retain the course search field and search submit action.
- Canonical contract/approved DD: The direct user instruction supersedes the older home-hero CTA composition.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Bỏ hai CTA khỏi phần đầu trang chủ SH-01 | `0% → 0%` | Added as an independently verifiable screen-content change. |

## CURRENT_BEHAVIOR

- Source/config: SH-01 template contains a `hero-links` wrapper with a `/courses` anchor labeled “Khám phá khóa học” and a `/register` anchor labeled “Đăng ký tài khoản”. The same template keeps a separate search form with `Tìm kiếm`. Component CSS has a wrapper rule and secondary button styles used only by those CTAs; responsive CSS has no CTA-specific selector. The page submit handler trims nonempty `q` and routes to `/courses/search`.
- Runnable tests: Existing SH-01 spec asserted both CTA hrefs; expectation updated to require their absence and preserve the search submit label. Tests were not run.
- Runtime wiring: SH-01 remains mounted at `/`; no route or handler changed.
- DISCREPANCY: SH-01 DD/reference still depicts a CTA pair and describes routes to catalog/register. Latest direct user request overrides that composition; the header nav and “Xem danh sách”/search navigation remain unchanged.

## SOURCE_TRACE

```text
SH-01 page template -> hero action markup -> SH-01 scoped styles
```

## IMPLEMENTATION_PLAN

- Remove only the two named hero links and their now-unused wrapper/styles; keep search field/submit and all routes/API behavior unchanged.
- Update the existing SH-01 assertion from expected links to their absence; no test additions and no test/build execution.
- Perform a focused source scan and `git diff --check`.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| SH-01 DD/reference describes two hero CTAs, while the latest direct user request removes them | Current source had both anchors; current user requests their removal | `RESOLVED_BY_USER_OVERRIDE` | Remove only the hero pair; preserve search and other catalog/account navigation |

## CHANGES

- Files changed: `sh01-page.html`, `sh01-page.css`, `sh01-page.spec.ts`, this worklog and `.agents/target.md`.
- Removed the hero action wrapper and two anchors; deleted only the now-unused wrapper/secondary-button CSS. The search submit button retains its shared primary-button style.
- Updated the existing SH-01 spec expectations to assert no hero CTA wrapper and preserve the search action. No new test was added.
- Context pages changed: None.
- Target progress and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `rg -n 'hero-links|secondary-button|Đăng ký tài khoản'` over SH-01 page/template/style files | No CTA wrapper, secondary style, or “Đăng ký tài khoản” hero label remains; the page title still names course discovery | `PASS` |
| `rg -n 'search-form|Tìm kiếm'` over SH-01 page/template/style files | Search form and submit action remain | `PASS` |
| `git diff --check` on changed SH-01/worklog paths | No whitespace errors | `PASS` |
| `node scripts/validate-agent-context.mjs` | Global validator returns `AGENT_CONTEXT_INVALID` for pre-existing repository-wide DB Admin/skill registry issues; targeted output contains no finding for this worklog or target | `BASELINE_FAIL` |
| Angular tests/build | Not run; not requested | `NOT_RUN` |

| Bỏ hai CTA khỏi phần đầu trang chủ SH-01 | `0% → 100% → removed` | Both hero anchors and their exclusive styles were removed; search remains. Source scan and scoped diff check passed. |

## HANDOFF

- Remaining blockers: Existing design reference retains the earlier CTA pair; the user instruction is the current visual authority for this implementation. Full repository context validation remains invalid for unrelated DB Admin/skill registry entries. Angular tests/build were not run because they were not requested.
- Next owner/action: None for the requested removal.
