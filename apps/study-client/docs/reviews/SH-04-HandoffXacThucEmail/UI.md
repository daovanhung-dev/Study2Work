# SH-04 — Rà soát UI

Phạm vi: đối chiếu trạng thái giao diện hiện tại với DD và marker Stitch của SH-04; đây là rà soát hiện trạng, không đối chiếu một diff cụ thể.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #3 | `SH04-EL-03` — biểu tượng và nhãn phản hồi API | **BUG ĐÃ XÁC NHẬN — [P3], vấn đề hiện trạng:** DD yêu cầu biểu tượng thư cùng nhãn trạng thái ([DD, dòng 36](../../dd_screens/SH-04-HandoffXacThucEmail/01-ui-elements.md#L36)). Các trạng thái hiện chỉ render nhãn chữ trong [`sh04-page.html`](../../../src/app/features/shared/SH04/pages/sh04-page.html#L25)–[`L78`](../../../src/app/features/shared/SH04/pages/sh04-page.html#L78); biểu tượng `#` ở thẻ API là phần tử khác ([dòng 88–93](../../../src/app/features/shared/SH04/pages/sh04-page.html#L88)). Khi xem trạng thái chờ, accepted hoặc lỗi, người dùng không thấy dấu hiệu thị giác mà DD đã duyệt; nội dung vẫn có nhãn chữ. Thêm biểu tượng thư trang trí với `aria-hidden="true"` vào nhãn trạng thái, hoặc cập nhật DD nếu thiết kế đã đổi.  **ĐÃ FIX (2026-12-05):** Mỗi trạng thái hiện có icon mail trang trí `aria-hidden="true"` cạnh nhãn; rà soát lại các nhánh trạng thái và spec kiểm tra icon. [Template](../../../src/app/features/shared/SH04/pages/sh04-page.html) · [spec](../../../src/app/features/shared/SH04/pages/sh04-page.spec.ts). |
