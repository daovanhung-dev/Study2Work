# ST-04 — Review giao diện

## Kết quả

| STT | Mark | Elements | Mô tả bug |
|---|---|---|---|

Không ghi nhận bug UI đã xác nhận trong source hiện tại của ST-04.

## Chưa đủ bằng chứng

- Chưa thể xác nhận mức độ khớp với thiết kế chuẩn: DD đang `DD BLOCKED`; `screen.png` gần như trống, còn ảnh đánh dấu được dựng từ prototype HTML. Các tài liệu cũng ghi nhận prototype dùng màu/font khác hướng dẫn Study Web nhưng chưa có quyết định thiết kế được duyệt. Vì vậy không kết luận đây là bug UI. Xem [trạng thái và so sánh trong Stitch DD](../../screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/ST-04.md#L3), [ghi nhận về ảnh nguồn/prototype](../../screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/ST-04.md#L26) và [trạng thái hoàn tất](../../screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/ST-04_PLAN.md#L102).
- Header trang vẫn có link đăng nhập/đăng ký trong khi AC-12 mô tả Student đã đăng nhập; cách xử lý shell/session và luồng quay lại sau đăng nhập chưa được chốt. Chưa đủ cơ sở để yêu cầu ẩn hoặc đổi các link này. Xem [precondition và discrepancy hiện hành](../../dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/00-overview.md#L63) và [header trong template](../../../src/app/features/student/ST04/pages/st04-page.html#L22).

## Phạm vi đã đối chiếu

- UI hiện hành: [template](../../../src/app/features/student/ST04/pages/st04-page.html#L45), [styles](../../../src/app/features/student/ST04/pages/st04-page.css#L1), [UI elements/DD](../../dd_screens/ST-04-KiemTraGhiDanhTruocDangKy/01-ui-elements.md#L1).
- Prototype và ảnh: [Stitch source](../../screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/ST-04.md#L24), [ảnh đã xem](../../screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/screen_annotated.png), [ảnh render prototype](../../screen_stitch/03_student/ST-04_kiem-tra-ghi-danh-truoc-dang-ky/screen_rendered_from_html.png).

Đây là đối chiếu source và tài liệu cục bộ; chưa xác minh browser hoặc runtime triển khai.
