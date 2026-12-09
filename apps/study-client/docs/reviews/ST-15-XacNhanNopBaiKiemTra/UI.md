# ST-15 — Xác nhận nộp bài kiểm tra

## Tóm tắt

- Phạm vi: giao diện ST-15 so với DD, Stitch và Angular template/styles hiện tại.
- Kết quả: 1 nhóm dữ liệu còn thiếu hợp đồng.
- Kiểm tra: đã đọc test source của ST-15 và route Student; không chạy test.

## Phát hiện

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #11–#16 | Answer summary; Remaining-time strip; Synced-answer status; Exam rules | **CHƯA ĐỦ BẰNG CHỨNG:** template chưa hiển thị các nhóm này, nhưng DD xác định các số và trạng thái trong ảnh là dữ liệu mẫu, chưa có nguồn timer/summary hoặc policy được duyệt ([DD event EV-06](../../../docs/dd_screens/ST-15-XacNhanNopBaiKiemTra/02-events.md#L66-L73)). Chưa thể kết luận việc thiếu các trường này là lỗi cho đến khi chốt data handoff và nguồn dữ liệu. |
