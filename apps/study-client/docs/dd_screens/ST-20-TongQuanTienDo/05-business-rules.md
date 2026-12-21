# ST-20 — Business Rules

## Current-source reconciliation — 2026-12-15

Study Web now contains ST-20 routes, Learning Workspace chrome, API #21
aggregate loading, API #20 ACTIVE-course name lookup, and API #38 award
loading. The implementation keeps server fields as the source of displayed
progress, does not calculate an overall KPI, preserves valid rows, and exposes
source-specific failure/retry states. Focused client tests and API #21 server
tests have passed; browser/live API/database/deployed runtime remain unverified.

The DD remains BLOCKED on contract decisions. The client API catalog still
declares API #21 as `ApiEnvelope<UserProfile>`, in conflict with the current
server aggregate branch. Query grammar, aggregate scope/semantics, award policy,
and the AC-18 orchestration discrepancy remain OPEN. The source excerpts below
record those unresolved decisions; source implementation does not approve them.

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `ST-20-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Tổng số bài học, tiến độ theo course và achievements thực tế.
- Gate/status: **DD BLOCKED; SOURCE PRESENT; RUNTIME NOT VERIFIED:** #21 client catalog còn `UserProfile` trong khi server source có aggregate response; query/aggregate semantics chưa chốt; #38 award policy, filter, pagination/order/empty semantics chưa chốt; inventory độc lập #21/#38 mâu thuẫn AC-18 tuần tự #21→#37→#38; Student route/client source và server handlers hiện có nhưng browser/live API/DB chưa xác minh; PNG gốc trống phần body, HTML chỉ có static empty state; loaded dashboard chưa có nguồn thiết kế xác nhận; HTML prototype tải remote Tailwind/Plus Jakarta Sans, dùng 1440px và trộn primary token lệch Study Web guide
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

### Trích từ DD nguồn: F. Tiêu chí nghiệm thu và blockers

### F.1. Checklist

- [x] 16 nhóm element đang nhìn thấy trên HTML-derived screenshot được đánh số, có mapping một-một trong DD và marker JSON.
- [x] PNG gốc và HTML gốc được giữ nguyên; ảnh render bổ sung ghi rõ provenance và giới hạn static-only.
- [x] Expected inventory, AC-18/API design và current source được tách riêng; conflict inventory vs AC-18 được ghi rõ.
- [x] API #21/#38 method/path/auth/query/body/response/success/errors được ghi theo catalog và source; trạng thái catalog/DD được phân biệt với source implementation.
- [x] 11 event có trigger, input, processing, output và ngoại lệ; không tạo API/schema/metric/award rule chưa được xác nhận.
- [x] Mỗi event ghi element/lifecycle kích hoạt và loại event; CTA #9 được mô tả theo đúng semantic anchor link của HTML.
- [x] State matrix, điều hướng ST-08/ST-21/ST-22 và session/access constraints được ghi.
- [ ] API #21 có query grammar, progress DTO, aggregate formula/scope/denominator/rounding, user binding và empty semantics được duyệt.
- [ ] API #38 có award criteria, response projection, course filter, pagination/order và empty policy được duyệt.
- [ ] Inventory/API orchestration được reconciled với AC-18 sequencing qua #37.
- [x] Study Web route và client API calls có trong source; browser/live API/DB/deployment runtime vẫn chưa được xác minh.
- [x] Source UI cho progress/achievements và partial/empty/error states đã được triển khai; browser visual acceptance chưa được xác minh.
- [ ] Prototype/loaded-state visual được đối chiếu và thống nhất với Study Web design target.

### F.2. Blockers

1. API #21 route/module/query/test source exists and its current aggregate branch returns course progress; client catalog still declares `UserProfile`. Query selector syntax, aggregate source/formula/scope, merge key, owner binding and no-enrollment/no-progress semantics remain unresolved in the canonical contract.
2. API #38 is called and guarded by the current Student client source. Award policy/registry, projection, course filter/access, pagination/order, duplicate/empty semantics remain unresolved in the canonical contract.
3. Inventory yêu cầu #21/#38 độc lập; AC-18 diagram mô tả #21 → tổng hợp → #37 → tổng hợp → #38 → render. Thứ tự orchestration/partial timing chưa được reconcile.
4. Original PNG thiếu toàn bộ main content và HTML chỉ có static empty state; loaded-state UI exists in Study Web source, but visual acceptance against the design assets remains open.
5. Study Web ST-20/ST-21/ST-22 route and data handoff source are present; browser/runtime navigation and live service behavior have not been verified.
6. Candidate DDL `lesson_progress` không xác nhận live schema và không có achievements table; không đủ căn cứ để tính progress hoặc awards.
7. Prototype HTML tải remote CDN/font, dùng layout 1440px và trộn primary token khác intended Study Web design target; loaded-state design chưa được duyệt.

**Kết luận:** DD BLOCKED vì còn quyết định nghiệp vụ/API cần xác nhận; source implementation hiện có; browser/live API/DB/deployed runtime NOT VERIFIED.

## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
