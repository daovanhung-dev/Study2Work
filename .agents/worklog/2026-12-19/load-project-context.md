---
task_id: "2026-12-19-load-project-context"
date: "2026-12-19"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: []
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Nạp context dự án

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Toàn bộ | Quy tắc bootstrap, scope, worklog và giới hạn context. | `READ` |
| `.agents/context-map.md` | Toàn bộ | Chọn scope theo ownership; yêu cầu không có feature thì dừng ở map overview. | `READ` |
| `.agents/target.md` | Toàn bộ | Nắm tiến độ ở tracker duy nhất và tránh tạo target trùng. | `READ` |
| `.agents/worklog/README.md` | Toàn bộ | Quy ước preflight, read-set và target. | `READ` |
| `.agents/worklog/TEMPLATE.md` | Toàn bộ | Dùng đúng cấu trúc audit log. | `READ` |
| `scripts/select-worklogs.mjs` | Toàn bộ | Xác định cách chọn log cùng loại. | `READ` |
| `node scripts/select-worklogs.mjs --type docs --limit 3` | Kết quả lệnh | Chọn tối đa ba log docs theo router. | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-19/use-case-system-work.md` | Toàn bộ | Log docs mới nhất do selector chọn; xem ngữ cảnh đang mở, giữ nguyên nội dung. | `READ` |
| `.agents/worklog/2026-12-18/clean-study2work-report.md` | Toàn bộ | Log docs tiếp theo do selector chọn; lấy quyết định còn áp dụng. | `READ` |
| `.agents/worklog/2026-12-18/root-readme-production-build-command.md` | Toàn bộ | Log docs thứ ba do selector chọn; lấy ngữ cảnh liên quan. | `READ` |
| `.agents/mobile-work/MAP.md` | Overview và route table | Nắm ownership Mobile mà không mở source. | `READ` |
| `.agents/web-work/MAP.md` | Overview và route table | Nắm ownership Web và các nhánh con mà không chọn nhánh feature. | `READ` |
| `.agents/server-work/MAP.md` | Overview và route table | Nắm ownership Work Server mà không mở source. | `READ` |
| `.agents/server-study/MAP.md` | Overview và route table | Nắm ownership Study Server mà không mở source. | `READ` |
| `.agents/server-ai/MAP.md` | Overview và route table | Nắm ownership AI Server mà không mở source. | `READ` |
| `.agents/db-admin/MAP.md` | Overview và trạng thái | Nắm trạng thái scope DB Admin theo map. | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|

Không có feature hoặc thao tác lá được yêu cầu; không thêm hay cập nhật hàng trong `.agents/target.md`.

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-19/use-case-system-work.md`
    - carry_forward: `Work Mobile truy cập Neon trực tiếp; Work Web gọi Work Server; Sowi đi qua AI Server; DB Admin NOT_FOUND. Hai sơ đồ Use Case và trace matrix đã được ghi nhận, nhưng GUI render/runtime/deployment chưa được xác minh trong log đó.`
  - path: `.agents/worklog/2026-12-18/clean-study2work-report.md`
    - carry_forward: `Báo cáo được làm sạch và render 68 trang theo log; nội dung chính 54 trang. Log ghi rõ tài liệu chưa sẵn sàng nộp vì dữ liệu tổ chức và năm biểu mẫu cá nhân còn trống.`
  - path: `.agents/worklog/2026-12-18/root-readme-production-build-command.md`
    - carry_forward: `Root README trỏ tới package script cho Study; build package không chứng minh service đang chạy và checkout không có recipe image cho Work API/Web.`
- shortage: `none` (3/3 được chọn)

## EXPECTED_BEHAVIOR

- Requirement: bàn giao context tổng quan theo map, không suy đoán feature hay đọc app source khi chưa có dependency cụ thể.
- Canonical contract/approved DD: không áp dụng cho yêu cầu tổng quan này.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|

Không có target cụ thể để cập nhật; `.agents/target.md` được giữ nguyên.

## CURRENT_BEHAVIOR

- Source/config: không đọc app source vì chưa có feature dependency. Root map cho thấy owner là Work Mobile, Study/Work Web, Work/Study/AI Server; DB Admin có trạng thái `NOT_FOUND`.
- Runnable tests: không chạy theo phạm vi context-only.
- Runtime wiring: không xác minh runtime/deployment.
- Map registry: `mobile-work=SOURCE_BACKED`, `web-work=VERIFIED_REACT_EXPRESS_SPLIT`, `server-work=SOURCE_CHANGED`, `server-study=SOURCE_BACKED`, `server-ai=VERIFIED_WITH_UNWIRED_COMPONENTS`, `db-admin=NOT_FOUND`.
- Git lúc bắt đầu: nhánh `develop`, ahead `15` so với `origin/develop`; có ba file untracked ban đầu và được giữ nguyên.

## SOURCE_TRACE

Không áp dụng; không có feature hoặc API boundary được nêu.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Phạm vi source | Yêu cầu không nêu feature; router yêu cầu dừng ở map overview. | `SKIPPED` | Chưa kết luận behavior của app hay runtime. |
| DB Admin | `.agents/db-admin/MAP.md` ghi source app và context pages không có trong checkout. | `NOT_FOUND` | Cần checkout/branch có source trước khi định tuyến feature DB Admin. |

## CHANGES

- Files changed: chỉ worklog nạp context này.
- CONTEXT_UPDATES: không thay đổi map hay context canonical.
- Context pages changed: không có.
- Assumptions: không chọn scope feature khi yêu cầu chỉ là tổng quan.
- Target progress updates and completion evidence: không có.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `git status --short --branch` | Ban đầu có 3 untracked; lần đọc cuối còn nguyên 3 file đó cùng worklog của task này. Nhánh vẫn `develop`, ahead 15. | `VERIFIED` |
| `node scripts/select-worklogs.mjs --type docs --limit 3` | Có 324 log docs; chọn đủ 3 log gần nhất. | `VERIFIED` |
| Review ba worklog selector trả về | Ghi nhận diagram/use-case, report và Study production package context cùng các giới hạn runtime/deployment. | `VERIFIED` |
| Review sáu scope MAP.md | Đã nắm owner, route và registry status; không mở leaf/source. | `VERIFIED` |

## HANDOFF

- Remaining blockers: không có cho handoff tổng quan; source/runtime chưa được đánh giá trong lượt này.
- Next owner/action: khi có feature cụ thể, chọn scope qua `.agents/context-map.md`, cập nhật READ_PLAN rồi nạp leaf/source đúng route.
