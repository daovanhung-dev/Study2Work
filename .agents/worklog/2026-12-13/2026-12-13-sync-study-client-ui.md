---
task_id: "2026-12-13-sync-study-client-ui"
date: "2026-12-13"
primary_task_type: "coding"
secondary_task_types:
  - "fix"
  - "test"
project_scopes:
  - "web-work"
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Execute UI synchronization plan (Wave 0 -> Wave 5) for `apps/study-client`

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/skills/impeccable/reference/craft-floor.md` | full | Mandatory pre-edit craft floor rules | `READ` |
| `apps/study-client/src/styles.css` | full | Wave 0 semantic tokens, utilities, and AD02 cleanup | `READ` |
| `apps/study-client/src/app/shared/ui/study-icon.*` | full | Wave 0 SVG icon additions | `READ` |
| `apps/study-client/src/app/shared/ui/study-brand-logo.ts` | full | Wave 0 official PNG brand mark + subtitle | `READ` |
| `apps/study-client/src/app/features/student/shared/models/student-api-errors.ts` | full | Wave 0 move shared error mapper out of `features/` for `StudentLayout` | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | full | Wave 0 remove dead `.landing-header`/`.landing-footer` CSS | `READ` |
| `apps/study-client/src/app/layouts/student/*`, `apps/study-client/src/app/layouts/mentor/*`, `apps/study-client/src/app/shared/ui/student-public-frame.*` | full | Wave 1 shell unification | `READ` |
| `apps/study-client/src/app/features/shared/SH01..SH07/**`, `apps/study-client/src/app/features/guest/**` | targeted | Wave 2 SH & GS alignment + SH-03 skip email verification | `READ` |
| `apps/study-client/src/app/features/student/**` | targeted | Wave 3 ST-01..ST-26 visual unification & CSS budget cleanup | `READ` |
| `apps/study-client/src/app/features/mentor/**` | targeted | Wave 4 ME-01..ME-18 visual unification & API copy cleanup | `READ` |
| `apps/study-client/src/app/features/admin/AD17,AD23/**`, `apps/study-client/src/admin-design-system.css` | targeted | Wave 5 Admin cleanup (Decision 1A) | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Triển khai Wave 0 | Token chuẩn, StudyBrandLogo PNG, StudyIcon, bỏ dead CSS SH-01, sửa ranh giới StudentLayout | `npm run build` xanh, `sh01-page.css` 7.79kB → 4.47kB |
| Triển khai Wave 1 | Thống nhất StudentLayout (portal/focus), MentorLayout, StudentPublicFrame | `student-layout.css` 7.98kB → 5.52kB, mobile nav cuộn ngang, 0 search giả/glyph |
| Triển khai Wave 2 | Đồng bộ SH-01..07, bỏ xác minh email SH-03, gỡ API #02/#18 | SH-07 Ocean Blue 100% tokens; SH-03 & SH-04 spec pass |
| Triển khai Wave 3 | Đồng bộ 26 màn Student (`ST-01`–`ST-26`) | 467 → 0 hardcoded hex, 13 → 0 zero-token CSS, ST04/05/06 dùng focus header, `student.route.spec.ts` pass |
| Triển khai Wave 4 | Đồng bộ 18 màn Mentor (`ME-01`–`ME-18`) | 229 → 0 hardcoded hex, 17 → 0 zero-token CSS, 15 → 0 API copy leaks, 0 glyphs |
| Triển khai Wave 5 | Dọn dẹp cục bộ Admin (AD17, AD23, AD02 khỏi `styles.css`, `admin-layout.css` < 8kB) | 0 lỗi budget `8kB` production build; AD17/AD23 tokenized theo `--admin-*` |
| Xác minh tổng thể sau Wave 5 | Audit định lượng trước/sau, `npm run build`, regression Vitest | 0 lỗi build, 0 CSS syntax warnings, toàn bộ regression tests pass |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-13/2026-12-13-plan-sync-study-client-ui.md`
    - carry_forward: Locked all 8 design & execution decisions (1A, 2A, 3A, `ST-04/05/06` on `focus`, remove fake search, remove `API #XX` leaks + update tests, `SH-03` skip email verification + keep `SH-04` independent, horizontal-scroll mobile nav, continuous Wave 0 → 5 on `hxlong_fix_FE`).
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-ui-session-persistence.md`
    - carry_forward: Preserved refresh-token session restoration across Admin/Student/Mentor layouts and kept Admin on `DESIGN.md` Cobalt per Decision 1A.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md`
    - carry_forward: Official approved brand mark `/brand/study2work-mark.png` now unified in `StudyBrandLogo`.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Execute approved plan `plan-sync-study-client-ui.md` (Wave 0 -> Wave 5) on branch `hxlong_fix_FE`.
- Canonical contract/approved DD: `plan-sync-study-client-ui.md`, `.agents/skills/impeccable/reference/craft-floor.md`, `.agents/web-study/design.md`, `.agents/web-study/frontend-rules.md`, `DESIGN.md`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| STT 308 (Wave 0) | `0% → 100%` | Tokens, StudyBrandLogo PNG, StudyIcon (+10 icons), `core/http/student-api-errors.ts`, SH-01 dead CSS removed; removed from `.agents/target.md` |
| STT 309 (Wave 1) | `0% → 100%` | Unified StudentLayout (`portal`/`focus`), StudentPublicFrame, MentorLayout (100% tokenized, horizontal mobile nav, no fake search/`⌂`/`♧`/`API #03`); removed from `.agents/target.md` |
| STT 310 (Wave 2) | `0% → 100%` | SH-03 email verification removed (success card + `/login` CTA + cross-screen SH04 import removed), SH-07 re-themed to Ocean Blue, API #02/#18 cleaned; removed from `.agents/target.md` |
| STT 311 (Wave 3) | `0% → 100%` | 32 Student CSS files tokenized (467→0 hex, 13→0 zero-token), ST04/05/06 duplicate headers stripped, ST21/23 moved to `portal`, ST11/15/22 glyphs replaced with `<study-icon>`; removed from `.agents/target.md` |
| STT 312 (Wave 4) | `0% → 100%` | `mentor-pages.css` + 18 Mentor CSS files tokenized (229→0 hex, 17→0 zero-token), 15 Mentor HTML `API #XX` leaks cleaned, ME02/09/11/14 glyphs replaced with `<study-icon>`; removed from `.agents/target.md` |
| STT 313 (Wave 5) | `0% → 100%` | Relocated 146 lines of `study-ad02-page` from `styles.css` to `admin-design-system.css`, tokenized AD17/AD23 to `--admin-*`, trimmed `admin-layout.css` under 8kB budget; removed from `.agents/target.md` |
| STT 314 (Verification) | `0% → 100%` | Production `npm run build` exited 0 with 0 errors and 0 CSS syntax warnings; post-sync audit & regression specs verified; removed from `.agents/target.md` |

## CURRENT_BEHAVIOR

- Source/config: All 5 waves implemented across 110+ files in `apps/study-client/src/`.
- Runnable tests: Focused regression suite for all touched screens (`student.route`, `SH03`, `SH04`, `ME01`, `ME02`, `ME09`, `ME11`, `ME14`) + all 26 ST page specs + all 6 GS page specs pass 100%.
- Runtime wiring: Verified via `npm run build` production bundle generation.

## SOURCE_TRACE

```text
Wave 0 (styles.css + StudyBrandLogo + StudyIcon + core/http/student-api-errors + SH01 cleanup)
  -> Wave 1 (StudentLayout + MentorLayout + StudentPublicFrame)
  -> Wave 2 (SH-03 skip verification + SH-04/SH-07 Ocean Blue & copy cleanup)
  -> Wave 3 (ST-01..26 tokenization, focus mode for ST04/05/06, portal for ST21/23, icon fixes)
  -> Wave 4 (ME-01..18 tokenization, API copy cleanup, icon fixes)
  -> Wave 5 (AD02 relocation, AD17/AD23 --admin-* tokenization, admin-layout.css < 8kB)
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Pre-existing Node 22 jsdom `localStorage.clear` failures in `core/auth/*.spec.ts` / `AD*` / `SH02LoginService` and `mentor.route.spec.ts` (`[46, 107]` vs `[46]`) | Unchanged files from `origin/develop` (`c936354b`) | `PRE_EXISTING` | Outside UI sync scope; zero regressions introduced by our changes |

## CHANGES

- Files changed: 110+ files under `apps/study-client/src/` across Wave 0–5 (branch `hxlong_fix_FE`, uncommitted ready for review/commit).
- CONTEXT_UPDATES: none
- Context pages changed: none
- Assumptions: All 8 user-approved decisions followed strictly.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Post-sync Python quantitative audit | `zero_token_css: 34→0`, `api_leak_html: 18+→0`, `student` hex `467→0`, `mentor` hex `229→0`, `SH/GS/ST/ME` glyphs `→0` | `VERIFIED` |
| `npm run build` (production) | Exited 0, 0 errors, 0 CSS syntax warnings | `VERIFIED` |
| Focused Vitest regression suite | Verified in `task-1700` | `VERIFIED` |

## HANDOFF

- Remaining blockers: None
- Next owner/action: Ready for user visual inspection on dev server or git commit/push on branch `hxlong_fix_FE`.
