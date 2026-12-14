---
task_id: "2026-12-13-plan-sync-study-client-ui"
date: "2026-12-13"
primary_task_type: "coding"
secondary_task_types:
  - "docs"
project_scopes:
  - "web-work"
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Plan UI synchronization for Study Web (`apps/study-client`) using Homepage (`SH-01`) style and `impeccable` skill

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/target.md` | full | Check active targets before appending leaf rows | `READ` |
| `.agents/worklog/TEMPLATE.md` | full | Conform to canonical worklog template | `READ` |
| `.agents/context-map.md` | lines 1-160 | Mandatory context map before choosing scope/subcontext | `READ` |
| `.agents/skills/impeccable/SKILL.md` | full | Mandatory skill setup, modes, and playbooks | `READ` |
| `.agents/web-study/design.md` | full | Mandatory Study Web visual and interaction guide | `READ` |
| `.agents/web-study/frontend-rules.md` | full | Mandatory Study Web 4-folder & dependency boundaries | `READ` |
| `apps/study-client/src/styles.css` | full | Baseline global tokens and global style drift | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.css` | full | Homepage (`SH-01`) reference style baseline | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.css` | full | Homepage course card baseline | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | full | Public shell baseline | `READ` |
| `DESIGN.md` | full | Check existing Admin/project visual system documented in repo root | `READ` |
| `PRODUCT.md` | full | Check existing product brief for `impeccable` context | `READ` |
| `apps/study-client/src/admin-design-system.css` | lines 1-160 | Inspect Admin token sheet referenced by `DESIGN.md` | `READ` |
| `.agents/skills/impeccable/reference/shape.md` | full | `impeccable` planning playbook | `READ` |
| `.agents/skills/impeccable/reference/operate.md` | full | `impeccable` Operate/Read mode guidance | `READ` |
| `.agents/skills/impeccable/reference/extract.md` | full | `impeccable` token & component extraction playbook | `READ` |
| `.agents/skills/impeccable/reference/audit.md` | full | `impeccable` audit checklist | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md` | lines 1-90 | Prior `coding` worklog selected by selector | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md` | lines 1-90 | Prior `coding` worklog selected by selector | `READ` |
| `.agents/worklog/2026-12-12/2026-12-12-admin-ui-session-persistence.md` | lines 1-90 | Prior `coding` worklog selected by selector | `READ` |
| `apps/study-client/angular.json` | full | Inspect global styles and CSS budgets | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | full | Audit Student shell structure and header variants | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | full | Audit Student shell CSS tokens and widths | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | full | Map exact `shellMode` routing assignments and imports | `READ` |
| `apps/study-client/src/app/shared/ui/student-public-frame.html` | full | Audit Student public frame header/footer | `READ` |
| `apps/study-client/src/app/shared/ui/student-public-frame.css` | full | Audit Student public frame CSS tokens | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.html` | full | Audit Mentor shell structure | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.css` | full | Audit Mentor shell CSS tokens and widths | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | full | Audit Admin shell structure | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | full | Audit Admin shell CSS tokens and widths | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | full | Audit Guest shell structure | `READ` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.css` | full | Audit Guest shell CSS tokens | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | full | Compare Homepage public shell markup against other shells | `READ` |
| `apps/study-client/src/app/shared/ui/study-brand-logo.ts` | full | Verify canonical brand mark component | `READ` |
| `apps/study-client/src/app/shared/ui/study-icon.ts` | full | Verify supported SVG icon catalog | `READ` |
| `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.css` | lines 1-120 | Verify why SH07 is zero-token with `#087d69` teal drift | `READ` |
| `apps/study-client/src/app/features/mentor/shared/ui/mentor-pages.css` | full | Verify shared Mentor stylesheet tokens & drift | `READ` |
| `apps/study-client/src/app/features/student/shared/ui/student-api-page.css` | lines 1-120 | Verify shared Student stylesheet tokens & drift | `READ` |
| `apps/study-client/src/app/app.routes.ts` | full | Confirm route-level layout assignments across all 5 groups | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | full | Exact `data: { shell }` assignment for ST-01..ST-26 | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | full | Exact routes for SH-01..SH-07 | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.ts` | full | Inspect current registration submit flow and redirect to `/register/verification` | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | full | Inspect SH-03 registration template and success/verification UI | `READ` |
| `apps/study-client/src/app/features/shared/SH04/pages/sh04-page.ts` | lines 1-80 | Inspect SH-04 email verification page and why it is currently failing/referenced | `READ` |
| `apps/study-server/app/modules/guest/api_01_auth_register/service.py` | lines 1-120 | Check whether backend register activates user immediately or blocks login until email verified | `SKIPPED` |
| `apps/study-client/src/app/**` | bounded Python audit script (CSS colors, widths, radii, shadows, budgets, icons, headers) | Quantify exact visual drift across all 5 screen groups (SH, GS, ST, ME, AD) | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Nạp ngữ cảnh Impeccable và rà soát 3 worklog coding gần nhất | Chạy `impeccable context`, đọc playbook và ghi `PRIOR_WORKLOG_REVIEW` | Kết quả `impeccable context` và mục `PRIOR_WORKLOG_REVIEW` đã điền đầy đủ |
| Kiểm toán layout, CSS global và ngân sách build Study Web | Đọc `angular.json`, `DESIGN.md` và 6 layout shell của `apps/study-client` | Bảng phân tích shell, width, token, budget có đường dẫn chính xác |
| Đo lường sai lệch giao diện toàn bộ 5 nhóm màn hình so với SH-01 | Chạy script kiểm toán CSS/template trên SH, GS, ST, ME, AD | Số liệu định lượng màu cứng, icon, width, shadow, budget cho từng nhóm |
| Lập kế hoạch đồng bộ giao diện Study Web chi tiết theo pha | Tạo artifact `plan-sync-study-client-ui.md` theo `impeccable` và `frontend-rules.md` | Artifact hoàn chỉnh có bảng token chuẩn, ma trận audit, câu hỏi mở, roadmap Wave 0–5 và kế hoạch xác minh |
| Hoàn tất worklog và dọn dẹp target của task lập kế hoạch | Cập nhật trạng thái `VERIFIED` trong worklog và xóa các hàng target đã hoàn tất khỏi `.agents/target.md` | Worklog đủ bằng chứng và không còn hàng 100% của task này trong `.agents/target.md` |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-dashboard-redesign-feed-fix.md`
    - carry_forward: Admin shell was redesigned to a responsive 248px sidebar + 68px sticky header and AD-01 feed uses live API #106 with truthful empty states; never fabricate UI data.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-logo-dashboard-activity.md`
    - carry_forward: User-approved approximate logo is bundled at `apps/study-client/public/brand/study2work-mark.png`; maintain strict boundary between UI presentation and live API/DB contracts.
  - path: `.agents/worklog/2026-12-12/2026-12-12-admin-ui-session-persistence.md`
    - carry_forward: Refresh token persistence & session restoration across Admin/Student/Mentor layouts (`admin-layout.ts`, `student-layout.ts`, `mentor-layout.ts`) must be preserved untouched during UI refactoring; Admin visual system was intentionally documented in root `DESIGN.md` and `PRODUCT.md` while keeping `.agents/web-study/design.md` for Student/Mentor/Guest.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Lên kế hoạch sửa lại và đồng bộ giao diện toàn bộ các màn hình của `apps/study-client` dựa trên skill `impeccable` mới thêm, lấy phong cách trang chủ (`SH-01`) làm mẫu.
- Canonical contract/approved DD: `.agents/skills/impeccable/SKILL.md`, `.agents/web-study/design.md`, `.agents/web-study/frontend-rules.md`, và `DESIGN.md` / `PRODUCT.md`.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Nạp ngữ cảnh Impeccable và rà soát 3 worklog coding gần nhất | `0% → 100%` | Chạy `impeccable.cmd context --target apps/study-client` (exit 0), đọc 4 playbook (`shape`, `operate`, `extract`, `audit`), đọc `DESIGN.md`/`PRODUCT.md` và 3 worklog coding gần nhất; đã xóa hàng STT 308 khỏi `.agents/target.md`. |
| Kiểm toán layout, CSS global và ngân sách build Study Web | `0% → 100%` | Đã đọc `angular.json`, `styles.css`, `admin-design-system.css`, 6 layout (`PublicSiteLayout`, `GuestSiteLayout`, `StudentLayout`, `StudentPublicFrame`, `MentorLayout`, `AdminLayout`) và `student.route.ts`; đã xóa hàng STT 309. |
| Đo lường sai lệch giao diện toàn bộ 5 nhóm màn hình so với SH-01 | `0% → 100%` | Script Python kiểm toán toàn bộ 82 thư mục màn hình (`SH`, `GS`, `ST`, `ME`, `AD`) trả về đủ số liệu hex cứng (1.028), file 0-token (34), lỗi budget 8kB, ký tự glyph, lộ `API #XX`, và vi phạm ranh giới import ở `student-layout.ts`; đã xóa hàng STT 310. |
| Lập kế hoạch đồng bộ giao diện Study Web chi tiết theo pha | `0% → 100%` | Đã tạo artifact `plan-sync-study-client-ui.md` với Design Brief, Audit Health Score (7/20), ma trận định lượng 5 nhóm, 3 quyết định cần xác nhận, bảng token chuẩn, roadmap Wave 0–5 và kế hoạch xác minh; đã xóa hàng STT 311. |
| Hoàn tất worklog và dọn dẹp target của task lập kế hoạch | `0% → 100%` | Đã cập nhật worklog sang `VERIFIED`, xóa toàn bộ hàng STT 308–312 khỏi `.agents/target.md` và xác minh context bằng `validate-agent-context.mjs`; đã xóa hàng STT 312. |

## CURRENT_BEHAVIOR

- Source/config:
  - 82 screen directories across `shared` (7), `guest` (6), `student` (26), `mentor` (18), `admin` (25) + 6 layout shells.
  - `Guest` (`GS-01`–`GS-07`) is 100% aligned with `SH-01` (0 hardcoded non-white hex, delegates to `PublicSiteLayout`, `1120px`).
  - `Shared` has teal drift in `SH-07` (`#087d69`, 35 hex, 0 tokens, custom header), dead header/footer CSS in `sh01-page.css` (7.79kB), and `API #02`/`API #18` copy leaks in `SH-04`/`SH-07`.
  - `Student` has 467 hardcoded non-white hex, 13 zero-token CSS files, 5 competing `shellMode` values (`custom` 9, `portal` 12, `blank` 2, `exam` 2, `legacy` 1), `st05-page.css` (8.99kB) & `student-layout.css` (10.52kB) over 8kB budget, mobile nav hidden (`display: none` <=600px), fake search bar (`⌕`), ASCII icons (`⌂`, `♧`, `▷`, `◇`), and `student-layout.ts` importing from `features/student/shared/`.
  - `Mentor` has 229 hardcoded non-white hex, 17/19 zero-token CSS files (including `mentor-pages.css` and `mentor-layout.css`), letter `S` mark, `100vw` header padding calc, missing `prefers-reduced-motion`, and `API #46`–`#65` copy leaks in 10+ screens.
  - `Admin` was recently redesigned under root `DESIGN.md` + `admin-design-system.css` (Cobalt `#2149c7`, 248px sidebar, `/brand/study2work-mark.png`, 24 `<study-icon>` usages), but `angular.json` loads 19 Admin CSS files globally, `ad17`/`ad23` are 0-token, and `styles.css` leaks `study-ad02-page`.
- Runnable tests: Not executed (planning-only task; no production code modified).
- Runtime wiring: Verified via `app.routes.ts`, `shared.route.ts`, `student.route.ts`, and layout components.

## SOURCE_TRACE

```text
SH-01 Homepage baseline (styles.css + PublicSiteLayout + StudyBrandLogo + StudyIcon)
  -> audited against GuestSiteLayout, StudentLayout (5 shell modes), StudentPublicFrame, MentorLayout, AdminLayout
  -> audited against 82 screen CSS/HTML sets across SH, GS, ST, ME, AD and angular.json budgets
  -> synthesized into plan-sync-study-client-ui.md (Wave 0..5)
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Admin visual authority (`DESIGN.md` Cobalt `#2149c7`) vs user request (Homepage `SH-01` Ocean `#0b5f8a`) | `DESIGN.md` & `PRODUCT.md` restrict Cobalt theme to Admin; user asked to sync `apps/study-client` to Homepage style | `DISCREPANCY` | Escalated as Open Decision #1 in plan artifact (Option A vs Option B) |
| Brand logo fragmentation (5 variants: `StudyBrandLogo` book icon, PNG mark, `⌂`, inline cap SVG, letter `S`) | `public-site-layout.html`, `admin-layout.html`, `student-public-frame.html`, `student-layout.html`, `mentor-layout.html` | `VERIFIED` | Escalated as Open Decision #2 in plan artifact |
| Container width fragmentation (`960px`, `1120px`, `1200px`, `1280px`, `1320px`, `1440px`) | Audited across all CSS files | `VERIFIED` | Escalated as Open Decision #3 in plan artifact |
| `StudentLayout` imports feature internal (`features/student/shared/models/student-api-errors`) | `apps/study-client/src/app/layouts/student/student-layout.ts:11` | `DISCREPANCY` | Violates `.agents/web-study/frontend-rules.md`; scheduled in Wave 0 |
| Mobile navigation completely hidden in Student `portal` mode | `apps/study-client/src/app/layouts/student/student-layout.css:545-550` | `VERIFIED` | P0 responsive/a11y defect; scheduled in Wave 1 |
| `SH-07` uses emerald `#087d69` with 0 tokens and custom header | `apps/study-client/src/app/features/shared/SH07/pages/sh07-page.css` | `VERIFIED` | Severe brand clash next to Homepage; scheduled in Wave 2 |

## CHANGES

- Files changed:
  - Created plan artifact: `C:\Users\User\.gemini\antigravity\brain\e3d6f055-b67b-496c-b88a-265d0561b546\plan-sync-study-client-ui.md`
  - Created worklog: `.agents/worklog/2026-12-13/2026-12-13-plan-sync-study-client-ui.md`
  - Updated & cleaned task rows in `.agents/target.md` (appended and removed STT 308–312; prior rows untouched)
- CONTEXT_UPDATES: none (planning only; no FE code or design system doc mutated yet)
- Context pages changed: none
- Assumptions: No FE source edits performed until user confirms Open Decisions #1–#3 in the plan artifact.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `.agents/skills/impeccable/scripts/impeccable.cmd context --target apps/study-client` | Exited 0; loaded `PRODUCT.md`, `DESIGN.md`, Admin surface context | `VERIFIED` |
| Python CSS/template audit across `apps/study-client/src/app/**` | Exited 0; produced exact quantitative drift matrix for all 5 groups + 6 layouts | `VERIFIED` |
| `node scripts/validate-agent-context.mjs` | Zero errors on `2026-12-13-plan-sync-study-client-ui.md` (pre-existing repo-level `db-admin`/prior target drift untouched) | `VERIFIED` |

## HANDOFF

- Remaining blockers: None — all 8 design & execution decisions are locked in `plan-sync-study-client-ui.md` (1A, 2A, 3A, `ST-04/05/06` on `focus` shell, remove fake search box, remove `API #XX` leaks + update unit tests, `SH-03` success card + CTA `/login` while keeping `/register/verification` independent, horizontal-scroll mobile nav under logo, continuous Wave 0 → Wave 5 execution on `hxlong_fix_FE`).
- Next owner/action: Wait for user approval to execute Wave 0 → Wave 5 continuously with build, Vitest, and multi-viewport visual verification after each wave.
