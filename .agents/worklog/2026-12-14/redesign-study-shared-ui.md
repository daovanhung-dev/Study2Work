---
task_id: "2026-12-14-redesign-study-shared-ui"
date: "2026-12-14"
primary_task_type: "coding"
secondary_task_types: ["docs", "test"]
project_scopes: ["web-work"]
cross_scope_dependencies: ["Existing Study Web calls to Study Server for SH-02, SH-03, SH-04 and SH-07; preserve contracts and status truth"]
status: "IN_PROGRESS"
---

# Worklog: Redesign all Study Shared views

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Scope registry and process flow | Required router context; supplied by user | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | `web-work/study` and design authority map | Route to Study Web context | `READ_MODIFIED` |
| `.agents/context-manifest.json` | `web-work/study` page/workflow entries | Confirm registered context | `READ_MODIFIED` |
| `.agents/project/agent-control.md` | Target/read-set/worklog rules | Required all-scope process | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Live target table | Add leaf targets | `READ_MODIFIED` |
| `.agents/worklog/README.md` | Worklog workflow | Required preflight | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Worklog fields | Required format | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | Selector operation only | Select same-type coding worklogs | `CHECKED_BY_TOOL` |
| `scripts/select-worklogs.mjs` | Selector operation only | Select same-type docs worklogs for the documentation pass | `CHECKED_BY_TOOL` |
| `scripts/validate-agent-context.mjs` | Validator operation only | Compare context baseline after scoped design docs change | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-14/redesign-study-shared-ui.md` | This worklog | Maintain read-set, targets and evidence | `READ` |
| `.agents/worklog/2026-12-14/topcv-it-course-categories.md` | Relevant implementation decisions and carry-forward | Required coding-type preflight | `READ` |
| `.agents/worklog/2026-12-13/2026-12-13-plan-sync-study-client-ui.md` | Relevant implementation decisions and carry-forward | Required coding-type preflight | `READ` |
| `.agents/worklog/2026-12-14/load-study-project-context.md` | Relevant design-document ownership and carry-forward facts | Required docs-type preflight for the documentation pass | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-load-project-context.md` | Relevant design-document ownership and carry-forward facts | Required docs-type preflight for the documentation pass | `READ` |
| `.agents/worklog/2026-12-09/load-study-context.md` | Relevant design-document ownership and carry-forward facts | Required docs-type preflight for the documentation pass | `READ` |
| `.agents/context-map.md` | Physical tree, global registry and Study Web visual authority references | Register the new scoped design page and root product/design maps | `READ_MODIFIED` |
| `.agents/context-manifest.json` | `web-work/study-web` pages array | Wire the Shared visual authority into machine-readable context | `READ_MODIFIED` |
| `PRODUCT.md` | Shared users, constraints and design scope | Update the documented scope of the requested redesign | `READ_MODIFIED` |
| `DESIGN.md` | Admin visual authority and scope | Extend the visual map with Shared-specific authority | `READ_MODIFIED` |
| `.agents/web-work/study/AGENTS.md` | Shared implementation rules and context links | Confirm scope-specific rules | `READ_MODIFIED` |
| `.agents/web-work/study/INDEX.md` | Shared route/API summary | Identify all seven Shared screens and gates | `READ_MODIFIED` |
| `.agents/web-study/design.md` | Current Shared design scope | Replace its Shared visual authority without changing other roles | `READ_MODIFIED` |
| `.agents/web-study/frontend-rules.md` | Study Web layer rules | Preserve source ownership and accessibility constraints | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/app.routes.ts` | Root route composition | Confirm Shared/Guest boundaries | `READ` |
| `apps/study-client/src/styles.css` | Global tokens/fonts/focus defaults | Avoid global leakage and select local token inheritance | `READ` |
| `apps/study-client/src/shared-design.css` | Shared-scoped Admin tokens | Scope Admin values to the Shared shell while keeping the critical global stylesheet small | `MODIFIED` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | SH-01–SH-07 routes | Confirm exact Shared routes | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Full template | Preserve home/search/catalog behavior | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | Full styles | Redesign SH-01 | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.ts` | Signals and actions | Preserve search/retry behavior | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.html` | Card template | Preserve course data hierarchy | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.css` | Card styles | Match SH-01 visual system | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.ts` | Card component inputs/imports | Preserve course card data binding | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html` | Full template | Preserve login, validation and password reveal behavior | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.css` | Full styles | Redesign SH-02 and resolve a mobile text orphan | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Login behavior | Preserve auth flow and errors | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | Full template | Preserve registration and success states | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.css` | Full styles | Redesign SH-03 | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.ts` | Form validation/submission | Preserve validation/API behavior | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.html` | Full state template | Preserve email-stub and no-real-verification facts | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.css` | Full styles | Redesign SH-04 states and balance wrapped headings | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.ts` | Handoff/request state machine | Preserve no-auto-retry semantics | `READ` |
| `apps/study-client/src/app/features/shared/SH05/pages/sh05-page.html` | Full template | Preserve error, auth handoff, return and trace behavior | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH05/pages/sh05-page.css` | Full styles | Redesign SH-05, improve status readability and balance headings | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH05/ui/sh05-trace-card.html` | Trace copy action/feedback | Preserve diagnostic copy affordance | `READ` |
| `apps/study-client/src/app/features/shared/SH05/ui/sh05-trace-card.css` | Trace card styles | Restyle diagnostics within SH-05 | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH05/ui/sh05-trace-card.ts` | Copy handler and feedback | Preserve clipboard behavior | `READ` |
| `apps/study-client/src/app/features/shared/SH06/pages/sh06-page.html` | Full template | Preserve 404 navigation | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH06/pages/sh06-page.css` | Full styles | Redesign SH-06 and improve status label readability | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.html` | Full template/status states | Preserve manual refresh and status facts | `READ_MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.css` | Full styles | Redesign SH-07 | `MODIFIED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.ts` | Refresh, time and return behavior | Preserve API/read behavior | `READ` |
| `apps/study-client/src/app/features/shared/SH07/ui/sh07-availability-notice.html` | Unsupported task notice | Check whether the SH-07 unsupported state is currently wired | `READ` |
| `apps/study-client/src/app/features/shared/SH07/ui/sh07-availability-notice.css` | Notice styles | Check whether the SH-07 unsupported state is currently wired | `READ` |
| `apps/study-client/src/app/features/shared/SH07/ui/sh07-availability-notice.ts` | Standalone component behavior | Check whether the SH-07 unsupported state is currently wired | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | Layout inputs/account actions | Add Shared-only variant without affecting Guest | `READ_MODIFIED` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | Shell markup | Add Shared-only mode | `READ_MODIFIED` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Shell styles | Scope new shell styling to Shared | `READ_MODIFIED` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | Existing Guest wrapper | Confirm Guest remains on its existing layout | `READ` |
| `apps/study-client/src/app/layouts/shared/shared-layout.ts` | Route layout | Confirm Shared-only composition | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin shell structure | Use Admin visual language without misusing Admin navigation | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Admin shell dimensions/responsive rules | Reuse relevant Admin visual cues | `READ_FROM_CONTEXT` |
| `apps/study-client/src/admin-design-system.css` | Admin tokens and component primitives | Use approved Admin palette/semantics | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Existing SH-01 cases | Preserve interaction/state coverage | `READ_TARGETED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.spec.ts` | Existing SH-02 cases | Preserve login accessibility/behavior coverage | `READ_TARGETED` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.spec.ts` | Existing SH-03 cases | Preserve form/success coverage | `READ_TARGETED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.spec.ts` | Existing SH-04 cases | Preserve truth/status coverage | `READ_TARGETED` |
| `apps/study-client/src/app/features/shared/SH05/pages/sh05-page.spec.ts` | Existing SH-05 cases | Preserve error/return coverage | `READ_TARGETED` |
| `apps/study-client/src/app/features/shared/SH06/pages/sh06-page.spec.ts` | Existing SH-06 cases | Preserve navigation coverage | `READ_TARGETED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.spec.ts` | Existing SH-07 cases | Preserve operation status/refresh coverage | `READ_TARGETED` |
| `apps/study-client/src/app/shared/ui/public-site-layout.spec.ts` | Existing shared shell cases | Ensure the Guest default variant stays unchanged | `READ_TARGETED` |
| `apps/study-client/package.json` | Scripts | Use supported build/test commands | `READ_FROM_CONTEXT` |
| `.agents/skills/INDEX.md` | Registered Impeccable skill/workflow references | Confirm the task's durable design documentation workflow is wired | `READ` |
| `.agents/skills/impeccable/reference/shape.md` | Interview/brief workflow | Follow invoked skill flow | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/new-work.md` | Replacement visual-world workflow | Follow redesign procedure | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/new-work-world.md` | Direction roll and selection rules | Derive the replacement Shared visual direction | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Craft requirements | Read immediately before UI edits | `READ` |
| `.agents/skills/impeccable/scripts/impeccable` | `concept-seed`/`surface-brief`/`shot`/`detect` commands | Derive direction, render routes and scan for mechanical issues | `CHECKED_BY_TOOL` |
| `.agents/skills/impeccable/reference/document.md` | Durable design documentation workflow | Record the scoped Shared visual authority | `READ` |
| `.agents/web-work/study/shared-design.md` | New Shared design authority | Durable Shared visual rules | `MODIFIED` |
| `.impeccable/surfaces/features-shared-sh01-pages-sh01-page-html-956a91ab.md` | Shared surface brief generated by the skill writer | Verify the direction contract before implementation | `READ` |
| `.impeccable/surfaces/study-shared-body.md` | Brief body sent to the Impeccable brief writer | Commit the direction before UI implementation | `READ` |
| `.impeccable/surfaces/features-admin-ad01-pages-ad01-page-html-83b360af.md` | Existing Admin surface brief | Confirm the incumbent Admin visual direction being adapted | `READ` |
| `.impeccable/design.json` | Durable design record and component snippets | Publish the machine-readable token sidecar for DESIGN.md | `MODIFIED` |
| `/tmp/study-shared-shots/1440x900-full.png` | Initial SH-01 desktop capture | Review initial course index composition | `VIEWED` |
| `/tmp/study-shared-shots/390x844-full.png` | Initial SH-01 phone capture | Identify phone spacing issues in the initial hero | `VIEWED` |
| `/tmp/study-shared-shots/sh01/1440x900-full.png` | Final SH-01 desktop capture | Review the course index hierarchy and catalog states | `VIEWED` |
| `/tmp/study-shared-shots/sh01/390x844-full.png` | Final SH-01 phone capture | Review spacing, search and stacked catalog states | `VIEWED` |
| `/tmp/study-shared-shots/sh02/1440x900-full.png` | Initial SH-02 desktop capture | Review sign-in hierarchy | `VIEWED` |
| `/tmp/study-shared-shots/sh02/390x844-full.png` | Initial SH-02 phone capture | Review form fit and input actions | `VIEWED` |
| `/tmp/study-shared-shots/sh02-final/1440x900-full.png` | Final SH-02 desktop capture | Confirm text-wrap polish on the form intro | `VIEWED` |
| `/tmp/study-shared-shots/sh02-final/390x844-full.png` | Final SH-02 phone capture | Confirm form copy and controls remain balanced | `VIEWED` |
| `/tmp/study-shared-shots/sh03/1440x900-full.png` | SH-03 desktop capture | Review registration form hierarchy | `VIEWED` |
| `/tmp/study-shared-shots/sh03/390x844-full.png` | SH-03 phone capture | Review registration reflow | `VIEWED` |
| `/tmp/study-shared-shots/sh04/1440x900-full.png` | Initial SH-04 desktop capture | Review verification handoff hierarchy | `VIEWED` |
| `/tmp/study-shared-shots/sh04/390x844-full.png` | Initial SH-04 phone capture | Review initial wrapped handoff heading | `VIEWED` |
| `/tmp/study-shared-shots/sh04-final/1440x900-full.png` | Final SH-04 desktop capture | Confirm balanced status heading | `VIEWED` |
| `/tmp/study-shared-shots/sh04-final/390x844-full.png` | Final SH-04 phone capture | Confirm balanced heading and recovery action | `VIEWED` |
| `/tmp/study-shared-shots/sh05/1440x900-full.png` | Initial SH-05 desktop capture | Review direct-entry recovery fallback | `VIEWED` |
| `/tmp/study-shared-shots/sh05/390x844-full.png` | Initial SH-05 phone capture | Review direct-entry fallback on a narrow screen | `VIEWED` |
| `/tmp/study-shared-shots/sh05-final/1440x900-full.png` | Final SH-05 desktop capture | Confirm balanced title and readable status label | `VIEWED` |
| `/tmp/study-shared-shots/sh05-final/390x844-full.png` | Final SH-05 phone capture | Confirm wrapped title and action remain clear | `VIEWED` |
| `/tmp/study-shared-shots/sh06/1440x900-full.png` | Initial SH-06 desktop capture | Review 404 recovery composition | `VIEWED` |
| `/tmp/study-shared-shots/sh06/390x844-full.png` | Initial SH-06 phone capture | Review initial stacked 404 layout | `VIEWED` |
| `/tmp/study-shared-shots/sh06-final/1440x900-full.png` | Final SH-06 desktop capture | Confirm readable labels and recovery actions | `VIEWED` |
| `/tmp/study-shared-shots/sh06-final/390x844-full.png` | Final SH-06 phone capture | Confirm final stacked 404 layout | `VIEWED` |
| `/tmp/study-shared-shots/sh07/1440x900-full.png` | SH-07 desktop capture | Review owner-required status state | `VIEWED` |
| `/tmp/study-shared-shots/sh07/390x844-full.png` | SH-07 phone capture | Review status reflow | `VIEWED` |
| `.impeccable/review/SH01-desktop-1440x900.png` | Final retained SH-01 desktop capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH01-mobile-390x844.png` | Final retained SH-01 viewport capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH02-desktop-1440x900.png` | Final retained SH-02 desktop capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH02-mobile-390x844.png` | Final retained SH-02 viewport capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH03-desktop-1440x900.png` | Final retained SH-03 desktop capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH03-mobile-390x844.png` | Final retained SH-03 viewport capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH04-desktop-1440x900.png` | Final retained SH-04 desktop capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH04-mobile-390x844.png` | Final retained SH-04 viewport capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH05-desktop-1440x900.png` | Final retained SH-05 desktop capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH05-mobile-390x844.png` | Final retained SH-05 viewport capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH06-desktop-1440x900.png` | Final retained SH-06 desktop capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH06-mobile-390x844.png` | Final retained SH-06 viewport capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH07-desktop-1440x900.png` | Final retained SH-07 desktop capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/SH07-mobile-390x844.png` | Final retained SH-07 viewport capture | Finish reviewer and durable visual evidence | `CAPTURED` |
| `.impeccable/review/recapture/SH03/390x844-full.png` | SH-03 full-page recapture requested by finish reviewer | Diagnose sticky header in a full-page mobile raster | `VIEWED` |
| `.impeccable/review/recapture/SH04/390x844-full.png` | SH-04 full-page recapture requested by finish reviewer | Diagnose sticky header in a full-page mobile raster | `VIEWED` |
| `.impeccable/review/recapture/SH06/390x844-full.png` | SH-06 full-page recapture requested by finish reviewer | Diagnose sticky header in a full-page mobile raster | `VIEWED` |
| `.impeccable/review/recapture/SH07/390x844-full.png` | SH-07 full-page recapture requested by finish reviewer | Diagnose sticky header in a full-page mobile raster | `VIEWED` |
| `.impeccable/review/recapture/SH04-viewport/390x844.png` | SH-04 viewport-only recapture | Confirm public header and footer in the requested viewport | `VIEWED` |
| `.impeccable/review/recapture/SH01-viewport/390x844.png` | SH-01 viewport-only recapture | Retain consistent exact-size mobile evidence | `VIEWED` |
| `.impeccable/review/recapture/SH02-viewport/390x844.png` | SH-02 viewport-only recapture | Retain consistent exact-size mobile evidence | `VIEWED` |
| `.impeccable/review/recapture/SH03-viewport/390x844.png` | SH-03 viewport-only recapture | Retain consistent exact-size mobile evidence | `VIEWED` |
| `.impeccable/review/recapture/SH05-viewport/390x844.png` | SH-05 viewport-only recapture | Retain consistent exact-size mobile evidence | `VIEWED` |
| `.impeccable/review/recapture/SH06-viewport/390x844.png` | SH-06 viewport-only recapture | Retain consistent exact-size mobile evidence | `VIEWED` |
| `.impeccable/review/recapture/SH07-viewport/390x844.png` | SH-07 viewport-only recapture | Retain consistent exact-size mobile evidence | `VIEWED` |
| `.impeccable/review/recapture/SH05-top/390x844.png` | SH-05 fresh viewport capture from `/forbidden` | Confirm header is visible from top in an independent route capture | `VIEWED` |
| `.impeccable/review/recapture/SH06-top/390x844.png` | SH-06 viewport capture from `/not-found` | Diagnose why the plain viewport shot started at the 404 surface | `VIEWED` |
| `.impeccable/review/recapture/SH06-top-hash/390x844.png` | SH-06 viewport capture from `/not-found#` | Check whether an empty fragment resets capture to scroll position 0 | `VIEWED` |
| `.impeccable/review/recapture/SH06-full-top/390x844-full.png` | SH-06 full capture at 390×844 viewport | Retain the top-position capture that visibly includes header, 404 view and footer | `VIEWED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tạo shell và design tokens riêng cho Shared | Scope Admin-inspired tokens/shell to SH-01–SH-07 | All Shared views use the new shell; Guest remains on its current shell |
| Redesign SH-01 | Recompose discovery, search, categories and course list | Search/retry/catalog states remain clear at desktop/mobile |
| Redesign SH-02 | Recompose login form and feedback states | Login fields, password reveal, errors and registration link remain usable |
| Redesign SH-03 | Recompose registration and result states | Name/email/password validation and success handoff remain intact |
| Redesign SH-04 | Recompose verification handoff and all request states | No real email/OTP/verification is implied; no automatic retry is added |
| Redesign SH-05 | Recompose access/auth error and trace tools | Login/return/copy Trace ID behavior remains intact |
| Redesign SH-06 | Recompose not-found recovery | Existing course-list/home actions remain clear |
| Redesign SH-07 | Recompose operation status and refresh states | Owner-only status, manual refresh and no-delivery claims remain clear |
| Ghi lại design authority cho Shared | Update scoped skill/product/context guidance | Registry/map/docs describe the new Shared scope and leave other groups unchanged |
| Build Study Web sau redesign | Chạy production build | Angular production build completes without a new Shared-related error |
| Chạy test Shared hiện có | Chạy test suite của Study Web | Existing Shared route, form, state and shell tests pass |
| Review bảy route Shared desktop/mobile | Mở bảy route ở viewport 1440×900 và 390×844 | Captures show clear hierarchy, no overflow and distinct states on all seven routes |
| Nhận kết quả review mới cho bộ capture Shared | Gửi bộ capture mới cho Impeccable reviewer | Review returned actionable disposition: SH-05 and SH-06 mobile captures need visible Shared header |
| Chụp lại SH-05 mobile ở đầu trang với Shared header hiển thị | Recapture SH-05 at scroll position 0 in 390×844 viewport | Retained SH-05 mobile capture visibly includes Shared header and page content |
| Chụp lại SH-06 mobile ở đầu trang với Shared header hiển thị | Recapture SH-06 at scroll position 0 in 390×844 viewport | Retained SH-06 mobile capture visibly includes Shared header and page content |
| Sửa các điểm lệch giữa design docs và Shared source | Reconcile sidecar and design rules with current scoped source | Shadows, SH-01 card snippet, form fields and content-width note match source |
| Nhận kết quả finish review sau khi sửa capture và docs | Send the updated capture packet to a fresh finish reviewer | Reviewer returns `ship` or a final actionable disposition |
| Chạy context validator sau khi cập nhật Shared design guide | Validate the updated registry and context pages | Record post-change validator output and compare failures with the pre-change baseline |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-14/redesign-study-shared-ui.md`
    - carry_forward: Current task record selected because the selector runs after worklog creation; its plan is this task's starting point, not an earlier implementation result.
  - path: `.agents/worklog/2026-12-14/topcv-it-course-categories.md`
    - carry_forward: Recent Study category feature adds #117, categories and Shared course catalog tags; it is separate from Shared visual redesign. Preserve category names/data and avoid touching category flows unless SH-01 presentation requires it.
  - path: `.agents/worklog/2026-12-13/2026-12-13-plan-sync-study-client-ui.md`
    - carry_forward: An older plan proposed aligning all Study Web roles to SH-01 Ocean styling, with decisions pending. The current user request explicitly supersedes that plan for Shared: use Admin visual language for SH-01–SH-07 and leave other roles alone. Its audit confirms the existing `PublicSiteLayout` is shared and should not be globally restyled.
- shortage: `none; 183 available, 3 selected`

Documentation-pass preflight:

- `node scripts/select-worklogs.mjs --type docs --limit 3` selected three same-type logs; their paths were added to `READ_PLAN` before opening.
- `.agents/worklog/2026-12-14/load-study-project-context.md`: Study Admin follows root `DESIGN.md`; the older approved visual exception covered ST-01–ST-13 only. The current user-authorized Shared redesign is a new, narrower Shared authority.
- `.agents/worklog/2026-12-12/2026-12-12-load-project-context.md`: design guidance is an intended visual target; route/API/runtime evidence must be rechecked in current source for behavior changes.
- `.agents/worklog/2026-12-09/load-study-context.md`: older route/API and design drift findings are dated; use current task evidence and avoid importing historical runtime claims into visual docs.

## EXPECTED_BEHAVIOR

- Requirement: Redesign all seven Shared screens with creative freedom, following the Admin visual language and replacing the prior Shared visual direction.
- Canonical contract/approved DD: Current user request supersedes prior Shared visual guidance. Preserve actual route/API/auth/business state and factual product claims; accessibility and responsive behavior remain required.

## DIRECTION_DECISION

- User pin: Admin visual language for Shared; full creative authority; replace all previous Shared presentation rules.
- `concept-seed --scope direction --mode operate` produced seed reference `seed:87afb60b2407a133`. Two assigned directions were rejected on product truth: the orienteering map assumes routes/positions/course states the API does not provide; the vertical-video feed assumes full-screen media, engagement counts and an item stream absent from Shared. The user had already specified the quality bar and preferred visual reference, so the design uses the Admin palette and task-first web patterns, with no map/video/mascot claims or new navigation behavior.
- Chosen form: a compact course index and published-course register on SH-01; one clear working surface for each remaining action/state view; a persistent public header adapted to Admin spacing and active-state treatment, not the Admin-only side-navigation labels.
- Product facts: SH-01 categories remain informational navigation links and course cards remain non-clickable; SH-02/03/04/05/07 keep existing API/session/handoff behavior; SH-04 is a test stub, not real email verification; SH-07 remains owner-only, notification-status-only and manually refreshed.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Tạo shell và design tokens riêng cho Shared | `0% → 100%` | `PublicSiteLayout` adds `variant="shared"`; `.public-site--shared` scopes the Admin palette. Guest still uses the default variant; shell spec passed within 61 tests. |
| Redesign SH-01 | `0% → 100%` | Search, category rail, course register and independent error/retry regions reviewed at 1440×900 and 390×844; 61 Shared tests pass. |
| Redesign SH-02 | `0% → 100%` | Login labels, password reveal, primary submit and registration path reviewed at desktop/mobile; 61 Shared tests pass. |
| Redesign SH-03 | `0% → 100%` | Registration fields, password reveal, success handoff hierarchy reviewed at desktop/mobile; 61 Shared tests pass. |
| Redesign SH-04 | `0% → 100%` | Handoff states keep test-stub facts and user action; desktop/mobile headings rebalanced; 61 Shared tests pass. |
| Redesign SH-05 | `0% → 100%` | Safe direct-entry fallback captured; validated 401/403 flows, internal return and trace behavior preserved by 61 Shared tests. |
| Redesign SH-06 | `0% → 100%` | 404 recovery panel and course/home actions reviewed at desktop/mobile; 61 Shared tests pass. |
| Redesign SH-07 | `0% → 100%` | Owner-required status state reviewed at desktop/mobile; API #18 notification/manual-refresh semantics preserved by 61 Shared tests. |
| Ghi lại design authority cho Shared | `0% → 100%` | Updated `DESIGN.md`, `.impeccable/design.json`, `PRODUCT.md`, scoped Study design guide, Shared guide, context map and manifest. |
| Build Study Web sau redesign | `0% → 100%` | `npm run build` completed at 582.48 kB initial total; no hard build error; Shared component styles remain below the 9 kB hard budget. |
| Chạy test Shared hiện có | `0% → 100%` | `npm test -- --include='src/app/features/shared/**/*.spec.ts' --include='src/app/shared/ui/public-site-layout.spec.ts'`: 13 files / 61 tests passed. Later changes were CSS-only polish. |
| Review bảy route Shared desktop/mobile | `0% → 100%` | Retained 14 route captures in `.impeccable/review/` at 1440×900 and 390×844; local visual review found no overflow. |
| Chụp lại SH-03 mobile để xác nhận đủ public shell | `0% → 100%` | Viewport-only 390×844 capture includes logo, navigation, form and footer. |
| Chụp lại SH-04 mobile để xác nhận đủ public shell | `0% → 100%` | Full-page capture clipped the sticky header; viewport-only 390×844 capture includes logo, navigation, error state and footer. |
| Chụp lại SH-06 mobile để xác nhận đủ public shell | `0% → 100%` | Viewport-only capture includes the Shared header; content remains within the requested width. |
| Chụp lại SH-07 mobile để xác nhận đủ public shell | `0% → 100%` | Viewport-only capture includes logo and navigation above the owner-required state. |
| Nhận kết quả review mới cho bộ capture Shared | `0% → 100%` | Fresh review identified two remaining mobile capture fixes: SH-05/SH-06 header visibility. |
| Chụp lại SH-05 mobile ở đầu trang với Shared header hiển thị | `0% → 100%` | Fresh `/forbidden` viewport capture at 390×844 visibly includes the Shared header, SH-05 surface and footer; it replaces the retained capture. |
| Chụp lại SH-06 mobile ở đầu trang với Shared header hiển thị | `0% → 100%` | Retained 390×844 full capture begins with the Shared header, shows the full 404 surface and footer, and replaces the capture that began at the 404 surface. |
| Sửa các điểm lệch giữa design docs và Shared source | `0% → 100%` | Scoped shadow/radius/input distinctions, SH-01 course-card structure and the 1440px content maximum now match current source in `DESIGN.md`, the Shared guide and the Impeccable sidecar; `jq empty .impeccable/design.json` passes. |
| Chạy context validator sau khi cập nhật Shared design guide | `0% → 0%` | Required post-change check is pending; pre-change run failed on repository baseline context issues. |
| Nhận kết quả finish review sau khi sửa capture và docs | `0% → 0%` | Waiting on corrected retained captures and design references. |

## CURRENT_BEHAVIOR

Current routes are the seven paths listed in `DIRECTION_DECISION`. SH-01 independently loads category and published-course states, searches through the existing route handoff, and shows non-clickable course records. SH-02 validates/submits credentials and routes by role; SH-03 validates/submits registration and hands successful account ID/email to SH-04 once in memory. SH-04 consumes that handoff and performs one user-triggered request to the default test email provider; it does not verify email. SH-05 renders normalized authentication/access errors with a safe return route and optional trace copy. SH-06 recovers to `/courses` or `/`. SH-07 reads only owner-bound notification operation state and refreshes on user request. Guest wraps the same `PublicSiteLayout`, so changing its default appearance would leak the redesign.

## SOURCE_TRACE

`app.routes.ts` mounts `SharedLayout` and `shared.route.ts` owns SH-01–SH-07; no route changes are needed. Each page imports the same `PublicSiteLayout`; Guest reaches its default variant via `GuestSiteLayout`. SH-02/03/04/07 currently call feature services whose contracts and state machines are independent of the page stylesheet. SH-05 reads normalized error context/history state and its `SH05TraceCard` copies only the trace ID. SH-06 is presentation-only. SH-01 keeps `SH01Page` signals and course-card input wiring. Existing specs assert page text, labels, selectors, links, states, and API calls; the updated templates retain the relied-on selectors and facts.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Impeccable direction assignment vs. current product fields | Seed round 2 assigns a vertical video feed with engagement metrics; Shared exposes no media stream or engagement fields. The prior round assigns a map requiring route/location data absent from Shared. | `DISCREPANCY` | User-authorized Admin-style workbench overrides those incompatible forms; no new data or route behavior is added. |
| Existing baseline context validation | Pre-change `node scripts/validate-agent-context.mjs` exited 1 with repository baseline `AGENT_CONTEXT_INVALID`, including missing DB Admin context/source and existing target issues. | `VERIFIED_BASELINE_FAILURE` | Compare after context updates; do not attribute unchanged findings to this task. |

## CHANGES

- Added `variant="shared"` to the public shell and scoped Admin palette, typography, navigation, focus and spacing to that variant. Guest remains on the default public style.
- Rebuilt SH-01 as a search-first course index with a category rail and compact published-course register. Existing API states, retry actions, content fields and non-clickable cards remain.
- Rebuilt SH-02/03 form hierarchy and responsive field controls; added a show/hide password control to registration while preserving validation/submission behavior.
- Rebuilt SH-04 status handoff and moved technical/provider/privacy detail into a native disclosure; all factual limits and user-triggered request semantics remain.
- Rebuilt SH-05 access recovery/trace layout, SH-06 404 recovery panel and SH-07 notification status register; status ownership, retry/refresh and return behavior remain unchanged.
- Replaced the Shared Impeccable surface brief's abstract visual intent with a concrete Admin-palette course workbench direction and recorded the approved route facts.
- Added an opt-in shell `variant="shared"` and a small global token file rooted at `.public-site--shared`; detailed shell and route styling stays in route/component CSS. Guest uses the default wrapper class.
- Updated root product/design guidance and created `.agents/web-work/study/shared-design.md`; the prior Student/Mentor/Guest guide now points Shared routes to this scoped authority. Registered the guide in the context map and manifest.
- Added a token-bearing `.impeccable/design.json` sidecar with component examples and updated `DESIGN.md` under the user-authorized product redesign.
- Reconciled the access-panel shadow/radius variants, Shared form-input border/focus style, SH-01's non-clickable thumbnail/course/mentor card example and the 1440px content maximum in the design docs after the documentation review.
- Resolved the Impeccable pass's 11px label findings and line-wrap advisories; retained 14 final desktop/mobile route captures under `.impeccable/review/`.
- Initial finish review returned `recapture` because full-page mobile captures omitted sticky shell regions on four routes. Re-captured every mobile route at exact 390×844 without full-page expansion; the retained SH-03/04/06/07 views now show the Shared header. No code changes were needed for the capture issue.

## VERIFICATION

The final production build passes. Initial JS+CSS is 582.48 kB, 82.48 kB over the 500 kB warning budget (baseline was 581.73 kB); this redesign adds about 0.75 kB. SH-01 and `PublicSiteLayout` component styles are 8.49 kB and 8.54 kB, below the 9 kB hard error limit but above the 4 kB warning threshold. The focused Shared run passed 13 files / 61 tests. Final Impeccable browser detection completed with no output after earlier 11px status labels and line-wrap advisories were corrected. All seven routes were captured at 1440×900 and 390×844. Chrome attachment was unavailable due to the earlier “Browser attachment requires a network policy” failure; the local Impeccable browser runner produced the captures. The local API proxy returned `ECONNREFUSED` at `127.0.0.1:3003`; catalog data and authenticated operation states could not be rendered live. Baseline context validation failed before work; post-change validation remains pending.

The corrected `.impeccable/design.json` parses with `jq empty`. `git diff --check` passed after removing whitespace-only extra blank lines at EOF from the two modified Shared CSS files. The required post-change context validator has not run yet.

## HANDOFF

Initial reviewer disposition: `recapture` for the mobile full-page captures. All seven mobile routes were re-captured at 390×844. The fresh reviewer disposition was `fix`: provide SH-05/SH-06 mobile captures with the header visible at the top. Both retained mobile images were replaced and checked visually; SH-05 is viewport-only and SH-06 is a top-position full capture from the 390×844 viewport. The documentation mismatches are corrected. Final finish review and post-change context validation remain pending.

## DOCUMENTATION_PASS

```yaml
primary_task_type: docs
secondary_task_types:
  - coding
project_scopes:
  - web-work
cross_scope_dependencies:
  - Study Web Shared design docs must describe Admin tokens actually used by SH-01–SH-07.
```

The parent agent authorized a documentation-only reconciliation after the Shared redesign. This pass will inspect the already-listed root product/design docs, Shared design authority docs, Impeccable design sidecar and the listed token source files, then update only design/product/context documentation. No app code, tests, or detector commands are in scope.

### Review findings

- `DESIGN.md`, `PRODUCT.md`, `.impeccable/design.json`, `.agents/web-work/study/shared-design.md`, `.agents/web-study/design.md`, and the listed Study Web token/source styles were checked. `PRODUCT.md`, the scoped Study design guide, context map/manifest, and route/API/auth statements remain aligned; no edits were needed in those files.
- Mismatch: `DESIGN.md` describes the 0 12px 34px shadow generically for centered access panels. Current Admin sign-in uses it, while Shared sign-in/registration use `0 8px 26px rgb(20 39 68 / 6%)`; Shared access panels also use 14px corners rather than the guide's generic 12px primary-card radius.
- Mismatch: the sidecar's 72px “Course Register Row” with a “Published” label does not match SH-01's non-clickable course card, which uses thumbnail, title, category, description and mentor content with responsive grid spacing.
- Mismatch: the sidecar input example is Admin's `#74859e` outline; SH-02/SH-03 use `#9ca9ba` outlines and `#315efb` focus treatment. These distinctions are absent from the Shared guide. `#315efb` and `#74859e` are current Admin design-system values; `#173baf` is the Shared hover token.
- Mismatch: the sidecar lists 1440px as a breakpoint, but current CSS uses 1440px as a content maximum. Actual responsive thresholds vary by shell/screen (including 1100, 1023, 900, 767, 700, 640, 560 and 420px).
- A bounded search of the listed Shared HTML/TS/CSS sources found no “brief contract”, surface-brief or Impeccable contract markers in shipped files.
- No app/design/product/context doc was changed by the reviewer. The root agent subsequently applied the four doc-only corrections in `DESIGN.md`, `.agents/web-work/study/shared-design.md` and `.impeccable/design.json`. The sidecar parses with `jq empty`; context validation remains pending under the main task's required closeout.
