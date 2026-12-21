# SH-04 — Handoff xác thực email · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `SH-04` |
| Module | Shared / Auth / System |
| Current source route | `/register/verification` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | SH-04 hoàn thiện 100% theo rubric tĩnh UI/UX/logic/API trong phạm vi API #02 accepted-stub; no actual email or account verification is claimed. Focused tests pass; browser/runtime is not verified. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 |
| Nguồn đối chiếu | [SH-04.md](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/SH-04.md), [SH-04_PLAN.md](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/SH-04_PLAN.md), [SH-04_markers.json](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/SH-04_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Hiển thị trạng thái yêu cầu gửi email; chưa có API xác nhận OTP/link.
- Target in-scope: POST #2 với user_id/email sau đăng ký, chỉ xác nhận accepted (stub), không tuyên bố email đã gửi hoặc đã verify.
- Current source (2026-11-20): SH-03 transfers positive safe-integer `data.id` and non-empty `data.email` through a one-use in-memory service. SH-04 requires a user click, sends `{user_id, email}` to public API #02 with no Bearer token, and accepts only HTTP 202 + `success=true` + `DESIGN_OPERATION_ACCEPTED` + `data.status="accepted"`. The default provider is a stub and does not send email or verify the account.
- Out-of-scope: Gửi email thật, xác minh OTP/link, account activation and browser/deployment runtime verification.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-01 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Hiển thị trạng thái yêu cầu gửi email; chưa có API xác nhận OTP/link. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #02
- Liên kết màn hình dự kiến: [SH-02](../SH-02-DangNhap/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | accepted/stub/no-delivery/error |
| Current source | `apps/study-client/src/app/features/shared/SH03/`, `SH04/`, Shared routes | API #01 registration result → one-use in-memory handoff → explicit #02 request; positive JS safe-integer ID required |
| Browser runtime | Worklog/context Study Web | `NOT VERIFIED` |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Current source flow: a valid #01 response exposes an explicit SH-03 action; it stores `id/email` in memory and navigates to SH-04. SH-04 consumes that handoff once and calls #02 only after a second explicit action; direct entry/reload has no handoff and sends no request.
- Target flow: POST #2 with user_id/email after registration; accepted from the current stub does not prove delivery or verification.

## 7. Reconciliation and implementation evidence — 2026-11-21

- API #02 integration is complete to the approved stub semantics: only HTTP 202 `DESIGN_OPERATION_ACCEPTED` with `data.status="accepted"` shows accepted; errors and unknown provider states remain explicit.
- Focused tests cover no request before a click, accepted response, missing handoff, and safe errors. The UI states that the stub has not sent real email and does not verify the account.
- SH-04 reaches 100% within this source-backed scope under the repository's static UI/UX/logic/API rubric. Delivery, account lifecycle, live API and browser runtime are not verified.
- Priority: P1; Gate/source status: **S**; **BLOCK:** Email provider mới là stub, chưa có confirm endpoint

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.
- 2026-11-20 — SH-03→SH-04 one-use memory handoff and explicit #02 source caller added; updated current-source evidence. Real delivery/account verification remain blocked; tests/build/lint/browser not run.
- 2026-11-17 — SH-04 static information route/page and optional SH-03 link added; API #02, data handoff and verification flow remain blocked/unwired.

## Trạng thái và ranh giới bằng chứng

> Source excerpts below preserve the earlier design review. For the current approved scope, API #02 accepted-stub behavior is complete; real delivery and verification are explicitly out of scope.

> Các trích đoạn DD nguồn và kế hoạch có ngày trước 2026-11-20 bên dưới là snapshot lịch sử. Khi chúng nói route, caller hoặc handoff chưa tồn tại, dùng mục Current source ở đầu file và bảng 1.1 làm hiện trạng. Tài liệu cũ không được coi là bằng chứng kiểm thử của source hiện tại.

# Tài liệu thiết kế chi tiết màn hình — SH-04 Bàn giao xác thực thư điện tử

> **Trạng thái DD:** approved stub-only SH-04 flow complete; real delivery/verification out of scope · **Source implementation:** SOURCE-WIRED · **Browser runtime:** NOT VERIFIED · **Mã màn hình:** SH-04 · **Đường dẫn:** `/register/verification` · **Tác nhân:** Khách · **Quyền gọi API theo inventory:** Công khai · **Loại:** Trang · **Tiêu chí:** AC-01 · **Đợt:** W0 · **Ưu tiên:** P1 · **Tình trạng danh mục màn hình:** `S`.

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: 1. Tổng quan

SH-04 là bước tiếp nhận yêu cầu gửi thư điện tử sau khi Khách đăng ký ở SH-03. Theo danh mục màn hình, màn hình gọi API #02 rồi cho người dùng quay lại SH-02. API hiện tại chỉ xác nhận bộ gửi thư giả lập đã tiếp nhận yêu cầu; nó không gửi thư, không tạo OTP hoặc liên kết và không xác minh địa chỉ thư điện tử. Vì vậy, mọi thông báo phải diễn đạt “đã được bộ thử nghiệm tiếp nhận”, không được nói thư đã được gửi hoặc tài khoản đã xác minh.

Tài liệu phân biệt ba loại căn cứ:

1. `list_screen.md` là thiết kế đích: SH-04, đường dẫn đề xuất, AC-01, API #02, trình tự SH-03 → SH-04 → SH-02 và điều kiện chặn về thư điện tử.
2. Mã nguồn Study Server hiện có khai báo API #02 cùng bộ gửi thư mặc định giả lập. Đây là bằng chứng hành vi mã nguồn, không chứng minh giao diện, dịch vụ gửi thư thật, cơ sở dữ liệu thật hoặc triển khai môi trường chính thức.
3. `screen.png` và `code.html` là tài sản thiết kế. Study Web source now has a static route/page, but it does not implement the expected email handoff; browser rendering, API acceptance and deployment remain unverified.

**Lý do DD BLOCKED:** F01 đặt API #02 sau đăng ký, nhưng catalog chỉ mô tả gửi khi verification được bật và API DD chưa chốt feature gate, component sở hữu dispatch, trigger tự động hay thao tác rõ ràng, hoặc kênh chuyển `data.id`/`data.email` từ SH-03. API contract cũng để mở semantics của `ActionResult.status`/`reason` và miền `user_id:int64` chưa khớp validator. Nhánh kế tiếp SH-02 kiểm tra `status=ACTIVE`, trong khi API #01 bỏ qua `status`, DDL không xác nhận live schema và chưa có endpoint xác nhận email cập nhật trạng thái. Các điểm này ảnh hưởng flow và mapping nên không tự chọn trong DD. Luồng dự kiến và các response hiện có vẫn được ghi đầy đủ dưới đây.

### 1.1. Bằng chứng và tình trạng

| Hạng mục | Phát hiện | Tình trạng |
|---|---|---|
| Mã nguồn Study Web và bộ định tuyến | SH04 page/route plus SH04VerificationService call #02; current SH03→SH04 one-use memory handoff. | SOURCE-WIRED; runtime/deployment not established |
| Đường dẫn trang | `/register/verification` is registered under Shared routes and renders source-backed handoff/API states. | SOURCE-VERIFIED; browser runtime NOT VERIFIED |
| Ảnh mẫu | [Ảnh gốc](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/screen.png), 1600×1280, đang thể hiện nhánh mặc định `accepted`. | CHỈ_LÀ_THIẾT_KẾ |
| HTML mẫu | [HTML gốc](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/code.html), gồm các nút đổi trạng thái cục bộ và nút sao chép lệnh. Không có `fetch` hay lời gọi API. | CHỈ_LÀ_THIẾT_KẾ |
| API #02 | `POST /api/v1/auth/verify-email/send` có route/model/validator/view/provider/test. Public, không mở DB; validator yêu cầu raw JSON integer, chuẩn hóa email; view map `status` và `reason` tùy chọn. Catalog yêu cầu `user_id:int64`, nhưng source không kiểm tra miền int64. | SOURCE-BACKED LOCALLY; CONTRACT DISCREPANCY |
| Bộ gửi thư mặc định | Bỏ qua `user_id`, `email`, `trace_id`; trả `status="accepted"` không kèm `reason`; không gửi thư, không xếp hàng và không tạo token. Các provider khác có thể trả status/reason tùy ý theo interface hiện tại; enum/semantics chưa được duyệt. | STUB SOURCE-VERIFIED; STATUS/REASON OPEN |
| Chủ sở hữu/trigger API #02 | Current source uses an explicit user click on SH-04; DD Q-02-01 still leaves product dispatch owner/feature gate open. | Implemented client choice; `DISCREPANCY` / `DD BLOCKED` pending product approval |
| Handoff SH-03 → SH-04 | Validated #01 `data.id/email` is transferred once through in-memory `SH04RegistrationHandoffService`; direct entry/reload fails closed. | SOURCE-WIRED; runtime NOT VERIFIED |
| Xác nhận thư điện tử | Không thấy điểm cuối API xác nhận OTP/liên kết trong danh mục API hiện tại; API #02 chỉ nhận yêu cầu gửi. | `NOT_FOUND` |
| Tài khoản và đăng nhập SH-02 | API #01 INSERT không gán `status`; checked-in DDL có default `ACTIVE`; API #03 từ chối login nếu `status != ACTIVE`. DDL không xác nhận live schema, và không có endpoint hiện tại nối verification với status. | `DISCREPANCY` / `POLICY OPEN` |
| Mã kiểm thử | Historical worklog records SH04/SH03/route, full Study Web and fake-provider test results before the current handoff implementation. Current task did not run tests/build/lint/browser. | HISTORICAL EVIDENCE ONLY; CURRENT SOURCE NOT VERIFIED |

### 1.2. Tài sản ảnh và quy tắc thị giác

- [Ảnh gốc](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/screen.png) và [ảnh có đánh số](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/screen_annotated.png) được giữ tách biệt. Ảnh chú thích có kích thước 3200×2560, gấp đôi mỗi chiều so với ảnh nguồn.
- Mười hai số chú thích khớp [bản đồ số](../../screen_stitch/01_shared_auth_system/SH-04_handoff-xac-thuc-email/SH-04_markers.json) và bảng phần tử ở §4. Ảnh gốc/HTML gốc không bị sửa.
- Tệp tham khảo [DESIGN.md](../../screen_stitch/90_reference/study2work-lms-design-system/DESIGN.md) có mâu thuẫn nội bộ: YAML khai báo `primary: #004ac6`, còn phần văn xuôi gọi `#2563EB` là màu chính. HTML mẫu dùng cả `#004ac6` và `#2563eb` ở các token khác nhau.
- Hướng dẫn [Study Web](../../../../../../.agents/web-study/design.md) là đích giao diện Study: `ocean-primary: #0B5F8A`, ưu tiên Inter có sẵn hoặc phông chữ hệ thống, không tải phông từ xa, điều khiển tối thiểu 44px, có chỉ báo tiêu điểm bàn phím rõ, hỗ trợ bàn phím và giảm chuyển động. Không sao chép nguyên mã màu mâu thuẫn từ tài liệu tham khảo.
- HTML mẫu nạp Tailwind và Plus Jakarta Sans từ CDN. Đây là cách dựng của tài sản mẫu, không phải phụ thuộc đã được chấp thuận cho Study Web.
- Nhãn kiểm định WCAG AA ở ảnh là nội dung đồ họa; phiên này chưa đo tương phản hoặc kiểm tra khả năng tiếp cận.

### 1.3. Tác nhân, quyền và đường dẫn

- danh mục màn hình xếp SH-04 vào Shared/Auth/System, dành cho Khách, AC-01, loại Trang, ưu tiên P1, tình trạng `S`.
- API #02 được gọi công khai, không bắt buộc Bearer token. Mã kiểm thử còn xác nhận yêu cầu vẫn được chấp nhận khi gửi `Authorization: Bearer malformed-token`; màn hình không cần token cho bước này.
- `/register/verification` là đường dẫn đề xuất, chưa phải đường dẫn API đã cài đặt. Không mô tả trang này như đang chạy.
- SH-02 là màn hình tiếp theo theo danh mục màn hình. Nút quay lại chỉ thể hiện điều hướng; không cam kết đăng nhập thành công hoặc tài khoản đã được xác minh.

**Điều kiện trước:** theo F01, API #01 phải trả HTTP 201 và SH-04 cần nhận `data.id`/`data.email`; hiện chưa có client route/state hoặc kênh handoff để chuyển hai giá trị đó. Mở đường dẫn trực tiếp có thể thiếu handoff.

**Điều kiện sau:** HTTP 202 cùng `data.status="accepted"` chỉ cho phép báo provider stub đã tiếp nhận lời gọi; không chứng minh email được giao, tài khoản kích hoạt hay email được xác minh. API #02 không cập nhật tài khoản. Theo danh mục, Khách có thể quay lại SH-02. API #03 hiện từ chối user có status khác ACTIVE, nhưng API #01 không đặt status và checked-in DDL không xác nhận live schema; vì vậy chưa thể kết luận tài khoản chưa xác minh được phép hay bị chặn đăng nhập.

### 1.4. Đối chiếu cấu trúc A–F

| Mục | Nội dung bắt buộc | Vị trí trong DD |
|---|---|---|
| A | Tổng quan, actor/quyền, điều kiện trước/sau, route/liên kết, element/event/API, quy tắc và blocker | §1, §1.3, §2–§9, §12 |
| B | Luồng từ mở màn hình tới điều hướng, dữ liệu, API và lỗi | §2–§3, §6 |
| C | Mô tả 12 element, nguồn, hiển thị, trạng thái và event liên kết | §4 |
| D | Trigger/type, precondition, input, xử lý tuần tự, API, output và ngoại lệ cho từng event | §5–§6.4 |
| E | Trạng thái, điều kiện chuyển, SH-03/SH-02 handoff, quyền và route | §7–§9 |
| F | Tiêu chí nghiệm thu và kiểm tra evidence | §14 |
