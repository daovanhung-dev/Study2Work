# Review UI — ST-06 Thực hiện thanh toán

Đối chiếu Stitch/DD với template và shell Student hiện tại. Chỉ ghi nhận một lỗi UI có thể xác nhận từ cấu trúc source.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | — | Landmark chính của trang | **BUG ĐÃ XÁC NHẬN** — `StudentLayout` bọc router outlet trong `<main>`, trong khi template ST-06 cũng tạo `<main class="payment-main">`. Route ST-06 vì vậy render landmark `<main>` lồng nhau, làm cấu trúc landmark không hợp lệ và gây nhiễu cho công nghệ hỗ trợ. Xem [student-layout.html](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L117-L125), [st06-page.html](../../../../../apps/study-client/src/app/features/student/ST06/pages/st06-page.html#L35) và [route ST-06](../../../../../apps/study-client/src/app/features/student/student.route.ts#L61-L65). Nên giữ một landmark `<main>` duy nhất quanh nội dung route. **ĐÃ FIX (2026-12-05):** Page template dùng `<div class="payment-main">` bên trong landmark StudentLayout; rà soát sau sửa xác nhận không còn `<main>` lồng ở ST-06 ([template](../../../../../apps/study-client/src/app/features/student/ST06/pages/st06-page.html#L35-L69)). |

## Giới hạn

Không xác nhận sai lệch giao diện khác. Phần thanh toán đang ở trạng thái blocked theo DD; các quyết định về trigger, nhà cung cấp, trạng thái giao dịch và điều hướng chưa đủ để xem phần tĩnh hiện tại là lỗi UI. Ảnh clean của Stitch gần như trống; ảnh đánh số là ảnh prototype render, không phải ảnh runtime.
