---
task_id: "2026-12-05-fix-study-review-findings"
date: "2026-12-05"
primary_task_type: "fix"
secondary_task_types: ["docs", "test", "review"]
project_scopes: ["web-work"]
cross_scope_dependencies: ["Study Web ↔ Study Server API contracts #04, #15, #20, #21, #28/#29, #33, #37, #40; contract-blocked findings remain unmodified"]
status: "COMPLETE"
---

# Worklog: Fix confirmed Study Web review findings

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied task context | Router and mandatory Study2Work workflow | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Agent control, skill/workflow registry, Study Web scope routing | Confirm current registry and coding/review workflow | `READ` |
| `.agents/context-map.md` | Study Web scope, review workflow, contract boundary | Route the multi-screen Study Web task and locate dependencies | `READ` |
| `.agents/context-manifest.json` | `skills`, `workflows`, `scopes.web-work`, `contracts` | Verify registered skill/workflow and scope wiring | `READ` |
| `.agents/project/agent-control.md` | All | Target, read-set, worklog, and communication rules | `READ` |
| `.agents/target.md` | Active target table | Preserve existing targets and add this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog and preflight requirements | Initialize this worklog and perform mandatory preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required sections | Structure the task record | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Select prior `fix` logs for carry-forward review | `READ` |
| `.agents/worklog/2026-12-05/fix-ad01-review-findings.md` | Entire selected log | Carry forward prior Study Web review-fix conventions | `READ` |
| `.agents/worklog/2026-12-05/fix-study-review-findings.md` | Entire selected current log | Read the selected path returned by the mandatory selector; exclude it from historical carry-forward | `READ` |
| `.agents/worklog/2026-11-22/enable-admin-course-creation.md` | Entire selected log | Carry forward relevant Admin course creation and API #104 evidence | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web implementation rules | Apply web scope ownership and verification rules | `READ_FROM_CONTEXT` |
| `.agents/web-work/INDEX.md` | Study Web page graph | Route affected screen and shared HTTP context | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/AGENTS.md` | Study Web screen rules | Apply screen ownership and layer boundaries | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | Shared screen/service/API page graph | Locate impacted shared components and flows | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Fix, focused tests, screen review sequence | Follow registered Study Web coding workflow | `READ_FROM_CONTEXT` |
| `.agents/web-study/design.md` | Color, typography, content width, controls, focus rules | Apply the existing visual/accessibility target | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | Screen/data-access ownership and dependency rules | Fix ST-04 boundary and shared component wiring | `READ_FROM_CONTEXT` |
| `.agents/skills/reviewcode-screen/SKILL.md` | Review workflow, scope, report format | Re-review fixed screens against DD/Stitch/source | `READ_FROM_CONTEXT` |
| `.agents/skills/code-review/SKILL.md` | Read-only review constraints | Keep post-fix review read-only | `READ_FROM_CONTEXT` |
| `.agents/skills/code-review/references/report-format.md` | UI/events evidence format | Preserve review report structure when annotating findings | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/reviews/*/{UI.md,events.md}` | Rows marked `BUG ĐÃ XÁC NHẬN` and evidence links | Inventory findings and annotate fixed/blocked rows | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/shared/SH07/data-access/sh07-operation.service.ts` | `getOperation` session dispatch | Prevent selecting a token from the wrong role session | `READ` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.ts` | Operation navigation caller | Trace operation producer and provide origin role | `READ` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.ts` | Operation navigation caller | Trace operation producer and provide origin role | `READ` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.ts` | Route state and request lifecycle | Trace operation screen input and user-visible failure handling | `READ` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | `postWithResponse` | Reuse existing HTTP-status-aware Admin transport for API #104 | `READ` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | API #104 method | Trace create-course response contract | `READ` |
| `apps/study-client/docs/dd_screens/SH-05-KhongDuQuyenSessionHetHan/02-events.md` | SH05-EV-05 | Implement safe 403 recovery without choosing an unapproved fallback | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/SH-05-KhongDuQuyenSessionHetHan/06-navigation.md` | SH-05 return-target policy | Confirm route allowlist and hold-screen behavior | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_screen.md` | Shared recovery route rules | Confirm approved safe-route constraints | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/**` | DD sections linked by affected screen reports | Re-review changed screens against approved behavior | `PLANNED` |
| `apps/study-client/docs/screen_stitch/**` | Screen design assets linked by affected reports | Re-review visual fixes against the supplied designs | `PLANNED` |
| `apps/study-client/src/app/**` | Exact paths to be appended before each source read | Verify current callers, templates, styles, and tests before editing | `PLANNED` |
| `apps/study-server/docs/dd/**/OPEN_QUESTIONS.md` | Questions referenced by blocked review findings | Preserve contract/policy blockers without guessing | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/data-access/st24-create-discussion.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST20/pages/st20-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST02/pages/st02-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST20/data-access/st20-progress.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH05/ui/sh05-trace-card.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST16/pages/st16-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH05/pages/sh05-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST16/data-access/st16-result.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH05/data-access/sh05-error-context.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST10/pages/st10-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST17/pages/st17-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST22/pages/st22-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST22/data-access/st22-achievements.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST14/pages/st14-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST14/data-access/st14-attempt.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST05/pages/st05-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST21/data-access/st21-course-progress.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST23/pages/st23-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST23/data-access/st23-discussions.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST25/data-access/st25-thread.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST06/pages/st06-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST13/pages/st13-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST13/data-access/st13-quiz.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST11/data-access/st11-lesson.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST15/pages/st15-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `READ` |
| `apps/study-client/src/app/features/student/ST07/pages/st07-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `READ` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.spec.ts` | Existing focused regression cases | Confirm the mentor role is passed into SH-07 navigation | `READ` |
| `apps/study-client/src/app/features/shared/SH07/data-access/sh07-operation.service.spec.ts` | Role session selection and API dispatch | Add focused tests for matching session token and ambiguous-session fail-closed behavior | `READ` |
| `apps/study-client/src/app/features/student/student.route.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST15/data-access/st15-submit.service.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/features/student/ST03/pages/st03-page.spec.ts` | Existing focused regression cases | Extend or execute the cases affected by this screen finding | `PLANNED` |
| `apps/study-client/src/app/app.routes.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/core/http/admin-api.service.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/styles.css` | Existing Study semantic color tokens | Use current tokens for confirmed Admin/Student visual findings | `PLANNED` |
| `apps/study-client/src/app/shared/ui/study-icon.ts` | Icon name registry and SVG paths | Reuse an existing envelope icon for SH-04 | `PLANNED` |
| `apps/study-client/src/app/shared/ui/study-icon.html` | Existing icon switch markup | Add a semantic mail outline to the shared icon component | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.ts` | Component imports | Register the shared icon on the SH-04 page | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.css` | Status badge layout | Confirm the new icon aligns with each status label | `PLANNED` |
| `apps/study-client/src/app/core/http/student-api.service.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/core/http/student-api.service.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/core/auth/authorization-error.ts` | Existing auth error types/normalization | Place the shared safe Study return-target validator at the core boundary | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD03/pages/ad03-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/ui/ad05-screen.ui.ts` | Screen title/description copy | Replace user-facing implementation jargon without inventing action policy | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/data-access/ad06-api.service.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD06/pages/ad06-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/AD20/pages/ad20-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/admin/admin-screen-state.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/mentor/ME14/pages/me14-page.spec.ts` | Operation creation navigation expectations | Verify the caller passes its role to SH-07 | `PLANNED` |
| `apps/study-client/src/app/features/shared/GS03/data-access/gs03-course-detail.service.ts` | Guessed shared-module path from initial report inventory | Candidate path does not exist; do not read | `NOT_FOUND` |
| `apps/study-client/src/app/features/guest/GS03/data-access/gs03-course-detail.service.ts` | API #08 course detail implementation currently owned by guest screen | Trace the current implementation and migrate shared behavior to a screen-neutral owner | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | Guest screen caller of course-detail service | Update the existing consumer to use the neutral data-access boundary | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.spec.ts` | Existing page spec and service mock | Update the guest caller spec to use the shared data-access service | `PLANNED` |
| `apps/study-client/src/app/features/student/ST04/data-access/README.md` | ST-04 data-access ownership note | Replace the GS03-owned service reference with the neutral API #08 boundary | `PLANNED` |
| `apps/study-client/src/app/features/guest/shared/models/guest-course.models.ts` | Shared course response types/guards currently named for guest flows | Verify the existing response type consumed by the generic shared boundary | `READ` |
| `apps/study-client/src/app/features/guest/` | Module-local API #08 model imports and consumers | Search exact guest-side model/type references before moving neutral course response types | `READ` |
| `apps/study-client/src/app/features/student/ST04/` | Enrollment screen model imports and API #08 use | Search exact ST-04 references before updating the model/service boundary | `READ` |
| `apps/study-client/src/app/features/shared/course-catalog/data-access/course-detail.service.ts` | New capability-level service shared by course screens | Move API #08 transport behind a screen-neutral owner | `PLANNED` |
| `apps/study-client/src/app/features/shared/course-catalog/data-access/course-detail.service.spec.ts` | New shared data-access regression spec | Confirm API #08 path parameters and caller-selected response typing | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-15_xac-nhan-nop-bai-kiem-tra/screen.png` | Approved ST-15 design image | Visually inspect the confirmation surface and backdrop target before styling | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-15_xac-nhan-nop-bai-kiem-tra/ST-15_PLAN.md` | ST-15 design context/annotations | Verify the visual surface target while preserving unresolved dialog semantics | `READ` |
| `apps/study-client/src/app/shared/ui/student-static-screen.css` | Shared static screen width and surface styles | Check whether ST-15 local rules can override the generic static-screen layout | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH05/pages/sh05-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH05/pages/sh05-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH05/pages/sh05-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH07/data-access/sh07-operation.service.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH07/data-access/sh07-operation.service.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST01/pages/st01-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST02/pages/st02-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST02/pages/st02-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST03/pages/st03-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST03/ui/st03-profile-frame.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST04/data-access/st04-course.service.ts` | Initial guessed consumer service path | Candidate path does not exist; ST-04 consumes guest service directly from its page | `NOT_FOUND` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST05/pages/st05-page.ts` | API #08 service import and typed response mapping | Preserve the existing shared-course detail consumer after moving the API boundary out of the guest feature | `READ` |
| `apps/study-client/src/app/features/student/ST05/pages/st05-page.spec.ts` | Relevant page and service test cases | Check for focused consumer coverage after the shared service migration | `READ` |
| `apps/study-client/src/app/features/student/ST05/data-access/README.md` | API #08 service ownership note | Keep module context aligned with the shared API boundary | `READ` |
| `apps/study-client/src/app/features/guest/shared/models/guest-course.models.ts` | `GuestPublicCoursePage` response shape | Confirm the call site’s type remains compatible with shared generic course detail access | `READ` |
| `apps/study-client/src/app/features/student/ST06/pages/st06-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST06/pages/st06-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST07/pages/st07-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST07/pages/st07-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST10/pages/st10-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST10/pages/st10-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-11-TrinhHocBaiLessonPlayer/01-ui-elements.md` | Header back and footer navigation marker requirements | Confirm expected controls before adding route links | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-11-TrinhHocBaiLessonPlayer/06-navigation.md` | ST-11 approved route destinations | Confirm exact targets for back, overview, and progress links | `PLANNED` |
| `apps/study-client/src/app/features/student/ST13/pages/st13-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST13/pages/st13-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST14/pages/st14-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST14/pages/st14-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST15/pages/st15-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST15/pages/st15-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST15/pages/st15-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST15/pages/st15-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST16/pages/st16-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST16/pages/st16-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST16/pages/st16-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST17/pages/st17-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST17/pages/st17-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST20/pages/st20-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST20/pages/st20-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST20/pages/st20-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST21/data-access/st21-course-progress.service.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST22/pages/st22-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST22/pages/st22-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST22/pages/st22-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST23/pages/st23-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST23/pages/st23-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/data-access/st24-create-discussion.service.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-page.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-page.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-page.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/models/student-course-progress.guard.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/ui/student-api-community.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/shared/ui/student-api-page.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/student.route.spec.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/features/student/student.route.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/layouts/admin/admin-layout.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/shared/ui/student-public-frame.css` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/shared/ui/student-public-frame.html` | Relevant component/service/spec section | Recheck current behavior before the linked confirmed finding is changed | `PLANNED` |
| `apps/study-client/src/app/shared/ui/student-public-frame.ts` | RouterLinkActive directive imports | Confirm the shared frame can apply active `aria-current` semantics | `READ` |
| `apps/study-client/package.json` | `scripts` only | Confirm the supported Study Web test and build commands before verification | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| AD-02 visual tokens | Replace confirmed AD-02 custom UI colors with existing semantic tokens | Finding uses approved tokens; screen review passes and UI row is annotated |
| AD-03 visual tokens | Replace confirmed AD-03 custom colors/focus with existing tokens | Finding uses approved tokens; screen review passes and UI row is annotated |
| AD-03 not-found | Route API #69 404 to AD-02 as required by DD | Regression spec and post-fix event review confirm the route |
| AD-04 colors | Align AD-04 colors and focus ring with existing tokens | Focus/color review passes and UI row is annotated |
| AD-04 typography | Raise confirmed explanatory text to the existing readable target | Screen review confirms legibility and UI row is annotated |
| AD-05 copy | Replace implementation jargon with user-facing locked/pending-confirmation wording | Copy review confirms no unsupported policy claim and UI row is annotated |
| AD-05 colors | Replace confirmed custom colors with existing semantic tokens | Screen review passes and UI row is annotated |
| AD-05 controls | Meet the existing minimum text and hit-target sizes | Screen review confirms sizing and UI row is annotated |
| AD-06 banner | Use semantic tokens for the confirmed mismatch banner | Screen review passes and UI row is annotated |
| AD-06 mentor failure | Make stale Mentor choices unavailable after a failed reload | Regression spec confirms submit stays disabled until a successful load |
| AD-06 HTTP 201 | Require HTTP 201 before treating API #104 as success | Regression spec covers 201 and a non-201 success envelope |
| SH-01 stable keys | Track category/course loops by stable IDs | Screen review and spec confirm stable identity keys |
| SH-02 blocker note | Record the unresolved API #04/401 policy as pending | Events row states the decision blocker and remains unfixed |
| SH-04 status icon | Add the approved decorative envelope icon to status labels | Screen review confirms icon and accessible label remain correct |
| SH-05 safe return | Reject unsafe/restricted return targets and hold SH-05 without a safe target | Regression spec covers allowlisted, rejected, and absent targets |
| SH-07 role session | Bind operation reads to the producing role session | Regression spec proves correct token dispatch and fail-closed ambiguity |
| Student API control size | Raise shared `.api-button` hit area to at least 44px | Shared style check and affected-screen reviews confirm size |
| ST-02 loading name | Give the loading section a valid accessible name | Template/spec confirms accessible name in loading state |
| ST-03 courses navigation | Make “Khóa học của tôi” navigate to ST-08 | Navigation spec and event review confirm route |
| ST-04 data boundary | Move API #08 access behind a screen-neutral data-access boundary | ST-04 no longer imports GS-03 implementation; focused spec passes |
| ST-04 API #15 blocker | Record unresolved enrollment 404 semantics as pending | Events row states the API decision blocker and remains unfixed |
| ST-06 landmark | Remove the nested main landmark from ST-06 | Template review confirms one main landmark |
| ST-07 landmark | Remove the nested main landmark from ST-07 | Template review confirms one main landmark |
| ST-08 current link | Expose the active navigation link with `aria-current` | Template/spec confirms current state and UI row is annotated |
| ST-09 authenticated shell | Render authenticated ST-09 in the authenticated Student shell | Route/template review confirms authenticated actions are absent |
| ST-09 invalid retry | Hide retry when course ID is invalid | Regression spec confirms retry is absent for local invalid-ID errors |
| ST-10 disabled reason | Associate the disabled-state explanation with its button | Template/spec confirms `aria-describedby` resolves |
| ST-11 navigation | Add the approved back, overview, and progress links | Screen review confirms destinations and event row is annotated |
| ST-13 duplicate title | Remove the redundant quiz title rendering | Screen review confirms one page title |
| ST-13 duplicate count | Remove the redundant question-count rendering | Screen review confirms one count metric |
| ST-13 eligibility blocker | Record unresolved quiz eligibility policy as pending | Events row states the API/product blocker and remains unfixed |
| ST-14 current question | Expose the current question as the current step to assistive tech | Template/spec confirms current-step semantics |
| ST-15 visual surface | Match the confirmation surface/backdrop to Stitch without inventing dialog behavior | Visual review confirms the designed surface; open semantics remain explicit |
| ST-15 landmark | Remove the nested main landmark from ST-15 | Template review confirms one main landmark |
| ST-15 invalid ID | Guard result markers when the attempt ID is invalid | Regression spec confirms no false submitted/result state |
| ST-15 conflict | Stop treating every HTTP 409 as confirmed submission | Regression spec confirms generic conflict state and no result link |
| ST-16 invalid retry | Hide retry for invalid attempt IDs | Regression spec confirms retry remains only for retryable failures |
| ST-17 landmark | Remove the nested main landmark from ST-17 | Template review confirms one main landmark |
| ST-17 int64 blocker | Record unresolved JSON int64 representation as pending | Events row states the contract blocker and remains unfixed |
| ST-20 progress wording | Replace the unsupported empty-progress claim with unavailable wording | Screen review confirms copy matches loaded data |
| ST-21 contract blockers | Record DTO, aggregate, and ID decisions as pending | Three event rows remain explicit and unfixed |
| ST-22 content width | Constrain the page to the approved content width | Screen review confirms centered layout and UI row is annotated |
| ST-22 focus | Use the existing focus token with sufficient contrast | Focus review confirms target contrast and UI row is annotated |
| ST-23 pagination size | Raise pagination controls to the 44px minimum | Screen review confirms target size and UI row is annotated |
| ST-24 contract blockers | Record unresolved API #20/#40 decisions as pending | Both event rows remain explicit and unfixed |
| ST-25 course ID | Render the response `course_id` in the related-course panel | Screen review confirms actual ID is visible without inferred data |
| Focused Study Web specs | Run the affected screen/service specs | Commands complete successfully; results recorded in worklog |
| Study Web build | Build the Study Web app | Command completes successfully; result recorded in worklog |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-05/fix-ad01-review-findings.md`
    - carry_forward: Prior AD-01 fixes and reports are complete and unrelated to this task's target screens; preserve the changes.
  - path: `.agents/worklog/2026-11-22/enable-admin-course-creation.md`
    - carry_forward: API #104 already returns HTTP 201; reuse existing client and server behavior without changing server policy.
- selector_self_match: `.agents/worklog/2026-12-05/fix-study-review-findings.md` was read as selected, but is the active log rather than historical evidence.
- shortage: `none` (17 matching logs available; three selected including the current worklog)

## EXPECTED_BEHAVIOR

- Requirement: Fix confirmed findings with approved behavior, annotate fixed findings, and re-review each affected screen immediately after its fix.
- Canonical contract/approved DD: The existing screen DD, screen design, Study Web design/frontend rules, and confirmed API behavior referenced by each report. Contract/policy questions remain pending rather than guessed.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| All targets in `LEAF_TARGET_PLAN` | `created → 0%` | Initial implementation targets were added to `.agents/target.md` before task-specific source inspection. |
| Chuẩn hóa token màu cho AD-02 | `0% → 90%` | CSS now uses the registered semantic tokens and ocean-primary focus; the post-fix screen review found no remaining custom color for this finding. The report row is annotated. |
| Chuẩn hóa token màu cho AD-03 | `0% → 90%` | CSS now uses registered semantic tokens; post-fix review found no remaining page-specific colors and annotated the UI report. |
| Điều hướng 404 API #69 từ AD-03 về danh sách | `0% → 90%` | Page routes an API 404 to AD-02; a focused regression case was added and the events report is annotated. |
| Chuẩn hóa màu và focus của AD-04 | `0% → 90%` | CSS uses existing semantic color/focus tokens; post-fix review found no custom color and annotated the UI report. |
| Tăng độ đọc phần hướng dẫn AD-04 | `0% → 90%` | Confirmed descriptive/help selectors and controls now use 16px text; the UI report is annotated after source review. |
| Đổi nội dung kỹ thuật AD-05 sang lời giải thích dễ hiểu | `0% → 90%` | Page/template copy removed the flagged API/body/SQL wording; spec updated and UI report is annotated. |
| Chuẩn hóa màu cho AD-05 | `0% → 90%` | CSS uses existing tokens and color mixes derived from semantic tokens; post-fix review found no custom colors. |
| Đạt cỡ chữ và hit target tối thiểu tại AD-05 | `0% → 90%` | Confirmed policy copy/controls use 16px and buttons 44px; spec and UI report updated. |
| Gắn request SH-07 với role tạo tác vụ | `0% → 90%` | AD-20/ME-14 pass the producer role, SH-07 fails closed on absent/ambiguous context, and both page and service regression specs cover dispatch; the event report was re-reviewed and annotated. |
| Nâng chiều cao nút API Study lên 44px | `0% → 90%` | Shared API button minimum is 44px; post-fix source review and UI report annotations cover ST-01, ST-08, ST-17, ST-22, and ST-23. |
| Tăng tương phản focus tại ST-22 | `0% → 90%` | Shared focus outline now uses `--ocean-primary`; the post-fix UI report links the rule and approved design contrast target. |
| Nâng chiều cao phân trang ST-23 lên 44px | `0% → 90%` | The pagination override is 44px and the post-fix UI review confirms it with the shared button rule. |
| Đặt tên accessible cho trạng thái tải ST-02 | `0% → 90%` | Loading branch switches to a localized `aria-label` when the referenced heading is absent; focused regression coverage and post-fix UI report annotation added. |
| Điều hướng mục khóa học của ST-03 đến ST-08 | `0% → 90%` | Replaced the inert span with a route link, added a page regression assertion, and re-reviewed/annotated both UI and events findings. |
| Tách data access API #08 khỏi screen GS-03 | `0% → 90%` | GS-03 and student consumers ST-04/ST-05 now use a shared generic course detail boundary, the GS-03-specific service was removed, and the screen report is annotated after source review. A focused compile first revealed ST-05's remaining import and it was migrated before continuing verification. |
| Ghi finding ST-04 API #15 chờ quyết định | `0% → 90%` | Event report explicitly holds the confirmed 404 identity/enrollment ambiguity pending a discriminating API contract; no CTA or enrollment policy was changed. |
| Loại bỏ main lồng nhau tại ST-06 | `0% → 90%` | Replaced the page-level nested main with a wrapper div; post-fix template review and UI report annotation confirm the landmark is owned by StudentLayout. |
| Loại bỏ main lồng nhau tại ST-07 | `0% → 90%` | Replaced the page-level nested main with a wrapper div; post-fix template review and UI report annotation confirm the landmark is owned by StudentLayout. |
| Đánh dấu route hiện tại tại ST-08 bằng ARIA | `0% → 90%` | Shared frame marks the active courses link `aria-current="page"`; an ST-08 route regression case and post-fix UI annotation were added. |
| Dùng authenticated shell cho ST-09 | `0% → 90%` | ST-09 route uses the existing authenticated portal shell; its page no longer renders the public frame or a nested main, and the route/report review confirms identity and logout are supplied by StudentLayout. |
| Ẩn retry khi course ID ST-09 sai | `0% → 90%` | Retry is conditional on a valid course ID; a regression spec asserts no button or API call for invalid IDs, and UI/events reports are annotated. |
| Liên kết lý do disabled tại ST-10 | `0% → 90%` | Disabled start button references the matching reason only when that reason is rendered; regression spec and post-fix UI report verify the relationship. |
| Bổ sung điều hướng trong player ST-11 | `0% → 90%` | ST-11 now uses the existing legacy Student shell whose header/footer expose the approved course, overview, and progress destinations; route metadata spec and post-fix UI report confirm the choice. |
| Loại bỏ tiêu đề quiz lặp tại ST-13 | `0% → 90%` | Removed the redundant card title; post-fix review/spec confirm a single quiz heading/title, and UI report is annotated. |
| Loại bỏ số câu hỏi lặp tại ST-13 | `0% → 90%` | Removed the metadata count and retained the header metric; post-fix review/spec confirms the count appears once. |
| Ghi finding ST-13 eligibility chờ quyết định | `0% → 90%` | Events report preserves the confirmed API #28/#29 eligibility gap as pending a server/product contract decision; no eligibility behavior was guessed. |
| Đánh dấu câu hiện tại tại ST-14 bằng ARIA | `0% → 90%` | Current question index button binds `aria-current="step"`; focused spec and post-fix UI report confirm one current step. |
| Khớp bề mặt xác nhận ST-15 với thiết kế | `0% → 90%` | Compared against the approved Stitch image, added the dimmed/blurred backdrop and centered confirmation surface without adding unresolved dialog semantics. |
| Loại bỏ main lồng nhau tại ST-15 | `0% → 90%` | ST-15 page root is a div within StudentLayout's existing main; template regression assertion and UI report annotation added. |
| Chặn trạng thái nộp giả khi attempt ID ST-15 sai | `0% → 90%` | Result/unknown markers now require a valid attempt ID; regression coverage confirms no false message/link or API #31 request. |
| Không coi mọi HTTP 409 ST-15 là đã nộp | `0% → 90%` | #31 conflicts map to generic conflict state, disable the local submit action, and no longer create result-check state/link; event report annotated. |
| Ẩn retry khi attempt ID ST-16 sai | `0% → 90%` | Retry is shown only when the route ID is valid; invalid-ID regression spec and UI/events report annotations added. |
| Loại bỏ main lồng nhau tại ST-17 | `0% → 90%` | Replaced the page-level main with a div; regression assertion and UI report annotation confirm the shell owns the main landmark. |
| Ghi finding ST-17 int64 chờ quyết định | `0% → 90%` | Events report records the JSON int64 representation blocker as pending API owner decision; no wire-format/client precision change was made. |
| Sửa nội dung empty state tiến độ ST-20 | `0% → 90%` | Replaced the unsupported empty-progress claim with unavailable wording; focused spec and post-fix UI report confirm the copy. |
| Chuẩn hóa màu banner AD-06 | `0% → 90%` | Snapshot mismatch banner and reload button use existing `warning`/`surface` tokens; UI report is annotated. |
| Khóa submit AD-06 khi tải Mentor lỗi | `0% → 90%` | Failed API #68 load disables selector/submit and is guarded in handler; regression spec and event report updated. |
| Xác nhận HTTP 201 cho API #104 | `0% → 90%` | AD-06 uses existing response-aware Admin transport and checks status; specs cover HTTP 201 and HTTP 200. |
| Dùng ID ổn định cho danh sách SH-01 | `0% → 90%` | SH-01 tracks rendered lists by stable IDs; the page spec and post-fix UI report annotation confirm identity stability. |
| Ghi finding SH-02 chờ quyết định API #04/401 | `0% → 90%` | The event report explicitly records the unresolved API #04/401 session policy; no refresh or identity behavior was inferred. |
| Thêm biểu tượng thư cho trạng thái SH-04 | `0% → 90%` | Shared mail icon is rendered decoratively beside status labels; page spec and post-fix UI report confirm status text remains accessible. |
| Chặn đích quay lại không an toàn của SH-05 | `0% → 90%` | Safe return destinations are allowlisted; regression cases and post-fix event/UI review confirm unsafe or absent targets remain on the recovery screen. |
| Ghi các finding API #37 của ST-21 chờ quyết định | `0% → 90%` | All three confirmed API #37 findings now state pending DTO, aggregate, and int64 decisions; no server or client contract behavior was guessed. |
| Thu hẹp khung nội dung ST-22 | `0% → 90%` | ST-22 is centered and capped at 1120px; post-fix UI review and report annotation confirm the Study Web width target. |
| Ghi finding API #20/#40 của ST-24 chờ quyết định | `0% → 90%` | Confirmed DTO and content-type findings are explicitly pending API contract decisions; client/server behavior remains unchanged. |
| Hiển thị course ID trong panel ST-25 | `0% → 90%` | ST-25 details panel renders the validated response `course_id`; the focused spec and post-fix screen report confirm it without inferred course data. |
| Chạy focused specs Study Web bị ảnh hưởng | `0% → 90%` | The 25 selected Study Web spec files pass: 105 tests. The initial run exposed and led to fixes for ST-05's remaining import, the user-facing status assertion, and the AD-03 route spy placement. |
| Build Study Web | `0% → 90%` | Angular production build completed successfully; its output contains stylesheet size-budget warnings in multiple existing components. |
| Xóa target lá đã hoàn tất khỏi bảng active | `90% → removed` | Evidence for each task target is recorded above; the remaining contract-blocked findings are listed in `DISCREPANCIES_AND_STATUSES` and their review rows. Existing unrelated target rows 1–2 were preserved. |

## CURRENT_BEHAVIOR

- Source/config: Rechecked each changed caller, service, template, style, and route before its implementation. Findings blocked by unresolved server/API contracts remain unchanged and are annotated as pending.
- Runnable tests: Focused Study Web specs and the Study Web build completed; exact outcomes are recorded below.
- Runtime wiring: Post-fix screen review used the current route, Angular template/style, approved DD, and supplied design evidence. ST-15 also used the supplied Stitch screenshot. No deployed backend/runtime behavior was asserted.

## SOURCE_TRACE

```text
screen route/caller -> screen service/shared transport -> Study API descriptor -> response/state/UI -> focused spec
AD-20/ME-14 -> SH-07 route state -> role-specific API service -> API #18 owner check -> operation state
AD-06 page -> AD06ApiService -> AdminApiService.postWithResponse -> API #104 HTTP 201 + envelope -> success navigation
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #04/401 refresh/session policy (SH-02) | Existing DD leaves the discriminator/policy open | `BLOCKED_BY_CONTRACT` | Record pending; do not change refresh/session behavior |
| API #15 404 enrollment meaning (ST-04) | Study Server DD questions remain open | `BLOCKED_BY_CONTRACT` | Record pending; do not change enrollment/CTA policy |
| Quiz eligibility/open-state policy (ST-13) | API #28/#29 DD questions remain open | `BLOCKED_BY_CONTRACT` | Record pending; do not invent client eligibility rules |
| API int64 JSON representation (ST-17) | Contract permits values not exactly representable in JavaScript numbers | `BLOCKED_BY_CONTRACT` | Record pending; do not change wire representation |
| API #37 DTO/aggregate/ID semantics (ST-21) | Server DD questions remain open | `BLOCKED_BY_CONTRACT` | Record pending; do not infer DTO/formula/serialization |
| API #20 and #40 contracts (ST-24) | Open questions conflict with current catalog/source shapes | `BLOCKED_BY_CONTRACT` | Record pending; no server contract changes |

## CHANGES

- Files changed: Study Web source/specs, affected screen UI/events reports, `.agents/target.md`, and this worklog. See `git status` and task diff for the exact file list.
- CONTEXT_UPDATES: Study Web study index now documents the shared API #08 course detail boundary and its three consumers (GS-03, ST-04 and ST-05).
- Context pages changed: `.agents/web-work/study/INDEX.md`.
- Assumptions: Existing semantic tokens and route behavior are authoritative; no new server behavior is introduced.
- Target progress updates and completion evidence: See `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type fix --limit 3` | Three paths selected; one is the active task log | `VERIFIED` |
| `npm --prefix apps/study-client test -- --include=<25 changed Study Web spec paths>` | `25` spec files passed, `105` tests passed. Initial run found a stale ST-05 guest-service import and stale AD-05 status assertion; corrected. AD-03 404 case timed out because the Router spy intercepted initial harness navigation; moved spy setup after the route opened and verified the isolated spec (`5/5`). | `VERIFIED` |
| `npm --prefix apps/study-client run build` | Angular build completed. Warnings report existing component stylesheet budgets; no compile error. | `VERIFIED` |
| `git diff --check` | No whitespace errors after removing the extra blank line at EOF. | `VERIFIED` |
| `node scripts/validate-agent-context.mjs` | Exit 1 from repository-wide missing db-admin pages/source roots and orphan skill resources. The changed Study Web registry no longer reports the deleted GS-03 course detail service as a missing verified source; remaining `CONTEXT_STALE` inventory includes changed files. | `FAILED` |
| Post-fix review report audit | 55 confirmed finding rows: 46 marked fixed, 9 marked pending contract decisions, and 0 unannotated. | `VERIFIED` |

## HANDOFF

- Remaining blockers: Open API/product questions listed in `DISCREPANCIES_AND_STATUSES`; associated client/server behavior remains unchanged pending an approved contract decision.
- Next owner/action: API/product owners resolve the decisions in the linked DD questions. Then update the affected client/server contract behavior and rerun focused verification. Study Web implementation, report annotations, focused specs, and build are complete for this task's evidence-backed fixes.

## FOLLOW_UP_COMPLETION (2026-12-05)

The original handoff above records the state before the user authorized this follow-up. The follow-up worklog [fix-study-review-bugs](./fix-study-review-bugs.md) resolves the nine remaining confirmed findings using task-local `DERIVED` decisions, updates the affected API/screen DDs and review rows, and records post-fix reviews for SH-02, ST-04, ST-13, ST-17, ST-21 and ST-24. All 55 confirmed Study Web review findings are now annotated fixed; 0 confirmed findings remain pending. The original `DISCREPANCIES_AND_STATUSES` and `HANDOFF` are historical and superseded for this combined objective. Product-owner confirmation and live deployment/database verification remain open limits, not confirmed bugs.
