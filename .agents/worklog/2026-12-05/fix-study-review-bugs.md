---
task_id: "2026-12-05-fix-study-review-bugs"
date: "2026-12-05"
primary_task_type: "fix"
secondary_task_types: ["review", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web ↔ Study Server API #04, #15, #20, #28/#29, #33, #37 and #40"]
status: "COMPLETE"
---

# Worklog: Fix Study Web review findings

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied root router context | Scope routing and task constraints | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry, read-set and worklog rules | Apply current context-loading process | `READ` |
| `.agents/context-map.md` | Study Web graph, workflows and skill routes | Identify registered Study context | `READ` |
| `.agents/context-manifest.json` | Study Web scope, skills and workflows registry entries | Confirm registered workflow/skill wiring | `READ` |
| `.agents/project/agent-control.md` | Read-set, target and worklog rules | Track this task and preserve existing targets | `READ` |
| `.agents/project/INDEX.md` | Cross-scope ownership and contract graph | Route the Study Web ↔ Study Server API dependencies | `READ` |
| `.agents/target.md` | Active three-column target table | Add this task target, preserve other active goals | `UPDATED_POST_FIX` |
| `.agents/worklog/README.md` | Worklog preflight and read-set rules | Complete exact-type fix preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog structure | Match canonical format | `READ` |
| `scripts/select-worklogs.mjs` | Invoked with `--type fix --limit 3` | Select prior fix worklogs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-05/fix-ad01-review-findings.md` | Selected fix worklog; read bug scope, source trace, fixes and verification | Carry forward recent Study Web review/fix conventions | `READ` |
| `.agents/worklog/2026-12-05/fix-study-review-bugs.md` | Current worklog created in this task | Record task plan and evidence; selector included this new log | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-05/fix-study-review-findings.md` | Selected fix worklog; read bug scope, source trace, fixes and verification | Carry forward Study Web review/fix conventions; add follow-up completion and supersede its old pending handoff | `UPDATED_FOLLOW_UP` |
| `apps/study-client/docs/reviews/` | Filename-only inventory; add exact report paths before reading bodies | Identify all review reports that define the requested bug scope | `READ` |
| `.agents/web-work/AGENTS.md` | Parent Web rules and Study subcontext routing | Follow Study Web context boundary | `READ` |
| `.agents/web-work/INDEX.md` | Parent page graph | Load Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules and mandatory workflows | Load scope-specific implementation/review rules | `READ` |
| `.agents/web-work/study/INDEX.md` | Current screen/source status and page graph | Route review findings to exact screens and sources | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Registered screen coding/fix workflow | Guide implementation and focused verification | `READ` |
| `.agents/skills/code-review/SKILL.md` | Read-only review boundary and evidence rules | Apply to post-fix screen review | `READ` |
| `.agents/skills/reviewcode-screen/SKILL.md` | Study Web screen review workflow and report format | Apply to requested post-fix review | `READ` |
| `.agents/project/workflows.md` | Common fix and code-review workflows | Follow required fix trace and read-only review boundary | `READ` |
| `.agents/skills/code-review/references/review-checklist.md` | Four review lenses and evidence checks | Apply the registered code-review criteria to post-fix screens | `READ` |
| `.agents/skills/code-review/references/report-format.md` | Review report conventions | Keep report annotations evidence-backed and consistent | `READ` |
| `docs/lists/list_api.md` | API #04/#15/#20/#28/#29/#33/#37/#40 rows | Verify canonical catalog declarations before contract updates | `UPDATED_POST_FIX` |
| `apps/study-client/docs/list_screen.md` | Screen inventory and preflight rules | Resolve screen IDs and mandatory screen scope before source edits | `PLANNED` |
| `apps/study-client/docs/list_endpoint.md` | API inventory and preflight rules | Resolve API IDs and mandatory screen scope before source edits | `PLANNED` |
| `apps/study-client/docs/reviews/fix-summary-2026-12-05.md` | Full report status summary and bug references | Establish current report inventory and prior fix annotations | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/AD-01-DashboardQuanTri/UI.md` | All UI finding rows and evidence links | Check current AD-01 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-01-DashboardQuanTri/events.md` | All event finding rows and evidence links | Check current AD-01 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-02-DanhSachNguoiDung/UI.md` | All UI finding rows and evidence links | Check current AD-02 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-02-DanhSachNguoiDung/events.md` | All event finding rows and evidence links | Check current AD-02 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-03-ChiTietNguoiDung/UI.md` | All UI finding rows and evidence links | Check current AD-03 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-03-ChiTietNguoiDung/events.md` | All event finding rows and evidence links | Check current AD-03 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-04-ChinhSuaNguoiDung/UI.md` | All UI finding rows and evidence links | Check current AD-04 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-04-ChinhSuaNguoiDung/events.md` | All event finding rows and evidence links | Check current AD-04 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-05-KhoaMoKhoaXoaTaiKhoan/UI.md` | All UI finding rows and evidence links | Check current AD-05 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-05-KhoaMoKhoaXoaTaiKhoan/events.md` | All event finding rows and evidence links | Check current AD-05 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-06-DanhSachKhoaHocQuanTri/UI.md` | All UI finding rows and evidence links | Check current AD-06 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-06-DanhSachKhoaHocQuanTri/events.md` | All event finding rows and evidence links | Check current AD-06 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-07-ChiTietKhoaHocQuanTri/UI.md` | All UI finding rows and evidence links | Check current AD-07 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/AD-07-ChiTietKhoaHocQuanTri/events.md` | All event finding rows and evidence links | Check current AD-07 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-01-TrangGioiThieuStudyVariant1/UI.md` | All UI finding rows and evidence links | Check current SH-01 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-01-TrangGioiThieuStudyVariant1/events.md` | All event finding rows and evidence links | Check current SH-01 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-02-DangNhap/UI.md` | All UI finding rows and evidence links | Check current SH-02 visual findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/SH-02-DangNhap/events.md` | All event finding rows and evidence links | Check current SH-02 behavior findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/SH-03-DangKyHocVien/UI.md` | All UI finding rows and evidence links | Check current SH-03 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-03-DangKyHocVien/events.md` | All event finding rows and evidence links | Check current SH-03 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-04-HandoffXacThucEmail/UI.md` | All UI finding rows and evidence links | Check current SH-04 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-04-HandoffXacThucEmail/events.md` | All event finding rows and evidence links | Check current SH-04 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-05-KhongDuQuyenSessionHetHan/UI.md` | All UI finding rows and evidence links | Check current SH-05 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-05-KhongDuQuyenSessionHetHan/events.md` | All event finding rows and evidence links | Check current SH-05 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/UI.md` | All UI finding rows and evidence links | Check current SH-06 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/events.md` | All event finding rows and evidence links | Check current SH-06 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-07-TheoDoiTacVuBatDongBo/UI.md` | All UI finding rows and evidence links | Check current SH-07 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/SH-07-TheoDoiTacVuBatDongBo/events.md` | All event finding rows and evidence links | Check current SH-07 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-01-TongQuanHocVien/UI.md` | All UI finding rows and evidence links | Check current ST-01 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-01-TongQuanHocVien/events.md` | All event finding rows and evidence links | Check current ST-01 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-02-HoSoCaNhan/UI.md` | All UI finding rows and evidence links | Check current ST-02 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-02-HoSoCaNhan/events.md` | All event finding rows and evidence links | Check current ST-02 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-03-ChinhSuaHoSoAvatar/UI.md` | All UI finding rows and evidence links | Check current ST-03 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-03-ChinhSuaHoSoAvatar/events.md` | All event finding rows and evidence links | Check current ST-03 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-04-KiemTraGhiDanhTruocDangKy/UI.md` | All UI finding rows and evidence links | Check current ST-04 visual findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-04-KiemTraGhiDanhTruocDangKy/events.md` | All event finding rows and evidence links | Check current ST-04 behavior findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-06-ThucHienThanhToan/UI.md` | All UI finding rows and evidence links | Check current ST-06 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-06-ThucHienThanhToan/events.md` | All event finding rows and evidence links | Check current ST-06 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-07-KetQuaDangKyKhoaHoc/UI.md` | All UI finding rows and evidence links | Check current ST-07 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-07-KetQuaDangKyKhoaHoc/events.md` | All event finding rows and evidence links | Check current ST-07 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-08-KhoaHocCuaToi/UI.md` | All UI finding rows and evidence links | Check current ST-08 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-08-KhoaHocCuaToi/events.md` | All event finding rows and evidence links | Check current ST-08 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-09-TongQuanKhoaDangHoc/UI.md` | All UI finding rows and evidence links | Check current ST-09 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-09-TongQuanKhoaDangHoc/events.md` | All event finding rows and evidence links | Check current ST-09 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-10-KiemTraQuyenVaBatDauHoc/UI.md` | All UI finding rows and evidence links | Check current ST-10 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-10-KiemTraQuyenVaBatDauHoc/events.md` | All event finding rows and evidence links | Check current ST-10 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-11-TrinhHocBaiLessonPlayer/UI.md` | All UI finding rows and evidence links | Check current ST-11 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-11-TrinhHocBaiLessonPlayer/events.md` | All event finding rows and evidence links | Check current ST-11 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-12-TaiLieuKemBaiHoc/UI.md` | All UI finding rows and evidence links | Check current ST-12 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-12-TaiLieuKemBaiHoc/events.md` | All event finding rows and evidence links | Check current ST-12 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-13-GioiThieuBaiKiemTra/UI.md` | All UI finding rows and evidence links | Check current ST-13 visual findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-13-GioiThieuBaiKiemTra/events.md` | All event finding rows and evidence links | Check current ST-13 behavior findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-14-LamBaiKiemTra/UI.md` | All UI finding rows and evidence links | Check current ST-14 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-14-LamBaiKiemTra/events.md` | All event finding rows and evidence links | Check current ST-14 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-15-XacNhanNopBaiKiemTra/UI.md` | All UI finding rows and evidence links | Check current ST-15 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-15-XacNhanNopBaiKiemTra/events.md` | All event finding rows and evidence links | Check current ST-15 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-16-KetQuaBaiKiemTra/UI.md` | All UI finding rows and evidence links | Check current ST-16 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-16-KetQuaBaiKiemTra/events.md` | All event finding rows and evidence links | Check current ST-16 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-17-ChiTietBaiTap/UI.md` | All UI finding rows and evidence links | Check current ST-17 visual findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-17-ChiTietBaiTap/events.md` | All event finding rows and evidence links | Check current ST-17 behavior findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-19-BaiDaNopVaPhanHoi/UI.md` | All UI finding rows and evidence links | Check current ST-19 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-19-BaiDaNopVaPhanHoi/events.md` | All event finding rows and evidence links | Check current ST-19 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-20-TongQuanTienDo/UI.md` | All UI finding rows and evidence links | Check current ST-20 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-20-TongQuanTienDo/events.md` | All event finding rows and evidence links | Check current ST-20 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-21-TienDoTheoKhoaHoc/UI.md` | All UI finding rows and evidence links | Check current ST-21 visual findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-21-TienDoTheoKhoaHoc/events.md` | All event finding rows and evidence links | Check current ST-21 behavior findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-22-ThanhTichVaChungNhan/UI.md` | All UI finding rows and evidence links | Check current ST-22 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-22-ThanhTichVaChungNhan/events.md` | All event finding rows and evidence links | Check current ST-22 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-23-DanhSachThaoLuan/UI.md` | All UI finding rows and evidence links | Check current ST-23 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-23-DanhSachThaoLuan/events.md` | All event finding rows and evidence links | Check current ST-23 behavior findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-24-TaoCauHoiChuDe/UI.md` | All UI finding rows and evidence links | Check current ST-24 visual findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-24-TaoCauHoiChuDe/events.md` | All event finding rows and evidence links | Check current ST-24 behavior findings and statuses | `UPDATED_POST_FIX` |
| `apps/study-client/docs/reviews/ST-25-ChiTietThreadVaPhanHoi/UI.md` | All UI finding rows and evidence links | Check current ST-25 visual findings and statuses | `READ` |
| `apps/study-client/docs/reviews/ST-25-ChiTietThreadVaPhanHoi/events.md` | All event finding rows and evidence links | Check current ST-25 behavior findings and statuses | `READ` |
| `.agents/server-study/AGENTS.md` | API route/module/test and DB/security rules | Load Study Server implementation boundaries for linked API findings | `READ` |
| `.agents/server-study/INDEX.md` | Study API page graph | Route each linked API to its current context page | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #15/#20/#28/#29/#33/#37/#40 entries | Load route wiring and current API status | `READ` |
| `.agents/server-study/core/runtime.md` | Response/auth and route composition rules | Check API error, auth and response boundaries | `READ` |
| `.agents/server-study/core/database-security.md` | Auth/database primitive rules | Check existing Student guard and transaction boundary | `READ` |
| `.agents/server-study/database.md` | Relevant quiz/progress/discussion schema and live-status limits | Ground any inferred eligibility or aggregate rule in existing schema | `READ` |
| `.agents/server-study/workflows/README.md` | Fix/verification order | Apply Study Server fix conventions | `READ` |
| `.agents/server-study/modules/README.md` | Module structure and layer responsibility | Follow API module boundaries | `READ` |
| `.agents/server-study/tests.md` | Study Server test runner and limits | Select focused server verification | `READ` |
| `.agents/project/INDEX.md` | Cross-scope project context load order | Load project boundary before linked API work | `READ` |
| `.agents/project/architecture.md` | Study deployable boundaries | Confirm ownership of client/server changes | `PLANNED` |
| `.agents/project/dependencies.md` | Study Web ↔ Study Server dependencies | Record cross-scope contract changes if needed | `PLANNED` |
| `.agents/project/contracts.md` | Study API/OpenAPI contract status | Record canonical contract gaps and updates | `PLANNED` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/` | Filename-only inventory of DD package | Identify full screen package required for SH-02 re-review | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/` | Filename-only inventory of DD package | Identify full screen package required for ST-04 re-review | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/` | Filename-only inventory of DD package | Identify full screen package required for ST-13 re-review | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/` | Filename-only inventory of DD package | Identify full screen package required for ST-17 re-review | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/` | Filename-only inventory of DD package | Identify full screen package required for ST-21 re-review | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/` | Filename-only inventory of DD package | Identify full screen package required for ST-24 re-review | `PLANNED` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/02-events.md` | SH02-EV-11 and open session/401 policy | Confirm expected behavior for ambiguous #04/401 | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/00-overview.md` | Screen status and scope | Load expected SH-02 behavior | `READ_UPDATED` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/01-ui-elements.md` | UI elements and markers | Review SH-02 visible states | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/03-data-flow.md` | Session/login data flow | Trace SH-02 behavior | `READ_PARTIAL` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/04-api-integration.md` | API #03/#04 contract mapping | Verify expected API boundary | `READ_UPDATED` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/05-business-rules.md` | Session rules | Preserve explicit auth policy | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/06-navigation.md` | Return/home navigation | Review post-fix navigation | `READ_UPDATED` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/07-test-cases.md` | SH-02 test cases | Re-review expected outcomes | `READ_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/02-events.md` | API #15 404 branch | Confirm enrollment decision flow | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/00-overview.md` | Screen status and scope | Load expected ST-04 behavior | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/01-ui-elements.md` | UI elements and markers | Review ST-04 visible states | `READ` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/03-data-flow.md` | Course/enrollment data flow | Trace #08/#15 outcomes | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/04-api-integration.md` | API #08/#15 contract mapping | Verify enrollment response contract | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/05-business-rules.md` | Enrollment and payment rules | Preserve approved CTA gates | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/06-navigation.md` | Enrollment navigation | Review post-fix next steps | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/07-test-cases.md` | ST-04 test cases | Re-review expected outcomes | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/02-events.md` | Quiz load/start events | Confirm screen-level AC-16 behavior | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/00-overview.md` | Screen status and scope | Load expected ST-13 behavior | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/01-ui-elements.md` | UI elements and markers | Review ST-13 visible states | `READ` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/03-data-flow.md` | Quiz detail and attempt flow | Trace #28/#29 outcomes | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/04-api-integration.md` | API #28/#29 contracts | Verify quiz/attempt response boundary | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/05-business-rules.md` | Eligibility and attempt rules | Check approved AC-16 and open decisions | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/06-navigation.md` | Quiz navigation | Review post-fix behavior | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/07-test-cases.md` | ST-13 test cases | Re-review expected outcomes | `READ; CURRENT_SOURCE_UPDATED` |
| `apps/study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md` | AC-16 quiz access and start requirements | Verify the canonical business requirement before choosing server eligibility predicates | `PLANNED` |
| `apps/study-server/docs/dd/28_quizzes_detail/02_Overview.md` | API #28 expected authorization and quiz visibility semantics | Separate declared contract from current source behavior | `READ_PARTIAL` |
| `apps/study-server/docs/dd/28_quizzes_detail/OPEN_QUESTIONS.md` | Open AC-16 eligibility question | Record the task-authorized local eligibility resolution before implementation | `READ; TASK_LOCAL_GATE_ADDED` |
| `apps/study-server/docs/dd/29_quizzes_attempts/02_Overview.md` | API #29 expected attempt-start and eligibility semantics | Separate declared contract from current source behavior | `READ_PARTIAL` |
| `apps/study-server/docs/dd/29_quizzes_attempts/OPEN_QUESTIONS.md` | Open AC-16 eligibility/attempt-start question | Record the task-authorized local eligibility resolution before implementation | `READ; TASK_LOCAL_GATE_ADDED` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/02-events.md` | Assignment detail response mapping | Confirm ID flow expectations | `READ` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/00-overview.md` | Screen status and scope | Load expected ST-17 behavior | `READ` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/01-ui-elements.md` | UI elements and markers | Review ST-17 visible states | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/03-data-flow.md` | Assignment detail data flow | Trace API #33 ID values | `READ` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/04-api-integration.md` | API #33 contract mapping | Verify int64 ID boundary | `READ` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/05-business-rules.md` | Assignment access rules | Preserve expected access behavior | `READ` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/06-navigation.md` | Assignment navigation | Review post-fix route ID flow | `READ` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/07-test-cases.md` | ST-17 test cases | Re-review expected outcomes | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/00-overview.md` | Progress requirements and AC-18 | Confirm lesson/quiz/assignment aggregate expectation | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/02-events.md` | API #37 events | Confirm screen response/ID handling | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/01-ui-elements.md` | UI elements and metrics | Review progress display expectations | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/03-data-flow.md` | Progress calculation flow | Trace lesson/quiz/assignment inputs | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/04-api-integration.md` | API #37 contract mapping | Verify DTO and ID boundary | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/05-business-rules.md` | Progress rules | Check formula/denominator rules | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/06-navigation.md` | Course progress navigation | Review post-fix route behavior | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/07-test-cases.md` | ST-21 test cases | Re-review expected outcomes | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/02-events.md` | API #20/#40 events | Confirm course selection and text submission expectations | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/00-overview.md` | Data and contract gaps | Confirm course/content requirements | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/01-ui-elements.md` | UI elements and fields | Review course selector and editor expectations | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/03-data-flow.md` | Course and discussion data flow | Trace API #20/#40 data | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/04-api-integration.md` | API #20/#40 mapping | Verify DTO/content types | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/05-business-rules.md` | Course/topic creation rules | Preserve user permissions and content semantics | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/06-navigation.md` | ST-24 navigation | Review post-fix destination | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/07-test-cases.md` | ST-24 test cases | Re-review expected outcomes | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/images/README.md` | Image provenance and marker instructions | Verify expected visual evidence | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/images/screen-clean.png` | Clean SH-02 reference | Visual post-fix review | `NOT_OPENED; source screenshot visually inspected blank` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/images/screen-numbered.png` | Numbered SH-02 reference | Map markers for post-fix review | `READ_VISUAL` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/images/README.md` | Image provenance and marker instructions | Verify expected visual evidence | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/images/screen-clean.png` | Clean ST-04 reference | Visual post-fix review | `READ_VISUAL; blank source screenshot` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/images/screen-numbered.png` | Numbered ST-04 reference | Map markers for post-fix review | `READ_VISUAL` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/images/README.md` | Image provenance and marker instructions | Verify expected visual evidence | `READ` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/images/screen-clean.png` | Clean ST-13 reference | Visual post-fix review | `READ_VISUAL` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/images/screen-numbered.png` | Numbered ST-13 reference | Map markers for post-fix review | `READ_VISUAL` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/images/README.md` | Image provenance and marker instructions | Verify expected visual evidence | `READ` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/images/screen-clean.png` | Clean ST-17 reference | Visual post-fix review | `READ_VISUAL_POST_FIX` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/images/screen-numbered.png` | Numbered ST-17 reference | Map markers for post-fix review | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/images/README.md` | Image provenance and marker instructions | Verify expected visual evidence | `READ` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/images/screen-clean.png` | Clean ST-21 reference | Visual post-fix review | `READ_VISUAL_POST_FIX` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/images/screen-numbered.png` | Numbered ST-21 reference | Map markers for post-fix review | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/images/README.md` | Image provenance and marker instructions | Verify expected visual evidence | `READ` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/images/screen-clean.png` | Clean ST-24 reference | Visual post-fix review | `READ_VISUAL_POST_FIX` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/images/screen-numbered.png` | Numbered ST-24 reference | Map markers for post-fix review | `PLANNED` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/images/` | Filename-only screenshot inventory | Locate expected/numbered SH-02 screen images | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/images/` | Filename-only screenshot inventory | Locate expected/numbered ST-04 screen images | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-13-GioiThieuBaiKiemTra/images/` | Filename-only screenshot inventory | Locate expected/numbered ST-13 screen images | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-17-ChiTietBaiTap/images/` | Filename-only screenshot inventory | Locate expected/numbered ST-17 screen images | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-21-TienDoTheoKhoaHoc/images/` | Filename-only screenshot inventory | Locate expected/numbered ST-21 screen images | `PLANNED` |
| `apps/study-client/docs/dd_screens/ST-24-TaoCauHoiChuDe/images/` | Filename-only screenshot inventory | Locate expected/numbered ST-24 screen images | `PLANNED` |
| `apps/study-server/docs/dd/04_users_me/OPEN_QUESTIONS.md` | API #04 auth/session questions | Check whether error discriminator/policy is approved | `PLANNED` |
| `apps/study-server/docs/dd/15_courses_enrollment_status/OPEN_QUESTIONS.md` | API #15 identity/enrollment response questions | Check whether 404 identity semantics are approved | `PLANNED` |
| `apps/study-server/docs/dd/28_quizzes_detail/OPEN_QUESTIONS.md` | API #28 eligibility/open questions | Check approved quiz visibility/eligibility rules | `PLANNED` |
| `apps/study-server/docs/dd/29_quizzes_attempts/OPEN_QUESTIONS.md` | API #29 eligibility/attempt questions | Check approved start/attempt rules | `PLANNED` |
| `apps/study-server/docs/dd/33_assignments_detail/OPEN_QUESTIONS.md` | API #33 JSON int64 representation | Select an ID wire format only after reviewing open decision | `READ` |
| `apps/study-server/docs/dd/37_users_me_progress_course/OPEN_QUESTIONS.md` | API #37 DTO, aggregate and ID questions | Resolve all three progress findings against current DD | `READ` |
| `apps/study-server/docs/dd/20_users_me_courses/OPEN_QUESTIONS.md` | API #20 response DTO questions | Select canonical course-list response shape | `READ` |
| `apps/study-server/docs/dd/40_discussions_create/OPEN_QUESTIONS.md` | API #40 discussion content type question | Select canonical text body type | `READ` |
| `apps/study-server/app/modules/guest/api_15_courses_enrollment_status/` | Filename-only API module inventory | Locate API #15 source/test files | `INVENTORIED` |
| `apps/study-server/tests/modules/guest/api_15_courses_enrollment_status/` | Filename-only API test inventory | Locate API #15 regression tests | `INVENTORIED` |
| `apps/study-server/app/modules/student/api_28_quizzes_detail/` | Filename-only API module inventory | Locate API #28 source files | `INVENTORIED` |
| `apps/study-server/tests/modules/student/api_28_quizzes_detail/` | Filename-only API test inventory | Locate API #28 regression tests | `INVENTORIED` |
| `apps/study-server/app/modules/student/api_29_quizzes_attempts/` | Filename-only API module inventory | Locate API #29 source files | `INVENTORIED` |
| `apps/study-server/tests/modules/student/api_29_quizzes_attempts/` | Filename-only API test inventory | Locate API #29 regression tests | `INVENTORIED` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/` | Filename-only API module inventory | Locate API #33 source files | `INVENTORIED` |
| `apps/study-server/tests/modules/student/api_33_assignments_detail/` | Filename-only API test inventory | Locate API #33 regression tests | `INVENTORIED` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/` | Filename-only API module inventory | Locate API #37 source files | `INVENTORIED` |
| `apps/study-server/tests/modules/student/api_37_users_me_progress_course/` | Filename-only API test inventory | Locate API #37 regression tests | `INVENTORIED` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/` | Filename-only API module inventory | Locate API #20 source files | `INVENTORIED` |
| `apps/study-server/tests/modules/student/api_20_users_me_courses/` | Filename-only API test inventory | Locate API #20 regression tests | `READ` |
| `apps/study-server/app/modules/student/api_40_discussions_create/` | Filename-only API module inventory | Locate API #40 source files | `INVENTORIED` |
| `apps/study-server/tests/modules/student/api_40_discussions_create/` | Filename-only API test inventory | Locate API #40 regression tests | `READ` |
| `apps/study-server/tests/modules/student/` | Filename-only inventory for API #20/#40 tests and related patterns | Locate current test coverage when module-specific directories are absent | `INVENTORIED` |
| `apps/study-server/tests/modules/student/api_20_users_me_courses/` | Filename-only inventory | Confirm whether API #20 has focused tests | `READ` |
| `apps/study-server/tests/modules/student/api_40_discussions_create/` | Filename-only inventory | Confirm whether API #40 has focused tests | `READ` |
| `apps/study-server/app/api/v1.py` | API #15/#20/#28/#29/#33/#37/#40 router registrations | Trace API call chain and response models | `SEARCHED` |
| `apps/study-server/app/utils/auth.py` | Shared Student identity guard used by #15 and #28/#29 | Preserve canonical 401/403 auth results | `SEARCHED` |
| `apps/study-server/app/modules/student/_shared/discussions.py` | Shared discussion response DTO | Match #40 current response shape | `READ` |
| `apps/study-server/app/modules/student/api_31_attempts_submit/view.py` | Quiz attempt completion status writer | Choose which attempt states count as completed | `READ` |
| `apps/study-server/app/modules/student/api_31_attempts_submit/query.py` | Quiz attempt submit SQL | Confirm persisted status after completion | `READ` |
| `apps/study-server/tests/modules/student/api_31_attempts_submit/test_attempts_submit.py` | Quiz attempt completion status tests | Verify status values used by API #31 | `READ` |
| `apps/study-server/app/modules/student/api_35_assignments_submissions/view.py` | Assignment completion status writer | Choose which submission state counts as completed | `READ` |
| `apps/study-server/app/modules/student/api_35_assignments_submissions/query.py` | Assignment submission SQL | Confirm persisted status after submit | `READ` |
| `apps/study-server/tests/modules/student/api_35_assignments_submissions/test_assignments_submissions.py` | Assignment submission status tests | Verify status values used by API #35 | `READ` |
| `apps/study-server/app/modules/guest/api_15_courses_enrollment_status/validate.py` | Student identity validation | Trace identity rejection semantics | `UPDATED_POST_FIX` |
| `apps/study-server/app/modules/guest/api_15_courses_enrollment_status/models.py` | API #15 response model | Trace 404 response contract | `READ` |
| `apps/study-server/app/modules/guest/api_15_courses_enrollment_status/view.py` | API #15 caller flow | Trace auth result, query and response side effects | `READ` |
| `apps/study-server/app/modules/guest/api_15_courses_enrollment_status/query.py` | API #15 SQL | Verify missing-enrollment predicate | `READ` |
| `apps/study-server/tests/modules/guest/api_15_courses_enrollment_status/test_enrollment_status.py` | API #15 regression suite | Verify identity/enrollment response distinction | `VERIFIED_POST_FIX` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/validate.py` | API #20 input/identity validation | Trace current course-list request | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/models.py` | API #20 response model | Record current client/server DTO | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/view.py` | API #20 caller flow | Trace auth, query and response mapping | `READ` |
| `apps/study-server/app/modules/student/api_20_users_me_courses/query.py` | API #20 SQL | Record current enrollment/course selection | `READ` |
| `apps/study-server/app/modules/student/api_28_quizzes_detail/validate.py` | API #28 input and access validation | Trace quiz detail eligibility | `READ` |
| `apps/study-server/app/modules/student/api_28_quizzes_detail/models.py` | API #28 response model | Trace quiz fields to ST-13 | `READ` |
| `apps/study-server/app/modules/student/api_28_quizzes_detail/view.py` | API #28 caller flow | Trace auth, queries and payload return | `UPDATED_POST_FIX` |
| `apps/study-server/app/modules/student/api_28_quizzes_detail/query.py` | API #28 SQL | Verify enrollment and quiz status fields | `UPDATED_POST_FIX` |
| `apps/study-server/tests/modules/student/api_28_quizzes_detail/test_quizzes_detail.py` | API #28 regression suite | Verify eligibility/read-denial behavior | `VERIFIED_POST_FIX` |
| `apps/study-server/app/modules/student/api_29_quizzes_attempts/validate.py` | API #29 request validation | Trace quiz/attempt inputs | `READ` |
| `apps/study-server/app/modules/student/api_29_quizzes_attempts/models.py` | API #29 response model | Trace attempt response | `READ` |
| `apps/study-server/app/modules/student/api_29_quizzes_attempts/view.py` | API #29 caller and write flow | Trace validation, queries, insert and response | `UPDATED_POST_FIX` |
| `apps/study-server/app/modules/student/api_29_quizzes_attempts/query.py` | API #29 SQL | Verify attempt eligibility/insert behavior | `UPDATED_POST_FIX` |
| `apps/study-server/tests/modules/student/api_29_quizzes_attempts/test_quizzes_attempts.py` | API #29 regression suite | Verify denied attempts do not write | `VERIFIED_POST_FIX` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/validate.py` | API #33 ID validation | Trace route parameter width | `READ` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/models.py` | API #33 response model | Trace assignment and nested IDs | `UPDATED_POST_FIX` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/view.py` | API #33 response mapping | Trace 64-bit IDs into JSON | `UPDATED_POST_FIX` |
| `apps/study-server/app/modules/student/api_33_assignments_detail/query.py` | API #33 SQL projection | Verify IDs originate as integer values | `READ` |
| `apps/study-server/tests/modules/student/api_33_assignments_detail/test_assignments_detail.py` | API #33 regression suite | Verify large ID serialization | `VERIFIED_POST_FIX` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/validate.py` | API #37 course ID validation | Trace course ID width | `READ` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/models.py` | API #37 response model | Trace DTO fields and types | `UPDATED_POST_FIX` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/view.py` | API #37 response mapping | Trace query aggregation and response | `UPDATED_POST_FIX` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/query.py` | API #37 SQL | Verify lesson/quiz/assignment data sources | `UPDATED_POST_FIX` |
| `apps/study-server/tests/modules/student/api_37_users_me_progress_course/test_course_progress.py` | API #37 regression suite | Verify DTO, aggregate and large ID | `VERIFIED_POST_FIX` |
| `apps/study-server/app/modules/student/api_40_discussions_create/validate.py` | API #40 request validation | Trace content type validation | `READ` |
| `apps/study-server/app/modules/student/api_40_discussions_create/models.py` | API #40 request model | Trace current content type | `READ` |
| `apps/study-server/app/modules/student/api_40_discussions_create/view.py` | API #40 create flow | Trace validation, insert and response | `READ` |
| `apps/study-server/app/modules/student/api_40_discussions_create/query.py` | API #40 SQL | Verify persisted content column/type | `READ` |
| `apps/study-server/docs/dd/15_courses_enrollment_status/02_Overview.md` | API #15 behavior and discrepancy | Verify expected identity/error semantics | `READ_PARTIAL` |
| `apps/study-server/docs/dd/15_courses_enrollment_status/04_Response.md` | API #15 response/status contract | Ground identity/enrollment separation | `READ_PARTIAL` |
| `apps/study-server/docs/dd/20_users_me_courses/02_Overview.md` | API #20 status and expected semantics | Compare DD status to current route | `READ_PARTIAL` |
| `apps/study-server/docs/dd/20_users_me_courses/04_Response.md` | API #20 response DTO | Record currently declared response | `READ_POST_FIX` |
| `apps/study-server/docs/dd/20_users_me_courses/05_Data_Mapping.md` | API #20 course-list data mapping | Compare expected DTO with current query | `READ_POST_FIX` |
| `apps/study-server/docs/dd/28_quizzes_detail/02_Overview.md` | API #28 behavior and access rules | Confirm quiz eligibility expectation | `READ_PARTIAL` |
| `apps/study-server/docs/dd/29_quizzes_attempts/02_Overview.md` | API #29 behavior and access rules | Confirm attempt creation expectation | `READ_PARTIAL` |
| `apps/study-server/docs/dd/33_assignments_detail/04_Response.md` | API #33 response field types | Decide JSON ID wire representation | `READ_PARTIAL` |
| `apps/study-server/docs/dd/37_users_me_progress_course/02_Overview.md` | API #37 current status and intent | Compare current runtime to expected semantics | `READ_PARTIAL` |
| `apps/study-server/docs/dd/37_users_me_progress_course/04_Response.md` | API #37 expected DTO | Confirm fields and ID type | `READ_PARTIAL` |
| `apps/study-server/docs/dd/37_users_me_progress_course/05_Data_Mapping.md` | API #37 progress aggregation mapping | Confirm lesson/quiz/assignment calculation | `READ_PARTIAL` |
| `apps/study-server/docs/dd/40_discussions_create/02_Overview.md` | API #40 current status and intent | Compare current behavior to expected UI | `READ_PARTIAL` |
| `apps/study-server/docs/dd/40_discussions_create/03_Request.md` | API #40 expected request shape | Decide content wire type | `READ_PARTIAL` |
| `apps/study-server/docs/dd/40_discussions_create/05_Data_Mapping.md` | API #40 content persistence mapping | Compare request type to persisted column | `READ_PARTIAL` |
| `apps/study-server/docs/dd/20_users_me_courses/PLAN_RESULT.md` | Historical API #20 DD status statement | Correct stale NOT_FOUND/UNWIRED state after current source verification | `READ_BEFORE_DECLARATION` |
| `apps/study-server/docs/dd/20_users_me_courses/VERIFICATION_REPORT.md` | Historical API #20 runtime/test status statement | Correct stale NOT_FOUND/UNWIRED state after current source verification | `READ_BEFORE_DECLARATION` |
| `apps/study-server/docs/dd/37_users_me_progress_course/PLAN_RESULT.md` | Historical API #37 DD status statement | Correct stale NOT_FOUND/UNWIRED state after current source verification | `READ_BEFORE_DECLARATION` |
| `apps/study-server/docs/dd/37_users_me_progress_course/VERIFICATION_REPORT.md` | Historical API #37 runtime/test status statement | Correct stale NOT_FOUND/UNWIRED state after current source verification | `READ_BEFORE_DECLARATION` |
| `apps/study-server/docs/dd/40_discussions_create/PLAN_RESULT.md` | Historical API #40 DD status statement | Correct stale NOT_FOUND/UNWIRED state after current source verification | `READ_BEFORE_DECLARATION` |
| `apps/study-server/docs/dd/40_discussions_create/VERIFICATION_REPORT.md` | Historical API #40 runtime/test status statement | Correct stale NOT_FOUND/UNWIRED state after current source verification | `READ_BEFORE_DECLARATION` |
| `infra/postgres/study-server/DB.sql` | Existing quizzes/enrollments/progress/assignments schema | Verify fields and relations before server behavior changes | `READ_PARTIAL` |
| `apps/study-client/docs/screen_stitch/` | Filename-only inventory for the six affected screen design folders | Locate expected design HTML/images for post-fix review | `INVENTORIED` |
| `apps/study-client/docs/screen_stitch/01_shared_auth_system/SH-02_dang-nhap/SH-02.md` | SH-02 screen intent | Compare the login flow to its screen design | `READ` |
| `apps/study-client/docs/screen_stitch/01_shared_auth_system/SH-02_dang-nhap/SH-02_markers.json` | SH-02 marker map | Tie reviewed controls to design markers | `READ` |
| `apps/study-client/docs/screen_stitch/01_shared_auth_system/SH-02_dang-nhap/screen.png` | SH-02 design screenshot | Visual post-fix screen review | `READ_VISUAL; blank source screenshot` |
| `apps/study-client/docs/screen_stitch/01_shared_auth_system/SH-02_dang-nhap/screen_rendered.png` | Rendered SH-02 design (original screenshot is blank) | Compare visible form hierarchy to current screen source | `READ_VISUAL` |
| `apps/study-client/docs/screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/ST-04.md` | ST-04 screen intent | Compare enrollment status UI to design | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/ST-04_markers.json` | ST-04 marker map | Tie reviewed controls to design markers | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/screen.png` | ST-04 design screenshot | Visual post-fix screen review | `READ_VISUAL; blank source screenshot` |
| `apps/study-client/docs/screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/screen_rendered_from_html.png` | HTML-derived ST-04 design render | Compare card state and CTA presentation | `READ_VISUAL` |
| `apps/study-client/docs/screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/screen_annotated.png` | Numbered ST-04 design render | Map numbered visible elements to the marker list | `READ_VISUAL` |
| `apps/study-client/docs/screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13.md` | ST-13 screen intent | Compare quiz eligibility and start flow to design | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13_markers.json` | ST-13 marker map | Tie reviewed controls to design markers | `READ` |
| `apps/study-client/docs/screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/screen.png` | ST-13 design screenshot | Visual post-fix screen review | `READ_VISUAL` |
| `apps/study-client/docs/screen_stitch/03_student/ST-17_chi-tiet-bai-tap/ST-17.md` | ST-17 screen intent | Compare assignment details and route ID flow to design | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-17_chi-tiet-bai-tap/ST-17_markers.json` | ST-17 marker map | Tie reviewed controls to design markers | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-17_chi-tiet-bai-tap/screen.png` | ST-17 design screenshot | Visual post-fix screen review | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/ST-21.md` | ST-21 screen intent | Compare displayed aggregate progress to design | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/ST-21_markers.json` | ST-21 marker map | Tie reviewed controls to design markers | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/screen.png` | ST-21 design screenshot | Visual post-fix screen review | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24.md` | ST-24 screen intent | Compare course selection and discussion entry flow to design | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_markers.json` | ST-24 marker map | Tie reviewed controls to design markers | `PLANNED` |
| `apps/study-client/docs/screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/screen.png` | ST-24 design screenshot | Visual post-fix screen review | `PLANNED` |
| `apps/study-client/src/app/features/shared/SH02/` | Filename-only current source/test inventory | Resolve exact SH-02 route/page/service/spec paths | `INVENTORIED` |
| `apps/study-client/src/app/features/student/ST04/` | Filename-only current source/test inventory | Resolve exact ST-04 route/page/service/spec paths | `INVENTORIED` |
| `apps/study-client/src/app/features/student/ST13/` | Filename-only current source/test inventory | Resolve exact ST-13 route/page/service/spec paths | `INVENTORIED` |
| `apps/study-client/src/app/features/student/ST17/` | Filename-only current source/test inventory | Resolve exact ST-17 route/page/service/spec paths | `INVENTORIED` |
| `apps/study-client/src/app/features/student/ST21/` | Filename-only current source/test inventory | Resolve exact ST-21 route/page/service/spec paths | `INVENTORIED` |
| `apps/study-client/src/app/features/student/ST24/` | Filename-only current source/test inventory | Resolve exact ST-24 route/page/service/spec paths | `INVENTORIED` |
| `apps/study-client/src/app/features/student/shared/models/` | Filename-only inventory | Locate shared API model specs affected by int64 wire changes | `INVENTORIED` |
| `apps/study-client/src/app/core/http/student-api.service.ts` | API #04 401 interceptor/retry behavior | Reproduce and fix SH-02 session side effect | `UPDATED_POST_FIX` |
| `apps/study-client/src/app/core/http/student-api.service.spec.ts` | #04 refresh/retry regression cases | Update and run focused session tests | `VERIFIED_POST_FIX` |
| `apps/study-client/src/app/app.routes.ts` | Current route wiring for the six affected screens | Verify screen route targets against DD | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Shared route wiring for SH-02 | Verify SH-02 entry and auth flow | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student route wiring for ST-04/ST-13/ST-17/ST-21/ST-24 | Verify screen route targets and API IDs | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | Client descriptors for APIs #04/#15/#20/#28/#29/#33/#37/#40 | Confirm exact route/method used by each screen | `READ_PARTIAL` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Login/return states | Trace user-visible SH-02 handling | `SEARCHED` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html` | SH-02 auth states | Review visible form and error states | `READ_PARTIAL` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.css` | SH-02 feedback and responsive styles | Verify the new profile-unverified state uses the existing accessible error presentation | `READ_PARTIAL` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.spec.ts` | Visible login error states | Verify #04/401 appears as profile-unverified, not invalid credentials | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | #03 login and #04 Student profile call chain | Trace SH-02 API #04 caller | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts` | Login service regression cases | Verify SH-02 #04 request sequencing | `READ` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.ts` | #15 404 branch and CTA gating | Fix ambiguous enrollment/identity branch | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.spec.ts` | #15 enrollment branch regression cases | Verify no false enrollment/checkout CTA | `VERIFIED_POST_FIX` |
| `apps/study-client/src/app/features/student/ST04/pages/st04-page.html` | ST-04 CTA and error states | Review screen behavior and visible states | `READ` |
| `apps/study-client/src/app/features/student/ST04/data-access/st04-enrollment.service.ts` | #15 response mapping | Trace 404 and identity errors to page state | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST13/pages/st13-page.ts` | Quiz load/start state | Trace client calls and gates | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST13/pages/st13-page.spec.ts` | Quiz load/start regression cases | Verify server gating and UI behavior | `READ` |
| `apps/study-client/src/app/features/student/ST13/pages/st13-page.html` | ST-13 quiz start states | Review screen behavior and visible states | `READ` |
| `apps/study-client/src/app/features/student/ST13/pages/st13-page.css` | ST-13 page layout and responsive styles | Check that fixes do not cause a visual/layout regression | `READ` |
| `apps/study-client/src/app/features/student/ST13/data-access/st13-quiz.service.ts` | API #28/#29 client request mapping | Trace quiz detail/start calls | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST13/data-access/st13-quiz.service.spec.ts` | API #28/#29 client service tests | Verify request mapping and error handling | `SEARCHED` |
| `apps/study-client/src/app/features/student/ST17/pages/st17-page.ts` | Assignment route/request and result mapping | Trace int64 IDs through the screen | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST17/pages/st17-page.spec.ts` | Assignment ID response regression cases | Verify supported int64 identifier handling | `VERIFIED_POST_FIX` |
| `apps/study-client/src/app/features/student/ST17/pages/st17-page.html` | ST-17 assignment detail states | Review screen behavior and visible states | `READ_POST_FIX` |
| `apps/study-client/src/app/features/student/ST17/pages/st17-page.css` | ST-17 local layout and visible states | Re-review screen styling after API ID fix | `READ_POST_FIX` |
| `apps/study-client/src/app/features/student/ST17/data-access/st17-assignment.service.ts` | API #33 client request mapping | Trace assignment ID response | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/shared/models/student-api.models.ts` | int64 parser and Assignment/CourseProgress DTOs | Update client wire types only from an explicit task decision | `UPDATED_POST_FIX` |
| `apps/study-client/src/app/features/student/shared/models/student-course-progress.guard.ts` | API #37 response/ID validation | Trace progress response validation | `UPDATED_POST_FIX` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.ts` | Progress load/display state | Trace #37 to UI | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.spec.ts` | Progress DTO/aggregate regression cases | Verify API #37 UI output | `VERIFIED_POST_FIX` |
| `apps/study-client/src/app/features/student/ST21/pages/st21-page.html` | ST-21 progress metrics and states | Review screen behavior and visible states | `READ_POST_FIX` |
| `apps/study-client/src/app/features/student/shared/ui/student-api-page.css` | Shared Student API screen cards/grid/controls | Re-review changed ST-21 category cards and ST-17 retry styling | `READ_POST_FIX` |
| `apps/study-client/src/app/features/student/ST21/data-access/st21-course-progress.service.ts` | #37 request/wire type | Trace API #37 request and response mapping | `READ` |
| `apps/study-client/src/app/features/student/ST21/data-access/st21-course-progress.service.spec.ts` | API #37 service tests | Verify wire DTO and course ID handling | `VERIFIED_POST_FIX` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.ts` | Course selection and discussion submission | Trace #20/#40 consumers | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.spec.ts` | #20/#40 UI regression cases | Verify course selection and text submission states | `VERIFIED_POST_FIX` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.html` | ST-24 course selection and editor states | Review screen behavior and visible states | `READ_POST_FIX` |
| `apps/study-client/src/app/features/student/ST24/pages/st24-page.css` | ST-24 form layout and editor styling | Re-review the text editor after content type alignment | `READ_POST_FIX` |
| `apps/study-client/src/app/features/student/ST24/data-access/st24-create-discussion.service.ts` | #20 course list and #40 create payload | Trace client contract assumptions | `READ_PARTIAL` |
| `apps/study-client/src/app/features/student/ST24/data-access/st24-create-discussion.service.spec.ts` | API #20/#40 service tests | Verify course DTO and text content request | `VERIFIED_POST_FIX` |
| `apps/study-client/package.json` | Local frontend test scripts and package manager | Select the documented focused spec command | `PLANNED` |
| `apps/study-server/pyproject.toml` | Local pytest configuration and test dependencies | Select the focused API regression command | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Inventory Study Web review reports | Enumerate reports and classify every confirmed bug row | 75 report files; all 55 confirmed finding rows are annotated fixed, with no confirmed row left pending |
| Fix SH-02 ambiguous #04/401 handling | Prevent refresh/retry/session deletion when #04 returns ambiguous 401 | Regression spec confirms no refresh or session clearing for this response |
| Review SH-02 after fix | Re-review SH-02 route/page/state against DD and source | Updated report row links to current source/spec and states post-fix result |
| Fix ST-04 API #15 identity/enrollment distinction | Prevent an identity failure from opening enrollment or checkout CTAs | Server/client regression cases distinguish identity failure from no enrollment |
| Review ST-04 after fix | Re-review ST-04 route/events/CTA state against DD and source | Updated report row links to current source/spec and states post-fix result |
| Enforce ST-13 quiz eligibility in APIs #28/#29 | Apply the selected server-side enrollment/quiz-open gate before read or attempt creation | API tests cover allowed and denied cases; no unauthorized quiz payload or attempt write occurs |
| Review ST-13 after fix | Re-review quiz route, detail and attempt flow against DD/source | Updated report row links to current source/spec and states post-fix result |
| Preserve API #33 int64 assignment IDs | Change the client/server JSON representation so valid 64-bit IDs remain exact | Contract, server response, client parser and boundary tests agree on decimal-string IDs |
| Review ST-17 after fix | Re-review assignment detail route and ID mapping | Updated report row links to current source/spec and states post-fix result |
| Align API #37 course-progress DTO | Make catalog, server and client use one documented progress response shape | Contract/model/client guard/test shapes match |
| Aggregate lesson, quiz and assignment progress | Implement a documented aggregate from current source-backed rows | Server tests prove each category contributes according to the recorded formula |
| Preserve API #37 int64 course IDs | Use exact decimal-string course IDs across the API #37 response | Server/client boundary tests cover values above `Number.MAX_SAFE_INTEGER` |
| Review ST-21 after fix | Re-review course progress state, values and ID handling | Updated report rows link to current source/spec and state post-fix result |
| Align API #20 course-list DTO | Make canonical contract match the source-backed course-list response | Catalog, API DD, client and server tests agree on course-list shape |
| Align API #40 discussion content type | Define and use text content for discussion creation | Catalog, API DD, client/server model and tests use a string body |
| Review ST-24 after fix | Re-review course selection and discussion text flow | Updated report rows link to current source/spec and state post-fix result |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: fix
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-05/fix-ad01-review-findings.md`
    - carry_forward: AD-01/API #101 source and DD notes were corrected; KPI/date policy remains `DERIVED` and production runtime remains unverified.
  - path: `.agents/worklog/2026-12-05/fix-study-review-bugs.md`
    - carry_forward: current task worklog, not a prior task; available from task context.
  - path: `.agents/worklog/2026-12-05/fix-study-review-findings.md`
    - carry_forward: prior broad Study Web pass reports 55 confirmed finding rows, 46 annotated fixed and 9 left pending contract decisions; post-fix audit reports 0 unannotated rows. This is historical evidence; re-read current reports and source before relying on it.
- shortage: `none` (18 matching fix worklogs available; selector returned three including current task log)

## EXPECTED_BEHAVIOR

- Requirement: Read all current Study Web review findings, fix every described bug, note each fixed bug in its review record, and review each affected screen immediately after its fix. User authorizes reasonable inferences for unresolved items; decisions must be written into the affected DD/catalog before source behavior is changed.
- Canonical contract/approved DD: Review reports identify the findings; registered Study Web and Study Server workflows, current source/schema/tests, AC-16/AC-18, and documented task decisions govern fixes.

## TASK_DECISIONS

- API #04 returns one undifferentiated 401 contract; SH-02 therefore must preserve the local session and must not refresh/replay on that ambiguous response. The report/DD explicitly says not to clear or refresh without a reason discriminator.
- API #15 will return the shared Student guard's existing 401/403 for authentication or role failures; 404 stays reserved for a missing course or missing enrollment, separating identity failure from the ST-04 enrollment CTA branch.
- AC-16 only says the Student is allowed to take the quiz and the quiz is open. Under the user's authorization to make reasonable implementation decisions, map those gates to an `ACTIVE` enrollment for the authenticated Student's quiz course and quiz status `PUBLISHED`, using the existing checked-in status values. API #28 and #29 both enforce this predicate; #29 rechecks it before inserting an attempt. Missing, unpublished or ineligible quizzes return the existing 404 to avoid exposing quiz existence, with no question/choice reads or attempt write. This is a DERIVED, task-local rule, not product-owner approval; attempt limits, expiry and additional quiz statuses remain unresolved.
- API #33 response `id` and `course_id`, and API #37 response `course_id`, will be decimal strings on the JSON wire. DB and path/query values remain signed int64 integers. This preserves exact IDs in JavaScript without changing database keys.
- API #37 will count every PUBLISHED lesson and quiz plus every assignment in an actively enrolled course once. A lesson is complete when owned `lesson_progress.status = 'COMPLETED'` or `completed_at` is non-NULL; a quiz is complete when the Student has any attempt with status `GRADED`; an assignment is complete when the Student has any submission with status `SUBMITTED`. Each activity has equal weight; `progress_percent = floor(completed_resources * 100 / eligible_resources)`, or zero when the denominator is zero. `has_content` is true when any of those three activity totals is nonzero. This is task-local DERIVED behavior and avoids picking latest/best attempt or submission.
- API #20's current `CourseSummaryPage` is the canonical course-list DTO for its existing route/client consumer; the catalog/API DD will describe the source-backed fields and pagination.
- API #40 `content` is a required text string, matching the ST-24 editor, current client/server models, `Discussion.content:string` and the checked-in `TEXT` column. It will no longer be described as an integer.
- These are task-level contract resolutions authorized by the user. They do not assert live database schema or deployment status.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Inventory Study Web review reports | `new → 0%` | Added a verifiable leaf operation before opening review contents. |
| Inventory Study Web review reports | `0% → 100%` | Enumerated 75 report files, read the summary, counted 46 fixed and 9 pending confirmed findings, and captured all 9 remaining rows with their exact screen/API references. |
| Fix SH-02 ambiguous #04/401 handling | `new → 0%` | Added as a leaf fix target from SH-02-EV-11. |
| Fix SH-02 ambiguous #04/401 handling | `0% → 100%` | Focused client regression specs passed (2 files/7 tests): API #04 401 performs no refresh/replay, session remains, and no forbidden navigation occurs; the login flow also retains the session. |
| Fix SH-02 ambiguous #04/401 handling | `100% → 80%` | Added a distinct `STUDENT_PROFILE_UNVERIFIED` message so SH-02 does not mislabel the post-login #04/401 as bad login credentials; rerun focused specs before re-review. |
| Fix SH-02 ambiguous #04/401 handling | `80% → 100%` | Updated API wrapper, login error mapping, visible SH-02 feedback and DD; focused client tests passed (3 files/10 tests). |
| Review SH-02 after fix | `new → 0%` | Added as a separate leaf review target from the user requirement. |
| Review SH-02 after fix | `0% → 100%` | Rechecked screen route, DD events/state, markers, rendered design, form/error source and focused tests. Updated SH-02 UI/events reports: #04/401 uses marker #3, no refresh/replay/session deletion, 10 focused tests pass; browser runtime remains unverified. |
| Fix ST-04 API #15 identity/enrollment distinction | `new → 0%` | Added as a leaf fix target from ST-04-EV-003. |
| Fix ST-04 API #15 identity/enrollment distinction | `0% → 100%` | Focused server regression suite passed (11 tests): missing/invalid identity remains 401, wrong role remains 403, and both return before course lookup; no-enrollment remains 404. |
| Fix ST-04 API #15 identity/enrollment distinction | `100% → 80%` | Added ST-04 client regressions proving API #15 401/403 shows login-required and does not expose free-enrollment or checkout CTAs; client spec rerun pending. |
| Fix ST-04 API #15 identity/enrollment distinction | `80% → 100%` | Focused ST-04 spec passed 5 tests; auth errors enter login-required and do not expose enrollment/checkout actions; the existing #15 404 free/paid cases still pass. |
| Review ST-04 after fix | `new → 0%` | Added as a separate leaf review target from the user requirement. |
| Review ST-04 after fix | `0% → 100%` | Rechecked route, page/template, 401/403 login-required branch, absence of enrollment/checkout CTAs, API #15 contract and auth tests, screen markers and HTML-derived visual. Updated ST-04 events/UI reports; server suite 11 passed and client page spec 5 passed. Browser/deployed runtime remains unverified. |
| Enforce ST-13 quiz eligibility in APIs #28/#29 | `new → 0%` | Added as a leaf fix target from ST13-EV-01/02 and AC-16. |
| Enforce ST-13 quiz eligibility in APIs #28/#29 | `0% → 70%` | Recorded a user-authorized DERIVED gate in both API open-question docs before source edits; #28 query now requires PUBLISHED quiz plus caller's ACTIVE course enrollment, #29 repeats the gate in its lookup and gated INSERT, and regression assertions were added. Focused test runs remain. |
| Enforce ST-13 quiz eligibility in APIs #28/#29 | `70% → 100%` | Focused #28/#29 server regression suites passed: 23 tests. Tests cover the exact SQL gate, no question/choice reads for an ineligible #28 lookup, no attempt flow for ineligible #29 lookup, and a no-row gated INSERT returning 404 without commit. |
| Review ST-13 after fix | `new → 0%` | Added as a separate leaf review target from the user requirement. |
| Review ST-13 after fix | `0% → 100%` | Rechecked route/page/template/service/spec and compared the clean/numbered Stitch screenshots with the current ST-13 template and DD. One title and one question-count metric remain; no duplicate returned. Recorded the unsupported design-only omissions as unconfirmed and updated the event/UI reports and ST-13 DD. Browser runtime remains unverified. |
| Preserve API #33 int64 assignment IDs | `new → 0%` | Added as a leaf fix target from ST17-EV-02. |
| Preserve API #33 int64 assignment IDs | `0% → 100%` | Server response and client DTO/parser now serialize and retain `id`/`course_id` as decimal strings; API boundary tests cover values above `Number.MAX_SAFE_INTEGER` through int64 max. |
| Review ST-17 after fix | `new → 0%` | Added as a separate leaf review target from the user requirement. |
| Review ST-17 after fix | `0% → 100%` | Rechecked route, page/template, API #33 mapping, DD, spec and screen design. The 44px retry and single shell `<main>` remain correct; ID serialization has no visual effect. Updated ST-17 UI/events reports. Static review passed; browser/deployed runtime remains unverified. |
| Align API #37 course-progress DTO | `new → 0%` | Added as a leaf contract/source target from ST21-EV-03/04. |
| Align API #37 course-progress DTO | `0% → 100%` | Catalog, API DD, server `CourseProgress`, client model/guard and screen use the same category-count response; a client response guard rejects invalid counts and mismatched route ID. Focused server/client tests passed. |
| Aggregate lesson, quiz and assignment progress | `new → 0%` | Added as a separate leaf behavior target from ST21-EV-05/AC-18. |
| Aggregate lesson, quiz and assignment progress | `0% → 100%` | Query counts each eligible lesson/quiz/assignment once, uses completed lesson / graded quiz / submitted assignment predicates, returns overall equal-item floor percentage and empty-content zero response. API #37 regression tests passed. |
| Preserve API #37 int64 course IDs | `new → 0%` | Added as a separate leaf wire-format target from ST21-EV-02/03/04. |
| Preserve API #37 int64 course IDs | `0% → 100%` | API #37 serializes `course_id` as a decimal string, with server/client boundary coverage above `Number.MAX_SAFE_INTEGER`. |
| Review ST-21 after fix | `new → 0%` | Added as a separate leaf review target from the user requirement. |
| Review ST-21 after fix | `0% → 100%` | Rechecked route, response guard, template, responsive category grid, DD and design evidence; updated ST-21 UI/events reports. No new UI issue was found; runtime remains unverified. |
| Align API #20 course-list DTO | `new → 0%` | Added as a leaf contract/source target from ST24-EV-02. |
| Align API #20 course-list DTO | `0% → 100%` | Catalog and API #20 response DD now use `ApiEnvelope<Page<CourseSummary>>`, matching current server `items`/`pagination` and ST-24 client projection. API #20 tests are absent; ST-24 focused client page/service specs passed. |
| Align API #40 discussion content type | `new → 0%` | Added as a leaf contract/source target from ST24-EV-09. |
| Align API #40 discussion content type | `0% → 100%` | Catalog and current API DD now define `content:string`, aligned with client/server models, reusable Discussion schema and DDL `TEXT`; focused ST-24 page/service specs passed. |
| Review ST-24 after fix | `new → 0%` | Added as a separate leaf review target from the user requirement. |
| Review ST-24 after fix | `0% → 100%` | Rechecked course selector, text editor, API #20/#40 services, route, DD and design evidence; updated ST-24 UI/events reports. No visual regression was found; runtime remains unverified. |

Completed targets 3–17 were removed from `.agents/target.md` after their evidence was recorded here; only unrelated active targets remain in the tracker.

## PROCESS_NOTES

- The API #20/#37/#40 `PLAN_RESULT.md` and `VERIFICATION_REPORT.md` files were searched before their exact paths were appended to `READ_PLAN`; they are now recorded as `READ_BEFORE_DECLARATION`. No content from undeclared paths was used for implementation decisions.
- A later path probe mistakenly targeted `app/modules/student/api_15_courses_enrollment_status` and `app/modules/student/{20_users_me_courses,37_users_me_progress_course}`. Those locations do not exist; the shell returned path errors and no file contents were read. The correct API #15 guest module and API #20/#37 `api_*` module paths were already in `READ_PLAN` and were then used.
- During the ST-13 screen review, an initial stylesheet probe used the nonexistent `st13-page.scss`; it returned a path error without reading content. The planned ST13 directory inventory showed the real `st13-page.css`; that exact path was added to `READ_PLAN` before its content was opened.

## CURRENT_BEHAVIOR

- Source/config: 75 review files exist. 53 report table rows retain the original `BUG ĐÃ XÁC NHẬN` label and all carry `ĐÃ FIX`; the SH-02 and ST-04 event rows were rewritten directly as `BUG ĐÃ FIX`, making 55 fixed confirmed findings in total and 0 confirmed findings pending. Remaining `CHƯA ĐỦ BẰNG CHỨNG` notes are unresolved product/contract questions rather than confirmed bugs. Local source and routes wire the affected Study APIs; deployment/live DB behavior remains unverified.
- Current source after completed fixes: API #04 preserves the local session and skips refresh/replay on ambiguous 401, with distinct profile-unverified feedback; API #15 preserves 401/403 identity errors and reserves 404 for course/enrollment absence, and ST-04 exposes no enrollment/checkout CTA on auth errors. API #28/#29 check the authenticated Student's ACTIVE enrollment and PUBLISHED quiz before reading quiz details or writing an attempt. API #33 emits decimal-string `id`/`course_id`; API #37 returns decimal-string `course_id` plus lesson/quiz/assignment counts, equal-item floor percentage and the empty-content shape. API #20 DTO and API #40 text content are aligned across catalog, source consumer and API documentation. SH-02, ST-04, ST-13, ST-17, ST-21 and ST-24 have post-fix screen reviews recorded in their UI reports.
- Runnable tests: focused SH-02 client specs passed (3 files/10 tests); API #15 server suite passed (11); ST-04 page spec passed (5); API #28/#29 server suites passed (23); API #33/#37 server suites passed (25); and the ST-17/ST-21/ST-24 focused client run passed (5 spec files/9 tests). No API #20/#40 focused server test package exists. No browser/deployed runtime was verified.
- Runtime wiring: local Angular routes and Study Server router register the affected endpoints/screens. Local route/source wiring does not verify browser behavior, live database schema or deployment.
- Baseline context validation: `node scripts/validate-agent-context.mjs` returned `AGENT_CONTEXT_INVALID` before implementation. It reports existing missing DB Admin context/source paths, orphaned `create_dd_screen` skill resources, and stale context inventory. These are unrelated to the requested Study screens; capture final validator output and compare without broad out-of-scope repair.

## SOURCE_TRACE

## TASK_LOCAL_RESOLUTIONS

The following choices are DERIVED for this user-authorized fix task because the review reports identify confirmed source/contract bugs while the DDs are still Draft. Owner approval and live schema are not implied.

- **API #33 / #37 int64 wire IDs:** serialize response IDs as base-10 decimal JSON strings while retaining integer path/query/database handling. JavaScript `number` cannot represent the full int64 range; the client already parses decimal strings exactly. Do not change ID values or add a new validation rule.
- **API #37 progress DTO and aggregate:** return `CourseProgress` with per-category completed/total counts for lessons, quizzes and assignments, `progress_percent`, `has_content`, and decimal-string `course_id`. Include PUBLISHED lessons/quizzes; the checked-in assignment candidate has no publication status, so count its rows. A lesson completes when an owned progress row is `COMPLETED` or has `completed_at`; a quiz completes when any owned attempt is `GRADED`; an assignment completes when any owned submission is `SUBMITTED`. Count each resource once via existence, regardless of repeated attempts/submissions. Overall percent is floor(completed resources × 100 / all eligible resources); `has_content` is true iff the denominator is nonzero. Keep ACTIVE enrollment and existing 404 for absent course/ineligible Student; an enrolled course with no eligible content returns 200 with zero counts.
- **API #20 DTO:** use `ApiEnvelope<Page<CourseSummary>>`, which is now in the API catalog and matches the current #20 server projection and ST-24 consumer under AC-13. Preserve other open query/pagination semantics not required by this finding.
- **API #40 content:** use `content:string` for submitted text, matching the reusable Discussion schema, current client/server source and checked-in `discussions.content TEXT`; do not convert text into an integer. Preserve unrelated API #40 open questions.

Detailed route/source/API/test traces are recorded alongside each implementation and post-fix review below. API #15 returns the shared auth result from `resolve_student_user_id`; ST-04 maps 401/403 to `login-required` and reaches price branches only on #15 404. API #28 filters quiz detail by `PUBLISHED` status and the JWT Student's `ACTIVE` enrollment before question/choice reads; API #29 applies the same lookup gate and repeats it within `INSERT ... SELECT` before attempt write. API #33 and #37 emit exact decimal-string IDs; API #37 aggregates eligible published lessons/quizzes and assignment rows once, with owned completion predicates. API #20's current response is `CourseSummaryPage`; API #40's current request field is `str`.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #20/#37/#40 historical DD excerpts | Current Study router and source wire these modules; updated DD tops identify old `UNWIRED`/`NOT_FOUND` excerpts as historical | `DISCREPANCY` (documented) | Keep current source status distinct from deployment/live DB verification. |
| Context validator baseline is invalid | Pre-change `node scripts/validate-agent-context.mjs` output identifies unrelated DB Admin missing paths and orphan skill resources | `BASELINE_INVALID` | Compare final result; avoid unrelated global context cleanup. |
| | | | |

## CHANGES

- Files changed: worklog/target, Study context indexes, API catalog and endpoint inventory, affected server APIs #15/#28/#29/#33/#37, API #20/#33/#37/#40 DDs, affected client screens/services/models/specs, ST-04/ST-13/ST-17/ST-21/ST-24 screen DDs, and review summary/findings for SH-02, ST-04, ST-13, ST-17, ST-21 and ST-24. Exact paths are in `git status --short` at handoff.
- Contract updates: API #15 now declares Student Bearer auth and distinct 401/403 identity errors; API #20 declares a `Page<CourseSummary>` response; API #33 and #37 document decimal-string JSON IDs; API #37 declares `CourseProgress`; API #40 declares `content:string`.
- SH-02 source now skips refresh/replay and preserves local Student session for API #04 401; login flow reports a distinct profile-unverified state and preserves the session. Focused specs passed (3 files/10 tests).
- API #15 source now returns shared 401/403 responses without converting them to 404; server regression spec passed. ST-04 client regression spec passed 5 tests, including both auth statuses and no CTA behavior.
- API #28/#29 source now filters on `quizzes.status='PUBLISHED'` and an `ACTIVE` enrollment for the authenticated Student/course; API #29 repeats this predicate in an `INSERT ... SELECT`, returning 404 and rolling back without commit if eligibility closes before insert. Focused #28/#29 server tests pass (23); product-owner approval, live schema and deployment remain unverified.
- ST-13 post-fix screen review completed against the route, page/template, service/spec, DD, clean/numbered Stitch evidence and marker map. One quiz title and one question-count display remain; no visual regression is identified. Mockup-only sections still absent from the current template are unconfirmed findings because their data/policy/handoffs are not backed by the reviewed APIs. Browser rendering remains unverified. The event report marks the eligibility bug fixed; UI report records the re-review.
- ST-04 screen post-fix review completed: route and card template show login-required on 401/403 with no free/paid CTA; 404 after the successful #08 course check still follows the existing free/paid branch. Original screenshot is blank; derived prototype render was reviewed. No visual/layout regression was found; browser/deployed runtime remains unverified. `events.md` marks the event bug fixed and `UI.md` records the review.
- SH-02 post-fix review completed: the error appears in the existing accessible alert region (marker #3); the fix does not alter the form layout or other controls. Design source `screen.png` is blank and `screen_rendered.png` is derived from design HTML, so pixel and browser runtime comparison remain unverified.
- ST-17 post-fix review completed: route/template/API #33 mapping/client guard/spec and design evidence were checked. The ID representation change is not visible in the screen; retry remains 44px and the template has no nested main landmark. Browser runtime remains unverified.
- ST-21 post-fix review completed: screen now presents overall and three category counts; desktop uses three columns and narrow screens collapse to one. Empty design asset limits pixel comparison; no additional UI issue was found.
- ST-24 post-fix review completed: course selection and content textarea still match the design; #40 sends text directly. Static controls shown only in the prototype remain outside the wired form. No visual change was needed for contract fixes; browser runtime remains unverified.
- CONTEXT_UPDATES: API #15/ST-04 context records Student Bearer and 401/403 versus 404 semantics; API #28/#29 and ST-13 context record local eligibility gates and DERIVED status; API #33/#37 string ID, API #37 aggregate, API #20 Page<CourseSummary> and API #40 string content are reflected in their DD/catalog and Study indexes.
- Assumptions: Review records under `apps/study-client/docs/reviews/` define all user-authorized bugs in scope.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm test -- --include=src/app/core/http/student-api.service.spec.ts --include=src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts` | 2 spec files / 7 tests passed | `PASS` |
| `npm test -- --include=src/app/core/http/student-api.service.spec.ts --include=src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts --include=src/app/features/shared/SH02/pages/sh02-page.spec.ts` | 3 spec files / 10 tests passed after adding distinct profile-unverified UI feedback | `PASS` |
| Static SH-02 post-fix screen review | Route, DD, source, markers, rendered design and reports checked; existing alert area is used without layout/control changes | `PASS; browser runtime NOT VERIFIED` |
| `uv run pytest -q tests/modules/guest/api_15_courses_enrollment_status/test_enrollment_status.py` | 10 passed; one existing course-id validation case failed because the edit removed the still-used `error_response` import | `FAIL — fix immediately and rerun` |
| `uv run pytest -q tests/modules/guest/api_15_courses_enrollment_status/test_enrollment_status.py` | 11 passed (one Starlette/httpx deprecation warning) after restoring the validator import | `PASS` |
| `npm test -- --include=src/app/features/student/ST04/pages/st04-page.spec.ts` | 1 spec file / 5 tests passed; includes 401/403 login-required state and existing 404 free/paid paths | `PASS` |
| Static ST-04 post-fix screen review | Route, page/template, API contract, DD, clean/numbered and derived screen assets reviewed; auth state has no enrollment/checkout CTA and layout is unchanged | `PASS; browser/deployed runtime NOT VERIFIED` |
| `uv run pytest -q tests/modules/student/api_28_quizzes_detail/test_quizzes_detail.py tests/modules/student/api_29_quizzes_attempts/test_quizzes_attempts.py` | 22 passed; one new no-write regression failed because `JSONResponse` has no `.json()` helper. The assertion was changed to parse its body; rerun pending. | `FAIL — fix and rerun` |
| `uv run pytest -q tests/modules/student/api_28_quizzes_detail/test_quizzes_detail.py tests/modules/student/api_29_quizzes_attempts/test_quizzes_attempts.py` | 23 passed after the regression assertion parsed `JSONResponse.body`; one existing Starlette/httpx deprecation warning | `PASS` |
| Static ST-13 post-fix screen review | Rechecked current route, page/template, service, spec and CSS; compared against clean/numbered Stitch screenshot and screen DD. Single title/count display remains; additional mockup-only content stays unconfirmed. | `PASS; browser/live runtime NOT VERIFIED` |
| `uv run pytest -q tests/modules/student/api_33_assignments_detail/test_assignments_detail.py tests/modules/student/api_37_users_me_progress_course/test_course_progress.py` | 25 passed; one existing Starlette/httpx deprecation warning | `PASS` |
| `npm test -- --include=src/app/features/student/ST17/pages/st17-page.spec.ts --include=src/app/features/student/ST21/pages/st21-page.spec.ts --include=src/app/features/student/ST21/data-access/st21-progress.service.spec.ts --include=src/app/features/student/ST24/pages/st24-page.spec.ts --include=src/app/features/student/ST24/data-access/st24-create-discussion.service.spec.ts` | 5 spec files / 9 tests passed after updating ST-21 empty-content copy assertion | `PASS` |
| Static ST-17/ST-21/ST-24 post-fix screen review | Rechecked source templates/styles, routes, DDs and screen evidence; UI review reports now record the result | `PASS; browser/live runtime NOT VERIFIED` |
| Review report annotation reconciliation | Counted table rows retaining `BUG ĐÃ XÁC NHẬN` and confirmed all have `ĐÃ FIX`; confirmed SH-02 and ST-04 rows were rewritten as `BUG ĐÃ FIX` | `PASS; 55 confirmed findings fixed, 0 pending` |
| `git diff --check` | Could not run because Git reports empty object `.git/objects/f4/9ab40a4788e6bd1caeb0a9d531851ad805d56e` | `BLOCKED BY CORRUPT GIT OBJECT` |
| Changed-file whitespace scan | Scanned 102 changed text files after Git diff failed; no trailing whitespace was found | `PASS` |
| `node scripts/validate-agent-context.mjs` | Still exits `AGENT_CONTEXT_INVALID`: missing DB Admin context/source, orphan `create_dd_screen` resources, and stale context inventory; source-drift evaluation also fails on the empty Git object. Completed targets were removed, and no target-progress errors remain. | `FAIL — repository context validation baseline/metadata issue; no Study task target error` |

## HANDOFF

- Completion: 55/55 confirmed review findings are marked fixed, and post-fix reviews are recorded for every affected screen. No confirmed bug remains pending.
- Residual limits: API #37 aggregation/eligibility rules are task-local DERIVED pending owner confirmation; the older AC-19 API #40 int64 diagram remains inconsistent with current text source; API #20/#40 have no focused server test packages; live DB and deployed/browser runtime were not verified. Findings explicitly marked `CHƯA ĐỦ BẰNG CHỨNG` remain open only as unconfirmed contract/product questions.
- Next owner/action: None for the authorized confirmed bug-fix scope.
- Repository checks: `git diff --check` is blocked by the empty Git object recorded above; a scan of 102 changed text files found no trailing whitespace. The context validator remains invalid on repository-wide DB Admin omissions, orphan skill resources and stale context inventory, and cannot evaluate Study Web source drift because of the same object. It reports no target-progress errors after completed rows were removed.

## COMPLETION_AUDIT

- Re-read current target and task summary; completed task targets are absent from `.agents/target.md` and all 55 confirmed report rows remain marked fixed.
- Counted current report rows: 53 retain the original confirmed label and all 53 include a fix annotation; two additional event rows are rewritten directly as fixed, for 55/55 confirmed findings with 0 pending.
- Rechecked post-fix screen sections for SH-02, ST-04, ST-13, ST-17, ST-21 and ST-24. The earlier 46 finding fixes already have post-fix evidence in their reports and first-pass worklog.
- Rechecked current API source for the #28/#29 quiz gates, #33 decimal-string IDs, #37 category aggregation/string ID, #20 course-page response and #40 string body. Focused tests recorded after those source edits passed (59 server tests and 24 client tests); no source changes followed those runs.
- The first-pass log `.agents/worklog/2026-12-05/fix-study-review-findings.md` originally described nine findings as contract-blocked; it now has a follow-up completion section and `COMPLETE` status. The current code, reports, test records and target tracker agree that no confirmed finding remains pending.
- Current source changes were already covered by the recorded focused suites (59 server tests and 24 client tests); source/test files have not changed since those runs. The broader first pass recorded 25 client specs/105 tests and a production build.
