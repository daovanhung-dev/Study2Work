# AD-18 — Xác nhận xóa bài kiểm tra · Tổng quan

> **Current source update (2026-12-14):** AD-18 now loads the selected quiz and ordered question count from local API #112. After an explicit checkbox confirmation, the screen sends bodyless DELETE #90 and reconciles unknown outcomes by reloading #112. Local behavior is DERIVED from the current Study Server source; API/DD approval, PostgreSQL integration, and browser runtime remain unverified.

| Trường | Giá trị |
|---|---|
| Screen ID | `AD-18` |
| Module | Admin |
| Current source route | `/admin/quizzes/1/delete` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | source status: **Trạng thái:** `DD BLOCKED` · `IMPLEMENTATION PARTIAL — read-only route/navigation wired; delete flow blocked` · `RUNTIME NOT VERIFIED` · **API #90:** route/module/query/model/validator/test source có trong Study Server; API DD vẫn `not published because contract decisions remain open`; live schema/deployment chưa xác minh. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 |
| Nguồn đối chiếu | [AD-18.md](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18.md), [AD-18_PLAN.md](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_PLAN.md), [AD-18_markers.json](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Admin xem Quiz/tác động history rồi xác nhận; AD-15 là entry và đường quay lại dự kiến.
- In-scope: Candidate DELETE #90 path-only; on success invalidate/refetch #87 theo inventory. `conflict` không được #90 catalog khai báo (không có 409); 422 local là invalid `quiz_id`, không phải conflict.
- Out-of-scope: Xem gate bên dưới; route/page và điều hướng nguồn đã wired, nhưng browser runtime và luồng xóa chưa được xác minh.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-35 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Admin xem Quiz/tác động history rồi xác nhận; AD-15 là entry và đường quay lại dự kiến. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #90
- Liên kết màn hình dự kiến: [AD-15](../AD-15-DanhSachBaiKiemTra/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | read-only current source; invalid route ID is locally announced; confirm/deleting/deleted/unauthorized/forbidden/not-found/validation-error/service-error/unknown-outcome are expected flow states; `conflict` unsupported |
| Current source | Angular page | Preserves route ID as text, locally checks positive signed-int64 bounds, announces invalid ID, loads its scoped responsive stylesheet, keeps controls disabled and sends no API request; browser runtime `NOT VERIFIED`. |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: Candidate DELETE #90 path-only; on success invalidate/refetch #87 theo inventory. `conflict` không được #90 catalog khai báo (không có 409); 422 local là invalid `quiz_id`, không phải conflict.
- Priority: P2; Gate/source status: **R** local #90 route/module/query/model/validator/test source; API DD remains unpublished. **DD BLOCKED; IMPLEMENTATION PARTIAL:** read-only AD-18 route/navigation is wired; delete flow remains blocked. AC-35 chỉ yêu cầu soft-delete khi có attempts, no-attempt branch không xác định; local hard-delete/no-history và soft-delete on linked answer are DERIVED; tombstone/timestamp/repeat, #29 race, permission, #87/#89/#91 visibility, target data/detail API and live schema remain open; browser/API runtime **NOT VERIFIED**.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.
- 2026-11-20 — Added client-side positive signed-int64 route validation matching current #90 path validator; invalid IDs receive an accessible warning, while delete remains locked. No tests/build/lint/browser run.

## Trạng thái và ranh giới bằng chứng

# AD-18 — Xác nhận xóa bài kiểm tra

> **Screen:** AD-18 · **Actor theo AC-35:** Admin có quiz-management permission · **Route candidate:** `/admin/quizzes/:quizId/delete` · **API candidate:** #90 `DELETE /api/v1/admin/quizzes/{quiz_id}` · **Entry/handoff:** [AD-15](../../screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/AD-15.md).
> **Trạng thái:** `DD BLOCKED` · `IMPLEMENTATION PARTIAL — read-only route/navigation wired; delete flow blocked` · `RUNTIME NOT VERIFIED` · **Study Web:** route/page source-wired, browser chưa xác minh · **API #90:** route/module/query/model/validator/test source có trong Study Server; API DD vẫn `not published because contract decisions remain open`; live schema/deployment chưa xác minh.
> **Tài sản:** [ảnh nguyên trạng](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/screen.png) · [ảnh đánh số](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/screen_annotated.png) · [bản đồ marker](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_markers.json) · [SVG marker](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_markers.svg) · [kế hoạch](../../screen_stitch/05_admin/AD-18_xac-nhan-xoa-bai-kiem-tra/AD-18_PLAN.md) · [inventory](../../list_screen.md).

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: A. Tổng quan màn hình

AD-18 là màn hình xác nhận thao tác xóa quiz được AC-35 nối từ danh sách AD-15. Màn hình cần cho Admin nhận diện đúng Quiz, hiểu tác động tới attempts/history và đưa ra xác nhận tường minh. Study Web hiện có route/page đọc-only, nhận diện `quizId`, và điều hướng an toàn về AD-15; không nạp detail hoặc gửi request. Mockup gốc có record placeholder, cảnh báo chính sách, trường lý do audit bị khóa và nút xóa bị disabled.

| Thuộc tính | Expected behavior / nguồn | Current behavior / bằng chứng |
|---|---|---|
| Actor | AC-35 yêu cầu Admin có quyền quản lý quiz. | API #90 dùng shared `ADMIN` role guard; chưa có source cho fine-grained quiz-management permission. |
| Điều kiện trước | Quiz được chọn từ AD-15 hoặc nhận `quizId` hợp lệ; người dùng đã xác thực và được phân quyền. | AD-15 links positive safe IDs; AD-18 preserves the raw ID and validates digits/positive signed-int64 bounds client-side. No detail source/API; browser unverified. |
| Route | `/admin/quizzes/:quizId/delete`. | Angular route/page được đăng ký; đây không phải bằng chứng browser runtime. Stitch HTML gốc dùng `href="#"`. |
| Dữ liệu target | Tên, ID và course giúp xác nhận đúng Quiz; attempts/history impact theo chính sách được duyệt. | Không có GET admin detail. #87 local list trả `id`, `course_id`, `title`, `duration_minutes`, `passing_score`, `questions=[]`; không trả course title hoặc counts/history. Không thể dựng nội dung hiện trên mockup từ contract #87 hiện tại. |
| Điều kiện sau | Inventory kỳ vọng #90 delete và invalidate #87; trạng thái `deleted` được liệt kê. | Chưa có mutation/caching; action đang disabled. Exact success destination chưa được inventory/AC chốt. |
| Điều hướng | AD-15 → AD-18; quay lại AD-15. | Angular có safe-ID link vào AD-18 và return/cancel link về AD-15; filter/page handoff và browser runtime chưa xác minh. Stitch anchors vẫn là `href="#"`. |
| Bảo mật | Chỉ Admin có quyền nghiệp vụ; không gửi dữ liệu không có trong contract. | Local API kiểm tra role `ADMIN`, không body/query; authentication/authorization chạy trước parse path/DB. Role chưa chứng minh permission riêng. |
| Trạng thái triển khai | DD đủ traceable nhưng blocker phải được quyết định trước destructive-flow implementation. | Study Web read-only route/navigation source-wired; API #90 DD unpublished; destructive flow, live DB/deployment và browser runtime chưa xác minh. |

### API #90 — direct contract và local source

| Thành phần | API catalog / AC-35 | Study Server hiện tại | Tác động lên UI |
|---|---|---|---|
| Method/path | `DELETE /api/v1/admin/quizzes/{quiz_id}`; path `quiz_id:int64!`; không body/query. | Route đã đăng ký cùng path template; chỉ truyền Authorization và raw path. | Không truyền audit reason hoặc UI-only fields. `quizId` route param phải được map sang numeric `quiz_id`; slug/UUID không tương thích với candidate int64. |
| Auth | Bearer JWT; role Admin. AC-35 nêu quiz-management permission. | Shared guard chỉ cho `ADMIN`, trước path validation và DB. | Cần owner quyết định permission mapping/route guard; không xem `ADMIN` tự động tương đương permission nghiệp vụ. |
| Success | HTTP 200 `DESIGN_RESOURCE_DELETED`; `ApiEnvelope<DeleteResult>`, gồm `id:int64`, `status:"deleted"`, `deleted_at:date-time`. | Envelope trả `success`, `businessCode`, `message`, `data`, `meta`, `traceId`. Local map nhánh soft/repeat từ `updated_at`; nhánh hard lấy `CURRENT_TIMESTAMP`. | Chỉ xử lý success khi HTTP 200 và envelope hợp lệ. Không suy ra data target hoặc audit log từ response. |
| Errors | 401 `DESIGN_AUTHENTICATION_REQUIRED`; 403 `DESIGN_ACCESS_DENIED`; 404 `DESIGN_RESOURCE_NOT_FOUND`; 422 `DESIGN_VALIDATION_ERROR`; 500 `DESIGN_INTERNAL_ERROR`. Không có 409. | Cùng status/business codes trên route. Local validator trả 422 với lỗi `quiz_id` không phải positive signed-int64; lỗi này là validation, không phải dependency conflict. | Không tạo state/API branch 409. Unauthorized/forbidden/not-found/invalid-id/service error phải được phân biệt. |
| Attempt/history policy | AC-35 node n10: soft-delete nếu Quiz đã có attempts; không xác định no-attempt branch. | Local code soft-deletes khi có attempt **hoặc linked answer**; nếu không có hai loại history này thì hard-delete children rồi Quiz. Đây là nhánh `DERIVED`, chưa được owner duyệt. | Không hứa hành vi từ mockup hoặc local implementation cho đến khi policy được chốt. |
| Retry/idempotency | Catalog không quy định timeout/retry/idempotency hoặc DELETE lặp. | Local tombstone DELETE lặp trả 200 với timestamp cũ; đây là local behavior, chưa phải contract được duyệt. | Không tự động retry request mơ hồ cho đến khi retry/idempotency/reconciliation policy được xác nhận. |

### Discrepancy, blocker và trạng thái chứng cứ

1. **No-attempt delete:** AC-35 chỉ nói soft-delete nếu có attempts. Local #90 hard-delete khi không có attempt/answer, nhưng API DD đánh dấu nhánh này `DERIVED`; cần Product/BE duyệt trước khi bật action.
2. **Answer-only history:** local #90 soft-delete nếu có answer tham chiếu dù không có attempt. AC chỉ đề cập attempts; trường hợp này cần policy quyết định.
3. **Conflict:** row 76 của inventory nói “nếu conflict giữ nguyên màn”, nhưng #90 catalog không khai báo 409 và local #90 không trả dependency conflict cho history. Không đồng nhất HTTP 422 path validation với conflict. Đây là `DISCREPANCY` cần sửa contract/tracker sau khi owner quyết định.
4. **Race với attempt creation:** local #90 khóa Quiz trước khi kiểm tra history; không có current API #29 route/module trong checkout để chứng minh create-attempt có cùng lock/state guard. Không khẳng định cross-API race-safe.
5. **Permission:** AC-35 quiz-management permission khác với local role-only `ADMIN`; cần nguồn policy và cách guard.
6. **Visibility/lifecycle:** local #87 ẩn `status='DELETED'`; #89 từ chối sửa history/tombstone; #91 vẫn có thể trả thống kê từ Quiz/tombstone và attempt history. Cần duyệt hành vi sau xóa xuyên AC-35.
7. **Target data:** không có GET quiz detail. #87 không có course title/attempt count/history summary; HTML hiện hiển thị placeholder. Không thêm API hoặc trường dữ liệu theo suy đoán.
8. **Audit claim:** textarea/lý do kiểm toán bị disabled trong prototype; API #90 không nhận body. Không gửi reason hoặc khẳng định đã ghi audit event. Copy “ISO-27001”/“SAFE-GUARD” chỉ là nội dung mockup.
9. **Runtime/schema:** Study Web read-only route/page and navigation are source-wired; browser rendering is not verified. API #90 DD remains unpublished; local legacy schema candidate does not prove live deployment. API tests run in T007 use fake sessions and do not prove live DB/runtime.
