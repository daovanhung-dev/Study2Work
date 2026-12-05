# ST-01 — Review UI

Phạm vi: đối chiếu marker/DD và Stitch với template, stylesheet hiện tại của ST-01. Không mở UI runtime.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | [ST01-EL-10](../../dd_screens/ST-01-TongQuanHocVien/01-ui-elements.md#L24), [ST01-EL-16](../../dd_screens/ST-01-TongQuanHocVien/01-ui-elements.md#L30), [ST01-EL-18](../../dd_screens/ST-01-TongQuanHocVien/01-ui-elements.md#L32) | Nút tải lại trong trạng thái lỗi/đồng bộ | **BUG ĐÃ XÁC NHẬN** — Các nút tải lại dùng `.api-button`; stylesheet đặt `min-height: 42px` và không có padding dọc, trong khi hướng dẫn Study yêu cầu control cao tối thiểu 44px. Những nút này có thể thấp hơn chuẩn kích thước control. Đặt chiều cao tối thiểu của control dùng tại đây lên ít nhất 44px. [Template](../../../src/app/features/student/ST01/pages/st01-page.html#L31-L44) · [style dùng chung](../../../src/app/features/student/shared/ui/student-api-page.css#L89-L101) · [quy tắc Study](../../../../../.agents/web-study/design.md#L95) **ĐÃ FIX (2026-12-05):** `.api-button` dùng chung có `min-height: 44px`; rà soát sau sửa cho thấy nút retry của ST-01 kế thừa đúng kích thước này ([shared CSS](../../../src/app/features/student/shared/ui/student-api-page.css#L89-L102)). |
| 2 | [ST01-EL-04](../../dd_screens/ST-01-TongQuanHocVien/01-ui-elements.md#L18), [ST01-EL-08–19](../../dd_screens/ST-01-TongQuanHocVien/01-ui-elements.md#L22), [ST01-EL-20–32](../../dd_screens/ST-01-TongQuanHocVien/01-ui-elements.md#L34) | Gate, các widget và hand-off | **CHƯA ĐỦ BẰNG CHỨNG** — Stitch mô tả trang hand-off tĩnh với các panel bị gate và ma trận API; source hiện hiển thị khóa học/thành tích/thông báo cùng nhóm lối tắt. DD vẫn `DD BLOCKED` và đánh dấu design fidelity chưa xác minh, nên chưa có căn cứ để kết luận khác biệt này vi phạm UI đã duyệt. Cần chốt UI đích trước khi xác nhận tuân thủ. [Stitch plan](../../screen_stitch/03_student/ST-01_tong-quan-hoc-vien/ST-01_PLAN.md#L8) · [DD status](../../dd_screens/ST-01-TongQuanHocVien/00-overview.md#L9) · [source](../../../src/app/features/student/ST01/pages/st01-page.html#L17-L25) · [Stitch image](../../screen_stitch/03_student/ST-01_tong-quan-hoc-vien/screen.png) · [marker map](../../screen_stitch/03_student/ST-01_tong-quan-hoc-vien/ST-01_markers.json) |

## Giới hạn

- Không chạy test hoặc mở browser/runtime. Test source được đọc riêng; kết quả không được xem là runtime verification.
- Nội dung mẫu, static WCAG badge và trạng thái thiết kế trong ảnh không được coi là dữ liệu hoặc kết quả accessibility đã xác minh.
