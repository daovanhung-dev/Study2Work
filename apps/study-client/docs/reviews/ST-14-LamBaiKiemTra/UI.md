# ST-14 — Review giao diện

## Kết quả

Đã đối chiếu UI hiện tại với DD ST-14, ảnh Stitch và quy tắc accessibility của Study Web. Review theo source hiện tại; chưa xác minh runtime/deployment.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #29 | Lưới chọn câu hỏi | **BUG ĐÃ XÁC NHẬN** — Nút câu hiện tại chỉ được đánh dấu bằng class `current`; nút chỉ có `aria-label` tên câu và không có thuộc tính biểu đạt trạng thái hiện tại/được chọn. Người dùng công nghệ hỗ trợ duyệt lưới không nhận biết nút nào đang mở câu hỏi hiện tại. Thêm trạng thái semantic được bind theo `currentQuestion()` (ví dụ `aria-current="step"`). [Template dòng 103](../../../src/app/features/student/ST14/pages/st14-page.html#L103), [template dòng 106](../../../src/app/features/student/ST14/pages/st14-page.html#L106), [quy tắc accessibility](../../../../../.agents/web-study/design.md#L130). **ĐÃ FIX (2026-12-05):** Nút câu hỏi đang mở có `aria-current="step"`; regression spec xác nhận duy nhất nút đầu tiên có trạng thái này khi câu 1 hiện tại ([template](../../../src/app/features/student/ST14/pages/st14-page.html#L100-L110), [spec](../../../src/app/features/student/ST14/pages/st14-page.spec.ts)). |

Các chi tiết chỉ có trong mockup như đồng hồ đếm ngược, gắn cờ, bộ lọc, trạng thái WebSocket và thẻ giảng viên chưa được ghi thành lỗi UI: DD đánh dấu nguồn/trạng thái của chúng chưa được xác nhận; ảnh mẫu cũng có hai giờ đếm khác nhau và số tiến độ chưa nhất quán. UI hiện tại chỉ hiển thị thời lượng dự kiến.

## Giới hạn xác minh

Không chạy test, build hoặc browser/runtime. Nội dung ở đây phản ánh source và tài liệu local đã đọc.
