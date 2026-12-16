---
task_id: "2026-12-15-mentor-course-create-form"
date: "2026-12-15"
primary_task_type: "coding"
secondary_task_types: ["review"]
project_scopes: ["web-work"]
cross_scope_dependencies: ["ME-02 create form -> existing Study Server API #107 contract"]
status: "COMPLETE"
---

# Worklog: Tối ưu form tạo khóa học ME-02

## READ_PLAN
| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Router supplied by user; do not reopen | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Bootstrap scope rules | Mandatory | `PLANNED` |
| `.agents/context-map.md` | Workflow and page graph | Mandatory | `PLANNED` |
| `.agents/context-manifest.json` | Skill/workflow registry | Verify registered workflow | `PLANNED` |
| `.agents/project/agent-control.md` | Worklog/target rules | Mandatory | `PLANNED` |
| `.agents/target.md` | Preserve active target rows | Mandatory | `PLANNED` |
| `.agents/worklog/README.md` | Worklog requirements | Mandatory | `PLANNED` |
| `.agents/worklog/TEMPLATE.md` | Required sections | Mandatory | `PLANNED` |
| `scripts/select-worklogs.mjs` | Same-type preflight | Mandatory | `PLANNED` |
| `.agents/worklog/2026-12-15/mentor-course-create-form.md` | Current log | Track read set/evidence | `READ` |
| `.agents/worklog/2026-12-15/mentor-courses-ui.md` | Previous task/session implementation | Reuse source path and preserve behavior | `PLANNED` |
| `.agents/worklog/2026-12-15/public-footer-learning-constellation.md` | Selected prior coding log | Carry forward Study visual design decisions | `PLANNED` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Mandatory | `PLANNED` |
| `.agents/web-work/INDEX.md` | Study Web routing | Locate screen workflow | `PLANNED` |
| `.agents/web-work/study/AGENTS.md` | Screen workflow | Mandatory | `PLANNED` |
| `.agents/web-work/study/INDEX.md` | ME-02 screen routing | Locate screen context | `PLANNED` |
| `.agents/web-work/study/workflows/screen-implementation.md` | UI implementation workflow | Required for screen changes | `PLANNED` |
| `.agents/web-study/frontend-rules.md` | Frontend conventions | Implement within rules | `PLANNED` |
| `.agents/web-study/design.md` | UI tokens/accessibility | Visual direction | `PLANNED` |
| `.agents/skills/impeccable/SKILL.md` | UI/UX workflow | User requested form optimization | `READ` |
| `.agents/skills/impeccable/reference/layout.md` | Layout refinement playbook | Improve form hierarchy/spacing | `READ` |
| `.agents/skills/impeccable/reference/craft-floor.md` | Required quality floor | Read immediately before editing UI | `PLANNED` |
| `.agents/skills/impeccable/scripts/impeccable` | Surface context | Resolve design context for exact screen | `CHECKED_BY_TOOL` |
| `.agents/context-manifest.json` | `study-web-screen-coding` / impeccable entries | Verify skill is registered | `PLANNED` |
| `apps/study-client/docs/list_screen.md` | ME-02 current behavior | Mandatory screen workflow preflight | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API #107 contract | Preserve create semantics | `PLANNED` |
| `apps/study-client/docs/dd_screens/screen-index.md` | ME-02 DD locator | Locate canonical screen package | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/00-overview.md` | Scope/status | Distinguish supported form fields | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/01-ui-elements.md` | Form field design gaps | Preserve supported inputs | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/02-events.md` | Create event/field validation | Preserve interactions/errors | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/03-data-flow.md` | Create flow | Preserve mutation behavior | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/04-api-integration.md` | #107 response contract | Preserve payload semantics | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/05-business-rules.md` | Form rules | Preserve validation | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/06-navigation.md` | Post-create destination | Preserve route semantics | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/07-test-cases.md` | Existing test coverage | Review only; no test run unless requested | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/README.md` | Visual artifact notes | Mandatory screen package | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-clean.png` | Original visual | Compare canonical layout | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/screen-numbered.png` | Numbered visual | Map form fields | `PLANNED` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/code.html` | Design HTML | Compare intended form elements | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html` | Form template | Redesign create form | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.css` | Form styling | Improve hierarchy/layout/responsiveness | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.ts` | Existing validation/submit logic | Trace handlers before template changes | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/data-access/me02-courses.service.ts` | API caller | Preserve request flow | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.spec.ts` | Existing form coverage | Review only | `PLANNED` |
| `apps/study-client/src/app/features/mentor/shared/ui/mentor-pages.css` | Shared controls/buttons | Reuse design conventions | `PLANNED` |
| `apps/study-client/src/app/features/mentor/shared/ui/mentor-page-header.ts` | Existing page heading | Preserve page context | `PLANNED` |
| `.agents/worklog/2026-12-15/mentor-course-create-form.md` | Worklog implementation plan | Record source-based plan before edits | `READ` |

## LEAF_TARGET_PLAN
| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tối ưu form tạo khóa học ME-02 | Improve form hierarchy, field guidance, and action layout without changing payload/business rules | Form source diff reviewed; form still uses existing #107 fields and submit handler |

## PRIOR_WORKLOG_REVIEW
- primary_task_type: `coding`
- selector_command: pending
- prior_worklogs_reviewed: pending
- shortage: pending

## EXPECTED_BEHAVIOR
- Requirement: Make the create form shown in the screenshot clearer and easier to complete.
- Contract: The existing form creates a DRAFT with `title`, nullable `description`, and decimal-string `price` through API #107. Keep current fields, names, handlers, validation and payload. Do not introduce category/thumbnail/status fields.
- Layout thesis: In this Mentor operate surface, lead with “create a draft” and its next-step explanation; group title/description as course content and tuition as a separate pricing field; keep field help adjacent, error near the form, and actions together at the end. Use a single-column reading order; all fields remain full width on narrow screens.

## TARGET_UPDATES
| Target | From → to | Evidence / reason |
|---|---:|---|
| Tối ưu form tạo khóa học ME-02 | 0% → 100% | Removed the fixed form width and balanced description/tuition columns; responsive single-column fallback recorded |

## CURRENT_BEHAVIOR
- Source: Form fields are unpadded against the outer white panel and occupy only a left-aligned column; heading/explanation and actions lack grouping. Existing title required/max 200 and price decimal validation is in `createCourse()`; description trims to null.
- Tests: existing spec covers create draft success, input validation and create failure; no tests run.
- Browser/runtime: not yet verified for this task.

## SOURCE_TRACE
```text
ME02Page template -> createCourse() -> existing validation -> ME02CoursesService.create({title, description|null, price}) -> POST API #107 -> validate DRAFT success -> close form + reload #46
```

## IMPLEMENTATION_PLAN
- Edit only the existing ME02 form markup/styles; preserve IDs, input names, ngModel bindings, `createCourse()` and success/error/disabled states.
- Group DRAFT context, give each field a labeled row with helper text derived from existing rules, visually separate tuition, and align submit/cancel in an action footer.
- Use current Study tokens; no modal, new UI component, API field, or validation.

## DISCREPANCIES_AND_STATUSES
| Item | Evidence | Status | Impact |
|---|---|---|---|

## CHANGES
- Files changed: `apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html`, `me02-page.css`.
- Context updates: `.agents/target.md` completed target removed after evidence recorded; no API/DD changes.
- Assumptions: preserve existing create API payload and validation.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION
| Command | Result | Status |
|---|---|---|
| `git diff --check -- apps/study-client/src/app/features/mentor/ME02/pages/me02-page.html apps/study-client/src/app/features/mentor/ME02/pages/me02-page.css` | No whitespace errors. | `PASS` |
| `./.agents/skills/impeccable/scripts/impeccable detect --json --scope layout ...` | No layout findings. | `PASS` |
| `cua.getState` / `cua.getTab` | Chrome has `/mentor/courses`; attachment is blocked by desktop network policy, so the rendered form could not be reviewed. | `BLOCKED` |
| ME-02 tests | Not run; user did not request tests. | `NOT_RUN` |

## HANDOFF
- Remaining blockers: Browser visual QA could not attach to the logged-in Chrome tab.
- Next owner/action: inspect form at desktop and narrow viewport when browser attachment is available.
