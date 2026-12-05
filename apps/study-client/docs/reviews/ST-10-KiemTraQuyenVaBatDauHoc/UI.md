# ST-10 — UI review

## Kết quả

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #13 | Trạng thái và trigger của nút Start | **CHƯA ĐỦ BẰNG CHỨNG** — Marker/prototype mô tả nút bị khóa vĩnh viễn và không có handler; source hiện bật nút khi #22 trả về lesson PUBLISHED và gửi #23 khi người dùng bấm. DD ghi trigger và enabled state vẫn cần Product chốt, nên chưa thể xác nhận source hay prototype là hành vi cuối. [Marker #13](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/ST-10_markers.json#L315-L318) · [DD trigger decisions](../../dd_screens/ST-10-KiemTraQuyenVaBatDauHoc/02-events.md#L151-L160) · [Source](../../../src/app/features/student/ST10/pages/st10-page.ts#L79-L108) |
| 2 | #8, #14, #18 | Gate illustration, FSM và API status panel | **CHƯA ĐỦ BẰNG CHỨNG** — Bản thiết kế có các panel/trạng thái này, còn template hiện chỉ hiển thị một card với loading, lỗi, trạng thái lesson và nút Start. DD đánh dấu nội dung 423/progress/API badge là tĩnh và yêu cầu xác nhận responsive/layout; cần chốt thiết kế nào là chuẩn trước khi coi phần UI bị lược bỏ là lỗi. [DD UI elements](../../dd_screens/ST-10-KiemTraQuyenVaBatDauHoc/01-ui-elements.md#L47-L65) · [DD open decisions](../../dd_screens/ST-10-KiemTraQuyenVaBatDauHoc/02-events.md#L158-L160) · [Template](../../../src/app/features/student/ST10/pages/st10-page.html#L11-L77) |

Design reference: [Stitch screenshot](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/screen.png). Runtime/browser rendering was not verified.
