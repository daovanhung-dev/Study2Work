# Review UI — ST-25 Chi tiết thread và phản hồi

Phạm vi: đối chiếu marker trong Stitch/DD với route, template, style và projection hiện tại. Review dựa trên source đã checkout; chưa xác minh trình duyệt hoặc môi trường triển khai.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #13 | Thread status/details panel | **BUG ĐÃ XÁC NHẬN** — DD hiện hành nói cột thông tin hiển thị dữ liệu course lấy từ API, và overview ghi rõ course ID thuộc projection của ST-25 ([DD mapping](../../dd_screens/ST-25-ChiTietThreadVaPhanHoi/01-ui-elements.md), [overview](../../dd_screens/ST-25-ChiTietThreadVaPhanHoi/00-overview.md)). Response được kiểm tra là phải có `course_id` ([st25-page.ts](../../../src/app/features/student/ST25/pages/st25-page.ts#L253-L258)), nhưng template chỉ in literal “Khóa học liên quan” và bỏ giá trị ([st25-page.html](../../../src/app/features/student/ST25/pages/st25-page.html#L150-L170)). Hiển thị `item.course_id` hoặc nhãn đã được duyệt cho ID; không cần suy ra tên khóa học hay tạo liên kết mới. **ĐÃ FIX (2026-12-05):** panel hiển thị “Khóa học #<course_id>” từ response đã được xác thực; rà soát sau sửa xác nhận giá trị ID hiển thị và không có tên hoặc route được suy đoán ([template](../../../src/app/features/student/ST25/pages/st25-page.html#L159-L162), [ST25 spec](../../../src/app/features/student/ST25/pages/st25-page.spec.ts#L42-L48)). |

Các control chỉ có trên ảnh như lưu, tag, lượt xem/thích, accepted answer, sắp xếp, nội dung code, bài liên quan và CTA mentor không được tính là lỗi thiếu UI: DD hiện hành xác nhận chúng chưa có nguồn/API hỗ trợ. Marker #15 là thẻ khóa học/module mẫu, khác với course ID đã có trong dữ liệu của panel #13.
