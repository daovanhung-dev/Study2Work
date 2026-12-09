---
task_id: "2026-12-05-cleanup-fixed-study-review-content"
date: "2026-12-05"
primary_task_type: "docs"
secondary_task_types: ["review"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "COMPLETE"
---

# Worklog: Remove resolved bug details from Study Web reviews

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied root router context | Route the documentation cleanup and apply current task rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope routing and mandatory workflow registry | Load the required Web context without unrelated scopes | `READ` |
| `.agents/context-map.md` | Study Web graph and relevant workflows | Confirm the review-report ownership and cleanup workflow | `READ` |
| `.agents/context-manifest.json` | Web-work skills/workflows entries | Check registered workflow wiring | `READ` |
| `.agents/project/agent-control.md` | Read-set, target and worklog sections | Follow worklog/target tracking requirements | `READ` |
| `.agents/target.md` | Active three-column target table | Add this task's leaf targets and preserve unrelated targets | `READ` |
| `.agents/worklog/README.md` | Worklog preflight and selector requirements | Follow required docs-task preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match the canonical worklog format | `READ` |
| `scripts/select-worklogs.mjs` | Invoked with `--type docs --limit 3` | Select prior docs worklogs for preflight | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-05/cleanup-fixed-study-review-content.md` | Current worklog | Record the read set, plan, changes and verification | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-05/create-study-review-fix-summary.md` | Selected docs worklog | Carry forward prior review cleanup/fix-summary conventions | `READ` |
| `.agents/worklog/2026-12-05/load-study-context.md` | Selected docs worklog | Carry forward Study context and report inventory | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope task routing and docs conventions | Apply scope rules for the Study Web review docs | `READ` |
| `.agents/web-work/INDEX.md` | Web page graph | Confirm Study Web documentation ownership | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web subcontext rules | Apply Study report conventions | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web review/source links and page graph | Check the report inventory's current context links | `READ` |
| `apps/study-client/docs/reviews/` | Filename inventory and 75 report contents | Inventory and clean the requested review reports | `READ` |
| `apps/study-client/docs/reviews/AD-01-DashboardQuanTri/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-01-DashboardQuanTri/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-02-DanhSachNguoiDung/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-02-DanhSachNguoiDung/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-03-ChiTietNguoiDung/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-03-ChiTietNguoiDung/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-04-ChinhSuaNguoiDung/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-04-ChinhSuaNguoiDung/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-05-KhoaMoKhoaXoaTaiKhoan/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-05-KhoaMoKhoaXoaTaiKhoan/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-06-DanhSachKhoaHocQuanTri/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-06-DanhSachKhoaHocQuanTri/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-07-ChiTietKhoaHocQuanTri/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/AD-07-ChiTietKhoaHocQuanTri/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-01-TrangGioiThieuStudyVariant1/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-01-TrangGioiThieuStudyVariant1/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-02-DangNhap/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-02-DangNhap/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-03-DangKyHocVien/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-03-DangKyHocVien/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-04-HandoffXacThucEmail/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-04-HandoffXacThucEmail/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-05-KhongDuQuyenSessionHetHan/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-05-KhongDuQuyenSessionHetHan/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-07-TheoDoiTacVuBatDongBo/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/SH-07-TheoDoiTacVuBatDongBo/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-01-TongQuanHocVien/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-01-TongQuanHocVien/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-02-HoSoCaNhan/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-02-HoSoCaNhan/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-03-ChinhSuaHoSoAvatar/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-03-ChinhSuaHoSoAvatar/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-04-KiemTraGhiDanhTruocDangKy/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-04-KiemTraGhiDanhTruocDangKy/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-06-ThucHienThanhToan/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-06-ThucHienThanhToan/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-07-KetQuaDangKyKhoaHoc/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-07-KetQuaDangKyKhoaHoc/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-08-KhoaHocCuaToi/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-08-KhoaHocCuaToi/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-09-TongQuanKhoaDangHoc/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-09-TongQuanKhoaDangHoc/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-10-KiemTraQuyenVaBatDauHoc/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-10-KiemTraQuyenVaBatDauHoc/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-11-TrinhHocBaiLessonPlayer/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-11-TrinhHocBaiLessonPlayer/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-12-TaiLieuKemBaiHoc/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-12-TaiLieuKemBaiHoc/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-13-GioiThieuBaiKiemTra/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-13-GioiThieuBaiKiemTra/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-14-LamBaiKiemTra/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-14-LamBaiKiemTra/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-15-XacNhanNopBaiKiemTra/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-15-XacNhanNopBaiKiemTra/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-16-KetQuaBaiKiemTra/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-16-KetQuaBaiKiemTra/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-17-ChiTietBaiTap/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-17-ChiTietBaiTap/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-19-BaiDaNopVaPhanHoi/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-19-BaiDaNopVaPhanHoi/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-20-TongQuanTienDo/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-20-TongQuanTienDo/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-21-TienDoTheoKhoaHoc/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-21-TienDoTheoKhoaHoc/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-22-ThanhTichVaChungNhan/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-22-ThanhTichVaChungNhan/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-23-DanhSachThaoLuan/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-23-DanhSachThaoLuan/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-24-TaoCauHoiChuDe/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-24-TaoCauHoiChuDe/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-25-ChiTietThreadVaPhanHoi/UI.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/ST-25-ChiTietThreadVaPhanHoi/events.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/fix-summary-2026-12-05.md` | Full finding table rows and fix-specific notes | Identify and remove only confirmed resolved bug content while preserving unresolved material | `READ` |
| `apps/study-client/docs/reviews/fix-summary-2026-12-05.md` | Current summary and cleanup boundary | Preserve the user-selected aggregate-only summary | `READ` |

| `apps/study-client/src/app/features/guest/GS03/` | Filename inventory only | Resolve a broken review link to the current GS-03 course-detail caller | `READ` |
| `apps/study-client/src/app/features/shared/course-catalog/data-access/` | Filename inventory only | Find the current shared course-detail service if the GS-03 caller moved | `READ` |

| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | Course detail service injection/caller references | Confirm the current caller named in the broken review link | `READ` |
| `apps/study-client/src/app/features/shared/course-catalog/data-access/course-detail.service.ts` | Service API descriptor invocation | Confirm the current shared service named in the replacement link | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Inventory resolved bug content | Identify all fixed finding rows and related fix-only notes | Complete: 55 confirmed fixed findings reconciled; 3 AD-01 DD/source-status corrections are non-bug items and remain separate |
| Remove fixed finding details | Delete the 55 resolved bug rows and their bug-specific fix notes | No resolved finding descriptions/annotations remain; all unresolved findings remain |
| Keep aggregate-only summary | Replace detailed bug list with the confirmed aggregate count | Summary contains only the overall resolved count and no bug identifiers/details |
| Audit the cleaned reviews | Check preserved unresolved findings, report structure, and in-scope links | 75 report files remain; unresolved rows remain; links in the review tree resolve |

## PRIOR_WORKLOG_REVIEW

Selector: `node scripts/select-worklogs.mjs --type docs --limit 3`; shortage: none.
- `create-study-review-fix-summary.md`: historical fix summary reported 46 fixed and 9 pending; the latest inventory supersedes those counts at 55 confirmed resolved findings, with unconfirmed items retained.
- `load-study-context.md`: confirms the selected scope is Study Web and the review tree is the owned documentation set.
The selected paths were added to READ_PLAN before their contents were read.

## CURRENT_BEHAVIOR

- The review tree contained 75 Markdown reports when inventoried. At task start, 55 confirmed findings were explicitly marked fixed.
- The AD-01 KPI mapping row and three AD-01 DD/source-note correction rows are not confirmed bugs; they remain. Unresolved and `CHƯA ĐỦ BẰNG CHỨNG` findings remain in their reports.

## SOURCE_TRACE

- Classified a row as resolved only when it was marked `BUG ĐÃ XÁC NHẬN` with `ĐÃ FIX`, or directly marked `BUG ĐÃ FIX`. Removed 55 matching rows.
- Reconciled non-bug rows in AD-01 UI and events; preserved the open KPI policy and DD/source-note correction status.
- The link audit found one stale GS-03 caller path. Read the current page import and shared service call: `GS03Page` imports `CourseDetailService`, which invokes `API_008`; updated the review link to that service.

## DISCREPANCIES_AND_STATUSES

- The selected historical worklog reports 46 fixed and 9 pending at its time of writing. The current review reports at task start contained 55 confirmed fixed findings, so the historical total is not current; this cleanup follows current report markers.
- No unresolved finding was reclassified. The summary does not list bug IDs or descriptions.

## TARGET_UPDATES

| Target | Update | Evidence |
|---|---|---|
| Inventory resolved bug content | Completed and removed from the active target table | 75 reports inventoried; 55 resolved findings reconciled separately from AD-01 documentation-status rows |
| Remove fixed finding details | Completed and removed from the active target table | 55 resolved rows removed; remaining confirmed-fixed marker scan returns zero; fixed-detail prose and cross-references removed |
| Keep aggregate-only summary | Completed and removed from the active target table | Summary contains one aggregate count and no identifiers or descriptions |
| Audit the cleaned reviews | Completed and removed from the active target table | 75 files remain; 100 unresolved rows remain; 903 local links resolve; no numbering gaps; whitespace check passes |

## EXPECTED_BEHAVIOR

- User-approved cleanup: remove detailed content for confirmed bugs already fixed under `apps/study-client/docs/reviews`.
- Keep the report files and all unresolved/`CHƯA ĐỦ BẰNG CHỨNG` findings.
- Keep a single aggregate count in the summary file, without bug IDs or descriptions.

## CHANGES

- Removed 55 confirmed fixed finding rows from the in-scope reports. Preserved the AD-01 unresolved KPI-policy row and the 3 AD-01 DD/source-status corrections because they are not confirmed bugs.
- Removed duplicate prose that described fixes and fix verification in SH-02, ST-04, ST-13, ST-17, ST-21 and ST-24 reports; removed the ST-11 and SH-05 cross-references to fixed findings and updated stale result summaries.
- Replaced the detailed fix ledger with one aggregate sentence: 55 confirmed findings handled. Re-numbered 35 remaining numeric `STT` rows across 22 reports so preserved findings stay sequential. Updated one stale GS-03 service link to the current shared service path.
- Target update: all four task leaf targets were completed and removed from the active table after their acceptance evidence passed.

## VERIFICATION

- Confirmed 75 Markdown reports remain, with zero confirmed fixed bug rows and 100 unresolved table rows present.
- Checked 903 local Markdown links; all targets resolve after updating the stale GS-03 path to the shared course-detail service.
- Confirmed remaining numeric `STT` rows are sequential; 35 rows in 22 reports were renumbered. Empty finding-table placeholders remain in reports with no findings.
- `git diff --check -- apps/study-client/docs/reviews .agents/target.md .agents/worklog/2026-12-05/cleanup-fixed-study-review-content.md` passed.
- No tests were run; this task changed documentation only.

## HANDOFF

Completed the requested cleanup. Fixed bug details are removed from per-screen reviews; unresolved findings and non-bug AD-01 documentation notes remain. The summary retains only the aggregate count.
