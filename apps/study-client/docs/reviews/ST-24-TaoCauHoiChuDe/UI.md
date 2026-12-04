# ST-24 — Review UI

## Tóm tắt

- Phạm vi: current-state path audit của `/student/discussions/new`; không có diff/base range được cung cấp.
- Kết quả: chưa xác nhận lỗi UI theo yêu cầu đã được duyệt; có một khoảng trống về độ khớp thiết kế cần quyết định.
- Kiểm tra: đã đọc Stitch/DD và source Angular liên quan, gồm test source ST-24; không chạy test, build hoặc lint.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | `ST-24-EL-016`, `ST-24-EL-018`–`ST-24-EL-026` | Chọn module/bài học, bộ đếm tiêu đề, tags, preview/toolbar, đính kèm log và editor | **CHƯA ĐỦ BẰNG CHỨNG** — Stitch minh họa các control này, còn template hiện chỉ hiển thị course, title và textarea nội dung ([template](../../../src/app/features/student/ST24/pages/st24-page.html#L97), [marker map](../../dd_screens/ST-24-TaoCauHoiChuDe/01-ui-elements.md#L61)). DD ghi các giá trị trong ảnh là mẫu; `lesson_id`, tags và file không có trong body #40, còn quy tắc preview/upload chưa được xác nhận ([overview](../../dd_screens/ST-24-TaoCauHoiChuDe/00-overview.md#L10), [API #40 contract gaps](../../dd_screens/ST-24-TaoCauHoiChuDe/00-overview.md#L110)). Vì vậy đây là chênh lệch giữa ảnh tham khảo và form hiện tại, chưa đủ căn cứ gọi là lỗi UI. |

## Giới hạn

- Ảnh Stitch là bằng chứng giao diện tĩnh; hover, responsive, trạng thái lỗi/thành công và hành vi bàn phím không được xác minh từ ảnh.
- Chưa có quyết định được duyệt cho các control chỉ xuất hiện trong Stitch; không suy ra giới hạn 150 ký tự hoặc cách lưu lesson, tags, preview hay file đính kèm.
- Runtime/deployment không được kiểm tra.
